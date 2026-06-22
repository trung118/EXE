package com.duhuong.duhuongbe.service.impl;

import com.duhuong.duhuongbe.dto.request.ProductRequest;
import com.duhuong.duhuongbe.dto.response.ProductResponse;
import com.duhuong.duhuongbe.dto.response.ReviewResponse;
import com.duhuong.duhuongbe.dto.response.ScentProfileResponse;
import com.duhuong.duhuongbe.entity.*;
import com.duhuong.duhuongbe.repository.*;
import com.duhuong.duhuongbe.service.ProductService;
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
    private final ScentProfileRepository scentProfileRepository;
    private final ScentNoteRepository scentNoteRepository;
    private final ReviewRepository reviewRepository;
    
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
        Category category = categoryRepository.findById(request.getCategoryId())
            .orElseThrow(() -> new RuntimeException("Category not found"));
        
        Product product = new Product();
        product.setName(request.getName());
        product.setDescription(request.getDescription());
        product.setPrice(request.getPrice());
        product.setStockQuantity(request.getStockQuantity());
        product.setBurnTimeHours(request.getBurnTimeHours());
        product.setWeightGrams(request.getWeightGrams());
        product.setWickType(request.getWickType());
        product.setImageUrl(request.getImageUrl());
        product.setCategory(category);
        product.setActive(true);
        
        product = productRepository.save(product);
        
        if (request.getScentProfile() != null) {
            ScentProfile profile = new ScentProfile();
            profile.setProduct(product);
            profile.setMoodDescription(request.getScentProfile().getMoodDescription());
            profile.setUsageContext(request.getScentProfile().getUsageContext());
            
            if (request.getScentProfile().getScentNotes() != null) {
                var notes = request.getScentProfile().getScentNotes().stream()
                    .map(noteDto -> {
                        ScentNote note = new ScentNote();
                        note.setName(noteDto.getName());
                        note.setTier(ScentNote.NoteTier.valueOf(noteDto.getTier()));
                        note.setDescription(noteDto.getDescription());
                        return scentNoteRepository.save(note);
                    })
                    .collect(Collectors.toList());
                profile.setScentNotes(notes);
            }
            scentProfileRepository.save(profile);
        }
        
        return toResponse(product);
    }
    
    @Override
    @Transactional
    public ProductResponse updateProduct(String id, ProductRequest request) {
        Product product = productRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Product not found"));
        
        product.setName(request.getName());
        product.setDescription(request.getDescription());
        product.setPrice(request.getPrice());
        product.setStockQuantity(request.getStockQuantity());
        product.setBurnTimeHours(request.getBurnTimeHours());
        product.setWeightGrams(request.getWeightGrams());
        product.setWickType(request.getWickType());
        product.setImageUrl(request.getImageUrl());
        
        if (request.getCategoryId() != null) {
            Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Category not found"));
            product.setCategory(category);
        }
        
        // Update scentProfile if provided
        if (request.getScentProfile() != null) {
            ScentProfile profile = product.getScentProfile();
            if (profile == null) {
                profile = new ScentProfile();
                profile.setProduct(product);
                product.setScentProfile(profile);
            }
            profile.setMoodDescription(request.getScentProfile().getMoodDescription());
            profile.setUsageContext(request.getScentProfile().getUsageContext());
            
            if (request.getScentProfile().getScentNotes() != null) {
                var notes = request.getScentProfile().getScentNotes().stream()
                    .map(noteDto -> {
                        ScentNote note = new ScentNote();
                        note.setName(noteDto.getName());
                        note.setTier(ScentNote.NoteTier.valueOf(noteDto.getTier()));
                        note.setDescription(noteDto.getDescription());
                        return scentNoteRepository.save(note);
                    })
                    .collect(Collectors.toList());
                profile.setScentNotes(notes);
            }
            scentProfileRepository.save(profile);
        }
        
        product = productRepository.save(product);
        return toResponse(product);
    }
    
    @Override
    public void deleteProduct(String id) {
        Product product = productRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Product not found"));
        product.setActive(false);
        productRepository.save(product);
    }
    
    private ProductResponse toResponse(Product product) {
        Double avgRating = product.getReviews().stream()
            .filter(Review::isApproved)
            .mapToInt(Review::getRating)
            .average()
            .orElse(0.0);
        
        ScentProfileResponse scentProfileResponse = null;
        if (product.getScentProfile() != null) {
            scentProfileResponse = ScentProfileResponse.builder()
                .moodDescription(product.getScentProfile().getMoodDescription())
                .usageContext(product.getScentProfile().getUsageContext())
                .scentNotes(product.getScentProfile().getScentNotes().stream()
                    .map(note -> ScentProfileResponse.ScentNoteResponse.builder()
                        .name(note.getName())
                        .tier(note.getTier().name())
                        .description(note.getDescription())
                        .build())
                    .collect(Collectors.toList()))
                .build();
        }
        
        return ProductResponse.builder()
            .id(product.getId())
            .name(product.getName())
            .description(product.getDescription())
            .price(product.getPrice())
            .stockQuantity(product.getStockQuantity())
            .burnTimeHours(product.getBurnTimeHours())
            .weightGrams(product.getWeightGrams())
            .wickType(product.getWickType())
            .imageUrl(product.getImageUrl())
            .categoryName(product.getCategory() != null ? product.getCategory().getName() : null)
            .scentProfile(scentProfileResponse)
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
                .collect(Collectors.toList()))
            .build();
    }
}