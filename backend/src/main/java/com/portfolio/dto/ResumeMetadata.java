package com.portfolio.dto;

import java.time.Instant;

import com.portfolio.model.ResumeFile;

/**
 * Metadata for the stored resume — everything the admin UI needs to describe the current file,
 * without ever exposing the raw bytes. Returned by the admin GET/POST resume endpoints.
 */
public record ResumeMetadata(
        String filename,
        long size,
        Instant uploadedAt) {

    public static ResumeMetadata from(ResumeFile file) {
        return new ResumeMetadata(file.getFilename(), file.getSize(), file.getUploadedAt());
    }
}
