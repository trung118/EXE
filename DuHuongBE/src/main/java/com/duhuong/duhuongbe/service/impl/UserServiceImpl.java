package com.duhuong.duhuongbe.service.impl;

import com.duhuong.duhuongbe.dto.request.LoginRequest;
import com.duhuong.duhuongbe.dto.request.RegisterRequest;
import com.duhuong.duhuongbe.dto.response.AuthResponse;
import com.duhuong.duhuongbe.entity.Role;
import com.duhuong.duhuongbe.entity.User;
import com.duhuong.duhuongbe.repository.UserRepository;
import com.duhuong.duhuongbe.config.JwtService;
import com.duhuong.duhuongbe.security.CustomUserDetails;
import com.duhuong.duhuongbe.service.CartService;
import com.duhuong.duhuongbe.service.UserService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final CartService cartService;
    private final CartIdentityResolver cartIdentityResolver;

    @Override
    public AuthResponse register(RegisterRequest request, HttpServletRequest httpRequest, HttpServletResponse httpResponse) {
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

        mergeGuestCartIfPresent(httpRequest, httpResponse, user.getEmail());

        String token = jwtService.generateToken(new CustomUserDetails(user));

        return AuthResponse.builder()
                .token(token)
                .email(user.getEmail())
                .name(user.getName())
                .role(user.getRole().name())
                .build();
    }

    @Override
    public AuthResponse login(LoginRequest request, HttpServletRequest httpRequest, HttpServletResponse httpResponse) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        mergeGuestCartIfPresent(httpRequest, httpResponse, user.getEmail());

        String token = jwtService.generateToken(new CustomUserDetails(user));

        return AuthResponse.builder()
                .token(token)
                .email(user.getEmail())
                .name(user.getName())
                .role(user.getRole().name())
                .build();
    }

    @Override
    public void createGuestUser(String guestEmail) {
        User guest = new User();
        guest.setEmail(guestEmail);
        guest.setName("Guest");
        guest.setPassword(passwordEncoder.encode(UUID.randomUUID().toString())); // unusable, never logged in with
        guest.setRole(Role.ROLE_USER);
        userRepository.save(guest);
    }

    private void mergeGuestCartIfPresent(HttpServletRequest httpRequest, HttpServletResponse httpResponse, String userEmail) {
        String guestEmail = cartIdentityResolver.peekGuestEmail(httpRequest);
        if (guestEmail == null) return;

        // Guest user deletion is handled inside mergeGuestCart's @Transactional
        // so the guest User entity is deleted while still managed in the same
        // session — avoiding a detached-entity error on commit.
        cartService.mergeGuestCart(guestEmail, userEmail);
        cartIdentityResolver.clearGuestCookie(httpResponse);
    }

}