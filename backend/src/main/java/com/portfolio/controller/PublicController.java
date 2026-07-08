package com.portfolio.controller;

import org.springframework.core.io.ByteArrayResource;
import org.springframework.core.io.Resource;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.portfolio.dto.MessageRequest;
import com.portfolio.dto.MessageResponse;
import com.portfolio.dto.PortfolioResponse;
import com.portfolio.exception.ResourceNotFoundException;
import com.portfolio.model.ResumeFile;
import com.portfolio.service.MessageService;
import com.portfolio.service.PortfolioService;
import com.portfolio.service.ResumeService;

import jakarta.validation.Valid;

/**
 * Unauthenticated public API: the aggregated portfolio payload that powers the whole site, and the
 * contact-form submission. Both are opened in {@code SecurityConfig} ({@code GET /api/public/**}
 * and {@code POST /api/public/messages}).
 */
@RestController
@RequestMapping("/api/public")
public class PublicController {

    private final PortfolioService portfolioService;
    private final MessageService messageService;
    private final ResumeService resumeService;

    public PublicController(PortfolioService portfolioService, MessageService messageService,
            ResumeService resumeService) {
        this.portfolioService = portfolioService;
        this.messageService = messageService;
        this.resumeService = resumeService;
    }

    @GetMapping("/portfolio")
    public PortfolioResponse portfolio() {
        return portfolioService.getPortfolio();
    }

    /** Streams the stored resume PDF as a download, or 404 if none has been uploaded. */
    @GetMapping("/resume")
    public ResponseEntity<Resource> resume() {
        ResumeFile resume = resumeService.find()
                .orElseThrow(() -> new ResourceNotFoundException("Resume", "singleton"));
        ContentDisposition disposition = ContentDisposition.attachment()
                .filename(resume.getFilename())
                .build();
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, disposition.toString())
                .contentType(MediaType.APPLICATION_PDF)
                .contentLength(resume.getSize())
                .body(new ByteArrayResource(resume.getData()));
    }

    @PostMapping("/messages")
    @ResponseStatus(HttpStatus.CREATED)
    public MessageResponse createMessage(@Valid @RequestBody MessageRequest request) {
        return MessageResponse.from(messageService.create(request.toEntity()));
    }
}
