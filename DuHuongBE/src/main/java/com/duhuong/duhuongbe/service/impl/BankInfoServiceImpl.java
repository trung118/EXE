package com.duhuong.duhuongbe.service.impl;

import com.duhuong.duhuongbe.dto.request.BankInfoRequest;
import com.duhuong.duhuongbe.dto.response.BankInfoResponse;
import com.duhuong.duhuongbe.entity.BankInfo;
import com.duhuong.duhuongbe.repository.BankInfoRepository;
import com.duhuong.duhuongbe.service.BankInfoService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class BankInfoServiceImpl implements BankInfoService {

    private final BankInfoRepository bankInfoRepository;

    @Override
    public BankInfoResponse getBankInfo() {
        return bankInfoRepository.findFirstByOrderByUpdatedAtDesc()
            .map(this::toResponse)
            .orElse(null);
    }

    @Override
    public BankInfoResponse updateBankInfo(BankInfoRequest request) {
        // Upsert — only one record kept
        BankInfo bank = bankInfoRepository.findFirstByOrderByUpdatedAtDesc()
            .orElse(new BankInfo());

        bank.setBankName(request.getBankName());
        bank.setAccountNumber(request.getAccountNumber());
        bank.setAccountName(request.getAccountName());
        bank.setQrImageUrl(request.getQrImageUrl());
        bank.setBankId(request.getBankId());

        return toResponse(bankInfoRepository.save(bank));
    }

    private BankInfoResponse toResponse(BankInfo bank) {
        return BankInfoResponse.builder()
            .id(bank.getId())
            .bankName(bank.getBankName())
            .accountNumber(bank.getAccountNumber())
            .accountName(bank.getAccountName())
            .qrImageUrl(bank.getQrImageUrl())
            .bankId(bank.getBankId())
            .build();
    }
}
