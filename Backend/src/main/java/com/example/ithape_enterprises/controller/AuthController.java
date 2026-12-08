
package com.example.ithape_enterprises.controller;

import java.util.Optional;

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

    // User Registration
    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(
            @Valid @RequestBody RegistrationRequest request) {

        AuthResponse response = authService.register(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // User Login
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(
            @Valid @RequestBody LoginRequest request) {

        AuthResponse response = authService.login(request);

        return ResponseEntity.ok(response);
    }

    // Get Logged-in User Profile
    @GetMapping("/me")
    public ResponseEntity<UserResponse> getCurrentUser(
            Authentication authentication) {

        String mobileNumber = authentication.getName();

        Optional<User> userOptional =
                userRepository.findByMobileNumber(mobileNumber);

        if (userOptional.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        UserResponse response =
                new UserResponse(userOptional.get());

        return ResponseEntity.ok(response);
    }

    // Update Logged-in User Profile
    @PutMapping("/profile")
    public ResponseEntity<UserResponse> updateProfile(
            Authentication authentication,
            @Valid @RequestBody ProfileUpdateRequest request) {

        String mobileNumber = authentication.getName();

        Optional<User> userOptional =
                userRepository.findByMobileNumber(mobileNumber);

        if (userOptional.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        User user = userOptional.get();

        user.setFullName(request.getFullName().trim());

        String address = request.getAddress();

        user.setAddress(
                address == null || address.isBlank()
                        ? null
                        : address.trim()
        );

        User updatedUser = userRepository.save(user);

        return ResponseEntity.ok(
                new UserResponse(updatedUser)
        );
    }
}
