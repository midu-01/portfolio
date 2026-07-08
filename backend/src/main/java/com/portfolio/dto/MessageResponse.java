package com.portfolio.dto;

import java.time.Instant;

import com.portfolio.model.Message;

/** Response payload for a {@link Message}, returned on create and in the admin inbox listing. */
public record MessageResponse(
        String id,
        String name,
        String email,
        String message,
        Instant createdAt,
        boolean read) {

    public static MessageResponse from(Message m) {
        return new MessageResponse(m.getId(), m.getName(), m.getEmail(), m.getMessage(),
                m.getCreatedAt(), m.isRead());
    }
}
