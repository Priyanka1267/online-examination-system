
package com.example.auth_service;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class JwtServiceTest {

    private final JwtService jwtService = new JwtService();

    @Test
    void testGenerateToken() {
        String token = jwtService.generateToken("test@gmail.com");

        assertNotNull(token);
        assertFalse(token.isEmpty());
    }

    @Test
    void testExtractEmail() {
        String token = jwtService.generateToken("test@gmail.com");

        String email = jwtService.extractEmail(token);

        assertEquals("test@gmail.com", email);
    }

    @Test
    void testValidToken() {
        String token = jwtService.generateToken("test@gmail.com");

        assertTrue(jwtService.isTokenValid(token));
    }
}
