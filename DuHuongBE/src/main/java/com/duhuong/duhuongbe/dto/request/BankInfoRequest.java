package com.duhuong.duhuongbe.dto.request;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class BankInfoRequest {
    private String bankName;
    private String accountNumber;
    private String accountName;
    private String qrImageUrl;
    private String bankId;          // VietQR bank ID for dynamic QR
}
