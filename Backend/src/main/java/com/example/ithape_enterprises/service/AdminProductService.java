
package com.example.ithape_enterprises.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.ithape_enterprises.dto.ProductRequest;
import com.example.ithape_enterprises.dto.ProductResponse;

@Service
@Transactional
public class AdminProductService {

    private final ProductService productService;

    public AdminProductService(ProductService productService) {
        this.productService = productService;
    }

    // CREATE PRODUCT
    public ProductResponse createProduct(ProductRequest request) {
        return productService.createProduct(request);
    }

    // GET ALL PRODUCTS
    @Transactional(readOnly = true)
    public List<ProductResponse> getAllProducts() {
        return productService.getAllProducts();
    }

    // GET LOW-STOCK PRODUCTS
    @Transactional(readOnly = true)
    public List<ProductResponse> getLowStockProducts(Integer threshold) {
        return productService.getLowStockProducts(threshold);
    }

    // UPDATE PRODUCT
    public ProductResponse updateProduct(
            Long id,
            ProductRequest request) {
        return productService.updateProduct(id, request);
    }

    // ACTIVATE OR DEACTIVATE PRODUCT
    public ProductResponse updateProductStatus(
            Long id,
            boolean active) {
        return productService.updateProductStatus(id, active);
    }

    // SOFT DELETE PRODUCT
    public void deleteProduct(Long id) {
        productService.deleteProduct(id);
    }
}
