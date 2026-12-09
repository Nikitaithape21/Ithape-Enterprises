
package com.example.ithape_enterprises.service;

import com.example.ithape_enterprises.dto.CartItemResponse;
import com.example.ithape_enterprises.dto.CartRequest;
import com.example.ithape_enterprises.dto.CartResponse;
import com.example.ithape_enterprises.entity.Cart;
import com.example.ithape_enterprises.entity.CartItem;
import com.example.ithape_enterprises.entity.Product;
import com.example.ithape_enterprises.entity.User;
import com.example.ithape_enterprises.repository.CartItemRepository;
import com.example.ithape_enterprises.repository.CartRepository;
import com.example.ithape_enterprises.repository.ProductRepository;
import com.example.ithape_enterprises.repository.UserRepository;

import jakarta.transaction.Transactional;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.util.List;

@Service
public class CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public CartService(
            CartRepository cartRepository,
            CartItemRepository cartItemRepository,
            ProductRepository productRepository,
            UserRepository userRepository) {

        this.cartRepository = cartRepository;
        this.cartItemRepository = cartItemRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    // Get logged-in user
    private User getLoggedInUser(String mobileNumber) {

        return userRepository.findByMobileNumber(mobileNumber)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found"));
    }

    // Get existing cart or create a new cart
    private Cart getOrCreateCart(User user) {

        return cartRepository.findByUser_Id(user.getId())
                .orElseGet(() -> {
                    Cart cart = new Cart();
                    cart.setUser(user);
                    return cartRepository.save(cart);
                });
    }

    // Get cart
    @Transactional
    public CartResponse getCart(String mobileNumber) {

        User user = getLoggedInUser(mobileNumber);
        Cart cart = getOrCreateCart(user);

        return mapToCartResponse(cart);
    }

    // Add product to cart
    @Transactional
    public CartResponse addToCart(
            String mobileNumber,
            CartRequest request) {

        User user = getLoggedInUser(mobileNumber);
        Cart cart = getOrCreateCart(user);

        Product product = getAvailableProduct(request.getProductId());

        CartItem cartItem = cartItemRepository
                .findByCart_IdAndProduct_Id(
                        cart.getId(),
                        product.getId())
                .orElse(null);

        int existingQuantity = cartItem == null ? 0 : cartItem.getQuantity();

        int newQuantity = existingQuantity + request.getQuantity();

        validateStock(product, newQuantity);

        if (cartItem == null) {

            cartItem = new CartItem();
            cartItem.setCart(cart);
            cartItem.setProduct(product);
            cartItem.setQuantity(newQuantity);
            cartItem.setUnitPrice(product.getPrice());

            cart.getItems().add(cartItem);

        } else {
            cartItem.setQuantity(newQuantity);
        }

        cartItemRepository.save(cartItem);
        cartRepository.save(cart);

        return mapToCartResponse(cart);
    }

    // Update cart item quantity
    @Transactional
    public CartResponse updateCartItem(
            String mobileNumber,
            Long itemId,
            Integer quantity) {

        User user = getLoggedInUser(mobileNumber);
        Cart cart = getOrCreateCart(user);

        CartItem cartItem = cartItemRepository
                .findByIdAndCart_Id(itemId, cart.getId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Cart item not found"));

        validateStock(cartItem.getProduct(), quantity);

        cartItem.setQuantity(quantity);

        cartItemRepository.save(cartItem);

        return mapToCartResponse(cart);
    }

    // Remove one item from cart
    @Transactional
    public CartResponse removeCartItem(
            String mobileNumber,
            Long itemId) {

        User user = getLoggedInUser(mobileNumber);
        Cart cart = getOrCreateCart(user);

        CartItem cartItem = cartItemRepository
                .findByIdAndCart_Id(itemId, cart.getId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Cart item not found"));

        cart.getItems().remove(cartItem);
        cartItemRepository.delete(cartItem);

        return mapToCartResponse(cart);
    }

    // Clear entire cart
    @Transactional
    public CartResponse clearCart(String mobileNumber) {

        User user = getLoggedInUser(mobileNumber);
        Cart cart = getOrCreateCart(user);

        cart.getItems().clear();
        cartItemRepository.deleteByCart_Id(cart.getId());

        return mapToCartResponse(cart);
    }

    // Get active and non-deleted product
    private Product getAvailableProduct(Long productId) {

        Product product = productRepository
                .findByIdAndDeletedFalse(productId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Product not found"));

        if (!product.isActive()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Product is not available");
        }

        if (product.getStockQuantity() == null
                || product.getStockQuantity() <= 0) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Product is out of stock");
        }

        return product;
    }

    // Validate requested quantity against stock
    private void validateStock(Product product, Integer quantity) {

        if (quantity == null || quantity < 1) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Quantity must be at least 1");
        }

        if (product.getStockQuantity() == null
                || quantity > product.getStockQuantity()) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Requested quantity exceeds available stock");
        }
    }

    // Convert cart entity to response DTO
    private CartResponse mapToCartResponse(Cart cart) {

        List<CartItemResponse> items = cart.getItems()
                .stream()
                .map(this::mapToCartItemResponse)
                .toList();

        int totalItems = items.stream()
                .mapToInt(CartItemResponse::getQuantity)
                .sum();

        BigDecimal totalAmount = items.stream()
                .map(CartItemResponse::getSubtotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        return new CartResponse(
                cart.getId(),
                cart.getUser().getId(),
                items,
                totalItems,
                totalAmount,
                cart.getCreatedAt(),
                cart.getUpdatedAt());
    }

    // Convert individual cart item
    private CartItemResponse mapToCartItemResponse(CartItem item) {

        Product product = item.getProduct();

        BigDecimal subtotal = item.getUnitPrice()
                .multiply(BigDecimal.valueOf(item.getQuantity()));

        return new CartItemResponse(
                item.getId(),
                product.getId(),
                product.getName(),
                product.getSlug(),
                product.getSku(),
                product.getImageUrl(),
                item.getUnitPrice(),
                item.getQuantity(),
                subtotal,
                product.getStockQuantity());
    }
}
