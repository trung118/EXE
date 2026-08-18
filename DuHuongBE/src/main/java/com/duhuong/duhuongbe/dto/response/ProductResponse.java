package com.duhuong.duhuongbe.dto.response;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Builder;

import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.List;

@Getter
@Setter
@Builder
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ProductResponse {
    private String id;
    private String productType;
    private String name;
    private String description;
    private BigDecimal price;
    private Integer stockQuantity;
    private String imageUrl;
    private String categoryName;
    private Double averageRating;
    private List<ReviewResponse> reviews;

    // Candle-only — omitted from JSON when null
    private Integer burnTimeHours;
    private Integer weightGrams;
    private String wickType;
    private String ingredient;
    private BigDecimal minRange;
    private BigDecimal maxRange;
    private String origin;
    private String scent;
    private String instructions;
}