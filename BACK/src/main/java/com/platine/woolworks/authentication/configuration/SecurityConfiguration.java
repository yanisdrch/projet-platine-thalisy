package com.platine.woolworks.authentication.configuration;

import com.platine.woolworks.authentication.configuration.JWTAuthentificationFilter;
import java.util.Arrays;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import static org.springframework.http.HttpHeaders.ACCEPT;
import static org.springframework.http.HttpHeaders.AUTHORIZATION;
import static org.springframework.http.HttpHeaders.CONTENT_TYPE;
import static org.springframework.http.HttpHeaders.ORIGIN;
import static org.springframework.http.HttpMethod.DELETE;
import static org.springframework.http.HttpMethod.GET;
import static org.springframework.http.HttpMethod.PATCH;
import static org.springframework.http.HttpMethod.POST;
import static org.springframework.http.HttpMethod.PUT;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.CorsFilter;

/**
 * Configures security settings for the application.
 *
 * This class is responsible for configuring security settings for the application,
 * including authentication and authorization rules. It enables WebSecurity and defines
 * security filters and providers.
 */
@Configuration
@EnableWebSecurity
public class SecurityConfiguration {

    private final JWTAuthentificationFilter jwtAuthFilter;
    private final AuthenticationProvider authenticationProvider;

    private static final String[] SWAGGER_WHITELIST = {
            "api/v1/auth/**",
            "/api/v1/reset-password/**",
            "/v3/api-docs/**",
            "/v3/api-docs.yml",
            "/swagger-ui/**",
            "/swagger-ui.html",
    };

    public SecurityConfiguration(final JWTAuthentificationFilter jwtAuthFilter, final UserDetailsService userDetailsService, final PasswordEncoder passwordEncoder) {
        this.jwtAuthFilter = jwtAuthFilter;
        final DaoAuthenticationProvider daoAuthenticationProvider = new DaoAuthenticationProvider();
        daoAuthenticationProvider.setUserDetailsService(userDetailsService);
        daoAuthenticationProvider.setPasswordEncoder(passwordEncoder);
        this.authenticationProvider = daoAuthenticationProvider;
    }

    @Bean
    public CorsFilter corsFilter() {
        final UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        final CorsConfiguration config = new CorsConfiguration();
        config.setAllowCredentials(true);
        config.setAllowedOrigins(Arrays.asList("http://localhost:4200", "https://thalisy.netlify.app"));
        config.setAllowedHeaders(Arrays.asList(ORIGIN, CONTENT_TYPE, ACCEPT, AUTHORIZATION));
        config.setAllowedMethods(Arrays.asList(GET.name(), POST.name(), DELETE.name(), PUT.name(), PATCH.name()));
        source.registerCorsConfiguration("/**", config);
        return new CorsFilter(source);
    }

    /**
     * Configures security filter chain.
     *
     * This method configures the security filter chain to handle HTTP security rules.
     * It disables CSRF protection, specifies authorization rules for API endpoints,
     * configures session management to be stateless, and adds custom authentication
     * filters and providers.
     *
     * @param http The HttpSecurity instance to configure security settings.
     * @return     The SecurityFilterChain instance representing the configured security filter chain.
     * @throws Exception Thrown if an error occurs during configuration.
     */
    @Bean
    public SecurityFilterChain securityFilterChain(final HttpSecurity http) throws Exception {
        http
                .csrf()
                .disable()
                .cors().and()
                .authorizeHttpRequests()
                .requestMatchers("/api/v1/auth/*", "/api/v1/user/send/email/**", "/api/v1/pattern/upload", "/api/v1/user/password/email/**", "/api/v1/pattern/**", "/api/v1/pattern/all", "/api/v1/pattern/generateSweater")  
                .permitAll()
                .requestMatchers(SWAGGER_WHITELIST)
                .permitAll()
                .anyRequest()
                .authenticated()
                .and()
                .sessionManagement()
                .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
                .and()
                .authenticationProvider(authenticationProvider)
                .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);
        return http.build();
    }
}
