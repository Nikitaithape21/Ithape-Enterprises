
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

        private String getAuthenticatedMobile(Authentication authentication) {
                if (authentication == null || !authentication.isAuthenticated()) {
                        throw new org.springframework.web.server.ResponseStatusException(
                                        HttpStatus.UNAUTHORIZED,
                                        "Authentication is required");
                }

                return authentication.getName();
        }

        @PostMapping
        public ResponseEntity<AddressResponse> addAddress(
                        Authentication authentication,
                        @Valid @RequestBody AddressRequest request) {

                return ResponseEntity.status(HttpStatus.CREATED)
                                .body(addressService.addAddress(
                                                getAuthenticatedMobile(authentication), request));
        }

        @GetMapping
        public ResponseEntity<List<AddressResponse>> getAllAddresses(
                        Authentication authentication) {

                return ResponseEntity.ok(
                                addressService.getAllAddresses(
                                                getAuthenticatedMobile(authentication)));
        }

        @GetMapping("/{id}")
        public ResponseEntity<AddressResponse> getAddressById(
                        Authentication authentication,
                        @PathVariable Long id) {

                return ResponseEntity.ok(
                                addressService.getAddressById(
                                                getAuthenticatedMobile(authentication), id));
        }

        @PutMapping("/{id}")
        public ResponseEntity<AddressResponse> updateAddress(
                        Authentication authentication,
                        @PathVariable Long id,
                        @Valid @RequestBody AddressRequest request) {

                return ResponseEntity.ok(
                                addressService.updateAddress(
                                                getAuthenticatedMobile(authentication), id, request));
        }

        @DeleteMapping("/{id}")
        public ResponseEntity<Map<String, String>> deleteAddress(
                        Authentication authentication,
                        @PathVariable Long id) {

                addressService.deleteAddress(
                                getAuthenticatedMobile(authentication), id);

                return ResponseEntity.ok(
                                Map.of("message", "Address deleted successfully"));
        }

        @PatchMapping("/{id}/default")
        public ResponseEntity<AddressResponse> setDefaultAddress(
                        Authentication authentication,
                        @PathVariable Long id) {

                return ResponseEntity.ok(
                                addressService.setDefaultAddress(
                                                getAuthenticatedMobile(authentication), id));
        }
}
