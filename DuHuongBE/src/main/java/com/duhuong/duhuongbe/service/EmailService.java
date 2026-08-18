package com.duhuong.duhuongbe.service;

import com.duhuong.duhuongbe.entity.Order;
import org.springframework.stereotype.Service;

@Service
public interface EmailService {

    void sendOtpEmail(String email, String otp);

    void sendPurchaseConfirmation(Order order);
}
