package com.duhuong.duhuongbe.dto.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CartItemRequest {

    // Either productId or comboId must be provided (validated in service)
    private String productId;
    private String comboId;

    @NotNull
    @Min(1)
    private Integer quantity;

}
