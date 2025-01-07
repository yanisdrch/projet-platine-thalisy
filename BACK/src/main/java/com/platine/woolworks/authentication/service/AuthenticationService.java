package com.platine.woolworks.authentication.service;

import java.util.Optional;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.platine.woolworks.Utils;
import com.platine.woolworks.authentication.configuration.JwtService;
import com.platine.woolworks.authentication.configuration.UserRepository;
import com.platine.woolworks.authentication.domain.MyUserAuthentication;
import com.platine.woolworks.authentication.domain.Role;
import com.platine.woolworks.authentication.web.request.AuthenticationRequest;
import com.platine.woolworks.authentication.web.request.RegisterRequest;
import com.platine.woolworks.authentication.web.response.AuthenticationResponse;
import com.platine.woolworks.user.EmailService;
import com.platine.woolworks.user.model.UpdateRequest;

/**
 * Service for handling user authentication and registration.
 *
 * This service provides methods for user authentication and registration.
 * It interacts with the UserRepository to perform user-related operations,
 * such as saving user details and retrieving user data. It also uses the
 * AuthenticationManager for authenticating users and generating JWT tokens.
 */
@Service
@Slf4j
public class AuthenticationService {

    @Autowired
    private UserRepository repository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtService jwtService;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private EmailService emailService;

    @Value("${reset.password.url}")
    private String resetPasswordUrl;

    /**
     * Register a new user.
     *
     * @param request the registration request
     * @return the authentication response
     * @throws ResponseStatusException if the email already exists
     */
    public AuthenticationResponse register(RegisterRequest request) {
        if (request.username() == null || request.username().trim().isEmpty() ||
                request.password() == null || request.password().trim().isEmpty() ||
                request.email() == null || request.email().trim().isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Missing required fields");
        }
        if (!Utils.isValidEmail(request.email())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid email format: " + request.email());
        }
        if (repository.findByEmail(request.email().toLowerCase()).isPresent()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Email already exists: " + request.email());
        }
        MyUserAuthentication user = MyUserAuthentication.builder()
                .username(request.username().trim())
                .password(passwordEncoder.encode(request.password().trim()))
                .role(Role.USER)
                .email(request.email().toLowerCase().trim())
                .build();

        repository.save(user);
        String jwtToken = jwtService.generateToken(user);
        return AuthenticationResponse.builder()
                .token(jwtToken)
                .build();
    }

    /**
     * Authenticates a user based on the provided credentials.
     *
     * This method authenticates a user by verifying the provided username and
     * password
     * against the stored user data. It uses the AuthenticationManager to perform
     * authentication,
     * then generates a JWT token for the authenticated user.
     *
     * @param request The AuthenticationRequest containing the username and password
     *                to authenticate.
     * @return An AuthenticationResponse containing the JWT token for the
     *         authenticated user.
     * @throws AuthenticationException Thrown if authentication fails.
     * @throws ResponseStatusException Thrown if the user does not exist or the
     *                                 credentials are invalid.
     */
    public AuthenticationResponse authenticate(AuthenticationRequest request) {
        Optional<MyUserAuthentication> user = repository.findByEmail(request.email().toLowerCase().trim());
        if (!user.isPresent()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Email does not exist: " + request.email());
        }
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            request.email().toLowerCase().trim(),
                            request.password()));
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid credentials");
        }
        final var jwtToken = jwtService.generateToken(user.get());
        return AuthenticationResponse.builder()
                .token(jwtToken)
                .build();
    }

    public Boolean sendPasswordResetEmail(String email, String language) {
        Optional<MyUserAuthentication> user = repository.findByEmail(email.toLowerCase().trim());
        if (!user.isPresent()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Email does not exist: " + email);
        }
        String resetToken = jwtService.generateToken(user.get());
        user.get().setResetToken(resetToken);
        repository.save(user.get());
        emailService.sendPasswordResetEmail(email.toLowerCase().trim(), this.resetPasswordUrl + "?token=" + resetToken,
                Utils.addLanguage(language));
        return true;
    }

    public boolean resetPasswordWithToken(String token, String newPassword) {
        if (newPassword == null || newPassword.trim().isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Missing required fields");
        }
        Optional<MyUserAuthentication> user = repository.findByResetToken(token);
        if (!user.isPresent()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Token not found: " + token);
        }
        user.get().setPassword(passwordEncoder.encode(newPassword));
        user.get().setResetToken(null);
        repository.save(user.get());
        return true;
    }

    public MyUserAuthentication updateUser(UpdateRequest request, MyUserAuthentication user) {
        if (user == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not authenticated");
        }
        if (!request.getUsername().isEmpty()) {
            user.setUsername(request.getUsername().trim());
        }
        if (!request.getPassword().isEmpty()) {
                user.setPassword(passwordEncoder.encode(request.getPassword()));
        }
        if (!request.getImageUrl().isEmpty()) {
            user.setImageUrl(request.getImageUrl());
        }
        return repository.save(user);
    }

    public MyUserAuthentication getUserById(Long id) {
        Optional<MyUserAuthentication> user = repository.findById(id);
        if (!user.isPresent()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found: " + id);
        }
        return user.get();
    }
}
