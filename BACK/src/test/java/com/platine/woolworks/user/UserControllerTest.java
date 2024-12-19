package com.platine.woolworks.user;

import com.platine.woolworks.TestConfig;
import static org.junit.jupiter.api.Assertions.assertEquals;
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
import org.springframework.security.test.context.support.WithMockUser;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import org.springframework.web.server.ResponseStatusException;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.platine.woolworks.authentication.domain.MyUserAuthentication;
import com.platine.woolworks.authentication.service.AuthenticationService;
import com.platine.woolworks.user.dto.UserDto;
import com.platine.woolworks.user.model.UpdateRequest;

@SpringBootTest
@AutoConfigureMockMvc
@Import(TestConfig.class)
public class UserControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private AuthenticationService service;


    @Test
    void requestPasswordResetTest() throws Exception {
        when(service.sendPasswordResetEmail("email@test.com", "en")).thenReturn(true);
        mockMvc.perform(post("/api/v1/user/send/email")
            .param("email", "email@test.com")
            .contentType(MediaType.APPLICATION_JSON))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.message").value("Password reset email sent."));
    }

    @Test
    void requestPasswordResetWithNotFoundTest() throws Exception {
        when(service.sendPasswordResetEmail("email@test.com", "en")).thenReturn(true);
        mockMvc.perform(post("/api/v1/user/send/email")
            .contentType(MediaType.APPLICATION_JSON))
        .andExpect(status().isBadRequest());
    }

    @Test
    void resetPasswordTest() throws Exception {
        when(service.resetPasswordWithToken(any(String.class), any(String.class)))
            .thenReturn(true);
        mockMvc.perform(post("/api/v1/user/password/email")
            .param("token", "token_test")
            .param("newPassword", "newPassword")
            .contentType(MediaType.APPLICATION_JSON))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.message").value("Password reset successfully."));
    }

    @Test
    void resetPasswordWithNotFoundTest() throws Exception {
        when(service.resetPasswordWithToken(any(String.class), any(String.class)))
        .thenThrow(new ResponseStatusException(HttpStatus.NOT_FOUND));

        mockMvc.perform(post("/api/v1/user/password/email")
            .param("token", "token_test")
            .param("newPassword", "newPassword"))
        .andExpect(status().isNotFound());
    }

    @Test
    void resetPasswordWithErrrorTest() throws Exception {
        when(service.resetPasswordWithToken(any(String.class), any(String.class)))
                .thenThrow(new ResponseStatusException(HttpStatus.BAD_REQUEST));

        mockMvc.perform(post("/api/v1/user/password/email")
                    .param("token", "token_test"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void updateTest() throws Exception {
        MyUserAuthentication user = MyUserAuthentication.builder()
            .username("test")
            .password("password")
            .email("test@test.com")
            .build();
        UpdateRequest request = UpdateRequest.builder()
            .username("test")
            .password("password")
            .build();
        when(service.updateUser(any(), any())).thenReturn(user);

		MvcResult res  = mockMvc.perform(post("/api/v1/user").with(user(user))
        .content(new ObjectMapper().writeValueAsString(request))
            .contentType(MediaType.APPLICATION_JSON))
        .andExpect(status().isOk()).andReturn();
        assertEquals(res.getResponse().getContentAsString(), new ObjectMapper().writeValueAsString(UserDto.builder()
        .id(user.getId())
        .username("test")
        .email("test@test.com").build()));
    }

    @Test
    @WithMockUser
    void updateErrorTest() throws Exception {
        mockMvc.perform(post("/api/v1/user")
            .contentType(MediaType.APPLICATION_JSON))
        .andExpect(status().isBadRequest());
    }

    @Test
    @WithMockUser
    void getCurrentUserTest() throws Exception {
        MyUserAuthentication user = MyUserAuthentication.builder()
            .id(1L)
            .username("bonjour les amis")
            .email("hihi@hihi.com")
            .build();

        mockMvc.perform(get("/api/v1/user").with(user(user))
            .contentType(MediaType.APPLICATION_JSON))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.id").value(user.getId()))
            .andExpect(jsonPath("$.username").value(user.getUsername()))
            .andExpect(jsonPath("$.email").value(user.getEmail()));
    }

    @Test
    void getCurrentUserUnauthorizedTest() throws Exception {
        mockMvc.perform(get("/api/v1/user")
            .contentType(MediaType.APPLICATION_JSON))
            .andExpect(status().isForbidden());
    }
}
