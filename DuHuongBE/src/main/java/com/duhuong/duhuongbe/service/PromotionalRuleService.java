package com.duhuong.duhuongbe.service;

import com.duhuong.duhuongbe.dto.request.PromotionalRuleRequest;
import com.duhuong.duhuongbe.dto.response.PromotionalRuleResponse;

import java.util.List;

public interface PromotionalRuleService {
    List<PromotionalRuleResponse> getAll();
    List<PromotionalRuleResponse> getActive();
    PromotionalRuleResponse getById(String id);
    PromotionalRuleResponse create(PromotionalRuleRequest request);
    PromotionalRuleResponse update(String id, PromotionalRuleRequest request);
    void delete(String id);
    void setActive(String id, boolean active);
}