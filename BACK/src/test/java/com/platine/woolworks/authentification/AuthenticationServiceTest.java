package com.platine.woolworks.authentification;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import org.mockito.MockitoAnnotations;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.server.ResponseStatusException;

import com.platine.woolworks.TestConfig;
import com.platine.woolworks.authentication.configuration.JwtService;
import com.platine.woolworks.authentication.configuration.UserRepository;
import com.platine.woolworks.authentication.domain.MyUserAuthentication;
import com.platine.woolworks.authentication.service.AuthenticationService;
import com.platine.woolworks.authentication.web.request.AuthenticationRequest;
import com.platine.woolworks.authentication.web.request.RegisterRequest;
import com.platine.woolworks.authentication.web.response.AuthenticationResponse;
import com.platine.woolworks.user.EmailService;
import com.platine.woolworks.user.model.UpdateRequest;

@SpringBootTest
@Import(TestConfig.class)
class AuthenticationServiceTest {

    @InjectMocks
    private AuthenticationService authenticationService;

    @Mock
    private UserRepository userRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private JwtService jwtService; 

    @Mock
    private AuthenticationManager authenticationManager;

    @Mock
    private EmailService emailService;


    private String email;

    @BeforeEach
    void init() {
        MockitoAnnotations.openMocks(this);
        this.email = "testuser@example.com"; 
    }

    @Test
    void testRegister() throws InterruptedException {
       RegisterRequest request = new RegisterRequest("test", "password", email);
        when(passwordEncoder.encode(request.password())).thenReturn("encoded_password");
        when(jwtService.generateToken(any(MyUserAuthentication.class))).thenReturn("mocked_token");
        AuthenticationResponse response = authenticationService.register(request);
        assertNotNull(response);
        assertNotNull(response.getToken());
    }

    @Test
    void testRegisterWithUpperCase() {
        RegisterRequest request = new RegisterRequest("test", "password", "testUSer@example.com");
        when(passwordEncoder.encode(request.password())).thenReturn("encoded_password");
        when(jwtService.generateToken(any(MyUserAuthentication.class))).thenReturn("mocked_token");
        AuthenticationResponse response = authenticationService.register(request);
        assertNotNull(response);
        assertNotNull(response.getToken());
    }

    @Test
    void testRegisterWithExistingEmail() {
        RegisterRequest request = new RegisterRequest("test", "password", email);
        when(passwordEncoder.encode(request.password())).thenReturn("encoded_password");
        MyUserAuthentication savedUser = MyUserAuthentication.builder()
        .username("test")
        .password("encoded_password")
        .email(email)
        .build();

        when(userRepository.findByEmail(email)).thenReturn(Optional.of(savedUser));
        ResponseStatusException exception = assertThrows(ResponseStatusException.class, () -> {
            authenticationService.register(request);
        });
        assertEquals(HttpStatus.CONFLICT, exception.getStatusCode());
        assertEquals("Email already exists: " + request.email(), exception.getReason());
    }

    @Test
    void testAuthenticateWithGoodEmail() {
       AuthenticationRequest request = new AuthenticationRequest(email, "password");
       MyUserAuthentication savedUser = MyUserAuthentication.builder()
        .username("test")
        .password("encoded_password")
        .email(email)
        .build();
       when(userRepository.findByEmail(email)).thenReturn(Optional.of(savedUser));
       when(jwtService.generateToken(any(MyUserAuthentication.class))).thenReturn("mocked_token");
       authenticationService.authenticate(request);
       AuthenticationResponse response = authenticationService.authenticate(request);
       assertNotNull(response);
       assertNotNull(response.getToken());
    }

    @Test
    void testAuthenticateWithGoodEmailInUpperCase() {
       AuthenticationRequest request = new AuthenticationRequest("testUSer@example.com", "password");
       MyUserAuthentication savedUser = MyUserAuthentication.builder()
        .username("test")
        .password("encoded_password")
        .email(email)
        .build();
       when(userRepository.findByEmail(email)).thenReturn(Optional.of(savedUser));
       when(jwtService.generateToken(any(MyUserAuthentication.class))).thenReturn("mocked_token");
       authenticationService.authenticate(request);
       AuthenticationResponse response = authenticationService.authenticate(request);
       assertNotNull(response);
       assertNotNull(response.getToken());
    }

