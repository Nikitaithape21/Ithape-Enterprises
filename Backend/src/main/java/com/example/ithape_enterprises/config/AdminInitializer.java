
package com.example.ithape_enterprises.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.example.ithape_enterprises.entity.User;
import com.example.ithape_enterprises.repository.UserRepository;

@Configuration
public class AdminInitializer {

    @Value("${app.admin.mobile-number:}")
    private String adminMobileNumber;

    @Value("${app.admin.password:}")
    private String adminPassword;

    @Bean
    public CommandLineRunner initializeAdmin(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        return args -> {

            // Skip initialization if credentials are not configured
            if (adminMobileNumber == null || adminMobileNumber.isBlank()
                    || adminPassword == null || adminPassword.isBlank()) {

                System.out.println(
                        "Admin initialization skipped: credentials not configured."
                );
                return;
            }

            // Do not create a duplicate admin account
            if (userRepository.existsByMobileNumber(adminMobileNumber)) {
                System.out.println("Admin account already exists.");
                return;
            }

            User admin = new User();

            admin.setFullName("Administrator");
            admin.setMobileNumber(adminMobileNumber.trim());
            admin.setPassword(passwordEncoder.encode(adminPassword));
            admin.setRole("ADMIN");
            admin.setDeleted(false);

            userRepository.save(admin);

            System.out.println("Initial admin account created successfully.");
        };
    }
}
