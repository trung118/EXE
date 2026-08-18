package com.duhuong.duhuongbe.service.impl;

import com.duhuong.duhuongbe.dto.request.PromotionalRuleRequest;
import com.duhuong.duhuongbe.dto.response.PromotionalRuleResponse;
import com.duhuong.duhuongbe.entity.PromotionalRule;
import com.duhuong.duhuongbe.repository.ComboRepository;
import com.duhuong.duhuongbe.repository.ProductRepository;
import com.duhuong.duhuongbe.repository.PromotionalRuleRepository;
import com.duhuong.duhuongbe.service.PromotionalRuleService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PromotionalRuleServiceImpl implements PromotionalRuleService {

    private final PromotionalRuleRepository ruleRepository;
    private final ComboRepository comboRepository;
    private final ProductRepository productRepository;

    @Override
    public List<PromotionalRuleResponse> getAll() {
        return ruleRepository.findAll().stream().map(this::toResponse).toList();
    }

    @Override
    public List<PromotionalRuleResponse> getActive() {
        return ruleRepository.findByActiveTrue().stream().map(this::toResponse).toList();
    }

    @Override
    public PromotionalRuleResponse getById(String id) {
        return toResponse(findRule(id));
    }

    @Override
    public PromotionalRuleResponse create(PromotionalRuleRequest request) {
        PromotionalRule rule = new PromotionalRule();
        mapRequestToRule(request, rule);
        return toResponse(ruleRepository.save(rule));
    }

    @Override
    public PromotionalRuleResponse update(String id, PromotionalRuleRequest request) {
        PromotionalRule rule = findRule(id);
        mapRequestToRule(request, rule);
        return toResponse(ruleRepository.save(rule));
    }

    @Override
    public void delete(String id) {
        ruleRepository.delete(findRule(id));
    }

    @Override
    public void setActive(String id, boolean active) {
        PromotionalRule rule = findRule(id);
        rule.setActive(active);
        ruleRepository.save(rule);
    }

    // ── helpers ──────────────────────────────────────────────────────────────

    private void mapRequestToRule(PromotionalRuleRequest req, PromotionalRule rule) {
        rule.setName(req.getName());
        rule.setActive(req.isActive());
        rule.setGiftQuantityPerCombo(req.getGiftQuantityPerCombo());
        rule.setTriggerCombo(comboRepository.findById(req.getTriggerComboId())
                .orElseThrow(() -> new RuntimeException("Combo not found: " + req.getTriggerComboId())));
        rule.setGiftProduct(productRepository.findById(req.getGiftProductId())
                .orElseThrow(() -> new RuntimeException("Product not found: " + req.getGiftProductId())));
    }

    private PromotionalRule findRule(String id) {
        return ruleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Promotional rule not found: " + id));
    }

    private PromotionalRuleResponse toResponse(PromotionalRule rule) {
        return PromotionalRuleResponse.builder()
                .id(rule.getId())
                .name(rule.getName())
                .triggerComboId(rule.getTriggerCombo().getId())
                .triggerComboName(rule.getTriggerCombo().getName())
                .giftProductId(rule.getGiftProduct().getId())
                .giftProductName(rule.getGiftProduct().getName())
                .giftProductImageUrl(rule.getGiftProduct().getImageUrl())
                .giftQuantityPerCombo(rule.getGiftQuantityPerCombo())
                .active(rule.isActive())
                .build();
    }
}