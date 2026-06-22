package com.duhuong.duhuongbe.controller;

import com.duhuong.duhuongbe.dto.request.ReviewRequest;
import com.duhuong.duhuongbe.dto.response.ReviewResponse;
import com.duhuong.duhuongbe.dto.response.ApiResponse;
import com.duhuong.duhuongbe.service.ReviewService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/reviews")
@RequiredArgsConstructor
public class ReviewController {
    private final ReviewService reviewService;
    
    @PostMapping("/products/{productId}")
    public ResponseEntity<ApiResponse> addReview(@PathVariable String productId,
                                                 @Valid @RequestBody ReviewRequest request,
                                                 @AuthenticationPrincipal UserDetails userDetails) {
        ReviewResponse review = reviewService.addReview(productId, request, userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.builder()
            .success(true)
            .message("Review submitted successfully")
            .data(review)
            .build());
    }
    
    @GetMapping("/products/{productId}")
    public ResponseEntity<ApiResponse> getProductReviews(@PathVariable String productId) {
        List<ReviewResponse> reviews = reviewService.getProductReviews(productId);
        return ResponseEntity.ok(ApiResponse.builder()
            .success(true)
            .data(reviews)
            .build());
    }
}