package com.duhuong.duhuongbe.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ProductRequest {
    @NotBlank
    private String productType;   // "CANDLE" | "TEALIGHT" | "MATCH"

    private String name;
    private String description;
    private BigDecimal price;
    private Integer stockQuantity;
    private String imageUrl;
    private String category;

    // Candle-only — nullable, ignored for other types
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