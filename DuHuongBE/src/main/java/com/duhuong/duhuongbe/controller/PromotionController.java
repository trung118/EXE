package com.duhuong.duhuongbe.controller;

import com.duhuong.duhuongbe.dto.request.PromotionalRuleRequest;
import com.duhuong.duhuongbe.dto.response.ApiResponse;
import com.duhuong.duhuongbe.entity.PromotionalRule;
import com.duhuong.duhuongbe.repository.PromotionalRuleRepository;
import com.duhuong.duhuongbe.service.PromotionalRuleService;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;


@RestController
@RequestMapping("/api/promotions")
@RequiredArgsConstructor
public class PromotionController {

    private final PromotionalRuleService ruleService;

    // Public — for frontend gift banner
    @GetMapping("/active")
    public ResponseEntity<ApiResponse> getActive() {
        return ok(ruleService.getActive());
    }

    // Admin CRUD
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> getAll() {
        return ok(ruleService.getAll());
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> getById(@PathVariable String id) {
        return ok(ruleService.getById(id));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> create(@Valid @RequestBody PromotionalRuleRequest request) {
        return ok(ruleService.create(request));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> update(@PathVariable String id,
                                              @Valid @RequestBody PromotionalRuleRequest request) {
        return ok(ruleService.update(id, request));
    }

    @PatchMapping("/{id}/active")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> setActive(@PathVariable String id,
                                                 @RequestParam boolean value) {
        ruleService.setActive(id, value);
        return ok(null);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> delete(@PathVariable String id) {
        ruleService.delete(id);
        return ok(null);
    }

    private ResponseEntity<ApiResponse> ok(Object data) {
        return ResponseEntity.ok(ApiResponse.builder().success(true).data(data).build());
    }
}