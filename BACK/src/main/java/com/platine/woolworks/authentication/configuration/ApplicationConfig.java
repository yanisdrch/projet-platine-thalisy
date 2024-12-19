package com.platine.woolworks.authentication.configuration;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class ApplicationConfig {

    @Autowired
    private UserRepository userRepository;

    /**
     * Creates a UserDetailsService bean.
     *
     * This method creates a UserDetailsService bean responsible for loading user-specific data
     * used by the Spring Security framework. It retrieves the UserDetails object corresponding
     * to the given username from the UserRepository. If the user is not found, it throws a
     * UsernameNotFoundException.
     *
     * @return               A UserDetailsService instance that loads user-specific data.
     */
    @Bean
    public UserDetailsService userDetailsService(){
        return email -> userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));

    }

    /**
     * Creates a PasswordEncoder bean.
     *
     * This method creates a PasswordEncoder bean responsible for encoding passwords
     * within the Spring Security framework. It configures a BCryptPasswordEncoder
     * to securely hash passwords.
     *
     * @return               A PasswordEncoder instance configured for password hashing.
     */
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    /**
     * Creates an AuthenticationManager bean.
     *
     * This method creates an AuthenticationManager bean responsible for authenticating
     * users within the Spring Security framework. It retrieves the AuthenticationManager
     * instance from the provided AuthenticationConfiguration.
     *
     * @param config        An AuthenticationConfiguration instance providing authentication configuration.
     * @return              An AuthenticationManager instance configured for user authentication.
     * @throws Exception    Thrown if an error occurs while retrieving the AuthenticationManager.
     */
    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }
}
