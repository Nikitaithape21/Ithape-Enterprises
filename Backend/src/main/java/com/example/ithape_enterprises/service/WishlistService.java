
package com.example.ithape_enterprises.service;

import com.example.ithape_enterprises.dto.WishlistItemResponse;
import com.example.ithape_enterprises.dto.WishlistResponse;
import com.example.ithape_enterprises.entity.Product;
import com.example.ithape_enterprises.entity.User;
import com.example.ithape_enterprises.entity.Wishlist;
import com.example.ithape_enterprises.entity.WishlistItem;
import com.example.ithape_enterprises.repository.ProductRepository;
import com.example.ithape_enterprises.repository.UserRepository;
import com.example.ithape_enterprises.repository.WishlistItemRepository;
import com.example.ithape_enterprises.repository.WishlistRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@Transactional
public class WishlistService {

    private final WishlistRepository wishlistRepository;
    private final WishlistItemRepository wishlistItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public WishlistService(
            WishlistRepository wishlistRepository,
            WishlistItemRepository wishlistItemRepository,
            ProductRepository productRepository,
            UserRepository userRepository) {
        this.wishlistRepository = wishlistRepository;
        this.wishlistItemRepository = wishlistItemRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    // Get logged-in user
    private User getUser(String mobileNumber) {
        return userRepository.findByMobileNumber(mobileNumber)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found"));
    }

    // Get existing wishlist or create a new one
    private Wishlist getOrCreateWishlist(User user) {

        return wishlistRepository.findByUser_Id(user.getId())
                .orElseGet(() -> {
                    Wishlist wishlist = new Wishlist();
                    wishlist.setUser(user);
                    return wishlistRepository.save(wishlist);
                });
    }

    // Get user's wishlist
    @Transactional(readOnly = true)
    public WishlistResponse getWishlist(String mobileNumber) {

        User user = getUser(mobileNumber);

        Wishlist wishlist = wishlistRepository
                .findByUser_Id(user.getId())
                .orElseGet(() -> {
                    Wishlist newWishlist = new Wishlist();
                    newWishlist.setUser(user);
                    return wishlistRepository.save(newWishlist);
                });

        return mapToResponse(wishlist);
    }

    // Add product to wishlist
    public WishlistResponse addProduct(
            String mobileNumber,
            Long productId) {

        User user = getUser(mobileNumber);
        Wishlist wishlist = getOrCreateWishlist(user);

        Product product = productRepository
                .findByIdAndDeletedFalse(productId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Product not found"));

        if (!product.isActive()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "This product is currently unavailable");
        }

        boolean alreadyExists = wishlistItemRepository
                .existsByWishlist_IdAndProduct_Id(
                        wishlist.getId(),
                        productId);

        if (!alreadyExists) {
            WishlistItem item = new WishlistItem();
            item.setWishlist(wishlist);
            item.setProduct(product);

            wishlist.addItem(item);
            wishlistRepository.save(wishlist);
        }

        return mapToResponse(wishlist);
    }

    // Remove one product from wishlist
    public WishlistResponse removeProduct(
            String mobileNumber,
            Long itemId) {

        User user = getUser(mobileNumber);
        Wishlist wishlist = getOrCreateWishlist(user);

        WishlistItem item = wishlistItemRepository
                .findByIdAndWishlist_Id(itemId, wishlist.getId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Wishlist item not found"));

        wishlist.removeItem(item);

        wishlistRepository.save(wishlist);

        return mapToResponse(wishlist);
    }

    // Clear complete wishlist
    public WishlistResponse clearWishlist(String mobileNumber) {

        User user = getUser(mobileNumber);
        Wishlist wishlist = getOrCreateWishlist(user);

        wishlist.getItems().clear();

        wishlistRepository.save(wishlist);

        return mapToResponse(wishlist);
    }

    // Convert wishlist entity into response DTO
    private WishlistResponse mapToResponse(Wishlist wishlist) {

        List<WishlistItemResponse> items = wishlist.getItems()
                .stream()
                .map(this::mapToItemResponse)
                .toList();

        return new WishlistResponse(
                wishlist.getId(),
                wishlist.getUser().getId(),
                items,
                items.size(),
                wishlist.getCreatedAt(),
                wishlist.getUpdatedAt());
    }

    // Convert wishlist item into response DTO
    private WishlistItemResponse mapToItemResponse(WishlistItem item) {

        Product product = item.getProduct();

        return new WishlistItemResponse(
                item.getId(),
                product.getId(),
                product.getName(),
                product.getSlug(),
                product.getSku(),
                product.getImageUrl(),
                product.getPrice(),
                product.getMrp(),
                product.getStockQuantity(),
                product.isActive(),
                item.getAddedAt());
    }
}
