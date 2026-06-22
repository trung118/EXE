package com.duhuong.duhuongbe.service.impl;

import com.duhuong.duhuongbe.dto.request.LoginRequest;
import com.duhuong.duhuongbe.dto.request.RegisterRequest;
import com.duhuong.duhuongbe.dto.response.AuthResponse;
import com.duhuong.duhuongbe.entity.Role;
import com.duhuong.duhuongbe.entity.User;
import com.duhuong.duhuongbe.repository.UserRepository;
import com.duhuong.duhuongbe.config.JwtService;
import com.duhuong.duhuongbe.security.CustomUserDetails;
import com.duhuong.duhuongbe.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    
    @Override
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already registered");
        }
        
        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setPhone(request.getPhone());
        user.setAddress(request.getAddress());
        user.setRole(Role.ROLE_USER);
        
        userRepository.save(user);

        String token = jwtService.generateToken(new CustomUserDetails(user));
        
        return AuthResponse.builder()
            .token(token)
            .email(user.getEmail())
            .name(user.getName())
            .role(user.getRole().name())
            .build();
    }
    
    @Override
    public AuthResponse login(LoginRequest request) {

            authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
            );


        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        String token = jwtService.generateToken(new CustomUserDetails(user));
        
        return AuthResponse.builder()
            .token(token)
            .email(user.getEmail())
            .name(user.getName())
            .role(user.getRole().name())
            .build();
    }
}