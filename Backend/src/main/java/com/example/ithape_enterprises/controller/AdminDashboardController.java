
package com.example.ithape_enterprises.controller;

import com.example.ithape_enterprises.repository.UserRepository;
import com.example.ithape_enterprises.repository.ProductRepository;
import com.example.ithape_enterprises.repository.CategoryRepository;
import com.example.ithape_enterprises.repository.OrderRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.LinkedHashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/dashboard")
@PreAuthorize("hasRole('ADMIN')")
public class AdminDashboardController {

    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final OrderRepository orderRepository;

    public AdminDashboardController(
            UserRepository userRepository,
            ProductRepository productRepository,
            CategoryRepository categoryRepository,
            OrderRepository orderRepository) {

        this.userRepository = userRepository;
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
        this.orderRepository = orderRepository;
    }

    @GetMapping("/summary")
    public ResponseEntity<Map<String, Long>> getDashboardSummary() {

        Map<String, Long> summary = new LinkedHashMap<>();

        summary.put("totalUsers", userRepository.count());
        summary.put("totalProducts", productRepository.count());
        summary.put("totalCategories", categoryRepository.count());
        summary.put("totalOrders", orderRepository.count());

        return ResponseEntity.ok(summary);
    }
}
