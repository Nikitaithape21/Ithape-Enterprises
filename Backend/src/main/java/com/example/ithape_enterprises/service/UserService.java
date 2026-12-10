
package com.example.ithape_enterprises.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.example.ithape_enterprises.dto.UserResponse;
import com.example.ithape_enterprises.entity.User;
import com.example.ithape_enterprises.repository.UserRepository;

@Service
@Transactional
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // Get all active customers
    @Transactional(readOnly = true)
    public List<UserResponse> getAllCustomers() {

        return userRepository.findAllActiveCustomers()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // Get customer details by ID
    @Transactional(readOnly = true)
    public UserResponse getCustomerById(Long customerId) {

        User user = userRepository.findActiveCustomerById(customerId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Customer not found"
                ));

        return mapToResponse(user);
    }

    // Search customers by name or mobile number
    @Transactional(readOnly = true)
    public List<UserResponse> searchCustomers(String keyword) {

        if (keyword == null || keyword.isBlank()) {
            return getAllCustomers();
        }

        return userRepository.searchActiveCustomers(keyword.trim())
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // Activate or deactivate a customer account
    public UserResponse updateCustomerStatus(
            Long customerId,
            boolean active) {

        User user = userRepository
                .findCustomerByIdIncludingDeleted(customerId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Customer not found"
                ));

        // isDeleted = true means the account is deactivated
        user.setDeleted(!active);

        User updatedUser = userRepository.save(user);

        return mapToResponse(updatedUser);
    }

    // Map User entity to response DTO
    private UserResponse mapToResponse(User user) {

        UserResponse response = new UserResponse();

        response.setId(user.getId());
        response.setFullName(user.getFullName());
        response.setMobileNumber(user.getMobileNumber());
        response.setRole(user.getRole());
        response.setAddress(user.getAddress());
        response.setCreatedAt(user.getCreatedAt());
        response.setUpdatedAt(user.getUpdatedAt());

        return response;
    }
}
