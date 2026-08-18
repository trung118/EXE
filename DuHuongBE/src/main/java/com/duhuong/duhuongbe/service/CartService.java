package com.duhuong.duhuongbe.service;

import com.duhuong.duhuongbe.dto.request.CartItemRequest;
import com.duhuong.duhuongbe.dto.response.CartResponse;
import com.duhuong.duhuongbe.entity.User;

public interface CartService {
    CartResponse getCart(String email);
    CartResponse addItem(String email, CartItemRequest request);
    CartResponse updateItem(String email, String itemId, Integer quantity);
    CartResponse removeItem(String email, String itemId);
    void clearCart(String email);
    void mergeGuestCart(String guestEmail, String userEmail);
    void ensureCartExists(User user);
}
