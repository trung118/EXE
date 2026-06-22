package com.duhuong.duhuongbe.dto.response;

import lombok.Builder;
import lombok.Getter;
import lombok.Setter;


@Getter
@Setter
@Builder
public class QuizRecommendationResponse {
    private String quizResultId;
    private ProductResponse recommendedProduct;
    private String message;
}