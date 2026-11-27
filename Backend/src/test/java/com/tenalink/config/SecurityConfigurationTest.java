package com.tenalink.config;

import org.junit.jupiter.api.Test;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;

class SecurityConfigurationTest {

    @Test
    void allowsLocalViteOriginsAndKeepsExternalOriginsRestricted() {
        CorsConfigurationSource source = new SecurityConfiguration()
                .corsConfigurationSource(
                        "http://localhost:5173",
                        "http://localhost:[*],http://127.0.0.1:[*]"
                );
        CorsConfiguration cors = source.getCorsConfiguration(
                new MockHttpServletRequest("OPTIONS", "/api/v1/auth/register")
        );

        assertEquals("http://localhost:5173", cors.checkOrigin("http://localhost:5173"));
        assertEquals("http://localhost:5174", cors.checkOrigin("http://localhost:5174"));
        assertEquals("http://127.0.0.1:5173", cors.checkOrigin("http://127.0.0.1:5173"));
        assertNull(cors.checkOrigin("https://untrusted.example"));
    }
}
