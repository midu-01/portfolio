package com.portfolio.controller;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.portfolio.dto.ResumeMetadata;
import com.portfolio.exception.ResourceNotFoundException;
import com.portfolio.service.ResumeService;

/**
 * Admin management of the single stored resume file: read its metadata, upload/replace it, and
 * delete it. The bytes are served publicly from {@code GET /api/public/resume}
 * ({@link PublicController}); this endpoint never returns them.
 */
@RestController
@RequestMapping("/api/admin/resume")
public class AdminResumeController {

    private final ResumeService resumeService;

    public AdminResumeController(ResumeService resumeService) {
        this.resumeService = resumeService;
    }

    @GetMapping
    public ResumeMetadata get() {
        return resumeService.find()
                .map(ResumeMetadata::from)
                .orElseThrow(() -> new ResourceNotFoundException("Resume", "singleton"));
    }

    @PostMapping
    public ResumeMetadata upload(@RequestParam("file") MultipartFile file) {
        return ResumeMetadata.from(resumeService.save(file));
    }

    @DeleteMapping
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete() {
        resumeService.delete();
    }
}
