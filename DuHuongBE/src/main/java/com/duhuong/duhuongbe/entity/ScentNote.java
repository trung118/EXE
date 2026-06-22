package com.duhuong.duhuongbe.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table
@Setter
@Getter
@NoArgsConstructor
@AllArgsConstructor
public class ScentNote {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    private String name;

    @Enumerated(EnumType.STRING)
    private NoteTier tier;  // TOP, HEART, BASE

    private String description;

    public enum NoteTier {
        TOP, HEART, BASE
    }
}