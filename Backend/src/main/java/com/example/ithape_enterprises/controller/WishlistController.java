
package com.example.ithape_enterprises.controller;

import com.example.ithape_enterprises.dto.WishlistResponse;
import com.example.ithape_enterprises.service.WishlistService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/wishlist")
public class WishlistController {

    private final WishlistService wishlistService;

    public WishlistController(WishlistService wishlistService) {
        this.wishlistService = wishlistService;
    }

    // GET: Get logged-in user's wishlist
    @GetMapping
    public ResponseEntity<WishlistResponse> getWishlist(
            Authentication authentication) {
        return ResponseEntity.ok(
                wishlistService.getWishlist(authentication.getName()));
    }

    // POST: Add product to wishlist
    @PostMapping("/items/{productId}")
    public ResponseEntity<WishlistResponse> addProduct(
            @PathVariable Long productId,
            Authentication authentication) {
        return ResponseEntity.ok(
                wishlistService.addProduct(
                        authentication.getName(),
                        productId));
    }

    // DELETE: Remove one wishlist item
    @DeleteMapping("/items/{itemId}")
    public ResponseEntity<WishlistResponse> removeProduct(
            @PathVariable Long itemId,
            Authentication authentication) {
        return ResponseEntity.ok(
                wishlistService.removeProduct(
                        authentication.getName(),
                        itemId));
    }

    // DELETE: Clear complete wishlist
    @DeleteMapping("/clear")
    public ResponseEntity<WishlistResponse> clearWishlist(
            Authentication authentication) {
        return ResponseEntity.ok(
                wishlistService.clearWishlist(authentication.getName()));
    }
}
