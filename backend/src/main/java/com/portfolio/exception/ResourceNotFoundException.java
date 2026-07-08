package com.portfolio.exception;

/**
 * Thrown by the service layer when a document is looked up by an id that does not exist.
 * Translated to a {@code 404} JSON error by {@link GlobalExceptionHandler}.
 */
public class ResourceNotFoundException extends RuntimeException {

    public ResourceNotFoundException(String resource, String id) {
        super(resource + " not found: " + id);
    }
}
