
package com.example.ithape_enterprises.service;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.TreeMap;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.ithape_enterprises.dto.OrderItemResponse;
import com.example.ithape_enterprises.dto.OrderRequest;
import com.example.ithape_enterprises.dto.OrderResponse;
import com.example.ithape_enterprises.entity.InventoryMovement;
import com.example.ithape_enterprises.entity.Order;
import com.example.ithape_enterprises.entity.OrderItem;
import com.example.ithape_enterprises.entity.Product;
import com.example.ithape_enterprises.entity.User;
import com.example.ithape_enterprises.repository.InventoryMovementRepository;
import com.example.ithape_enterprises.repository.OrderItemRepository;
import com.example.ithape_enterprises.repository.OrderRepository;
import com.example.ithape_enterprises.repository.ProductRepository;
import com.example.ithape_enterprises.repository.UserRepository;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final InventoryMovementRepository inventoryMovementRepository;

    public OrderService(
            OrderRepository orderRepository,
            OrderItemRepository orderItemRepository,
            ProductRepository productRepository,
            UserRepository userRepository,
            InventoryMovementRepository inventoryMovementRepository) {

        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
        this.inventoryMovementRepository = inventoryMovementRepository;
    }

    // Create a new customer order
    @Transactional
    public OrderResponse createOrder(
            String mobileNumber,
            OrderRequest request) {

        User user = userRepository
                .findActiveUserByMobileNumber(mobileNumber)
                .orElseThrow(() ->
                        new IllegalArgumentException("Active user not found"));

        if (request == null || request.getItems() == null
                || request.getItems().isEmpty()) {
            throw new IllegalArgumentException(
                    "Order must contain at least one product");
        }

        if (request.getDeliveryAddress() == null
                || request.getDeliveryAddress().isBlank()) {
            throw new IllegalArgumentException(
                    "Delivery address is required");
        }

        Order.PaymentMethod paymentMethod =
                parsePaymentMethod(request.getPaymentMethod());

        // Combine duplicate product IDs and sort to reduce deadlock risk.
        Map<Long, Integer> requestedItems = new LinkedHashMap<>();

        for (OrderRequest.OrderItemRequest item : request.getItems()) {

            if (item == null || item.getProductId() == null
                    || item.getProductId() <= 0) {
                throw new IllegalArgumentException("Invalid product ID");
            }

            if (item.getQuantity() == null || item.getQuantity() <= 0) {
                throw new IllegalArgumentException("Invalid product quantity");
            }

            int previousQuantity = requestedItems.getOrDefault(
                    item.getProductId(), 0);

            int totalQuantity = Math.addExact(
                    previousQuantity, item.getQuantity());

            if (totalQuantity > 1000) {
                throw new IllegalArgumentException(
                        "Maximum quantity per product is 1000");
            }

            requestedItems.put(item.getProductId(), totalQuantity);
        }

        Map<Long, Integer> sortedItems = new TreeMap<>(requestedItems);

        Order order = new Order();

        order.setOrderNumber(generateOrderNumber());
        order.setUser(user);
        order.setPaymentMethod(paymentMethod);
        order.setPaymentStatus(Order.PaymentStatus.PENDING);
        order.setOrderStatus(Order.OrderStatus.PENDING);
        order.setDeliveryAddress(request.getDeliveryAddress().trim());
        order.setNotes(request.getNotes());

        BigDecimal subtotal = BigDecimal.ZERO;

        List<OrderItem> orderItems = new ArrayList<>();
        List<InventoryMovement> movements = new ArrayList<>();

        // Lock and validate every product before reducing stock.
        for (Map.Entry<Long, Integer> entry : sortedItems.entrySet()) {

            Long productId = entry.getKey();
            Integer quantity = entry.getValue();

            Product product = productRepository
                    .findActiveProductForUpdate(productId)
                    .orElseThrow(() ->
                            new IllegalArgumentException(
                                    "Product not available: " + productId));

            if (product.getStockQuantity() == null
                    || product.getStockQuantity() < quantity) {
                throw new IllegalStateException(
                        "Insufficient stock for product: "
                                + product.getName());
            }

            if (product.getPrice() == null
                    || product.getPrice().compareTo(BigDecimal.ZERO) <= 0) {
                throw new IllegalStateException(
                        "Invalid price for product: " + product.getName());
            }

            BigDecimal itemSubtotal = product.getPrice()
                    .multiply(BigDecimal.valueOf(quantity));

            OrderItem orderItem = new OrderItem();

            orderItem.setOrder(order);
            orderItem.setProduct(product);
            orderItem.setProductName(product.getName());
            orderItem.setProductImageUrl(product.getImageUrl());
            orderItem.setQuantity(quantity);
            orderItem.setUnitPrice(product.getPrice());
            orderItem.setSubtotal(itemSubtotal);

            orderItems.add(orderItem);
            subtotal = subtotal.add(itemSubtotal);

            // Reduce stock and record inventory movement.
            int previousStock = product.getStockQuantity();
            int newStock = previousStock - quantity;

            product.setStockQuantity(newStock);

            InventoryMovement movement = new InventoryMovement();
            movement.setProduct(product);
            movement.setMovementType(
                    InventoryMovement.MovementType.STOCK_OUT);
            movement.setQuantity(quantity);
            movement.setPreviousStock(previousStock);
            movement.setNewStock(newStock);
            movement.setReason("Stock reduced for customer order");
            movement.setReferenceNumber(order.getOrderNumber());

            movements.add(movement);
        }

        // Delivery charge is currently zero.
        BigDecimal deliveryCharge = BigDecimal.ZERO;
        BigDecimal totalAmount = subtotal.add(deliveryCharge);

        order.setSubtotal(subtotal);
        order.setDeliveryCharge(deliveryCharge);
        order.setTotalAmount(totalAmount);

        // Save order and its items in the same transaction.
        Order savedOrder = orderRepository.save(order);

        for (OrderItem item : orderItems) {
            item.setOrder(savedOrder);
        }

        orderItemRepository.saveAll(orderItems);

        // Save inventory movement history.
        inventoryMovementRepository.saveAll(movements);

        return mapToResponse(savedOrder);
    }

    // Get logged-in customer's order history
    @Transactional(readOnly = true)
    public List<OrderResponse> getMyOrders(String mobileNumber) {

        User user = userRepository
                .findActiveUserByMobileNumber(mobileNumber)
                .orElseThrow(() ->
                        new IllegalArgumentException("Active user not found"));

        return orderRepository
                .findByUser_IdAndDeletedFalseOrderByOrderDateDesc(user.getId())
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // Get one order belonging to the logged-in customer
    @Transactional(readOnly = true)
    public OrderResponse getMyOrderById(
            Long orderId,
            String mobileNumber) {

        User user = userRepository
                .findActiveUserByMobileNumber(mobileNumber)
                .orElseThrow(() ->
                        new IllegalArgumentException("Active user not found"));

        Order order = orderRepository
                .findByIdAndDeletedFalse(orderId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Order not found"));

        if (!order.getUser().getId().equals(user.getId())) {
            throw new SecurityException(
                    "You are not authorized to access this order");
        }

        return mapToResponse(order);
    }

    // Get order history of a specific customer (admin)
    @Transactional(readOnly = true)
    public List<OrderResponse> getCustomerOrderHistory(Long customerId) {

        User customer = userRepository
                .findCustomerByIdIncludingDeleted(customerId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Customer not found"));

        return orderRepository
                .findByUser_IdAndDeletedFalseOrderByOrderDateDesc(
                        customer.getId())
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // Get all orders (admin)
    @Transactional(readOnly = true)
    public List<OrderResponse> getAllOrders() {

        return orderRepository
                .findByDeletedFalseOrderByOrderDateDesc()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // Get the latest 5 orders for the admin dashboard
    @Transactional(readOnly = true)
    public List<OrderResponse> getRecentOrders() {

        return orderRepository
                .findByDeletedFalseOrderByOrderDateDesc()
                .stream()
                .limit(5)
                .map(this::mapToResponse)
                .toList();
    }

    // Get order by ID (admin)
    @Transactional(readOnly = true)
    public OrderResponse getOrderById(Long orderId) {

        Order order = orderRepository
                .findByIdAndDeletedFalse(orderId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Order not found"));

        return mapToResponse(order);
    }

    // Update order status (admin)
    @Transactional
    public OrderResponse updateOrderStatus(
            Long orderId,
            Order.OrderStatus newStatus) {

        if (newStatus == null) {
            throw new IllegalArgumentException(
                    "Order status is required");
        }

        // Lock the order row to prevent concurrent status updates.
        Order order = orderRepository
                .findByIdAndDeletedFalseForUpdate(orderId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Order not found"));

        Order.OrderStatus currentStatus = order.getOrderStatus();

        if (currentStatus == newStatus) {
            return mapToResponse(order);
        }

        if (!isValidStatusTransition(currentStatus, newStatus)) {
            throw new IllegalStateException(
                    "Cannot change order status from "
                            + currentStatus + " to " + newStatus);
        }

        // Restore stock and record movements when an order is cancelled.
        if (newStatus == Order.OrderStatus.CANCELLED) {

            List<OrderItem> items = orderItemRepository
                    .findByOrder_IdOrderByIdAsc(order.getId());

            // Aggregate quantities by product ID and sort them.
            Map<Long, Integer> productsToRestore = new TreeMap<>();

            for (OrderItem item : items) {

                if (item.getProduct() == null
                        || item.getProduct().getId() == null) {
                    throw new IllegalStateException(
                            "Product information missing for order item: "
                                    + item.getId());
                }

                Long productId = item.getProduct().getId();

                int previousQuantity = productsToRestore.getOrDefault(
                        productId, 0);

                int totalQuantity = Math.addExact(
                        previousQuantity, item.getQuantity());

                productsToRestore.put(productId, totalQuantity);
            }

            List<InventoryMovement> movements = new ArrayList<>();

            // Lock each product before restoring stock.
            for (Map.Entry<Long, Integer> entry
                    : productsToRestore.entrySet()) {

                Long productId = entry.getKey();
                Integer quantity = entry.getValue();

                Product product = productRepository
                        .findProductForInventoryUpdate(productId)
                        .orElseThrow(() ->
                                new IllegalStateException(
                                        "Cannot restore stock. Product not found: "
                                                + productId));

                int currentStock = product.getStockQuantity() == null
                        ? 0
                        : product.getStockQuantity();

                int restoredStock = Math.addExact(
                        currentStock, quantity);

                product.setStockQuantity(restoredStock);

                InventoryMovement movement = new InventoryMovement();
                movement.setProduct(product);
                movement.setMovementType(
                        InventoryMovement.MovementType.STOCK_IN);
                movement.setQuantity(quantity);
                movement.setPreviousStock(currentStock);
                movement.setNewStock(restoredStock);
                movement.setReason(
                        "Stock restored after order cancellation");
                movement.setReferenceNumber(order.getOrderNumber());

                movements.add(movement);
            }

            inventoryMovementRepository.saveAll(movements);
        }

        // Mark COD payment as paid after successful delivery.
        if (newStatus == Order.OrderStatus.DELIVERED
                && order.getPaymentMethod() == Order.PaymentMethod.COD) {

            order.setPaymentStatus(Order.PaymentStatus.PAID);
        }

        order.setOrderStatus(newStatus);

        Order updatedOrder = orderRepository.save(order);

        return mapToResponse(updatedOrder);
    }

    // Validate allowed order status transitions
    private boolean isValidStatusTransition(
            Order.OrderStatus current,
            Order.OrderStatus next) {

        if (current == null || next == null) {
            return false;
        }

        return switch (current) {

            case PENDING ->
                    next == Order.OrderStatus.CONFIRMED
                            || next == Order.OrderStatus.CANCELLED;

            case CONFIRMED ->
                    next == Order.OrderStatus.PROCESSING
                            || next == Order.OrderStatus.CANCELLED;

            case PROCESSING ->
                    next == Order.OrderStatus.SHIPPED
                            || next == Order.OrderStatus.CANCELLED;

            case SHIPPED ->
                    next == Order.OrderStatus.DELIVERED;

            case DELIVERED, CANCELLED -> false;
        };
    }

    // Convert entity into response DTO
    private OrderResponse mapToResponse(Order order) {

        OrderResponse response = new OrderResponse();

        response.setId(order.getId());
        response.setOrderNumber(order.getOrderNumber());

        response.setUserId(order.getUser().getId());
        response.setCustomerName(order.getUser().getFullName());
        response.setCustomerMobile(order.getUser().getMobileNumber());

        response.setSubtotal(order.getSubtotal());
        response.setDeliveryCharge(order.getDeliveryCharge());
        response.setTotalAmount(order.getTotalAmount());

        response.setPaymentMethod(order.getPaymentMethod());
        response.setPaymentStatus(order.getPaymentStatus());
        response.setOrderStatus(order.getOrderStatus());

        response.setDeliveryAddress(order.getDeliveryAddress());
        response.setNotes(order.getNotes());

        response.setOrderDate(order.getOrderDate());
        response.setCreatedAt(order.getCreatedAt());

        List<OrderItemResponse> items = orderItemRepository
                .findByOrder_IdOrderByIdAsc(order.getId())
                .stream()
                .map(this::mapItemToResponse)
                .toList();

        response.setItems(items);

        return response;
    }

    private OrderItemResponse mapItemToResponse(OrderItem item) {

        return new OrderItemResponse(
                item.getId(),
                item.getProduct().getId(),
                item.getProductName(),
                item.getProductImageUrl(),
                item.getQuantity(),
                item.getUnitPrice(),
                item.getSubtotal()
        );
    }

    // Parse and validate payment method
    private Order.PaymentMethod parsePaymentMethod(String value) {

        if (value == null || value.isBlank()) {
            throw new IllegalArgumentException(
                    "Payment method is required");
        }

        try {
            Order.PaymentMethod paymentMethod =
                    Order.PaymentMethod.valueOf(
                            value.trim().toUpperCase(Locale.ROOT));

            if (paymentMethod != Order.PaymentMethod.COD) {
                throw new IllegalArgumentException(
                        "Currently, only Cash on Delivery (COD) is available");
            }

            return paymentMethod;

        } catch (IllegalArgumentException exception) {

            if (exception.getMessage() != null
                    && exception.getMessage().startsWith("Currently")) {
                throw exception;
            }

            throw new IllegalArgumentException(
                    "Payment method must be COD");
        }
    }

    private String generateOrderNumber() {

        return "ITH-" + UUID.randomUUID()
                .toString()
                .substring(0, 12)
                .toUpperCase(Locale.ROOT);
    }
}
