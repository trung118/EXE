package com.duhuong.duhuongbe.service;

import com.duhuong.duhuongbe.dto.request.BankInfoRequest;
import com.duhuong.duhuongbe.dto.response.BankInfoResponse;

public interface BankInfoService {
    BankInfoResponse getBankInfo();
    BankInfoResponse updateBankInfo(BankInfoRequest request);
}
