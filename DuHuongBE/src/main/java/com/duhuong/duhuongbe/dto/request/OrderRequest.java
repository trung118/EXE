package com.duhuong.duhuongbe.dto.request;


import com.duhuong.duhuongbe.entity.PaymentMethod;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class OrderRequest {
    @NotBlank
    private String recipientName;

    @NotBlank
    private String recipientPhone;

    private String shippingAddress;

    private String note;

    private GreetingCardRequest greetingCard;

    // Optional: checkout from explicit item list (used when not checking out from cart)
    private List<OrderItemRequest> items;

    // Optional: checkout entire cart (set checkoutFromCart=true, items can be null)
    private Boolean checkoutFromCart;


    @NotNull
    private PaymentMethod paymentMethod;    // CASH | BANK_TRANSFER

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    public static class OrderItemRequest {
        private String productId;
        private String comboId;
        @NotNull
        private Integer quantity;
    }
}