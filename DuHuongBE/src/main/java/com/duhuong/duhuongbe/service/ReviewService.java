package com.duhuong.duhuongbe.service;

import com.duhuong.duhuongbe.dto.request.ReviewRequest;
import com.duhuong.duhuongbe.dto.response.ReviewResponse;
import java.util.List;

public interface ReviewService {
    ReviewResponse addReview(String productId, ReviewRequest request, String userEmail);
    List<ReviewResponse> getProductReviews(String productId);
}