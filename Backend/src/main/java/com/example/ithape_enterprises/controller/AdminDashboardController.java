
package com.example.ithape_enterprises.controller;

import java.math.BigDecimal;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.ithape_enterprises.dto.OrderResponse;
import com.example.ithape_enterprises.dto.ProductResponse;
import com.example.ithape_enterprises.entity.Order.OrderStatus;
import com.example.ithape_enterprises.entity.Order.PaymentStatus;
import com.example.ithape_enterprises.repository.CategoryRepository;
import com.example.ithape_enterprises.repository.OrderRepository;
import com.example.ithape_enterprises.repository.ProductRepository;
import com.example.ithape_enterprises.repository.UserRepository;
import com.example.ithape_enterprises.service.OrderService;
import com.example.ithape_enterprises.service.ProductService;

import jakarta.validation.constraints.Min;

@RestController
@RequestMapping("/api/admin/dashboard")
@Validated
public class AdminDashboardController {

    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final OrderRepository orderRepository;
    private final OrderService orderService;
    private final ProductService productService;

    public AdminDashboardController(
            UserRepository userRepository,
            ProductRepository productRepository,
            CategoryRepository categoryRepository,
            OrderRepository orderRepository,
            OrderService orderService,
            ProductService productService) {

        this.userRepository = userRepository;
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
        this.orderRepository = orderRepository;
        this.orderService = orderService;
        this.productService = productService;
    }

    // DASHBOARD SUMMARY
    @GetMapping("/summary")
    public ResponseEntity<Map<String, Object>> getDashboardSummary() {

        Map<String, Object> summary = new LinkedHashMap<>();

        summary.put("totalCustomers",
                userRepository.countActiveCustomers());

        summary.put("totalProducts",
                productRepository.countByDeletedFalseAndActiveTrue());

        summary.put("totalCategories",
                categoryRepository.countByDeletedFalseAndActiveTrue());

        summary.put("totalOrders",
                orderRepository.countByDeletedFalse());

        summary.put("pendingOrders",
                orderRepository.countByOrderStatusAndDeletedFalse(
                        OrderStatus.PENDING));

        BigDecimal totalRevenue =
                orderRepository.calculateRevenue(PaymentStatus.PAID);

        summary.put("totalRevenue",
                totalRevenue != null ? totalRevenue : BigDecimal.ZERO);

        return ResponseEntity.ok(summary);
    }

    // RECENT ORDERS
    @GetMapping("/recent-orders")
    public ResponseEntity<List<OrderResponse>> getRecentOrders() {

        List<OrderResponse> orders = orderService.getRecentOrders();

        return ResponseEntity.ok(orders);
    }

    // LOW-STOCK PRODUCTS
    @GetMapping("/low-stock")
    public ResponseEntity<List<ProductResponse>> getLowStockProducts(
            @RequestParam(defaultValue = "5")
            @Min(value = 0, message = "Threshold cannot be negative")
            Integer threshold) {

        List<ProductResponse> products =
                productService.getLowStockProducts(threshold);

        return ResponseEntity.ok(products);
    }
}
