package com.duhuong.duhuongbe.dto.request;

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
    private String name;
    private String description;
    private BigDecimal price;
    private Integer stockQuantity;
    private Integer burnTimeHours;
    private Integer weightGrams;
    private String wickType;
    private String imageUrl;
    private String categoryId;
    private ScentProfileDto scentProfile;

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ScentProfileDto {
        private String moodDescription;
        private String usageContext;
        private List<ScentNoteDto> scentNotes;
    }

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ScentNoteDto {
        private String name;
        private String tier;
        private String description;
    }
}