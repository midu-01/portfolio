package com.portfolio.service;

import java.io.IOException;
import java.time.Instant;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import com.portfolio.model.ResumeFile;
import com.portfolio.repository.ResumeFileRepository;

/**
 * The resume is a single stored file, so there is no create/delete-by-id — uploading replaces the
 * one document (preserving its id) and {@link #delete()} clears it. Rejects anything that is not a
 * non-empty PDF.
 */
@Service
public class ResumeService {

    private static final String PDF_CONTENT_TYPE = "application/pdf";

    private final ResumeFileRepository resumeFileRepository;

    public ResumeService(ResumeFileRepository resumeFileRepository) {
        this.resumeFileRepository = resumeFileRepository;
    }

    /** The stored resume, or empty if none has been uploaded yet. */
    public Optional<ResumeFile> find() {
        return resumeFileRepository.findAll().stream().findFirst();
    }

    /** Whether a resume is currently available for download. */
    public boolean exists() {
        return resumeFileRepository.count() > 0;
    }

    /** Store the uploaded PDF, replacing any existing resume while keeping the document's id. */
    public ResumeFile save(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Please choose a file to upload.");
        }
        if (!isPdf(file)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "The resume must be a PDF file.");
        }

        byte[] data;
        try {
            data = file.getBytes();
        } catch (IOException ex) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Could not read the uploaded file.");
        }

        String originalName = file.getOriginalFilename();
        ResumeFile resume = ResumeFile.builder()
                .id(find().map(ResumeFile::getId).orElse(null))
                .filename(originalName == null || originalName.isBlank() ? "resume.pdf" : originalName)
                .contentType(PDF_CONTENT_TYPE)
                .size(data.length)
                .data(data)
                .uploadedAt(Instant.now())
                .build();
        return resumeFileRepository.save(resume);
    }

    /** Remove the stored resume, if any. */
    public void delete() {
        resumeFileRepository.deleteAll();
    }

    private boolean isPdf(MultipartFile file) {
        String contentType = file.getContentType();
        if (contentType != null && contentType.toLowerCase().contains("pdf")) {
            return true;
        }
        String name = file.getOriginalFilename();
        return name != null && name.toLowerCase().endsWith(".pdf");
    }
}
