
package com.example.ithape_enterprises.repository;

import com.example.ithape_enterprises.entity.OtpVerification;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;

import java.util.Optional;

public interface OtpVerificationRepository
        extends JpaRepository<OtpVerification, Long> {

    // Lock the latest OTP record while sending or verifying an OTP.
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    Optional<OtpVerification> findFirstByMobileNumberOrderByCreatedAtDesc(
            String mobileNumber);

    // Lock the verified registration proof while consuming it.
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    Optional<OtpVerification> findFirstByMobileNumberAndVerifiedTrueAndConsumedFalseOrderByCreatedAtDesc(
            String mobileNumber);
}
