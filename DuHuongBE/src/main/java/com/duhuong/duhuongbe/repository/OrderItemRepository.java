package com.duhuong.duhuongbe.repository;

import com.duhuong.duhuongbe.entity.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderItemRepository extends JpaRepository<OrderItem, String> {
}