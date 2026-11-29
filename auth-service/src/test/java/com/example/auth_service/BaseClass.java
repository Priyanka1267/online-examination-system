
package com.example.auth_service;

import org.junit.jupiter.api.BeforeEach;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.servlet.MockMvc;

import org.springframework.cloud.contract.verifier.messaging.boot.AutoConfigureMessageVerifier;
import io.restassured.module.mockmvc.RestAssuredMockMvc;

@SpringBootTest
@AutoConfigureMockMvc
@TestPropertySource(properties = "eureka.client.enabled=false")
public abstract class BaseClass {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BCryptPasswordEncoder encoder;

    @BeforeEach
    public void setup() {
        User user = userRepository.findByEmail("student@gmail.com")
                .orElse(new User());

        user.setEmail("student@gmail.com");
        user.setPassword(encoder.encode("Test@123"));
        user.setRole("STUDENT");

        userRepository.save(user);

        RestAssuredMockMvc.mockMvc(mockMvc);
    }
}
