
package com.example.ithape_enterprises.dto;

public class AuthResponse {

    private String message;
    private Long userId;
    private String fullName;
    private String mobileNumber;
    private String role;
    private String token;

    public AuthResponse() {
    }

    public AuthResponse(
            String message,
            Long userId,
            String fullName,
            String mobileNumber,
            String role,
            String token) {

        this.message = message;
        this.userId = userId;
        this.fullName = fullName;
        this.mobileNumber = mobileNumber;
        this.role = role;
        this.token = token;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getMobileNumber() {
        return mobileNumber;
    }

    public void setMobileNumber(String mobileNumber) {
        this.mobileNumber = mobileNumber;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }
}
