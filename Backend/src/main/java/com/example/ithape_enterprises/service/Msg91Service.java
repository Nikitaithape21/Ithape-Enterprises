
package com.example.ithape_enterprises.service;

import com.example.ithape_enterprises.config.Msg91Properties;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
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
    private final ObjectMapper objectMapper;
    private final HttpClient httpClient;

    public Msg91Service(
            Msg91Properties msg91Properties,
            ObjectMapper objectMapper) {
        this.msg91Properties = msg91Properties;
        this.objectMapper = objectMapper;

        this.httpClient = HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(10))
                .build();
    }

    public void sendOtp(String mobileNumber) {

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

        if (!"success".equalsIgnoreCase(
                response.path("type").asText())) {
            throw new IllegalStateException(
                    "Unable to send OTP. Please try again.");
        }
    }

    public boolean verifyOtp(String mobileNumber, String otp) {

        String formattedMobile = formatMobileNumber(mobileNumber);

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

        return "success".equalsIgnoreCase(
                response.path("type").asText());
    }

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
        }
    }

    private String formatMobileNumber(String mobileNumber) {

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

    private String encode(String value) {
        return URLEncoder.encode(
                value,
                StandardCharsets.UTF_8);
    }
}
