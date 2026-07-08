package com.portfolio.dto;

import java.util.List;

/**
 * The whole public site in one payload, returned by {@code GET /api/public/portfolio}. Each list
 * is sorted by its documents' {@code order}. {@code profile} is null only if none has been seeded.
 * {@code resumeAvailable} tells the site whether to show the resume download (the bytes are served
 * from {@code GET /api/public/resume}).
 */
public record PortfolioResponse(
        ProfileDto profile,
        List<ExperienceDto> experiences,
        List<ProjectDto> projects,
        List<SkillCategoryDto> skillCategories,
        List<CompetitiveProfileDto> competitiveProfiles,
        List<AchievementDto> achievements,
        List<EducationDto> educations,
        List<ResearchDto> research,
        boolean resumeAvailable) {
}
