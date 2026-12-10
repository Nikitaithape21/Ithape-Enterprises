
package com.example.ithape_enterprises.repository;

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
    @Query("SELECT u FROM User u WHERE u.mobileNumber = :mobileNumber AND u.isDeleted = false")
    Optional<User> findActiveUserByMobileNumber(
            @Param("mobileNumber") String mobileNumber);

}
