
package com.example.ithape_enterprises.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.ithape_enterprises.entity.User;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    // Find user by mobile number
    Optional<User> findByMobileNumber(String mobileNumber);

    // Check whether mobile number already exists
    boolean existsByMobileNumber(String mobileNumber);

    // Find only active users (not soft-deleted)
    @Query("""
            SELECT u
            FROM User u
            WHERE u.mobileNumber = :mobileNumber
              AND u.isDeleted = false
            """)
    Optional<User> findActiveUserByMobileNumber(
            @Param("mobileNumber") String mobileNumber);

    // Count active customer accounts, excluding administrators
    @Query("""
            SELECT COUNT(u)
            FROM User u
            WHERE u.isDeleted = false
              AND u.role = 'USER'
            """)
    long countActiveCustomers();

    // Get all active customers, newest first
    @Query("""
            SELECT u
            FROM User u
            WHERE u.isDeleted = false
              AND u.role = 'USER'
            ORDER BY u.createdAt DESC
            """)
    List<User> findAllActiveCustomers();

    // Get an active customer by ID
    @Query("""
            SELECT u
            FROM User u
            WHERE u.id = :id
              AND u.isDeleted = false
              AND u.role = 'USER'
            """)
    Optional<User> findActiveCustomerById(@Param("id") Long id);

    // Search active customers by name or mobile number
    @Query("""
            SELECT u
            FROM User u
            WHERE u.isDeleted = false
              AND u.role = 'USER'
              AND (
                  LOWER(u.fullName) LIKE LOWER(CONCAT('%', :keyword, '%'))
                  OR u.mobileNumber LIKE CONCAT('%', :keyword, '%')
              )
            ORDER BY u.createdAt DESC
            """)
    List<User> searchActiveCustomers(
            @Param("keyword") String keyword);

    // Find a customer regardless of deleted status.
    // Used for customer account activation/deactivation.
    @Query("""
            SELECT u
            FROM User u
            WHERE u.id = :id
              AND u.role = 'USER'
            """)
    Optional<User> findCustomerByIdIncludingDeleted(
            @Param("id") Long id);
}
