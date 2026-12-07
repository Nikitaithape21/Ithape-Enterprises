
package com.example.ithape_enterprises.service;

import com.example.ithape_enterprises.dto.AuthResponse;
import com.example.ithape_enterprises.dto.LoginRequest;
import com.example.ithape_enterprises.dto.RegistrationRequest;
import com.example.ithape_enterprises.entity.User;
import com.example.ithape_enterprises.repository.UserRepository;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public AuthResponse register(RegistrationRequest request) {

        if (userRepository.existsByMobileNumber(request.getMobileNumber())) {
            throw new IllegalArgumentException(
                    "Mobile number is already registered"
            );
        }

        User user = new User();
        user.setFullName(request.getFullName().trim());
        user.setMobileNumber(request.getMobileNumber());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole("USER");

        User savedUser = userRepository.save(user);

        return new AuthResponse(
                "Registration successful",
                savedUser.getId(),
                savedUser.getFullName(),
                savedUser.getMobileNumber(),
                savedUser.getRole()
        );
    }

    public AuthResponse login(LoginRequest request) {

        User user = userRepository.findByMobileNumber(
                request.getMobileNumber()
        ).orElseThrow(() ->
                new IllegalArgumentException(
                        "Invalid mobile number or password"
                )
        );

        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPassword())) {

            throw new IllegalArgumentException(
                    "Invalid mobile number or password"
            );
        }

        return new AuthResponse(
                "Login successful",
                user.getId(),
                user.getFullName(),
                user.getMobileNumber(),
                user.getRole()
        );
    }
}
