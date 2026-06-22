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
public class ComboRequest {
    private String name;
    private String description;
    private BigDecimal price;
    private boolean giftSet;
    private List<String> productIds;
    private String imageUrl;
}