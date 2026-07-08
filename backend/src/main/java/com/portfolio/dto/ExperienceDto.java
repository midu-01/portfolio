package com.portfolio.dto;

import java.time.LocalDate;
import java.util.List;

import com.portfolio.model.Experience;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

/**
 * Request/response payload for an {@link Experience}. A null {@code endDate} means "Present".
 * On create/update the {@code id} is ignored (assigned by Mongo or the path variable).
 */
public record ExperienceDto(
        String id,
        @NotBlank String company,
        @NotBlank String role,
        String location,
        @NotNull LocalDate startDate,
        LocalDate endDate,
        List<String> bullets,
        int order) {

    public static ExperienceDto from(Experience e) {
        return new ExperienceDto(e.getId(), e.getCompany(), e.getRole(), e.getLocation(),
                e.getStartDate(), e.getEndDate(), e.getBullets(), e.getOrder());
    }

    public Experience toEntity() {
        return Experience.builder()
                .id(id)
                .company(company)
                .role(role)
                .location(location)
                .startDate(startDate)
                .endDate(endDate)
                .bullets(bullets)
                .order(order)
                .build();
    }
}
