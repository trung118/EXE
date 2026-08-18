package com.duhuong.duhuongbe.entity;

import jakarta.persistence.*;

import java.security.SecureRandom;
import java.time.LocalDateTime;

@Entity
@Table
public class EmailVerification {
    @Id
    @GeneratedValue
    private Long id;

    @Column
    private String email;

    @Column
    private String otp;

    @Column
    private LocalDateTime expiresAt;

    @Column
    private boolean verified;

    SecureRandom random = new SecureRandom();

    public String newOtp(){
        otp = String.format("%06d", random.nextInt(1000000));
        return otp;
    }

}