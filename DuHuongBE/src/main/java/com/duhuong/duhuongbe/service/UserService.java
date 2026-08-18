package com.duhuong.duhuongbe.service;

import com.duhuong.duhuongbe.dto.request.LoginRequest;
import com.duhuong.duhuongbe.dto.request.RegisterRequest;
import com.duhuong.duhuongbe.dto.response.AuthResponse;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public interface UserService {
    AuthResponse register(RegisterRequest request, HttpServletRequest httpRequest, HttpServletResponse httpResponse);
    AuthResponse login(LoginRequest request, HttpServletRequest httpRequest, HttpServletResponse httpResponse);
    void createGuestUser(String guestEmail);
}