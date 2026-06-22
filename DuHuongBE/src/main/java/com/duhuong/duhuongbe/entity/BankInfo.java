package com.duhuong.duhuongbe.entity;

import jakarta.persistence.*;
import lombok.*;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;

@Entity
@Table(name = "bank_info")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@EntityListeners(AuditingEntityListener.class)
public class BankInfo {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    private String bankName;        // e.g. "Vietcombank"
    private String accountNumber;   // e.g. "1234567890"
    private String accountName;     // e.g. "NGUYEN VAN A"
    private String qrImageUrl;      // static QR image uploaded by admin

    // VietQR deep-link template — auto-fills amount + content
    // Example: https://img.vietqr.io/image/{bankId}-{accountNumber}-compact2.png?amount={amount}&addInfo={content}
    private String bankId;          // VietQR bank ID, e.g. "970436" for Vietcombank

    @LastModifiedDate
    private LocalDateTime updatedAt;
}
