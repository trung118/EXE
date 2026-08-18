package com.duhuong.duhuongbe.service.impl;

import com.duhuong.duhuongbe.entity.Order;
import com.duhuong.duhuongbe.service.EmailService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;


@Service
@RequiredArgsConstructor
public class EmailServiceImpl implements EmailService {

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username}")
    private String sender;

    @Override
    public void sendOtpEmail(String email, String otp) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setFrom(sender);
        message.setTo(email);
        message.setSubject("DuHuong Email Verification");

        message.setText("""
                Welcome to DuHuong!

                Your verification code is:

                %s

                This code expires in 5 minutes.

                If you did not request this, ignore this email.
                """.formatted(otp));

        mailSender.send(message);
    }

    @Override
    public void sendPurchaseConfirmation(Order order){

    }

}
