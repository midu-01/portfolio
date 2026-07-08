package com.portfolio.dto;

/** Current-session payload for {@code GET /api/auth/me}. */
public record MeResponse(
        String username,
        String role) {
}
