package com.duhuong.duhuongbe.service.impl;

import com.duhuong.duhuongbe.dto.request.ProductRequest;
import com.duhuong.duhuongbe.dto.response.ProductResponse;
import com.duhuong.duhuongbe.dto.response.ReviewResponse;
import com.duhuong.duhuongbe.entity.*;
import com.duhuong.duhuongbe.repository.*;
import com.duhuong.duhuongbe.service.ProductService;
import jakarta.persistence.DiscriminatorValue;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {
    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final ReviewRepository reviewRepository;

    // Removed: ScentProfileRepository, ScentNoteRepository

    @Override
    public Page<ProductResponse> getAllProducts(Pageable pageable) {
        return productRepository.findByActiveTrue(pageable)
                .map(this::toResponse);
    }

    @Override
    public ProductResponse getProduct(String id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        return toResponse(product);
    }

    @Override
    public Page<ProductResponse> getProductsByCategory(String categoryId, Pageable pageable) {
        return productRepository.findByCategoryIdAndActiveTrue(categoryId, pageable)
                .map(this::toResponse);
    }

    @Override
    @Transactional
    public ProductResponse createProduct(ProductRequest request) {
        Category category = findOrCreateCategory(request.getCategory());

        Product product = buildProductFromType(request);
        product.setCategory(category);
        product.setActive(true);

        return toResponse(productRepository.save(product));
    }

    @Override
    @Transactional
    public ProductResponse updateProduct(String id, ProductRequest request) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        mapCommonFields(request, product);   // base fields always

        if (product instanceof Candle c) {  // candle-specific, ignored for others
            mapCandleFields(request, c);
        }

        if (request.getCategory() != null) {
            product.setCategory(findOrCreateCategory(request.getCategory()));
        }

        return toResponse(productRepository.save(product));
    }

    @Override
    public void deleteProduct(String id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        product.setActive(false);
        productRepository.save(product);
    }

    // Factory: creates the right subclass
    private Product buildProductFromType(ProductRequest req) {
        return switch (req.getProductType().toUpperCase()) {
            case "CANDLE" -> {
                Candle c = new Candle();
                mapCommonFields(req, c);
                mapCandleFields(req, c);
                yield c;
            }
            case "TEALIGHT" -> {
                Tealight t = new Tealight();
                mapCommonFields(req, t);
                yield t;
            }
            case "MATCH" -> {
                Match m = new Match();
                mapCommonFields(req, m);
                yield m;
            }
            default -> throw new IllegalArgumentException(
                    "Unknown product type: " + req.getProductType());
        };
    }

    private void mapCommonFields(ProductRequest req, Product p) {
        p.setName(req.getName());
        p.setDescription(req.getDescription());
        p.setPrice(req.getPrice());
        p.setStockQuantity(req.getStockQuantity());
        p.setImageUrl(req.getImageUrl());
    }

    private void mapCandleFields(ProductRequest req, Candle c) {
        c.setBurnTimeHours(req.getBurnTimeHours());
        c.setWeightGrams(req.getWeightGrams());
        c.setWickType(req.getWickType());
        c.setIngredient(req.getIngredient());
        c.setMinRange(req.getMinRange());
        c.setMaxRange(req.getMaxRange());
        c.setOrigin(req.getOrigin());
        c.setScent(req.getScent());
        c.setInstructions(req.getInstructions());
    }

    // Update toResponse to handle the discriminator
    private ProductResponse toResponse(Product product) {
        Double avgRating = product.getReviews().stream()
                .filter(Review::isApproved)
                .mapToInt(Review::getRating)
                .average()
                .orElse(0.0);

        // Get the discriminator value cleanly
        String productType = product.getClass()
                .getAnnotation(DiscriminatorValue.class)
                .value();

        ProductResponse.ProductResponseBuilder builder = ProductResponse.builder()
                .id(product.getId())
                .productType(productType)
                .name(product.getName())
                .description(product.getDescription())
                .price(product.getPrice())
                .stockQuantity(product.getStockQuantity())
                .imageUrl(product.getImageUrl())
                .categoryName(product.getCategory() != null
                        ? product.getCategory().getName() : null)
                .averageRating(avgRating)
                .reviews(product.getReviews().stream()
                        .filter(Review::isApproved)
                        .map(r -> ReviewResponse.builder()
                                .id(r.getId())
                                .customerName(r.getCustomer().getName())
                                .rating(r.getRating())
                                .comment(r.getComment())
                                .createdAt(r.getCreatedAt())
                                .approved(r.isApproved())
                                .build())
                        .collect(Collectors.toList()));

        // Candle-only fields — only set when it IS a candle
        if (product instanceof Candle c) {
            builder.burnTimeHours(c.getBurnTimeHours())
                    .weightGrams(c.getWeightGrams())
                    .wickType(c.getWickType())
                    .ingredient(c.getIngredient())
                    .minRange(c.getMinRange())
                    .maxRange(c.getMaxRange())
                    .origin(c.getOrigin())
                    .scent(c.getScent())
                    .instructions(c.getInstructions());
        }
        // For Tealight/Match: those fields stay null → @JsonInclude drops them from JSON

        return builder.build();
    }

    private Category findOrCreateCategory(String name) {
        if (name == null || name.isBlank()) {
            throw new RuntimeException("Category name must not be empty");
        }
        return categoryRepository.findByName(name)
                .orElseGet(() -> {
                    Category newCategory = new Category();
                    newCategory.setName(name);
                    newCategory.setSlug(name.toLowerCase()
                            .replaceAll("[^a-z0-9\\s-]", "")
                            .trim()
                            .replaceAll("\\s+", "-"));
                    newCategory.setDescription("Danh mục: " + name);
                    return categoryRepository.save(newCategory);
                });
    }
}