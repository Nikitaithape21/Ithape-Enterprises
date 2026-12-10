
package com.example.ithape_enterprises.dto;

public class OtpSendResponse {

    private String message;
    private String mobileNumber;
    private boolean success;

    public OtpSendResponse() {
    }

    public OtpSendResponse(String message, String mobileNumber, boolean success) {
        this.message = message;
        this.mobileNumber = mobileNumber;
        this.success = success;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getMobileNumber() {
        return mobileNumber;
    }

    public void setMobileNumber(String mobileNumber) {
        this.mobileNumber = mobileNumber;
    }

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }
}
