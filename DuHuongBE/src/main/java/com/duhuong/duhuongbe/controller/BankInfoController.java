package com.duhuong.duhuongbe.controller;

import com.duhuong.duhuongbe.dto.request.BankInfoRequest;
import com.duhuong.duhuongbe.dto.response.ApiResponse;
import com.duhuong.duhuongbe.dto.response.BankInfoResponse;
import com.duhuong.duhuongbe.service.BankInfoService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/bank-info")
@RequiredArgsConstructor
public class BankInfoController {

    private final BankInfoService bankInfoService;

    // Public — frontend shows bank info on checkout page
    @GetMapping
    public ResponseEntity<ApiResponse> getBankInfo() {
        BankInfoResponse info = bankInfoService.getBankInfo();
        return ResponseEntity.ok(ApiResponse.builder().success(true).data(info).build());
    }

    // Admin — update bank info / QR
    @PutMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> updateBankInfo(@RequestBody BankInfoRequest request) {
        BankInfoResponse info = bankInfoService.updateBankInfo(request);
        return ResponseEntity.ok(ApiResponse.builder()
            .success(true).message("Bank info updated").data(info).build());
    }
}
