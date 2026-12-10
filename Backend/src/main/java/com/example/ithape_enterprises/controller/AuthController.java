
package com.example.ithape_enterprises.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.ithape_enterprises.dto.AuthResponse;
import com.example.ithape_enterprises.dto.LoginRequest;
import com.example.ithape_enterprises.dto.ProfileUpdateRequest;
import com.example.ithape_enterprises.dto.RegistrationRequest;
import com.example.ithape_enterprises.dto.UserResponse;
import com.example.ithape_enterprises.entity.User;
import com.example.ithape_enterprises.repository.UserRepository;
import com.example.ithape_enterprises.service.AuthService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

        private final AuthService authService;
        private final UserRepository userRepository;

        public AuthController(
                        AuthService authService,
                        UserRepository userRepository) {

                this.authService = authService;
                this.userRepository = userRepository;
        }

        // Customer registration - OTP verification required
        @PostMapping("/register")
        public ResponseEntity<AuthResponse> register(
                        @Valid @RequestBody RegistrationRequest request) {

                AuthResponse response = authService.register(request);

                return ResponseEntity
                                .status(HttpStatus.CREATED)
                                .body(response);
        }

        // Customer login
        @PostMapping("/login")
        public ResponseEntity<AuthResponse> login(
                        @Valid @RequestBody LoginRequest request) {

                AuthResponse response = authService.login(request);

                return ResponseEntity.ok(response);
        }

        // Get logged-in user profile
        @GetMapping("/me")
        public ResponseEntity<UserResponse> getCurrentUser(
                        Authentication authentication) {

                if (authentication == null
                                || !authentication.isAuthenticated()) {
                        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
                }

                String mobileNumber = authentication.getName();

                User user = userRepository
                                .findActiveUserByMobileNumber(mobileNumber)
                                .orElse(null);

                if (user == null) {
                        return ResponseEntity.notFound().build();
                }

                return ResponseEntity.ok(new UserResponse(user));
        }

        // Update logged-in user profile
        @PutMapping("/profile")
        public ResponseEntity<UserResponse> updateProfile(
                        Authentication authentication,
                        @Valid @RequestBody ProfileUpdateRequest request) {

                if (authentication == null
                                || !authentication.isAuthenticated()) {
                        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
                }

                String mobileNumber = authentication.getName();

                User user = userRepository
                                .findActiveUserByMobileNumber(mobileNumber)
                                .orElse(null);

                if (user == null) {
                        return ResponseEntity.notFound().build();
                }

                user.setFullName(request.getFullName().trim());

                String address = request.getAddress();

                user.setAddress(
                                address == null || address.isBlank()
                                                ? null
                                                : address.trim());

                User updatedUser = userRepository.save(user);

                return ResponseEntity.ok(new UserResponse(updatedUser));
        }
}
