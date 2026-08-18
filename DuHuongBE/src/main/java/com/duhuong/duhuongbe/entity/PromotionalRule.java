package com.duhuong.duhuongbe.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "promotional_rules")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class PromotionalRule {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(nullable = false)
    private String name;

    @ManyToOne(optional = false)
    @JoinColumn(name = "trigger_combo_id")
    private Combo triggerCombo;

    @ManyToOne(optional = false)
    @JoinColumn(name = "gift_product_id")
    private Product giftProduct;

    @Column(nullable = false)
    private int giftQuantityPerCombo;

    @Column(nullable = false)
    private boolean active = true;
}