
package com.example.ithape_enterprises.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.ithape_enterprises.entity.Product;

import jakarta.persistence.LockModeType;

@Repository
public interface ProductRepository
        extends JpaRepository<Product, Long>,
        JpaSpecificationExecutor<Product> {

    // Get all active products
    List<Product> findByDeletedFalseAndActiveTrueOrderByIdDesc();

    // Get all non-deleted products (admin)
    List<Product> findByDeletedFalseOrderByIdDesc();

    // Find product by ID, excluding deleted products
    Optional<Product> findByIdAndDeletedFalse(Long id);

    // Find active product by ID
    Optional<Product> findByIdAndDeletedFalseAndActiveTrue(Long id);

    // Find active product by slug
    Optional<Product> findBySlugAndDeletedFalseAndActiveTrue(String slug);

    // Find active product by SKU
    Optional<Product> findBySkuAndDeletedFalseAndActiveTrue(String sku);

    // Get active products by category
    List<Product> findByCategory_IdAndDeletedFalseAndActiveTrueOrderByIdDesc(
            Long categoryId);

    // Count active products
    long countByDeletedFalseAndActiveTrue();

    // Check duplicate SKU
    boolean existsBySku(String sku);

    boolean existsBySkuAndIdNot(String sku, Long id);

    // Check duplicate slug
    boolean existsBySlug(String slug);

    boolean existsBySlugAndIdNot(String slug, Long id);

    // Get active low-stock products
    List<Product>
    findByDeletedFalseAndActiveTrueAndStockQuantityLessThanEqualOrderByStockQuantityAsc(
            Integer threshold);

    // Lock active product during order processing
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("""
            SELECT p
            FROM Product p
            WHERE p.id = :productId
              AND p.deleted = false
              AND p.active = true
            """)
    Optional<Product> findActiveProductForUpdate(
            @Param("productId") Long productId);

    // Lock non-deleted product during inventory updates
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("""
            SELECT p
            FROM Product p
            WHERE p.id = :productId
              AND p.deleted = false
            """)
    Optional<Product> findProductForInventoryUpdate(
            @Param("productId") Long productId);
}
