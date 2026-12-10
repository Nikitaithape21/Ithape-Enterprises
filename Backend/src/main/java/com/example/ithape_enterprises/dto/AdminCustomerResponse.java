
package com.example.ithape_enterprises.dto;

import java.time.LocalDateTime;

public class AdminCustomerResponse {

    private Long id;
    private String fullName;
    private String mobileNumber;
    private String address;
    private boolean active;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public AdminCustomerResponse() {
    }

    public AdminCustomerResponse(
            Long id,
            String fullName,
            String mobileNumber,
            String address,
            boolean active,
            LocalDateTime createdAt,
            LocalDateTime updatedAt) {

        this.id = id;
        this.fullName = fullName;
        this.mobileNumber = mobileNumber;
        this.address = address;
        this.active = active;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public Long getId() {
        return id;
    }

    public String getFullName() {
        return fullName;
    }

    public String getMobileNumber() {
        return mobileNumber;
    }

    public String getAddress() {
        return address;
    }

    public boolean isActive() {
        return active;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
}
