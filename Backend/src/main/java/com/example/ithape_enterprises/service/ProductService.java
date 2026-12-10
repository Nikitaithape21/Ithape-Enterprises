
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

        // CREATE PRODUCT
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

        // GET ALL ACTIVE PRODUCTS - PUBLIC
        @Transactional
        public List<ProductResponse> getActiveProducts() {

                return productRepository
                                .findByDeletedFalseAndActiveTrueOrderByIdDesc()
                                .stream()
                                .map(this::mapToResponse)
                                .toList();
        }

        // GET ALL PRODUCTS - ADMIN
        @Transactional
        public List<ProductResponse> getAllProducts() {

                return productRepository
                                .findByDeletedFalseOrderByIdDesc()
                                .stream()
                                .map(this::mapToResponse)
                                .toList();
        }

        // GET PRODUCT BY ID - PUBLIC
        @Transactional
        public ProductResponse getProductById(Long id) {

                Product product = findActiveProduct(id);

                return mapToResponse(product);
        }

        // GET PRODUCT BY SLUG - PUBLIC
        @Transactional
        public ProductResponse getProductBySlug(String slug) {

                Product product = productRepository
                                .findBySlugAndDeletedFalseAndActiveTrue(slug)
                                .orElseThrow(() -> new ResponseStatusException(
                                                HttpStatus.NOT_FOUND, "Product not found"));

                return mapToResponse(product);
        }

        // GET PRODUCTS BY CATEGORY - PUBLIC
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

        // SEARCH AND FILTER PRODUCTS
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
                                        HttpStatus.BAD_REQUEST,
                                        "Minimum price cannot be negative");
                }

                if (maxPrice != null && maxPrice.signum() < 0) {
                        throw new ResponseStatusException(
                                        HttpStatus.BAD_REQUEST,
                                        "Maximum price cannot be negative");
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
                                        HttpStatus.BAD_REQUEST,
                                        "Page cannot be negative");
                }

                if (size < 1 || size > 100) {
                        throw new ResponseStatusException(
                                        HttpStatus.BAD_REQUEST,
                                        "Page size must be between 1 and 100");
                }

                String field = (sortBy == null || sortBy.isBlank())
                                ? "createdAt"
                                : sortBy.trim();

                if (!ALLOWED_SORT_FIELDS.contains(field)) {
                        throw new ResponseStatusException(
                                        HttpStatus.BAD_REQUEST,
                                        "Invalid sort field. Use name, price, or createdAt");
                }

                Sort.Direction direction = "asc".equalsIgnoreCase(sortDir)
                                ? Sort.Direction.ASC
                                : Sort.Direction.DESC;

                Pageable pageable = PageRequest.of(
                                page,
                                size,
                                Sort.by(direction, field));

                Specification<Product> specification = (root, query, criteriaBuilder) -> {

                        List<Predicate> predicates = new ArrayList<>();

                        // Only active and non-deleted products
                        predicates.add(
                                        criteriaBuilder.isFalse(root.get("deleted")));

                        predicates.add(
                                        criteriaBuilder.isTrue(root.get("active")));

                        // Keyword search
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

                        // Category filter
                        if (categoryId != null) {

                                predicates.add(criteriaBuilder.equal(
                                                root.get("category").get("id"),
                                                categoryId));
                        }

                        // Minimum price
                        if (minPrice != null) {

                                predicates.add(
                                                criteriaBuilder.greaterThanOrEqualTo(
                                                                root.get("price"),
                                                                minPrice));
                        }

                        // Maximum price
                        if (maxPrice != null) {

                                predicates.add(
                                                criteriaBuilder.lessThanOrEqualTo(
                                                                root.get("price"),
                                                                maxPrice));
                        }

                        // Featured filter
                        if (featured != null) {

                                predicates.add(criteriaBuilder.equal(
                                                root.get("featured"),
                                                featured));
                        }

                        return criteriaBuilder.and(
                                        predicates.toArray(new Predicate[0]));
                };

                return productRepository
                                .findAll(specification, pageable)
                                .map(this::mapToResponse);
        }

        // UPDATE PRODUCT - ADMIN
        @Transactional
        public ProductResponse updateProduct(
                        Long id,
                        ProductRequest request) {

                Product product = findProduct(id);

                String sku = normalizeSku(request.getSku());
                String slug = generateSlug(request.getSlug(), request.getName());

                if (productRepository.existsBySkuAndIdNot(sku, id)) {
                        throw new ResponseStatusException(
                                        HttpStatus.CONFLICT,
                                        "SKU already exists");
                }

                if (productRepository.existsBySlugAndIdNot(slug, id)) {
                        throw new ResponseStatusException(
                                        HttpStatus.CONFLICT,
                                        "Product slug already exists");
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

        // ACTIVATE OR DEACTIVATE PRODUCT - ADMIN
        @Transactional
        public ProductResponse updateProductStatus(
                        Long id,
                        boolean active) {

                Product product = findProduct(id);

                product.setActive(active);

                return mapToResponse(productRepository.save(product));
        }

        // SOFT DELETE PRODUCT - ADMIN
        @Transactional
        public void deleteProduct(Long id) {

                Product product = findProduct(id);

                product.setDeleted(true);
                product.setActive(false);

                productRepository.save(product);
        }

        // FIND PRODUCT FOR ADMIN OPERATIONS
        private Product findProduct(Long id) {

                return productRepository.findByIdAndDeletedFalse(id)
                                .orElseThrow(() -> new ResponseStatusException(
                                                HttpStatus.NOT_FOUND,
                                                "Product not found"));
        }

        // FIND ACTIVE PRODUCT FOR PUBLIC OPERATIONS
        private Product findActiveProduct(Long id) {

                return productRepository
                                .findByIdAndDeletedFalseAndActiveTrue(id)
                                .orElseThrow(() -> new ResponseStatusException(
                                                HttpStatus.NOT_FOUND,
                                                "Product not found"));
        }

        // FIND ACTIVE CATEGORY
        private Category getActiveCategory(Long categoryId) {

                return categoryRepository
                                .findByIdAndDeletedFalseAndActiveTrue(categoryId)
                                .orElseThrow(() -> new ResponseStatusException(
                                                HttpStatus.NOT_FOUND,
                                                "Active category not found"));
        }

        // VALIDATE PRODUCT PRICE
        private void validatePrice(ProductRequest request) {

                if (request.getPrice() == null || request.getMrp() == null) {
                        throw new ResponseStatusException(
                                        HttpStatus.BAD_REQUEST,
                                        "Product price and MRP are required");
                }

                if (request.getPrice().compareTo(request.getMrp()) > 0) {
                        throw new ResponseStatusException(
                                        HttpStatus.BAD_REQUEST,
                                        "Selling price cannot be greater than MRP");
                }
        }

        // NORMALIZE SKU
        private String normalizeSku(String sku) {

                if (sku == null || sku.isBlank()) {
                        throw new ResponseStatusException(
                                        HttpStatus.BAD_REQUEST,
                                        "Product SKU is required");
                }

                return sku.trim().toUpperCase(Locale.ROOT);
        }

        // GENERATE PRODUCT SLUG
        private String generateSlug(String requestedSlug, String name) {

                String value = (requestedSlug == null || requestedSlug.isBlank())
                                ? name
                                : requestedSlug;

                if (value == null || value.isBlank()) {
                        throw new ResponseStatusException(
                                        HttpStatus.BAD_REQUEST,
                                        "Product name or slug is required");
                }

                String slug = value.trim()
                                .toLowerCase(Locale.ROOT)
                                .replaceAll("[^a-z0-9]+", "-")
                                .replaceAll("(^-|-$)", "");

                if (slug.isBlank()) {
                        throw new ResponseStatusException(
                                        HttpStatus.BAD_REQUEST,
                                        "Product name or slug must contain English letters or numbers");
                }

                return slug;
        }

        // MAP PRODUCT ENTITY TO RESPONSE DTO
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
