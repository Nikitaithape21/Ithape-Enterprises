
package com.example.ithape_enterprises.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.ithape_enterprises.entity.Category;

public interface CategoryRepository extends JpaRepository<Category, Long> {

    // Get all active categories - Public
    List<Category> findByDeletedFalseAndActiveTrueOrderByIdAsc();

    // Get all non-deleted categories - Admin
    List<Category> findByDeletedFalseOrderByIdAsc();

    // Find category by ID (including inactive)
    Optional<Category> findByIdAndDeletedFalse(Long id);

    // Find active category by ID - Public
    Optional<Category> findByIdAndDeletedFalseAndActiveTrue(Long id);

    // Find active category by slug
    Optional<Category> findBySlugAndDeletedFalseAndActiveTrue(String slug);

    // Count active and non-deleted categories for admin dashboard
    long countByDeletedFalseAndActiveTrue();

    // Check slug uniqueness
    boolean existsBySlug(String slug);

    // Check slug uniqueness excluding current category
    boolean existsBySlugAndIdNot(String slug, Long id);
}
