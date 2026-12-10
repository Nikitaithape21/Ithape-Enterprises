
package com.example.ithape_enterprises.service;

import com.example.ithape_enterprises.config.Msg91Properties;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.json.JsonMapper;

import org.springframework.stereotype.Service;

import java.io.IOException;
import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;

@Service
public class Msg91Service {

        private final Msg91Properties msg91Properties;
        private final JsonMapper objectMapper;
        private final HttpClient httpClient;

        public Msg91Service(
                        Msg91Properties msg91Properties,
                        JsonMapper objectMapper) {

                this.msg91Properties = msg91Properties;
                this.objectMapper = objectMapper;

                this.httpClient = HttpClient.newBuilder()
                                .connectTimeout(Duration.ofSeconds(10))
                                .build();
        }

        /**
         * Send OTP through MSG91.
         */
        public void sendOtp(String mobileNumber) {

                validateConfiguration();

                String formattedMobile = formatMobileNumber(mobileNumber);

                String url = msg91Properties.getBaseUrl()
                                + "?template_id=" + encode(msg91Properties.getTemplateId())
                                + "&mobile=" + encode(formattedMobile)
                                + "&otp_length=6"
                                + "&otp_expiry=5";

                HttpRequest request = HttpRequest.newBuilder()
                                .uri(URI.create(url))
                                .timeout(Duration.ofSeconds(20))
                                .header("authkey", msg91Properties.getAuthKey())
                                .header("Accept", "application/json")
                                .POST(HttpRequest.BodyPublishers.noBody())
                                .build();

                JsonNode response = executeRequest(request);

                if (!"success".equalsIgnoreCase(response.path("type").asText())) {
                        throw new IllegalStateException(
                                        "MSG91 could not send the OTP. Please try again later.");
                }
        }

        /**
         * Verify OTP through MSG91.
         *
         * Returns false only when MSG91 explicitly rejects the OTP.
         * Provider errors throw an exception.
         */
        public boolean verifyOtp(String mobileNumber, String otp) {

                validateConfiguration();

                String formattedMobile = formatMobileNumber(mobileNumber);

                if (otp == null || !otp.matches("^[0-9]{6}$")) {
                        throw new IllegalArgumentException(
                                        "Enter a valid six-digit OTP.");
                }

                String url = msg91Properties.getBaseUrl()
                                + "/verify"
                                + "?mobile=" + encode(formattedMobile)
                                + "&otp=" + encode(otp);

                HttpRequest request = HttpRequest.newBuilder()
                                .uri(URI.create(url))
                                .timeout(Duration.ofSeconds(20))
                                .header("authkey", msg91Properties.getAuthKey())
                                .header("Accept", "application/json")
                                .GET()
                                .build();

                JsonNode response = executeRequest(request);

                String type = response.path("type").asText();

                if ("success".equalsIgnoreCase(type)) {
                        return true;
                }

                if ("error".equalsIgnoreCase(type)) {
                        return false;
                }

                throw new IllegalStateException(
                                "Unexpected response from MSG91 OTP verification service.");
        }

        /**
         * Execute HTTP request and parse JSON response.
         */
        private JsonNode executeRequest(HttpRequest request) {

                try {
                        HttpResponse<String> response = httpClient.send(
                                        request,
                                        HttpResponse.BodyHandlers.ofString());

                        if (response.statusCode() < 200
                                        || response.statusCode() >= 300) {

                                throw new IllegalStateException(
                                                "MSG91 service request failed.");
                        }

                        return objectMapper.readTree(response.body());

                } catch (InterruptedException exception) {

                        Thread.currentThread().interrupt();

                        throw new IllegalStateException(
                                        "MSG91 request was interrupted.");

                } catch (IOException exception) {

                        throw new IllegalStateException(
                                        "Unable to communicate with MSG91.");

                } catch (tools.jackson.core.JacksonException exception) {

                        throw new IllegalStateException(
                                        "Invalid response received from MSG91.");
                }
        }

        /**
         * Validate MSG91 configuration.
         */
        private void validateConfiguration() {

                if (msg91Properties.getAuthKey() == null
                                || msg91Properties.getAuthKey().isBlank()
                                || msg91Properties.getTemplateId() == null
                                || msg91Properties.getTemplateId().isBlank()
                                || msg91Properties.getBaseUrl() == null
                                || msg91Properties.getBaseUrl().isBlank()) {

                        throw new IllegalStateException(
                                        "MSG91 configuration is missing. Check your environment variables.");
                }
        }

        /**
         * Format Indian mobile number for MSG91.
         */
        private String formatMobileNumber(String mobileNumber) {

                if (mobileNumber == null) {
                        throw new IllegalArgumentException(
                                        "Mobile number is required.");
                }

                String mobile = mobileNumber.trim();

                if (mobile.matches("^[0-9]{10}$")) {
                        return "91" + mobile;
                }

                if (mobile.matches("^91[0-9]{10}$")) {
                        return mobile;
                }

                throw new IllegalArgumentException(
                                "Enter a valid Indian mobile number.");
        }

        /**
         * URL encode parameters.
         */
        private String encode(String value) {

                return URLEncoder.encode(
                                value,
                                StandardCharsets.UTF_8);
        }
}
