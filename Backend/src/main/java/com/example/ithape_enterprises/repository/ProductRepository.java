
package com.example.ithape_enterprises.repository;

import com.example.ithape_enterprises.entity.Product;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import java.util.List;
import java.util.Optional;

public interface ProductRepository extends
                JpaRepository<Product, Long>,
                JpaSpecificationExecutor<Product> {

        // Get all active and non-deleted products
        List<Product> findByDeletedFalseAndActiveTrueOrderByIdDesc();

        // Get all non-deleted products (admin)
        List<Product> findByDeletedFalseOrderByIdDesc();

        // Get product by ID (including inactive, for admin operations)
        Optional<Product> findByIdAndDeletedFalse(Long id);

        // Get product by ID (active products only, for public access)
        Optional<Product> findByIdAndDeletedFalseAndActiveTrue(Long id);

        // Get active product by slug
        Optional<Product> findBySlugAndDeletedFalseAndActiveTrue(String slug);

        // Get active products by category
        List<Product> findByCategory_IdAndDeletedFalseAndActiveTrueOrderByIdDesc(
                        Long categoryId);

        // Check SKU uniqueness
        boolean existsBySku(String sku);

        boolean existsBySkuAndIdNot(String sku, Long id);

        // Check slug uniqueness
        boolean existsBySlug(String slug);

        boolean existsBySlugAndIdNot(String slug, Long id);
}
