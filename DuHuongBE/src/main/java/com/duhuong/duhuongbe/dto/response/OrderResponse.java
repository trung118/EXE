package com.duhuong.duhuongbe.dto.response;

import com.duhuong.duhuongbe.entity.OrderStatus;
import com.duhuong.duhuongbe.entity.PaymentMethod;
import com.duhuong.duhuongbe.entity.PaymentStatus;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
@Builder
public class OrderResponse {
    private String id;
    private String orderCode;
    private OrderStatus status;
    private PaymentStatus paymentStatus; //UNPAID, PAID
    private BigDecimal totalAmount;
    private String recipientName;
    private String recipientPhone;
    private String shippingAddress;
    private String note;

    private PaymentMethod paymentMethod;
    private List<OrderItemResponse> items;
    private GreetingCardResponse greetingCard;
    private LocalDateTime createdAt;
    private BankInfoResponse bankInfo;

    @Getter
    @Setter
    @Builder
    public static class OrderItemResponse {
        private String id;
        private String productId;
        private String productName;
        private String comboId;
        private String comboName;
        private Integer quantity;
        private BigDecimal unitPrice;
        private BigDecimal subtotal;
        private boolean isGift;
    }

    @Getter
    @Setter
    @Builder
    public static class GreetingCardResponse {
        private String recipientName;
        private String message;
    }
}