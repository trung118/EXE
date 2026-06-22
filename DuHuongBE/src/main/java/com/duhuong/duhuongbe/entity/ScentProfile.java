package com.duhuong.duhuongbe.entity;

import jakarta.persistence.*;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import lombok.Setter;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ScentProfile {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @OneToOne
    @JoinColumn(name = "product_id")
    private Product product;

    @Column
    private String moodDescription;

    @Column
    private String usageContext;

    @ManyToMany
    @JoinTable(
            name = "profile_scent_notes",
            joinColumns = @JoinColumn(name = "profile_id"),
            inverseJoinColumns = @JoinColumn(name = "note_id")
    )
    private List<ScentNote> scentNotes = new ArrayList<>();

    public String describeProfile() {
        return moodDescription + " - " + usageContext;
    }
}