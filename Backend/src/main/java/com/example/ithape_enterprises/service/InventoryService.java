
package com.example.ithape_enterprises.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.example.ithape_enterprises.dto.InventoryMovementRequest;
import com.example.ithape_enterprises.dto.InventoryMovementResponse;
import com.example.ithape_enterprises.entity.InventoryMovement;
import com.example.ithape_enterprises.entity.InventoryMovement.MovementType;
import com.example.ithape_enterprises.entity.Product;
import com.example.ithape_enterprises.repository.InventoryMovementRepository;
import com.example.ithape_enterprises.repository.ProductRepository;

@Service
public class InventoryService {

    private final InventoryMovementRepository movementRepository;
    private final ProductRepository productRepository;

    public InventoryService(
            InventoryMovementRepository movementRepository,
            ProductRepository productRepository) {

        this.movementRepository = movementRepository;
        this.productRepository = productRepository;
    }

    // Record a stock movement and update product stock atomically
    @Transactional
    public InventoryMovementResponse recordMovement(
            InventoryMovementRequest request) {

        if (request == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Request is required");
        }

        if (request.getProductId() == null
                || request.getProductId() <= 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Valid product ID is required");
        }

        if (request.getMovementType() == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Movement type is required");
        }

        if (request.getQuantity() == null
                || request.getQuantity() < 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Invalid quantity");
        }

        Product product = productRepository
                .findProductForInventoryUpdate(request.getProductId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Product not found"));

        int previousStock = product.getStockQuantity() == null
                ? 0
                : product.getStockQuantity();

        int quantity = request.getQuantity();
        int newStock;

        MovementType movementType = request.getMovementType();

        switch (movementType) {

            case STOCK_IN -> {
                if (quantity <= 0) {
                    throw new ResponseStatusException(
                            HttpStatus.BAD_REQUEST,
                            "Stock received quantity must be greater than zero");
                }

                try {
                    newStock = Math.addExact(previousStock, quantity);
                } catch (ArithmeticException exception) {
                    throw new ResponseStatusException(
                            HttpStatus.BAD_REQUEST,
                            "Stock quantity is too large");
                }
            }

            case STOCK_OUT -> {
                if (quantity <= 0) {
                    throw new ResponseStatusException(
                            HttpStatus.BAD_REQUEST,
                            "Stock issued quantity must be greater than zero");
                }

                if (quantity > previousStock) {
                    throw new ResponseStatusException(
                            HttpStatus.BAD_REQUEST,
                            "Insufficient stock available");
                }

                newStock = previousStock - quantity;
            }

            case STOCK_CORRECTION -> {
                // For correction, quantity represents actual counted stock.
                newStock = quantity;
            }

            default -> throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Unsupported movement type");
        }

        product.setStockQuantity(newStock);
        productRepository.save(product);

        InventoryMovement movement = new InventoryMovement();

        movement.setProduct(product);
        movement.setMovementType(movementType);
        movement.setQuantity(quantity);
        movement.setPreviousStock(previousStock);
        movement.setNewStock(newStock);
        movement.setReason(normalize(request.getReason()));
        movement.setReferenceNumber(
                normalize(request.getReferenceNumber()));

        InventoryMovement savedMovement =
                movementRepository.save(movement);

        return mapToResponse(savedMovement);
    }

    // Get all inventory movements
    @Transactional(readOnly = true)
    public List<InventoryMovementResponse> getAllMovements() {

        return movementRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // Get inventory movement history for a product
    @Transactional(readOnly = true)
    public List<InventoryMovementResponse> getProductMovements(
            Long productId) {

        if (productId == null || productId <= 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Invalid product ID");
        }

        productRepository.findByIdAndDeletedFalse(productId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Product not found"));

        return movementRepository
                .findByProduct_IdOrderByCreatedAtDesc(productId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // Convert entity into response DTO
    private InventoryMovementResponse mapToResponse(
            InventoryMovement movement) {

        InventoryMovementResponse response =
                new InventoryMovementResponse();

        response.setId(movement.getId());
        response.setProductId(movement.getProduct().getId());
        response.setProductName(movement.getProduct().getName());
        response.setMovementType(movement.getMovementType());
        response.setQuantity(movement.getQuantity());
        response.setPreviousStock(movement.getPreviousStock());
        response.setNewStock(movement.getNewStock());
        response.setReason(movement.getReason());
        response.setReferenceNumber(movement.getReferenceNumber());
        response.setCreatedAt(movement.getCreatedAt());

        return response;
    }

    private String normalize(String value) {
        return value == null || value.isBlank()
                ? null
                : value.trim();
    }
}
