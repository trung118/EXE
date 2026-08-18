package com.duhuong.duhuongbe.controller;

import com.duhuong.duhuongbe.dto.request.CartItemRequest;
import com.duhuong.duhuongbe.dto.response.ApiResponse;
import com.duhuong.duhuongbe.dto.response.CartResponse;
import com.duhuong.duhuongbe.service.CartService;
import com.duhuong.duhuongbe.service.impl.CartIdentityResolver;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;
    private final CartIdentityResolver cartIdentityResolver;

    @GetMapping
    public ResponseEntity<ApiResponse> getCart(HttpServletRequest req, HttpServletResponse res) {
        String email = cartIdentityResolver.resolve(req, res);
        CartResponse cart = cartService.getCart(email);
        return ResponseEntity.ok(ApiResponse.builder().success(true).data(cart).build());
    }

    @PostMapping("/items")
    public ResponseEntity<ApiResponse> addItem(@Valid @RequestBody CartItemRequest request,
                                               HttpServletRequest req, HttpServletResponse res) {
        String email = cartIdentityResolver.resolve(req, res);
        CartResponse cart = cartService.addItem(email, request);
        return ResponseEntity.ok(ApiResponse.builder()
                .success(true).message("Item added to cart").data(cart).build());
    }

    @PatchMapping("/items/{itemId}")
    public ResponseEntity<ApiResponse> updateItem(@PathVariable String itemId,
                                                  @RequestParam Integer quantity,
                                                  HttpServletRequest req, HttpServletResponse res) {
        String email = cartIdentityResolver.resolve(req, res);
        CartResponse cart = cartService.updateItem(email, itemId, quantity);
        return ResponseEntity.ok(ApiResponse.builder()
                .success(true).message("Cart updated").data(cart).build());
    }

    @DeleteMapping("/items/{itemId}")
    public ResponseEntity<ApiResponse> removeItem(@PathVariable String itemId,
                                                  HttpServletRequest req, HttpServletResponse res) {
        String email = cartIdentityResolver.resolve(req, res);
        CartResponse cart = cartService.removeItem(email, itemId);
        return ResponseEntity.ok(ApiResponse.builder()
                .success(true).message("Item removed").data(cart).build());
    }

    @DeleteMapping
    public ResponseEntity<ApiResponse> clearCart(HttpServletRequest req, HttpServletResponse res) {
        String email = cartIdentityResolver.resolve(req, res);
        cartService.clearCart(email);
        return ResponseEntity.ok(ApiResponse.builder().success(true).message("Cart cleared").build());
    }
}