
package com.example.ithape_enterprises.service;

import com.example.ithape_enterprises.dto.CategoryRequest;
import com.example.ithape_enterprises.dto.CategoryResponse;
import com.example.ithape_enterprises.entity.Category;
import com.example.ithape_enterprises.repository.CategoryRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Locale;

@Service
public class CategoryService {

    private final CategoryRepository categoryRepository;

    public CategoryService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    // Create category
    @Transactional
    public CategoryResponse createCategory(CategoryRequest request) {

        String slug = generateSlug(request.getSlug(), request.getName());

        if (categoryRepository.existsBySlug(slug)) {
            throw new IllegalArgumentException("Category slug already exists");
        }

        Category category = new Category();

        category.setName(request.getName().trim());
        category.setSlug(slug);
        category.setDescription(request.getDescription());
        category.setImageUrl(request.getImageUrl());
        category.setActive(request.getActive() == null || request.getActive());
        category.setFeatured(request.getFeatured() != null && request.getFeatured());

        Category savedCategory = categoryRepository.save(category);

        return convertToResponse(savedCategory);
    }

    // Get all active categories for storefront
    public List<CategoryResponse> getActiveCategories() {

        return categoryRepository
                .findByDeletedFalseAndActiveTrueOrderByIdAsc()
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Get all non-deleted categories for administration
    public List<CategoryResponse> getAllCategories() {

        return categoryRepository
                .findByDeletedFalseOrderByIdAsc()
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Get category by ID
    public CategoryResponse getCategoryById(Long id) {

        Category category = categoryRepository
                .findByIdAndDeletedFalse(id)
                .orElseThrow(() -> new IllegalArgumentException("Category not found"));

        return convertToResponse(category);
    }

    // Get active category by slug
    public CategoryResponse getCategoryBySlug(String slug) {

        Category category = categoryRepository
                .findBySlugAndDeletedFalseAndActiveTrue(slug)
                .orElseThrow(() -> new IllegalArgumentException("Category not found"));

        return convertToResponse(category);
    }

    // Update category
    @Transactional
    public CategoryResponse updateCategory(Long id, CategoryRequest request) {

        Category category = categoryRepository
                .findByIdAndDeletedFalse(id)
                .orElseThrow(() -> new IllegalArgumentException("Category not found"));

        String slug = generateSlug(request.getSlug(), request.getName());

        if (categoryRepository.existsBySlugAndIdNot(slug, id)) {
            throw new IllegalArgumentException("Category slug already exists");
        }

        category.setName(request.getName().trim());
        category.setSlug(slug);
        category.setDescription(request.getDescription());
        category.setImageUrl(request.getImageUrl());

        if (request.getActive() != null) {
            category.setActive(request.getActive());
        }

        if (request.getFeatured() != null) {
            category.setFeatured(request.getFeatured());
        }

        Category updatedCategory = categoryRepository.save(category);

        return convertToResponse(updatedCategory);
    }

    // Activate or deactivate category
    @Transactional
    public CategoryResponse updateCategoryStatus(Long id, boolean active) {

        Category category = categoryRepository
                .findByIdAndDeletedFalse(id)
                .orElseThrow(() -> new IllegalArgumentException("Category not found"));

        category.setActive(active);

        return convertToResponse(categoryRepository.save(category));
    }

    // Soft delete category
    @Transactional
    public void deleteCategory(Long id) {

        Category category = categoryRepository
                .findByIdAndDeletedFalse(id)
                .orElseThrow(() -> new IllegalArgumentException("Category not found"));

        category.setDeleted(true);
        category.setActive(false);
        category.setFeatured(false);

        categoryRepository.save(category);
    }

    // Generate URL-friendly slug
    private String generateSlug(String requestedSlug, String name) {

        String source = (requestedSlug != null && !requestedSlug.isBlank())
                ? requestedSlug
                : name;

        String slug = source.trim()
                .toLowerCase(Locale.ROOT)
                .replaceAll("[^a-z0-9]+", "-")
                .replaceAll("(^-|-$)", "");

        if (slug.isBlank()) {
            throw new IllegalArgumentException("Valid category slug is required");
        }

        return slug;
    }

    // Convert entity to response DTO
    private CategoryResponse convertToResponse(Category category) {

        return new CategoryResponse(
                category.getId(),
                category.getName(),
                category.getSlug(),
                category.getDescription(),
                category.getImageUrl(),
                category.isActive(),
                category.isFeatured(),
                category.getCreatedAt(),
                category.getUpdatedAt());
    }
}
