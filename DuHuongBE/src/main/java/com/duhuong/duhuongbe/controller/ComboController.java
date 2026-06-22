package com.duhuong.duhuongbe.controller;

import com.duhuong.duhuongbe.dto.request.ComboRequest;
import com.duhuong.duhuongbe.dto.response.ComboResponse;
import com.duhuong.duhuongbe.dto.response.ApiResponse;
import com.duhuong.duhuongbe.service.ComboService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/combos")
@RequiredArgsConstructor
public class ComboController {
    private final ComboService comboService;
    
    @GetMapping
    public ResponseEntity<ApiResponse> getAllCombos() {
        List<ComboResponse> combos = comboService.getAllCombos();
        return ResponseEntity.ok(ApiResponse.builder()
            .success(true)
            .data(combos)
            .build());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse> getCombo(@PathVariable String id) {
        ComboResponse combo = comboService.getCombo(id);
        return ResponseEntity.ok(ApiResponse.builder()
            .success(true)
            .data(combo)
            .build());
    }
    
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> createCombo(@Valid @RequestBody ComboRequest request) {
        ComboResponse combo = comboService.createCombo(request);
        return ResponseEntity.ok(ApiResponse.builder()
            .success(true)
            .message("Combo created successfully")
            .data(combo)
            .build());
    }
    
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> updateCombo(@PathVariable String id, @Valid @RequestBody ComboRequest request) {
        ComboResponse combo = comboService.updateCombo(id, request);
        return ResponseEntity.ok(ApiResponse.builder()
            .success(true)
            .message("Combo updated successfully")
            .data(combo)
            .build());
    }
    
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> deleteCombo(@PathVariable String id) {
        comboService.deleteCombo(id);
        return ResponseEntity.ok(ApiResponse.builder()
            .success(true)
            .message("Combo deleted successfully")
            .build());
    }
}