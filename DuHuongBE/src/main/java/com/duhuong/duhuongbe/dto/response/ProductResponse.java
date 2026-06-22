package com.duhuong.duhuongbe.dto.response;

import lombok.Builder;

import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.List;

@Getter
@Setter
@Builder
public class ProductResponse {
    private String id;
    private String name;
    private String description;
    private BigDecimal price;
    private Integer stockQuantity;
    private Integer burnTimeHours;
    private Integer weightGrams;
    private String wickType;
    private String imageUrl;
    private String categoryName;
    private ScentProfileResponse scentProfile;
    private Double averageRating;
    private List<ReviewResponse> reviews;
}