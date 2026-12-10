
package com.example.ithape_enterprises.service;

import com.example.ithape_enterprises.entity.OtpVerification;
import com.example.ithape_enterprises.repository.OtpVerificationRepository;
import com.example.ithape_enterprises.repository.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
public class OtpService {

    private final Msg91Service msg91Service;
    private final OtpVerificationRepository otpRepository;
    private final UserRepository userRepository;

    @Value("${app.otp.expiration-minutes:5}")
    private long expirationMinutes;

    @Value("${app.otp.resend-cooldown-seconds:60}")
    private long resendCooldownSeconds;

    @Value("${app.otp.max-attempts:5}")
    private int maxAttempts;

    public OtpService(
            Msg91Service msg91Service,
            OtpVerificationRepository otpRepository,
            UserRepository userRepository) {

        this.msg91Service = msg91Service;
        this.otpRepository = otpRepository;
        this.userRepository = userRepository;
    }

    /**
     * Sends an OTP using MSG91.
     */
    @Transactional
    public String sendOtp(String mobileNumber) {

        String mobile = normalizeMobileNumber(mobileNumber);

        if (userRepository.existsByMobileNumber(mobile)) {
            throw new IllegalArgumentException(
                    "An account already exists with this mobile number.");
        }

        LocalDateTime now = LocalDateTime.now();

        OtpVerification verification = otpRepository
                .findFirstByMobileNumberOrderByCreatedAtDesc(mobile)
                .orElse(null);

        if (verification == null) {

            verification = new OtpVerification();
            verification.setMobileNumber(mobile);
            verification.setVerificationAttempts(0);

        } else {

            boolean challengeExpired = verification.getExpiresAt() == null
                    || !now.isBefore(verification.getExpiresAt());

            // Do not invalidate an active verified registration proof.
            if (verification.isVerified()
                    && !verification.isConsumed()
                    && !challengeExpired) {

                throw new IllegalStateException(
                        "Mobile number is already verified. Please complete registration.");
            }

            // Enforce resend cooldown.
            if (verification.getLastSentAt() != null) {

                LocalDateTime nextAllowedTime = verification.getLastSentAt()
                        .plusSeconds(resendCooldownSeconds);

                if (now.isBefore(nextAllowedTime)) {
                    throw new IllegalStateException(
                            "Please wait before requesting another OTP.");
                }
            }

            // Do not allow resending to bypass the attempt limit
            // while the current challenge is still active.
            if (!challengeExpired
                    && verification.getVerificationAttempts() >= maxAttempts) {

                throw new IllegalStateException(
                        "Maximum OTP verification attempts reached. Please try again after the OTP expires.");
            }

            // Reset attempts only after the previous challenge expires.
            if (challengeExpired) {
                verification.setVerificationAttempts(0);
            }
        }

        verification.setVerified(false);
        verification.setConsumed(false);
        verification.setLastSentAt(now);
        verification.setExpiresAt(now.plusMinutes(expirationMinutes));

        otpRepository.saveAndFlush(verification);

        try {
            msg91Service.sendOtp(mobile);
        } catch (RuntimeException exception) {
            throw new IllegalStateException(
                    "Unable to send OTP. Please try again later.");
        }

        return "OTP sent successfully.";
    }

    /**
     * Verifies the OTP through MSG91.
     */
    @Transactional(noRollbackFor = InvalidOtpException.class)
    public String verifyOtp(String mobileNumber, String otp) {

        String mobile = normalizeMobileNumber(mobileNumber);

        if (otp == null || !otp.matches("^[0-9]{6}$")) {
            throw new IllegalArgumentException(
                    "Enter a valid six-digit OTP.");
        }

        OtpVerification verification = otpRepository
                .findFirstByMobileNumberOrderByCreatedAtDesc(mobile)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Please request an OTP first."));

        if (verification.isConsumed()) {
            throw new IllegalStateException(
                    "This verification has already been used.");
        }

        if (verification.isVerified()) {
            throw new IllegalStateException(
                    "This mobile number is already verified.");
        }

        LocalDateTime now = LocalDateTime.now();

        if (verification.getExpiresAt() == null
                || !now.isBefore(verification.getExpiresAt())) {

            throw new IllegalStateException(
                    "OTP has expired. Please request a new OTP.");
        }

        if (verification.getVerificationAttempts() >= maxAttempts) {
            throw new IllegalStateException(
                    "Maximum OTP verification attempts reached.");
        }

        // Count this verification attempt.
        verification.setVerificationAttempts(
                verification.getVerificationAttempts() + 1);

        boolean valid = msg91Service.verifyOtp(mobile, otp);

        if (!valid) {

            otpRepository.saveAndFlush(verification);

            // The failed attempt must remain saved.
            throw new InvalidOtpException(
                    "Invalid OTP. Please try again.");
        }

        verification.setVerified(true);

        otpRepository.saveAndFlush(verification);

        return "Mobile number verified successfully.";
    }

    /**
     * Consumes the verified proof during registration.
     */
    @Transactional
    public void consumeVerifiedOtp(String mobileNumber) {

        String mobile = normalizeMobileNumber(mobileNumber);

        OtpVerification verification = otpRepository
                .findFirstByMobileNumberAndVerifiedTrueAndConsumedFalseOrderByCreatedAtDesc(
                        mobile)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Please verify your mobile number before registration."));

        LocalDateTime now = LocalDateTime.now();

        if (verification.getExpiresAt() == null
                || !now.isBefore(verification.getExpiresAt())) {

            throw new IllegalStateException(
                    "Mobile verification has expired. Please verify again.");
        }

        verification.setConsumed(true);

        otpRepository.saveAndFlush(verification);
    }

    /**
     * Validates Indian mobile numbers supported by MSG91.
     */
    private String normalizeMobileNumber(String mobileNumber) {

        if (mobileNumber == null) {
            throw new IllegalArgumentException(
                    "Mobile number is required.");
        }

        String mobile = mobileNumber.trim();

        boolean tenDigitNumber = mobile.matches("^[0-9]{10}$");

        boolean countryCodeNumber = mobile.matches("^91[0-9]{10}$");

        if (!tenDigitNumber && !countryCodeNumber) {
            throw new IllegalArgumentException(
                    "Enter a valid 10-digit Indian mobile number, optionally with the 91 country code.");
        }

        return mobile;
    }

    /**
     * Exception for an invalid OTP.
     */
    public static class InvalidOtpException
            extends IllegalArgumentException {

        public InvalidOtpException(String message) {
            super(message);
        }
    }
}
