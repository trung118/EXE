package com.duhuong.duhuongbe.service.impl;

import com.duhuong.duhuongbe.dto.request.CartItemRequest;
import com.duhuong.duhuongbe.dto.response.CartResponse;
import com.duhuong.duhuongbe.entity.*;
import com.duhuong.duhuongbe.repository.*;
import com.duhuong.duhuongbe.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class CartServiceImpl implements CartService {
    private final PasswordEncoder passwordEncoder;
    private final CartRepository cartRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final ComboRepository comboRepository;

    @Override
    @Transactional
    public void ensureCartExists(User user) {
        // Use getReferenceById so JPA treats the user as a managed proxy
        // even if the passed-in entity is detached (e.g. loaded in a different
        // persistence context during concurrent product/review fetches).
        cartRepository.findByUserId(user.getId()).orElseGet(() -> {
            Cart cart = new Cart();
            cart.setUser(userRepository.getReferenceById(user.getId()));
            return cartRepository.saveAndFlush(cart);
        });
    }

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

    @Override
    @Transactional
    public void mergeGuestCart(String guestEmail, String userEmail) {
        User guestUser = userRepository.findByEmail(guestEmail).orElse(null);
        if (guestUser == null) return;

        Cart guestCart = cartRepository.findByUserId(guestUser.getId()).orElse(null);
        if (guestCart == null || guestCart.getItems().isEmpty()) return;

        // Inline the merge instead of calling addItem() — self-invocation on the same
        // bean bypasses Spring's @Transactional proxy, causing the Cart to be saved
        // with a detached/transient User reference and triggering
        // TransientPropertyValueException.
        Cart userCart = getOrCreateCart(userEmail);

        for (CartItem guestItem : List.copyOf(guestCart.getItems())) {
            CartItem existing = userCart.getItems().stream()
                    .filter(i -> matches(i, guestItem))
                    .findFirst()
                    .orElse(null);

            if (existing != null) {
                existing.setQuantity(existing.getQuantity() + guestItem.getQuantity());
            } else {
                CartItem newItem = new CartItem();
                newItem.setCart(userCart);
                newItem.setQuantity(guestItem.getQuantity());
                newItem.setUnitPrice(guestItem.getUnitPrice());
                newItem.setProduct(guestItem.getProduct());
                newItem.setCombo(guestItem.getCombo());
                userCart.getItems().add(newItem);
            }
        }

        cartRepository.save(userCart);
        cartRepository.delete(guestCart);
        // Delete guest user here, inside this @Transactional, while guestUser is
        // still a managed entity — prevents detached-entity error on session flush
        // that would occur if deletion happened outside this transaction boundary.
        userRepository.delete(guestUser);
    }

    // ── Helpers ──────────────────────────────────────────────────────────────

    private Cart getOrCreateCart(String email) {
        // Step 1: find or create the User.
        // Two concurrent requests (e.g. React StrictMode double-mount) can both see
        // no user and both attempt to insert the same guest email, causing either a
        // unique-constraint violation or a TransientPropertyValueException on the cart
        // FK. The try/catch handles the race: the loser retries the find and succeeds.
        User user = userRepository.findByEmail(email).orElse(null);
        if (user == null) {
            if (!email.endsWith("@guest.local")) {
                throw new RuntimeException("User not found: " + email);
            }
            try {
                User guest = new User();
                guest.setEmail(email);
                guest.setName("Guest");
                guest.setPassword(passwordEncoder.encode(UUID.randomUUID().toString()));
                guest.setRole(Role.ROLE_USER);
                user = userRepository.saveAndFlush(guest);
            } catch (Exception e) {
                // Another concurrent request already inserted this guest — just load it
                user = userRepository.findByEmail(email)
                        .orElseThrow(() -> new RuntimeException("Guest user race: could not find or create " + email));
            }
        }

        // Step 2: find or create the Cart — same race-safe pattern.
        // Use getReferenceById so JPA treats user as a managed proxy even if
        // the entity was loaded in a different persistence context.
        Cart cart = cartRepository.findByUserId(user.getId()).orElse(null);
        if (cart == null) {
            try {
                cart = new Cart();
                cart.setUser(userRepository.getReferenceById(user.getId()));
                cart = cartRepository.saveAndFlush(cart);
            } catch (Exception e) {
                cart = cartRepository.findByUserId(user.getId())
                        .orElseThrow(() -> new RuntimeException("Cart race: could not find or create cart for " + email));
            }
        }
        return cart;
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

    private boolean matches(CartItem a, CartItem b) {
        if (b.getProduct() != null && a.getProduct() != null)
            return a.getProduct().getId().equals(b.getProduct().getId());
        if (b.getCombo() != null && a.getCombo() != null)
            return a.getCombo().getId().equals(b.getCombo().getId());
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