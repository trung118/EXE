package com.duhuong.duhuongbe.service;

import com.duhuong.duhuongbe.dto.request.OrderRequest;
import com.duhuong.duhuongbe.dto.response.OrderResponse;
import com.duhuong.duhuongbe.entity.OrderStatus;

import java.util.List;

public interface OrderService {
    OrderResponse createOrder(OrderRequest request, String userEmail);
    List<OrderResponse> getUserOrders(String userEmail);
    OrderResponse getOrder(String orderId, String userEmail);
    OrderResponse cancelOrder(String orderId, String userEmail);
    List<OrderResponse> getOrderByCode(String orderCode, String userEmail);

    // Admin
    List<OrderResponse> getAllOrders();
    OrderResponse updateOrderStatus(String orderId, OrderStatus status);
    OrderResponse markAsPaid(String orderId);
    void deleteOrder(String orderId);
}