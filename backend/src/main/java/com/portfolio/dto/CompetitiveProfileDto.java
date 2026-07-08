package com.portfolio.dto;

import com.portfolio.model.CompetitiveProfile;

import jakarta.validation.constraints.NotBlank;

/** Request/response payload for a {@link CompetitiveProfile}. */
public record CompetitiveProfileDto(
        String id,
        @NotBlank String platform,
        Integer rating,
        String rankTitle,
        String problemsSolved,
        String profileUrl,
        int order) {

    public static CompetitiveProfileDto from(CompetitiveProfile c) {
        return new CompetitiveProfileDto(c.getId(), c.getPlatform(), c.getRating(), c.getRankTitle(),
                c.getProblemsSolved(), c.getProfileUrl(), c.getOrder());
    }

    public CompetitiveProfile toEntity() {
        return CompetitiveProfile.builder()
                .id(id)
                .platform(platform)
                .rating(rating)
                .rankTitle(rankTitle)
                .problemsSolved(problemsSolved)
                .profileUrl(profileUrl)
                .order(order)
                .build();
    }
}
