package com.duhuong.duhuongbe.service.impl;

import com.duhuong.duhuongbe.dto.request.CartItemRequest;
import com.duhuong.duhuongbe.dto.response.CartResponse;
import com.duhuong.duhuongbe.entity.*;
import com.duhuong.duhuongbe.repository.*;
import com.duhuong.duhuongbe.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CartServiceImpl implements CartService {

    private final CartRepository cartRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final ComboRepository comboRepository;

    @Override
    @Transactional
    public CartResponse getCart(String email) {
        Cart cart = getOrCreateCart(email);
        return toResponse(cart);
    }

    @Override
    @Transactional
    public CartResponse addItem(String email, CartItemRequest request) {
        validateRequest(request);
        Cart cart = getOrCreateCart(email);

        // Check if this item already exists in cart → increment quantity
        CartItem existing = cart.getItems().stream()
            .filter(i -> matches(i, request))
            .findFirst()
            .orElse(null);

        if (existing != null) {
            existing.setQuantity(existing.getQuantity() + request.getQuantity());
        } else {
            CartItem item = new CartItem();
            item.setCart(cart);
            item.setQuantity(request.getQuantity());

            if (request.getProductId() != null) {
                Product product = productRepository.findById(request.getProductId())
                    .orElseThrow(() -> new RuntimeException("Product not found"));
                item.setProduct(product);
                item.setUnitPrice(product.getPrice());
            } else {
                Combo combo = comboRepository.findById(request.getComboId())
                    .orElseThrow(() -> new RuntimeException("Combo not found"));
                item.setCombo(combo);
                item.setUnitPrice(combo.getPrice());
            }
            cart.getItems().add(item);
        }

        cartRepository.save(cart);
        return toResponse(cart);
    }

    @Override
    @Transactional
    public CartResponse updateItem(String email, String itemId, Integer quantity) {
        Cart cart = getOrCreateCart(email);
        CartItem item = cart.getItems().stream()
            .filter(i -> i.getId().equals(itemId))
            .findFirst()
            .orElseThrow(() -> new RuntimeException("Cart item not found"));

        if (quantity <= 0) {
            cart.getItems().remove(item);
        } else {
            item.setQuantity(quantity);
        }
        cartRepository.save(cart);
        return toResponse(cart);
    }

    @Override
    @Transactional
    public CartResponse removeItem(String email, String itemId) {
        Cart cart = getOrCreateCart(email);
        cart.getItems().removeIf(i -> i.getId().equals(itemId));
        cartRepository.save(cart);
        return toResponse(cart);
    }

    @Override
    @Transactional
    public void clearCart(String email) {
        Cart cart = getOrCreateCart(email);
        cart.getItems().clear();
        cartRepository.save(cart);
    }

    // ── Helpers ──────────────────────────────────────────────────────────────

    private Cart getOrCreateCart(String email) {
        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));
        return cartRepository.findByUserId(user.getId())
            .orElseGet(() -> {
                Cart cart = new Cart();
                cart.setUser(user);
                return cartRepository.save(cart);
            });
    }

    private void validateRequest(CartItemRequest request) {
        if (request.getProductId() == null && request.getComboId() == null)
            throw new RuntimeException("Either productId or comboId must be provided");
        if (request.getProductId() != null && request.getComboId() != null)
            throw new RuntimeException("Provide either productId or comboId, not both");
    }

    private boolean matches(CartItem item, CartItemRequest request) {
        if (request.getProductId() != null && item.getProduct() != null)
            return item.getProduct().getId().equals(request.getProductId());
        if (request.getComboId() != null && item.getCombo() != null)
            return item.getCombo().getId().equals(request.getComboId());
        return false;
    }

    private CartResponse toResponse(Cart cart) {
        List<CartResponse.CartItemResponse> itemResponses = cart.getItems().stream()
            .map(i -> CartResponse.CartItemResponse.builder()
                .id(i.getId())
                .productId(i.getProduct() != null ? i.getProduct().getId() : null)
                .productName(i.getProduct() != null ? i.getProduct().getName() : null)
                .productImageUrl(i.getProduct() != null ? i.getProduct().getImageUrl() : null)
                .comboId(i.getCombo() != null ? i.getCombo().getId() : null)
                .comboName(i.getCombo() != null ? i.getCombo().getName() : null)
                .comboImageUrl(i.getCombo() != null ? i.getCombo().getImageUrl() : null)
                .quantity(i.getQuantity())
                .unitPrice(i.getUnitPrice())
                .subtotal(i.getUnitPrice().multiply(BigDecimal.valueOf(i.getQuantity())))
                .build())
            .toList();

        BigDecimal total = itemResponses.stream()
            .map(CartResponse.CartItemResponse::getSubtotal)
            .reduce(BigDecimal.ZERO, BigDecimal::add);

        return CartResponse.builder()
            .id(cart.getId())
            .items(itemResponses)
            .totalAmount(total)
            .totalItems(itemResponses.stream().mapToInt(CartResponse.CartItemResponse::getQuantity).sum())
            .build();
    }
}
