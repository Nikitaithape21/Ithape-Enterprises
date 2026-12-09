
package com.example.ithape_enterprises.repository;

import com.example.ithape_enterprises.entity.WishlistItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface WishlistItemRepository
        extends JpaRepository<WishlistItem, Long> {

    // Get all items belonging to a wishlist
    List<WishlistItem> findByWishlist_Id(Long wishlistId);

    // Find a product already present in a wishlist
    Optional<WishlistItem> findByWishlist_IdAndProduct_Id(
            Long wishlistId,
            Long productId);

    // Find an item only if it belongs to the specified wishlist
    Optional<WishlistItem> findByIdAndWishlist_Id(
            Long itemId,
            Long wishlistId);

    // Check whether a product already exists in a wishlist
    boolean existsByWishlist_IdAndProduct_Id(
            Long wishlistId,
            Long productId);

    // Delete all items from a wishlist
    void deleteByWishlist_Id(Long wishlistId);
}
