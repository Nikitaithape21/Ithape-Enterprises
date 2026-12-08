
package com.example.ithape_enterprises.dto;

import java.time.LocalDateTime;

import com.example.ithape_enterprises.entity.Address;

public class AddressResponse {

    private Long id;
    private String label;
    private String recipientName;
    private String mobileNumber;
    private String addressLine;
    private String landmark;
    private String city;
    private String state;
    private String pincode;
    private String country;
    private boolean isDefault;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public AddressResponse(Address address) {
        this.id = address.getId();
        this.label = address.getLabel();
        this.recipientName = address.getRecipientName();
        this.mobileNumber = address.getMobileNumber();
        this.addressLine = address.getAddressLine();
        this.landmark = address.getLandmark();
        this.city = address.getCity();
        this.state = address.getState();
        this.pincode = address.getPincode();
        this.country = address.getCountry();
        this.isDefault = address.isDefault();
        this.createdAt = address.getCreatedAt();
        this.updatedAt = address.getUpdatedAt();
    }

    public Long getId() { return id; }
    public String getLabel() { return label; }
    public String getRecipientName() { return recipientName; }
    public String getMobileNumber() { return mobileNumber; }
    public String getAddressLine() { return addressLine; }
    public String getLandmark() { return landmark; }
    public String getCity() { return city; }
    public String getState() { return state; }
    public String getPincode() { return pincode; }
    public String getCountry() { return country; }
    public boolean isDefault() { return isDefault; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
}
