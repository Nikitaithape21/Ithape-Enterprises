
package com.example.ithape_enterprises.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public class OtpVerifyRequest {

    @NotBlank(message = "Mobile number is required")
    @Pattern(
        regexp = "^(?:[0-9]{10}|91[0-9]{10})$",
        message = "Enter a valid 10-digit Indian mobile number, optionally with the 91 country code"
    )
    private String mobileNumber;

    @NotBlank(message = "OTP is required")
    @Pattern(
        regexp = "^[0-9]{6}$",
        message = "OTP must contain exactly six digits"
    )
    private String otp;

    public OtpVerifyRequest() {
    }

    public String getMobileNumber() {
        return mobileNumber;
    }

    public void setMobileNumber(String mobileNumber) {
        this.mobileNumber = mobileNumber;
    }

    public String getOtp() {
        return otp;
    }

    public void setOtp(String otp) {
        this.otp = otp;
    }
}
