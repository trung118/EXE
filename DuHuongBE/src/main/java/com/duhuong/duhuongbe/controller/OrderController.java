package com.duhuong.duhuongbe.controller;

import com.duhuong.duhuongbe.dto.request.OrderRequest;
import com.duhuong.duhuongbe.dto.response.OrderResponse;
import com.duhuong.duhuongbe.dto.response.ApiResponse;
import com.duhuong.duhuongbe.entity.OrderStatus;
import com.duhuong.duhuongbe.service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {
    private final OrderService orderService;
    
    @PostMapping
    public ResponseEntity<ApiResponse> createOrder(@Valid @RequestBody OrderRequest request,
                                                   @AuthenticationPrincipal UserDetails userDetails) {
        OrderResponse order = orderService.createOrder(request, userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.builder()
            .success(true)
            .message("Order placed successfully")
            .data(order)
            .build());
    }
    
    @GetMapping
    public ResponseEntity<ApiResponse> getMyOrders(@AuthenticationPrincipal UserDetails userDetails) {
        List<OrderResponse> orders = orderService.getUserOrders(userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.builder()
            .success(true)
            .data(orders)
            .build());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse> getOrder(@PathVariable String id,
                                                @AuthenticationPrincipal UserDetails userDetails) {
        OrderResponse order = orderService.getOrder(id, userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.builder()
            .success(true)
            .data(order)
            .build());
    }
    
    @PatchMapping("/{id}/cancel")
    public ResponseEntity<ApiResponse> cancelOrder(@PathVariable String id,
                                                   @AuthenticationPrincipal UserDetails userDetails) {
        OrderResponse order = orderService.cancelOrder(id, userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.builder()
            .success(true)
            .message("Order cancelled")
            .data(order)
            .build());
    }

    @GetMapping("/code/{orderCode}")
    public ResponseEntity<ApiResponse> getOrderByCode(@PathVariable String orderCode,
                                                      @AuthenticationPrincipal UserDetails userDetails
    ) {
        List<OrderResponse> orders =
                orderService.getOrderByCode(
                        orderCode,
                        userDetails.getUsername()
                );
        return ResponseEntity.ok(
                ApiResponse.builder()
                        .success(true)
                        .data(orders)
                        .build()
        );
    }

    // ── Admin ─────────────────────────────────────────────────────────────────

    @GetMapping("/admin/all")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> getAllOrders() {
        List<OrderResponse> orders = orderService.getAllOrders();
        return ResponseEntity.ok(ApiResponse.builder().success(true).data(orders).build());
    }

    @PatchMapping("/admin/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> updateStatus(@PathVariable String id,
                                                    @RequestParam OrderStatus status) {
        OrderResponse order = orderService.updateOrderStatus(id, status);
        return ResponseEntity.ok(ApiResponse.builder()
                .success(true).message("Order status updated").data(order).build());
    }

    @PatchMapping("/admin/{id}/paid")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> markAsPaid(@PathVariable String id) {
        OrderResponse order = orderService.markAsPaid(id);
        return ResponseEntity.ok(ApiResponse.builder()
                .success(true).message("Order marked as paid").data(order).build());
    }

    @DeleteMapping("/admin/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> deleteOrder(@PathVariable String id) {
        orderService.deleteOrder(id);
        return ResponseEntity.ok(
                ApiResponse.builder()
                        .success(true)
                        .message("Order deleted successfully")
                        .build()
        );
    }
}