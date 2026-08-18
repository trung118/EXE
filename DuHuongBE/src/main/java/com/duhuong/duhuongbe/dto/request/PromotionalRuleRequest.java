package com.duhuong.duhuongbe.dto.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class PromotionalRuleRequest {
    @NotBlank
    private String name;
    @NotBlank
    private String triggerComboId;
    @NotBlank
    private String giftProductId;
    @Min(1)
    private int giftQuantityPerCombo;
    private boolean active = true;
}