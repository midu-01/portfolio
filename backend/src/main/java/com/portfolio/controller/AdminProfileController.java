package com.portfolio.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.portfolio.dto.ProfileDto;
import com.portfolio.service.ProfileService;

import jakarta.validation.Valid;

/**
 * Admin management of the single profile document: read it and replace it. There is no
 * POST/DELETE — {@code PUT} upserts the one profile.
 */
@RestController
@RequestMapping("/api/admin/profile")
public class AdminProfileController {

    private final ProfileService profileService;

    public AdminProfileController(ProfileService profileService) {
        this.profileService = profileService;
    }

    @GetMapping
    public ProfileDto get() {
        return ProfileDto.from(profileService.get());
    }

    @PutMapping
    public ProfileDto update(@Valid @RequestBody ProfileDto dto) {
        return ProfileDto.from(profileService.save(dto.toEntity()));
    }
}
