package com.platine.woolworks.authentication.configuration;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import java.security.Key;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import com.platine.woolworks.authentication.domain.MyUserAuthentication;

/**
 * Service for handling JWT (JSON Web Token) related operations.
 *
 * This service provides methods for generating and validating JWT tokens, extracting
 * claims from tokens, and checking token expiration.
 */
@Service
public class JwtService {

    private static final String SECRET_KEY = "79584339736a28304423352c2f29476d51722a34327b384a3d3f5b2e3a";

    /**
     * Extracts the username from a JWT token.
     *
     * @param token The JWT token from which to extract the username.
     * @return      The username extracted from the token.
     */
    public String extractMail(final String token) {
        return extractClaim(token, Claims::getSubject);
    }

    /**
     * Extracts a specific claim from a JWT token.
     *
     * @param token          The JWT token from which to extract the claim.
     * @param claimsResolver The function to resolve the claim.
     * @param <T>            The type of the claim.
     * @return               The resolved claim.
     */
    public <T> T extractClaim(final String token, final Function<Claims, T> claimsResolver) {
        final Claims claims = extractAllClaims(token);
        return claimsResolver.apply(claims);
    }

    /**
     * Extracts all claims from a JWT token.
     *
     * @param token The JWT token from which to extract the claims.
     * @return      The claims extracted from the token.
     */
    private Claims extractAllClaims(final String token) {
        return Jwts.parserBuilder()
                .setSigningKey(getSignInKey())
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

    /**
     * Generates a JWT token for the given user details.
     *
     * @param userDetails The user details for which to generate the token.
     * @return            The generated JWT token.
     */
    public String generateToken(final UserDetails userDetails) {
        return generateToken(new HashMap<>(), userDetails);
    }

    /**
     * Generates a JWT token with additional claims for the given user details.
     *
     * @param extraClaims  Additional claims to include in the token.
     * @param userDetails  The user details for which to generate the token.
     * @return             The generated JWT token.
     */
    public String generateToken(final Map <String, Object> extraClaims, final UserDetails userDetails) {
        final MyUserAuthentication userAuthentication = (MyUserAuthentication) userDetails;
        return Jwts.builder()
                .setClaims(extraClaims)
                .setSubject(userAuthentication.getEmail())
                .setIssuedAt(new Date(System.currentTimeMillis()))
                .setExpiration(new Date(System.currentTimeMillis() + 1000 * 60 * 60 * 24))
                .signWith(getSignInKey(), SignatureAlgorithm.HS256)
                .compact();
    }

    /**
     * Retrieves the signing key used for JWT token validation.
     *
     * @return The signing key.
     */
    private Key getSignInKey() {
        final byte[] keyBytes = Decoders.BASE64.decode(SECRET_KEY);
        return Keys.hmacShaKeyFor(keyBytes);
    }

    /**
     * Validates whether a JWT token is still valid for the given user details.
     *
     * @param token        The JWT token to validate.
     * @param userDetails  The user details to validate against.
     * @return             {@code true} if the token is valid, {@code false} otherwise.
     */
    public boolean isTokenValid(final String token, final UserDetails userDetails) {
        final String email = extractMail(token);
        final MyUserAuthentication userAuthentication = (MyUserAuthentication) userDetails;
        return email.equals(userAuthentication.getEmail()) && !isTokenExpired(token);
    }

    /**
     * Checks if a JWT token has expired.
     *
     * @param token The JWT token to check.
     * @return      {@code true} if the token has expired, {@code false} otherwise.
     */
    private boolean isTokenExpired(final String token) {
        return extractExpiration(token).before(new Date());
    }

    /**
     * Extracts the expiration date from a JWT token.
     *
     * @param token The JWT token from which to extract the expiration date.
     * @return      The expiration date extracted from the token.
     */
    private Date extractExpiration(final String token) {
        return extractClaim(token, Claims::getExpiration);
    }


}


