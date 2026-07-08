package com.portfolio.dto;

import java.time.Instant;
import java.util.Map;

/**
 * Consistent JSON error body returned by {@link com.portfolio.exception.GlobalExceptionHandler}.
 * {@code fieldErrors} is populated only for validation failures (field name to message); it is
 * {@code null} for other errors.
 */
public record ApiError(
        Instant timestamp,
        int status,
        String error,
        String message,
        String path,
        Map<String, String> fieldErrors) {
}
