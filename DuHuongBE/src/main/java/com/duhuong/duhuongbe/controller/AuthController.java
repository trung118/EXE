package com.duhuong.duhuongbe.controller;

import com.duhuong.duhuongbe.dto.request.LoginRequest;
import com.duhuong.duhuongbe.dto.request.RegisterRequest;
import com.duhuong.duhuongbe.dto.response.AuthResponse;
import com.duhuong.duhuongbe.dto.response.ApiResponse;
import com.duhuong.duhuongbe.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {
    private final UserService userService;
    
    @PostMapping("/register")
    public ResponseEntity<ApiResponse> register(@Valid @RequestBody RegisterRequest request) {
        AuthResponse response = userService.register(request);
        return ResponseEntity.ok(ApiResponse.builder()
            .success(true)
            .message("Registration successful")
            .data(response)
            .build());
    }
    
    @PostMapping("/login")
    public ResponseEntity<ApiResponse> login(@Valid @RequestBody LoginRequest request) {
        AuthResponse response = userService.login(request);
        return ResponseEntity.ok(ApiResponse.builder()
            .success(true)
            .message("Login successful")
            .data(response)
            .build());
    }
}