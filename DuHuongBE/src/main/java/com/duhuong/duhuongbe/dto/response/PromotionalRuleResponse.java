package com.duhuong.duhuongbe.dto.response;

import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Builder
public class PromotionalRuleResponse {
    private String id;
    private String name;
    private String triggerComboId;
    private String triggerComboName;
    private String giftProductId;
    private String giftProductName;
    private String giftProductImageUrl;
    private int giftQuantityPerCombo;
    private boolean active;
}