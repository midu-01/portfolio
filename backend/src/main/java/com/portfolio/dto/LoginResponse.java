package com.portfolio.dto;

import java.time.Instant;

/** Successful login payload: the bearer token, its expiry, and the authenticated username. */
public record LoginResponse(
        String token,
        Instant expiresAt,
        String username) {
}
