package com.duhuong.duhuongbe.dto.response;

import lombok.*;
import java.math.BigDecimal;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CartResponse {
    private String id;
    private List<CartItemResponse> items;
    private BigDecimal totalAmount;
    private int totalItems;

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class CartItemResponse {
        private String id;
        private String productId;
        private String productName;
        private String productImageUrl;
        private String comboId;
        private String comboName;
        private String comboImageUrl;
        private Integer quantity;
        private BigDecimal unitPrice;
        private BigDecimal subtotal;
    }
}
