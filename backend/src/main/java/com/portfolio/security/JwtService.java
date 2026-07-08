package com.portfolio.security;

import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.time.Instant;
import java.util.Date;

import javax.crypto.SecretKey;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

/**
 * Issues and validates stateless HS256 JSON Web Tokens. The token subject is the admin
 * username; tokens expire {@link #expiration} after issuance. Signing uses the shared
 * secret from {@code app.jwt.secret} (must be at least 32 bytes for HS256).
 */
@Service
public class JwtService {

    private final SecretKey key;
    private final Duration expiration;

    public JwtService(
            @Value("${app.jwt.secret}") String secret,
            @Value("${app.jwt.expiration-hours:24}") long expirationHours) {
        this.key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
        this.expiration = Duration.ofHours(expirationHours);
    }

    /**
     * Issues a signed token for {@code username}. The returned {@link IssuedToken} carries
     * the compact token string and its expiry instant so callers can echo both to clients.
     */
    public IssuedToken generateToken(String username) {
        Instant now = Instant.now();
        Instant expiresAt = now.plus(expiration);
        String token = Jwts.builder()
                .subject(username)
                .issuedAt(Date.from(now))
                .expiration(Date.from(expiresAt))
                .signWith(key, Jwts.SIG.HS256)
                .compact();
        return new IssuedToken(token, expiresAt);
    }

    /**
     * Parses and verifies {@code token}, returning its subject (the username). Throws a
     * {@link io.jsonwebtoken.JwtException} if the signature is invalid or the token has expired.
     */
    public String extractUsername(String token) {
        Claims claims = Jwts.parser()
                .verifyWith(key)
                .build()
                .parseSignedClaims(token)
                .getPayload();
        return claims.getSubject();
    }

    /** A freshly issued token together with the instant at which it expires. */
    public record IssuedToken(String token, Instant expiresAt) {
    }
}
