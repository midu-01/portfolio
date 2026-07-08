package com.portfolio.dto;

import com.portfolio.model.Achievement;

import jakarta.validation.constraints.NotBlank;

/** Request/response payload for an {@link Achievement}. */
public record AchievementDto(
        String id,
        @NotBlank String title,
        String description,
        String date,
        int order) {

    public static AchievementDto from(Achievement a) {
        return new AchievementDto(a.getId(), a.getTitle(), a.getDescription(), a.getDate(), a.getOrder());
    }

    public Achievement toEntity() {
        return Achievement.builder()
                .id(id)
                .title(title)
                .description(description)
                .date(date)
                .order(order)
                .build();
    }
}
