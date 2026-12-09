
package com.example.ithape_enterprises.service;

import com.example.ithape_enterprises.dto.ProductRequest;
import com.example.ithape_enterprises.dto.ProductResponse;
import com.example.ithape_enterprises.entity.Category;
import com.example.ithape_enterprises.entity.Product;
import com.example.ithape_enterprises.repository.CategoryRepository;
import com.example.ithape_enterprises.repository.ProductRepository;

import jakarta.persistence.criteria.Predicate;
import jakarta.transaction.Transactional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Set;

@Service
public class ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    private static final Set<String> ALLOWED_SORT_FIELDS = Set.of("name", "price", "createdAt");

    public ProductService(
            ProductRepository productRepository,
            CategoryRepository categoryRepository) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
    }

    // Create product
    @Transactional
    public ProductResponse createProduct(ProductRequest request) {

        String sku = normalizeSku(request.getSku());
        String slug = generateSlug(request.getSlug(), request.getName());

        if (productRepository.existsBySku(sku)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT, "SKU already exists");
        }

        if (productRepository.existsBySlug(slug)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT, "Product slug already exists");
        }

        Category category = getActiveCategory(request.getCategoryId());
        validatePrice(request);

        Product product = new Product();

        product.setName(request.getName().trim());
        product.setSlug(slug);
        product.setDescription(request.getDescription());
        product.setSku(sku);
        product.setPrice(request.getPrice());
        product.setMrp(request.getMrp());
        product.setStockQuantity(request.getStockQuantity());
        product.setImageUrl(request.getImageUrl());
        product.setCategory(category);
        product.setActive(
                request.getActive() == null || request.getActive());
        product.setFeatured(
                request.getFeatured() != null && request.getFeatured());

        return mapToResponse(productRepository.save(product));
    }

    // Get all active products
    @Transactional
    public List<ProductResponse> getActiveProducts() {
        return productRepository
                .findByDeletedFalseAndActiveTrueOrderByIdDesc()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // Get all products for administration
    @Transactional
    public List<ProductResponse> getAllProducts() {
        return productRepository
                .findByDeletedFalseOrderByIdDesc()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // Get product by ID
    @Transactional
    public ProductResponse getProductById(Long id) {
        return mapToResponse(findProduct(id));
    }

    // Get active product by slug
    @Transactional
    public ProductResponse getProductBySlug(String slug) {

        Product product = productRepository
                .findBySlugAndDeletedFalseAndActiveTrue(slug)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Product not found"));

        return mapToResponse(product);
    }

    // Get active products by category
    @Transactional
    public List<ProductResponse> getProductsByCategory(Long categoryId) {

        getActiveCategory(categoryId);

        return productRepository
                .findByCategory_IdAndDeletedFalseAndActiveTrueOrderByIdDesc(
                        categoryId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // Search and filter products with pagination
    @Transactional
    public Page<ProductResponse> searchProducts(
            String keyword,
            Long categoryId,
            BigDecimal minPrice,
            BigDecimal maxPrice,
            Boolean featured,
            int page,
            int size,
            String sortBy,
            String sortDir) {

        if (minPrice != null && minPrice.signum() < 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Minimum price cannot be negative");
        }

        if (maxPrice != null && maxPrice.signum() < 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Maximum price cannot be negative");
        }

        if (minPrice != null && maxPrice != null
                && minPrice.compareTo(maxPrice) > 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Minimum price cannot exceed maximum price");
        }

        if (categoryId != null) {
            getActiveCategory(categoryId);
        }

        if (page < 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Page cannot be negative");
        }

        if (size < 1 || size > 100) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Page size must be between 1 and 100");
        }

        String field = (sortBy == null || sortBy.isBlank())
                ? "createdAt"
                : sortBy;

        if (!ALLOWED_SORT_FIELDS.contains(field)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid sort field. Use name, price, or createdAt");
        }

        Sort.Direction direction = "asc".equalsIgnoreCase(sortDir)
                ? Sort.Direction.ASC
                : Sort.Direction.DESC;

        Pageable pageable = PageRequest.of(
                page, size, Sort.by(direction, field));

        Specification<Product> specification = (root, query, criteriaBuilder) -> {

            List<Predicate> predicates = new ArrayList<>();

            predicates.add(
                    criteriaBuilder.isFalse(root.get("deleted")));

            predicates.add(
                    criteriaBuilder.isTrue(root.get("active")));

            if (keyword != null && !keyword.isBlank()) {

                String searchText = "%"
                        + keyword.trim().toLowerCase(Locale.ROOT)
                        + "%";

                Predicate nameMatch = criteriaBuilder.like(
                        criteriaBuilder.lower(root.get("name")),
                        searchText);

                Predicate descriptionMatch = criteriaBuilder.like(
                        criteriaBuilder.lower(root.get("description")),
                        searchText);

                Predicate skuMatch = criteriaBuilder.like(
                        criteriaBuilder.lower(root.get("sku")),
                        searchText);

                predicates.add(criteriaBuilder.or(
                        nameMatch,
                        descriptionMatch,
                        skuMatch));
            }

            if (categoryId != null) {
                predicates.add(criteriaBuilder.equal(
                        root.get("category").get("id"),
                        categoryId));
            }

            if (minPrice != null) {
                predicates.add(criteriaBuilder.greaterThanOrEqualTo(
                        root.get("price"), minPrice));
            }

            if (maxPrice != null) {
                predicates.add(criteriaBuilder.lessThanOrEqualTo(
                        root.get("price"), maxPrice));
            }

            if (featured != null) {
                predicates.add(criteriaBuilder.equal(
                        root.get("featured"), featured));
            }

            return criteriaBuilder.and(
                    predicates.toArray(new Predicate[0]));
        };

        return productRepository
                .findAll(specification, pageable)
                .map(this::mapToResponse);
    }

    // Update product
    @Transactional
    public ProductResponse updateProduct(
            Long id, ProductRequest request) {

        Product product = findProduct(id);

        String sku = normalizeSku(request.getSku());
        String slug = generateSlug(request.getSlug(), request.getName());

        if (productRepository.existsBySkuAndIdNot(sku, id)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT, "SKU already exists");
        }

        if (productRepository.existsBySlugAndIdNot(slug, id)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT, "Product slug already exists");
        }

        Category category = getActiveCategory(request.getCategoryId());
        validatePrice(request);

        product.setName(request.getName().trim());
        product.setSlug(slug);
        product.setDescription(request.getDescription());
        product.setSku(sku);
        product.setPrice(request.getPrice());
        product.setMrp(request.getMrp());
        product.setStockQuantity(request.getStockQuantity());
        product.setImageUrl(request.getImageUrl());
        product.setCategory(category);

        if (request.getActive() != null) {
            product.setActive(request.getActive());
        }

        if (request.getFeatured() != null) {
            product.setFeatured(request.getFeatured());
        }

        return mapToResponse(productRepository.save(product));
    }

    // Activate or deactivate product
    @Transactional
    public ProductResponse updateProductStatus(
            Long id, boolean active) {

        Product product = findProduct(id);
        product.setActive(active);

        return mapToResponse(productRepository.save(product));
    }

    // Soft delete product
    @Transactional
    public void deleteProduct(Long id) {

        Product product = findProduct(id);
        product.setDeleted(true);
        product.setActive(false);

        productRepository.save(product);
    }

    private Product findProduct(Long id) {
        return productRepository.findByIdAndDeletedFalse(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Product not found"));
    }

    private Category getActiveCategory(Long categoryId) {

        Category category = categoryRepository
                .findByIdAndDeletedFalse(categoryId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Category not found"));

        if (!category.isActive()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Cannot use an inactive category");
        }

        return category;
    }

    private void validatePrice(ProductRequest request) {

        if (request.getPrice().compareTo(request.getMrp()) > 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Selling price cannot be greater than MRP");
        }
    }

    private String normalizeSku(String sku) {
        return sku.trim().toUpperCase(Locale.ROOT);
    }

    private String generateSlug(String requestedSlug, String name) {

        String value = (requestedSlug == null || requestedSlug.isBlank())
                ? name
                : requestedSlug;

        return value.trim()
                .toLowerCase(Locale.ROOT)
                .replaceAll("[^a-z0-9]+", "-")
                .replaceAll("(^-|-$)", "");
    }

    private ProductResponse mapToResponse(Product product) {

        Category category = product.getCategory();

        return new ProductResponse(
                product.getId(),
                product.getName(),
                product.getSlug(),
                product.getDescription(),
                product.getSku(),
                product.getPrice(),
                product.getMrp(),
                product.getStockQuantity(),
                product.getImageUrl(),
                category.getId(),
                category.getName(),
                category.getSlug(),
                product.isActive(),
                product.isFeatured(),
                product.getCreatedAt(),
                product.getUpdatedAt());
    }
}
