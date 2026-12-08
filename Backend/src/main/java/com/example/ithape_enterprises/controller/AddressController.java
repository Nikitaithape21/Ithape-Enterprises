
package com.example.ithape_enterprises.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.ithape_enterprises.dto.AddressRequest;
import com.example.ithape_enterprises.dto.AddressResponse;
import com.example.ithape_enterprises.service.AddressService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/addresses")
public class AddressController {

    private final AddressService addressService;

    public AddressController(AddressService addressService) {
        this.addressService = addressService;
    }

    // 1. Add address
    @PostMapping
    public ResponseEntity<AddressResponse> addAddress(
            Authentication authentication,
            @Valid @RequestBody AddressRequest request) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(addressService.addAddress(
                        authentication.getName(), request));
    }

    // 2. Get all addresses
    @GetMapping
    public ResponseEntity<List<AddressResponse>> getAllAddresses(
            Authentication authentication) {

        return ResponseEntity.ok(
                addressService.getAllAddresses(authentication.getName()));
    }

    // 3. Get address by ID
    @GetMapping("/{id}")
    public ResponseEntity<AddressResponse> getAddressById(
            Authentication authentication,
            @PathVariable Long id) {

        return ResponseEntity.ok(
                addressService.getAddressById(
                        authentication.getName(), id));
    }

    // 4. Update address
    @PutMapping("/{id}")
    public ResponseEntity<AddressResponse> updateAddress(
            Authentication authentication,
            @PathVariable Long id,
            @Valid @RequestBody AddressRequest request) {

        return ResponseEntity.ok(
                addressService.updateAddress(
                        authentication.getName(), id, request));
    }

    // 5. Delete address
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteAddress(
            Authentication authentication,
            @PathVariable Long id) {

        addressService.deleteAddress(authentication.getName(), id);

        return ResponseEntity.ok(
                Map.of("message", "Address deleted successfully"));
    }

    // 6. Set default address
    @PatchMapping("/{id}/default")
    public ResponseEntity<AddressResponse> setDefaultAddress(
            Authentication authentication,
            @PathVariable Long id) {

        return ResponseEntity.ok(
                addressService.setDefaultAddress(
                        authentication.getName(), id));
    }
}
