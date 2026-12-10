
package com.example.ithape_enterprises.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public class OtpSendRequest {

    @NotBlank(message = "Mobile number is required")
    @Pattern(regexp = "^(?:[0-9]{10}|91[0-9]{10})$", message = "Enter a valid 10-digit Indian mobile number, optionally with the 91 country code")
    private String mobileNumber;

    public OtpSendRequest() {
    }

    public String getMobileNumber() {
        return mobileNumber;
    }

    public void setMobileNumber(String mobileNumber) {
        this.mobileNumber = mobileNumber;
    }
}
