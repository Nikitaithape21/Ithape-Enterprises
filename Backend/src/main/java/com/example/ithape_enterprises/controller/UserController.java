
package com.example.ithape_enterprises.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.ithape_enterprises.dto.OrderResponse;
import com.example.ithape_enterprises.dto.UserResponse;
import com.example.ithape_enterprises.service.OrderService;
import com.example.ithape_enterprises.service.UserService;

@RestController
@RequestMapping("/api/admin/customers")
public class UserController {

    private final UserService userService;
    private final OrderService orderService;

    public UserController(
            UserService userService,
            OrderService orderService) {

        this.userService = userService;
        this.orderService = orderService;
    }

    // Get all active customers
    @GetMapping
    public ResponseEntity<List<UserResponse>> getAllCustomers() {

        return ResponseEntity.ok(userService.getAllCustomers());
    }

    // Search customers by name or mobile number
    @GetMapping("/search")
    public ResponseEntity<List<UserResponse>> searchCustomers(
            @RequestParam(required = false) String keyword) {

        return ResponseEntity.ok(
                userService.searchCustomers(keyword));
    }

    // Get customer details by ID
    @GetMapping("/{customerId}")
    public ResponseEntity<UserResponse> getCustomerById(
            @PathVariable Long customerId) {

        return ResponseEntity.ok(
                userService.getCustomerById(customerId));
    }

    // Get all orders belonging to a specific customer
    @GetMapping("/{customerId}/orders")
    public ResponseEntity<List<OrderResponse>> getCustomerOrderHistory(
            @PathVariable Long customerId) {

        return ResponseEntity.ok(
                orderService.getCustomerOrderHistory(customerId));
    }

    // Activate or deactivate a customer
    @PatchMapping("/{customerId}/status")
    public ResponseEntity<UserResponse> updateCustomerStatus(
            @PathVariable Long customerId,
            @RequestParam boolean active) {

        return ResponseEntity.ok(
                userService.updateCustomerStatus(customerId, active));
    }
}
