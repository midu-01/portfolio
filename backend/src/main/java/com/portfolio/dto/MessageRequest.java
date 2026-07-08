package com.portfolio.dto;

import com.portfolio.model.Message;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

/**
 * Public contact-form submission for {@code POST /api/public/messages}. Only the three
 * visitor-supplied fields are accepted; {@code createdAt} and {@code read} are set server-side.
 */
public record MessageRequest(
        @NotBlank String name,
        @Email @NotBlank String email,
        @NotBlank String message) {

    public Message toEntity() {
        return Message.builder()
                .name(name)
                .email(email)
                .message(message)
                .build();
    }
}
