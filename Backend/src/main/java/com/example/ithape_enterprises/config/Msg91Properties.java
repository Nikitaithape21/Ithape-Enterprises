
package com.example.ithape_enterprises.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

@Component
public class Msg91Properties {

    @Value("${msg91.auth-key:}")
    private String authKey;

    @Value("${msg91.template-id:}")
    private String templateId;

    @Value("${msg91.base-url:https://control.msg91.com/api/v5/otp}")
    private String baseUrl;

    public String getAuthKey() {
        return authKey;
    }

    public String getTemplateId() {
        return templateId;
    }

    public String getBaseUrl() {
        return baseUrl;
    }
}
