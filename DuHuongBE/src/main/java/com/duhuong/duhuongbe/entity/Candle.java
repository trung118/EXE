package com.duhuong.duhuongbe.entity;

import jakarta.persistence.Column;
import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Entity
@DiscriminatorValue("CANDLE")
@Getter
@Setter
@NoArgsConstructor
public class Candle extends Product {
    // Everything that was in Product but is candle-specific:
    @Column private Integer burnTimeHours;
    @Column private Integer weightGrams;
    @Column private String wickType;
    @Column private String ingredient;
    @Column
    private BigDecimal minRange;
    @Column private BigDecimal maxRange;
    @Column private String origin;
    @Column private String scent;
    @Column(length = 2000) private String instructions;
}