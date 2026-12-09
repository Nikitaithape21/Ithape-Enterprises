
package com.example.ithape_enterprises.controller;

import com.example.ithape_enterprises.dto.CartRequest;
import com.example.ithape_enterprises.dto.CartResponse;
import com.example.ithape_enterprises.service.CartService;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    // Get logged-in user's cart
    @GetMapping
    public ResponseEntity<CartResponse> getCart(
            Authentication authentication) {

        return ResponseEntity.ok(
                cartService.getCart(authentication.getName()));
    }

    // Add product to cart
    @PostMapping("/items")
    public ResponseEntity<CartResponse> addToCart(
            Authentication authentication,
            @Valid @RequestBody CartRequest request) {

        return ResponseEntity.ok(
                cartService.addToCart(
                        authentication.getName(), request));
    }

    // Update cart item quantity
    @PutMapping("/items/{itemId}")
    public ResponseEntity<CartResponse> updateCartItem(
            Authentication authentication,
            @PathVariable Long itemId,
            @RequestParam Integer quantity) {

        return ResponseEntity.ok(
                cartService.updateCartItem(
                        authentication.getName(),
                        itemId,
                        quantity));
    }

    // Remove one item from cart
    @DeleteMapping("/items/{itemId}")
    public ResponseEntity<CartResponse> removeCartItem(
            Authentication authentication,
            @PathVariable Long itemId) {

        return ResponseEntity.ok(
                cartService.removeCartItem(
                        authentication.getName(), itemId));
    }

    // Clear entire cart
    @DeleteMapping("/clear")
    public ResponseEntity<CartResponse> clearCart(
            Authentication authentication) {

        return ResponseEntity.ok(
                cartService.clearCart(authentication.getName()));
    }
}
