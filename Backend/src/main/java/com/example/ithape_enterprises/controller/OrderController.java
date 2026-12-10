
package com.example.ithape_enterprises.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.ithape_enterprises.dto.OrderRequest;
import com.example.ithape_enterprises.dto.OrderResponse;
import com.example.ithape_enterprises.service.OrderService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    // Place a new order
    @PostMapping
    public ResponseEntity<OrderResponse> createOrder(
            @Valid @RequestBody OrderRequest request,
            Authentication authentication) {

        String mobileNumber = authentication.getName();

        OrderResponse response =
                orderService.createOrder(mobileNumber, request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // Get logged-in customer's orders
    @GetMapping("/my-orders")
    public ResponseEntity<List<OrderResponse>> getMyOrders(
            Authentication authentication) {

        String mobileNumber = authentication.getName();

        return ResponseEntity.ok(
                orderService.getMyOrders(mobileNumber)
        );
    }

    // Get a specific order belonging to the logged-in customer
    @GetMapping("/{orderId}")
    public ResponseEntity<OrderResponse> getMyOrderById(
            @PathVariable Long orderId,
            Authentication authentication) {

        String mobileNumber = authentication.getName();

        return ResponseEntity.ok(
                orderService.getMyOrderById(orderId, mobileNumber)
        );
    }
}
