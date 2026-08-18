package com.duhuong.duhuongbe.service.impl;

import com.duhuong.duhuongbe.service.UserService;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.UUID;

@Component
@RequiredArgsConstructor
public class CartIdentityResolver {

    private static final String GUEST_EMAIL_COOKIE = "GUEST_CART_EMAIL";
    private static final int COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 30; // 30 days

    /** Get-or-create: used by CartController on every cart operation. */
    public String resolve(HttpServletRequest request, HttpServletResponse response) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        System.out.println("RESOLVE: auth=" + auth + " | cookie=" + readCookie(request));

        if (auth != null && auth.isAuthenticated() && !(auth instanceof AnonymousAuthenticationToken)) {
            return auth.getName(); // real logged-in email, unchanged behavior
        }

        String guestEmail = readCookie(request);
        if (guestEmail == null) {
            guestEmail = "guest_" + UUID.randomUUID() + "@guest.local";
            attachCookie(response, guestEmail);
            // Guest user row is created lazily in CartService.getOrCreateCart()
        }
        return guestEmail;
    }

    /** Read-only: used during login/register to check for a guest cart to merge. */
    public String peekGuestEmail(HttpServletRequest request) {
        return readCookie(request);
    }

    public void clearGuestCookie(HttpServletResponse response) {
        ResponseCookie cookie = ResponseCookie.from(GUEST_EMAIL_COOKIE, "")
                .httpOnly(true).secure(true).sameSite("Lax").path("/").maxAge(0).build();
        response.addHeader(HttpHeaders.SET_COOKIE, cookie.toString());
    }

    private String readCookie(HttpServletRequest request) {
        if (request.getCookies() == null) return null;
        return Arrays.stream(request.getCookies())
                .filter(c -> c.getName().equals(GUEST_EMAIL_COOKIE))
                .map(Cookie::getValue)
                .findFirst()
                .orElse(null);
    }

    private void attachCookie(HttpServletResponse response, String guestEmail) {
        ResponseCookie cookie = ResponseCookie.from(GUEST_EMAIL_COOKIE, guestEmail)
                .httpOnly(true)
                .secure(true)      // false only for local http dev
                .sameSite("Lax")
                .path("/")
                .maxAge(COOKIE_MAX_AGE_SECONDS)
                .build();
        response.addHeader(HttpHeaders.SET_COOKIE, cookie.toString());
    }
}