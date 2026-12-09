
package com.example.ithape_enterprises.dto;

import java.time.LocalDateTime;
import java.util.List;

public class WishlistResponse {

    private Long wishlistId;
    private Long userId;
    private List<WishlistItemResponse> items;
    private Integer totalItems;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public WishlistResponse(
            Long wishlistId,
            Long userId,
            List<WishlistItemResponse> items,
            Integer totalItems,
            LocalDateTime createdAt,
            LocalDateTime updatedAt) {
        this.wishlistId = wishlistId;
        this.userId = userId;
        this.items = items;
        this.totalItems = totalItems;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public Long getWishlistId() {
        return wishlistId;
    }

    public Long getUserId() {
        return userId;
    }

    public List<WishlistItemResponse> getItems() {
        return items;
    }

    public Integer getTotalItems() {
        return totalItems;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
}
