package com.platine.woolworks.authentification;


import com.platine.woolworks.TestConfig;
import org.junit.jupiter.api.Test;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.Import;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import org.springframework.web.server.ResponseStatusException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.platine.woolworks.authentication.service.AuthenticationService;
import com.platine.woolworks.authentication.web.request.AuthenticationRequest;
import com.platine.woolworks.authentication.web.request.RegisterRequest;
import com.platine.woolworks.authentication.web.response.AuthenticationResponse;

@SpringBootTest
@AutoConfigureMockMvc
@Import(TestConfig.class)
class AuthenticationControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private AuthenticationService service;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void registerWithSuccesTest() throws Exception {
        RegisterRequest request = new RegisterRequest("testUsername", "testPassord", "test@test.com");

        AuthenticationResponse response = AuthenticationResponse.builder().token("token_test").build();

        when(service.register(any(RegisterRequest.class))).thenReturn(response);

        mockMvc.perform(post("/api/v1/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").value("token_test"));
    }

    @Test
    void registerWithBadRequestTest() throws Exception {
        RegisterRequest request = new RegisterRequest("", "", "");

        when(service.register(any(RegisterRequest.class)))
                .thenThrow(new ResponseStatusException(HttpStatus.BAD_REQUEST));

        mockMvc.perform(post("/api/v1/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest());
    }

    @Test
    void authentificationWithSuccessTest() throws Exception {
        AuthenticationRequest request = new AuthenticationRequest("test@test.com", "testPassword");

        AuthenticationResponse response = AuthenticationResponse.builder().token("token_test").build();

        when(service.authenticate(any(AuthenticationRequest.class))).thenReturn(response);

        mockMvc.perform(post("/api/v1/auth/authenticate")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").value("token_test"));
    }

    @Test
    void authentificationWithUnauthaurizedTest() throws Exception {
        AuthenticationRequest request = new AuthenticationRequest("", "");

        when(service.authenticate(any(AuthenticationRequest.class)))
                .thenThrow(new ResponseStatusException(HttpStatus.UNAUTHORIZED));

        mockMvc.perform(post("/api/v1/auth/authenticate")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isUnauthorized());
    }    
}
