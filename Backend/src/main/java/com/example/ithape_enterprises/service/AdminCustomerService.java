
package com.example.ithape_enterprises.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.example.ithape_enterprises.dto.AdminCustomerResponse;
import com.example.ithape_enterprises.entity.User;
import com.example.ithape_enterprises.repository.UserRepository;

@Service
@Transactional
public class AdminCustomerService {

    private final UserRepository userRepository;

    public AdminCustomerService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // GET ALL ACTIVE CUSTOMERS
    @Transactional(readOnly = true)
    public List<AdminCustomerResponse> getAllCustomers() {

        return userRepository.findAllActiveCustomers()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // GET CUSTOMER BY ID
    @Transactional(readOnly = true)
    public AdminCustomerResponse getCustomerById(Long customerId) {

        if (customerId == null || customerId <= 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid customer ID");
        }

        User customer = userRepository
                .findActiveCustomerById(customerId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Customer not found"));

        return mapToResponse(customer);
    }

    // ACTIVATE OR DEACTIVATE CUSTOMER
    public AdminCustomerResponse updateCustomerStatus(
            Long customerId,
            boolean active) {

        if (customerId == null || customerId <= 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid customer ID");
        }

        User customer = userRepository
                .findCustomerByIdIncludingDeleted(customerId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Customer not found"));

        // Prevent customer-management API from modifying admin accounts.
        if ("ADMIN".equalsIgnoreCase(customer.getRole())) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Admin accounts cannot be modified through customer management");
        }

        customer.setDeleted(!active);

        User updatedCustomer = userRepository.save(customer);

        return mapToResponse(updatedCustomer);
    }

    // MAP USER ENTITY TO SAFE RESPONSE DTO
    private AdminCustomerResponse mapToResponse(User user) {

        return new AdminCustomerResponse(
                user.getId(),
                user.getFullName(),
                user.getMobileNumber(),
                user.getAddress(),
                !user.isDeleted(),
                user.getCreatedAt(),
                user.getUpdatedAt());
    }
}
