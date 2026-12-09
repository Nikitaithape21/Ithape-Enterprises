
package com.example.ithape_enterprises.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class WishlistItemResponse {

    private Long id;
    private Long productId;
    private String productName;
    private String productSlug;
    private String sku;
    private String imageUrl;
    private BigDecimal price;
    private BigDecimal mrp;
    private Integer stockQuantity;
    private Boolean active;
    private LocalDateTime addedAt;

    public WishlistItemResponse(
            Long id,
            Long productId,
            String productName,
            String productSlug,
            String sku,
            String imageUrl,
            BigDecimal price,
            BigDecimal mrp,
            Integer stockQuantity,
            Boolean active,
            LocalDateTime addedAt) {
        this.id = id;
        this.productId = productId;
        this.productName = productName;
        this.productSlug = productSlug;
        this.sku = sku;
        this.imageUrl = imageUrl;
        this.price = price;
        this.mrp = mrp;
        this.stockQuantity = stockQuantity;
        this.active = active;
        this.addedAt = addedAt;
    }

    public Long getId() {
        return id;
    }

    public Long getProductId() {
        return productId;
    }

    public String getProductName() {
        return productName;
    }

    public String getProductSlug() {
        return productSlug;
    }

    public String getSku() {
        return sku;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public BigDecimal getMrp() {
        return mrp;
    }

    public Integer getStockQuantity() {
        return stockQuantity;
    }

    public Boolean getActive() {
        return active;
    }

    public LocalDateTime getAddedAt() {
        return addedAt;
    }
}
