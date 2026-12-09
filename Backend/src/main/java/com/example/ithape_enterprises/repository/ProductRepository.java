
package com.example.ithape_enterprises.repository;

import com.example.ithape_enterprises.entity.Product;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import java.util.List;
import java.util.Optional;

public interface ProductRepository extends
        JpaRepository<Product, Long>,
        JpaSpecificationExecutor<Product> {

    List<Product> findByDeletedFalseAndActiveTrueOrderByIdDesc();

    List<Product> findByDeletedFalseOrderByIdDesc();

    Optional<Product> findByIdAndDeletedFalse(Long id);

    Optional<Product> findBySlugAndDeletedFalseAndActiveTrue(String slug);

    List<Product> findByCategory_IdAndDeletedFalseAndActiveTrueOrderByIdDesc(
            Long categoryId);

    boolean existsBySku(String sku);

    boolean existsBySkuAndIdNot(String sku, Long id);

    boolean existsBySlug(String slug);

    boolean existsBySlugAndIdNot(String slug, Long id);
}
