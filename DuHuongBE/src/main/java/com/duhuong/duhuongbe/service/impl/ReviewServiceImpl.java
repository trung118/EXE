package com.duhuong.duhuongbe.service.impl;

import com.duhuong.duhuongbe.dto.request.ReviewRequest;
import com.duhuong.duhuongbe.dto.response.ReviewResponse;
import com.duhuong.duhuongbe.entity.Product;
import com.duhuong.duhuongbe.entity.Review;
import com.duhuong.duhuongbe.entity.User;
import com.duhuong.duhuongbe.repository.ProductRepository;
import com.duhuong.duhuongbe.repository.ReviewRepository;
import com.duhuong.duhuongbe.repository.UserRepository;
import com.duhuong.duhuongbe.service.ReviewService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ReviewServiceImpl implements ReviewService {
    private final ReviewRepository reviewRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    
    @Override
    @Transactional
    public ReviewResponse addReview(String productId, ReviewRequest request, String userEmail) {
        Product product = productRepository.findById(productId)
            .orElseThrow(() -> new RuntimeException("Product not found"));
        User customer = userRepository.findByEmail(userEmail)
            .orElseThrow(() -> new RuntimeException("User not found"));
        
        Review review = new Review();
        review.setProduct(product);
        review.setCustomer(customer);
        review.setRating(request.getRating());
        review.setComment(request.getComment());
        review.setApproved(true);  // TODO: ADD admin approval
        
        review = reviewRepository.save(review);
        
        return toResponse(review);
    }
    
    @Override
    public List<ReviewResponse> getProductReviews(String productId) {
        Product product = productRepository.findById(productId)
            .orElseThrow(() -> new RuntimeException("Product not found"));
        return reviewRepository.findByProductAndApprovedTrue(product)
            .stream()
            .map(this::toResponse)
            .collect(Collectors.toList());
    }
    
    private ReviewResponse toResponse(Review review) {
        return ReviewResponse.builder()
            .id(review.getId())
            .customerName(review.getCustomer().getName())
            .rating(review.getRating())
            .comment(review.getComment())
            .createdAt(review.getCreatedAt())
            .approved(review.isApproved())
            .build();
    }
}