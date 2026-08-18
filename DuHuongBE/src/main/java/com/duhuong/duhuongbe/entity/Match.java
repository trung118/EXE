package com.duhuong.duhuongbe.entity;

import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@DiscriminatorValue("MATCH")
@Getter
@Setter
@NoArgsConstructor
public class Match extends Product {
}