package com.duhuong.duhuongbe.dto.response;

import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.List;

@Getter
@Setter
@Builder
public class ComboResponse {
    private String id;
    private String name;
    private String description;
    private BigDecimal price;
    private boolean giftSet;
    private List<ProductResponse> products;
    private String imageUrl;
    private BigDecimal totalValue;
}