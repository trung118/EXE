package com.duhuong.duhuongbe.repository;

import com.duhuong.duhuongbe.entity.PromotionalRule;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface PromotionalRuleRepository extends JpaRepository<PromotionalRule, String> {

    List<PromotionalRule> findByActiveTrue();

    // Count how many non-cancelled orders contain a non-gift item for this combo
    @Query("""
        SELECT COUNT(DISTINCT oi.order.id)
        FROM OrderItem oi
        WHERE oi.combo.id = :comboId
          AND oi.isGift = false
          AND oi.order.status <> com.duhuong.duhuongbe.entity.OrderStatus.CANCELLED
    """)
    long countQualifyingOrdersByCombo(@Param("comboId") String comboId);
}