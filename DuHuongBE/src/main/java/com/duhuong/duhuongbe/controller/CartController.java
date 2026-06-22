package com.duhuong.duhuongbe.controller;

import com.duhuong.duhuongbe.dto.request.CartItemRequest;
import com.duhuong.duhuongbe.dto.response.ApiResponse;
import com.duhuong.duhuongbe.dto.response.CartResponse;
import com.duhuong.duhuongbe.service.CartService;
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

    @GetMapping
    public ResponseEntity<ApiResponse> getCart(@AuthenticationPrincipal UserDetails userDetails) {
        CartResponse cart = cartService.getCart(userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.builder().success(true).data(cart).build());
    }

    @PostMapping("/items")
    public ResponseEntity<ApiResponse> addItem(@Valid @RequestBody CartItemRequest request,
                                               @AuthenticationPrincipal UserDetails userDetails) {
        CartResponse cart = cartService.addItem(userDetails.getUsername(), request);
        return ResponseEntity.ok(ApiResponse.builder()
            .success(true).message("Item added to cart").data(cart).build());
    }

    @PatchMapping("/items/{itemId}")
    public ResponseEntity<ApiResponse> updateItem(@PathVariable String itemId,
                                                  @RequestParam Integer quantity,
                                                  @AuthenticationPrincipal UserDetails userDetails) {
        CartResponse cart = cartService.updateItem(userDetails.getUsername(), itemId, quantity);
        return ResponseEntity.ok(ApiResponse.builder()
            .success(true).message("Cart updated").data(cart).build());
    }

    @DeleteMapping("/items/{itemId}")
    public ResponseEntity<ApiResponse> removeItem(@PathVariable String itemId,
                                                  @AuthenticationPrincipal UserDetails userDetails) {
        CartResponse cart = cartService.removeItem(userDetails.getUsername(), itemId);
        return ResponseEntity.ok(ApiResponse.builder()
            .success(true).message("Item removed").data(cart).build());
    }

    @DeleteMapping
    public ResponseEntity<ApiResponse> clearCart(@AuthenticationPrincipal UserDetails userDetails) {
        cartService.clearCart(userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.builder()
            .success(true).message("Cart cleared").build());
    }
}
