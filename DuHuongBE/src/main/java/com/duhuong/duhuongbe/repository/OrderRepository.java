package com.duhuong.duhuongbe.repository;

import com.duhuong.duhuongbe.entity.Order;
import com.duhuong.duhuongbe.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Collection;
import java.util.List;
import java.util.Optional;

public interface OrderRepository extends JpaRepository<Order, String> {
    List<Order> findByCustomerOrderByCreatedAtDesc(User customer);

    Collection<Order> findAllByOrderByCreatedAtDesc();

    List<Order> findByOrderCodeContainingIgnoreCaseOrderByCreatedAtDesc(
            String orderCode
    );

    List<Order> findByCustomerAndOrderCodeContainingIgnoreCaseOrderByCreatedAtDesc(
            User customer,
            String orderCode
    );
}