    @Test
    void testAuthenticateWithUnknownEmail() {
       AuthenticationRequest request = new AuthenticationRequest(email, "password");
       ResponseStatusException exception = assertThrows(ResponseStatusException.class, () -> {
            authenticationService.authenticate(request);
        });
        assertEquals(HttpStatus.NOT_FOUND, exception.getStatusCode());
    }

    @Test
    void testRegisterWithInvalidPassword() {
        AuthenticationRequest request = new AuthenticationRequest(email, "password");
        MyUserAuthentication savedUser = MyUserAuthentication.builder()
            .username("test")
            .password("encoded_password")
            .email(email)
            .build();
       when(userRepository.findByEmail(email)).thenReturn(Optional.of(savedUser));
       when(authenticationManager.authenticate(any(UsernamePasswordAuthenticationToken.class)))
            .thenThrow(new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid credentials"));
        ResponseStatusException exception = assertThrows(ResponseStatusException.class, () -> {
            authenticationService.authenticate(request);
        });
        assertEquals(HttpStatus.UNAUTHORIZED, exception.getStatusCode());
        assertEquals("Invalid credentials", exception.getReason());
    }

    @Test
    void sendPasswordResetEmailWithUnknownEmailTest() {
        when(userRepository.findByEmail(email)).thenReturn(Optional.empty());
        ResponseStatusException exception = assertThrows(ResponseStatusException.class, () -> {
            authenticationService.sendPasswordResetEmail(email, "en");
        });
        assertEquals(HttpStatus.NOT_FOUND, exception.getStatusCode());
    }

    @Test
    void sendPasswordResetEmailTest() {
        MyUserAuthentication savedUser = MyUserAuthentication.builder()
            .username("test")
            .password("password")
            .email(email)
            .build();
        when(userRepository.findByEmail(email)).thenReturn(Optional.of(savedUser));
        when(jwtService.generateToken(any(MyUserAuthentication.class))).thenReturn("mocked_token");
        authenticationService.sendPasswordResetEmail(email, "en");
        assertNotNull(savedUser.getResetToken());
        verify(emailService, times(1)).sendPasswordResetEmail(eq(email), any(String.class), any());
    }

    @Test
    void resetPaswordWithTokenTest() {
        MyUserAuthentication savedUser = MyUserAuthentication.builder()
            .username("test")
            .password("password")
            .email(email)
            .resetToken("token")
            .build();
        assertNotNull(savedUser.getResetToken());
        assertEquals("password", savedUser.getPassword());
        when(userRepository.findByResetToken("token")).thenReturn(Optional.of(savedUser));
        authenticationService.resetPasswordWithToken("token", "newPassword");
        assertNull(savedUser.getResetToken());
    }

    @Test
    void resetPaswordWithInvalidTokenTest() {
        when(userRepository.findByResetToken("token")).thenReturn(Optional.empty());
        ResponseStatusException exception = assertThrows(ResponseStatusException.class, () -> {
            authenticationService.resetPasswordWithToken("token", "newPassword");
        });
        assertEquals(HttpStatus.NOT_FOUND, exception.getStatusCode());
    }

    @Test
    void testRegisterWithInvalidEmail() {
        RegisterRequest request = new RegisterRequest("test", "password", "invalid-email");
        ResponseStatusException exception = assertThrows(ResponseStatusException.class, () -> {
            authenticationService.register(request);
        });
        assertEquals(HttpStatus.UNAUTHORIZED, exception.getStatusCode());
        assertEquals("Invalid email format: invalid-email", exception.getReason());
    }
    
    @Test
    void updateUserWithNullUserTest() {
        UpdateRequest request = UpdateRequest.builder()
            .username("newUsername")
            .password("newPassword")
            .build();
        ResponseStatusException exception = assertThrows(ResponseStatusException.class, () -> {
            authenticationService.updateUser(request, null);
        });
        assertEquals(HttpStatus.UNAUTHORIZED, exception.getStatusCode());
    }
}
