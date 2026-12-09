
package com.example.ithape_enterprises.repository;

import com.example.ithape_enterprises.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CategoryRepository extends JpaRepository<Category, Long> {

    List<Category> findByDeletedFalseAndActiveTrueOrderByIdAsc();

    List<Category> findByDeletedFalseOrderByIdAsc();

    Optional<Category> findByIdAndDeletedFalse(Long id);

    Optional<Category> findBySlugAndDeletedFalseAndActiveTrue(String slug);

    boolean existsBySlug(String slug);

    boolean existsBySlugAndIdNot(String slug, Long id);
}
