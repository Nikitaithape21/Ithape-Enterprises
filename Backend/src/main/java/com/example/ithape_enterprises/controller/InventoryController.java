
package com.example.ithape_enterprises.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.ithape_enterprises.dto.InventoryMovementRequest;
import com.example.ithape_enterprises.dto.InventoryMovementResponse;
import com.example.ithape_enterprises.dto.ProductResponse;
import com.example.ithape_enterprises.service.InventoryService;
import com.example.ithape_enterprises.service.ProductService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/admin/inventory")
public class InventoryController {

    private final InventoryService inventoryService;
    private final ProductService productService;

    public InventoryController(
            InventoryService inventoryService,
            ProductService productService) {

        this.inventoryService = inventoryService;
        this.productService = productService;
    }

    // Record stock received, stock issued, or stock correction
    @PostMapping("/movements")
    public ResponseEntity<InventoryMovementResponse> recordMovement(
            @Valid @RequestBody InventoryMovementRequest request) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(inventoryService.recordMovement(request));
    }

    // Get complete inventory movement history
    @GetMapping("/movements")
    public ResponseEntity<List<InventoryMovementResponse>> getAllMovements() {

        return ResponseEntity.ok(
                inventoryService.getAllMovements());
    }

    // Get movement history for a particular product
    @GetMapping("/product/{productId}")
    public ResponseEntity<List<InventoryMovementResponse>> getProductMovements(
            @PathVariable Long productId) {

        return ResponseEntity.ok(
                inventoryService.getProductMovements(productId));
    }

    // Get low-stock products
    @GetMapping("/low-stock")
    public ResponseEntity<List<ProductResponse>> getLowStockProducts(
            @RequestParam(defaultValue = "5") Integer threshold) {

        return ResponseEntity.ok(
                productService.getLowStockProducts(threshold));
    }
}
