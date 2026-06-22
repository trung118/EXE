package com.duhuong.duhuongbe.dto.response;

import lombok.*;
import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BankInfoResponse {
    private String id;
    private String bankName;
    private String accountNumber;
    private String accountName;
    private String qrImageUrl;      // static QR set by admin
    private String bankId;

    // Dynamic VietQR URL — auto-fills amount + transfer content when scanned
    // Only present when called with an order amount
    private String dynamicQrUrl;

    /**
     * Builds a VietQR URL that pre-fills amount and transfer content.
     * Format: https://img.vietqr.io/image/{bankId}-{accountNumber}-compact2.png
     *         ?amount=200000&addInfo=DH-ORDER-123
     */
    public static String buildVietQrUrl(String bankId, String accountNumber,
                                         BigDecimal amount, String transferContent) {
        if (bankId == null || accountNumber == null) return null;
        return String.format(
            "https://img.vietqr.io/image/%s-%s-compact2.png?amount=%s&addInfo=%s",
            bankId, accountNumber,
            amount.toBigInteger(),
            transferContent
        );
    }
}
