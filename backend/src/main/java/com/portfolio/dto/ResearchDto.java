package com.portfolio.dto;

import com.portfolio.model.Research;

import jakarta.validation.constraints.NotBlank;

/** Request/response payload for a {@link Research} entry. */
public record ResearchDto(
        String id,
        @NotBlank String title,
        String description,
        String supervisor,
        int order) {

    public static ResearchDto from(Research r) {
        return new ResearchDto(r.getId(), r.getTitle(), r.getDescription(), r.getSupervisor(), r.getOrder());
    }

    public Research toEntity() {
        return Research.builder()
                .id(id)
                .title(title)
                .description(description)
                .supervisor(supervisor)
                .order(order)
                .build();
    }
}
