
package com.example.ithape_enterprises.service;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.ithape_enterprises.dto.AuthResponse;
import com.example.ithape_enterprises.dto.LoginRequest;
import com.example.ithape_enterprises.dto.RegistrationRequest;
import com.example.ithape_enterprises.entity.User;
import com.example.ithape_enterprises.repository.UserRepository;
import com.example.ithape_enterprises.security.JwtService;

@Service
public class AuthService {

        private final UserRepository userRepository;
        private final PasswordEncoder passwordEncoder;
        private final JwtService jwtService;
        private final OtpService otpService;

        public AuthService(
                        UserRepository userRepository,
                        PasswordEncoder passwordEncoder,
                        JwtService jwtService,
                        OtpService otpService) {

                this.userRepository = userRepository;
                this.passwordEncoder = passwordEncoder;
                this.jwtService = jwtService;
                this.otpService = otpService;
        }

        // Customer registration - OTP verification required
        @Transactional
        public AuthResponse register(RegistrationRequest request) {

                String mobileNumber = normalizeMobileNumber(request.getMobileNumber());

                if (userRepository.existsByMobileNumber(mobileNumber)) {
                        throw new IllegalArgumentException(
                                        "Mobile number is already registered.");
                }

                // Consume verified OTP proof before creating the account.
                otpService.consumeVerifiedOtp(mobileNumber);

                User user = new User();
                user.setFullName(request.getFullName().trim());
                user.setMobileNumber(mobileNumber);
                user.setPassword(
                                passwordEncoder.encode(request.getPassword()));
                user.setRole("USER");
                user.setDeleted(false);

                User savedUser = userRepository.save(user);

                return createAuthResponse(
                                savedUser,
                                "Registration successful");
        }

        // Customer login
        public AuthResponse login(LoginRequest request) {

                User user = authenticateUser(request);

                if (!"USER".equalsIgnoreCase(user.getRole())) {
                        throw new IllegalArgumentException(
                                        "Please use the appropriate login portal.");
                }

                return createAuthResponse(
                                user,
                                "Login successful");
        }

        // Admin login
        public AuthResponse adminLogin(LoginRequest request) {

                User user = authenticateUser(request);

                if (!"ADMIN".equalsIgnoreCase(user.getRole())) {
                        throw new IllegalArgumentException(
                                        "Access denied. Administrator account required.");
                }

                return createAuthResponse(
                                user,
                                "Admin login successful");
        }

        // Authenticate only active users
        private User authenticateUser(LoginRequest request) {

                String mobileNumber = normalizeMobileNumber(request.getMobileNumber());

                User user = userRepository
                                .findActiveUserByMobileNumber(mobileNumber)
                                .orElseThrow(() -> new IllegalArgumentException(
                                                "Invalid mobile number or password."));

                if (!passwordEncoder.matches(
                                request.getPassword(),
                                user.getPassword())) {

                        throw new IllegalArgumentException(
                                        "Invalid mobile number or password.");
                }

                return user;
        }

        // Generate JWT and authentication response
        private AuthResponse createAuthResponse(
                        User user,
                        String message) {

                String token = jwtService.generateToken(
                                user.getMobileNumber(),
                                user.getRole());

                return new AuthResponse(
                                message,
                                user.getId(),
                                user.getFullName(),
                                user.getMobileNumber(),
                                user.getRole(),
                                token);
        }

        // Normalize Indian mobile numbers to 10 digits
        private String normalizeMobileNumber(String mobileNumber) {

                if (mobileNumber == null) {
                        throw new IllegalArgumentException(
                                        "Mobile number is required.");
                }

                String mobile = mobileNumber.trim();

                if (mobile.matches("^91[0-9]{10}$")) {
                        mobile = mobile.substring(2);
                }

                if (!mobile.matches("^[0-9]{10}$")) {
                        throw new IllegalArgumentException(
                                        "Enter a valid 10-digit Indian mobile number.");
                }

                return mobile;
        }
}
