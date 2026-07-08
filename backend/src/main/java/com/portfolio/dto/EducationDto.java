package com.portfolio.dto;

import java.time.LocalDate;

import com.portfolio.model.Education;

import jakarta.validation.constraints.NotBlank;

/** Request/response payload for an {@link Education} entry. */
public record EducationDto(
        String id,
        @NotBlank String institution,
        @NotBlank String degree,
        Double cgpa,
        LocalDate startDate,
        LocalDate endDate,
        int order) {

    public static EducationDto from(Education e) {
        return new EducationDto(e.getId(), e.getInstitution(), e.getDegree(), e.getCgpa(),
                e.getStartDate(), e.getEndDate(), e.getOrder());
    }

    public Education toEntity() {
        return Education.builder()
                .id(id)
                .institution(institution)
                .degree(degree)
                .cgpa(cgpa)
                .startDate(startDate)
                .endDate(endDate)
                .order(order)
                .build();
    }
}
