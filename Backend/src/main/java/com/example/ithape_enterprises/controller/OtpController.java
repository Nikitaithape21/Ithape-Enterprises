
package com.example.ithape_enterprises.controller;

import com.example.ithape_enterprises.dto.OtpSendRequest;
import com.example.ithape_enterprises.dto.OtpSendResponse;
import com.example.ithape_enterprises.dto.OtpVerifyRequest;
import com.example.ithape_enterprises.service.OtpService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class OtpController {

    private final OtpService otpService;

    public OtpController(OtpService otpService) {
        this.otpService = otpService;
    }

    // Send OTP to customer mobile number
    @PostMapping("/send-otp")
    public ResponseEntity<OtpSendResponse> sendOtp(
            @Valid @RequestBody OtpSendRequest request) {

        String message = otpService.sendOtp(
                request.getMobileNumber());

        OtpSendResponse response = new OtpSendResponse(
                message,
                request.getMobileNumber(),
                true);

        return ResponseEntity
                .status(HttpStatus.OK)
                .body(response);
    }

    // Verify customer OTP
    @PostMapping("/verify-otp")
    public ResponseEntity<OtpSendResponse> verifyOtp(
            @Valid @RequestBody OtpVerifyRequest request) {

        String message = otpService.verifyOtp(
                request.getMobileNumber(),
                request.getOtp());

        OtpSendResponse response = new OtpSendResponse(
                message,
                request.getMobileNumber(),
                true);

        return ResponseEntity.ok(response);
    }
}
