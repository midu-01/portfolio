package com.portfolio.service;

import org.springframework.stereotype.Service;

import com.portfolio.dto.AchievementDto;
import com.portfolio.dto.CompetitiveProfileDto;
import com.portfolio.dto.EducationDto;
import com.portfolio.dto.ExperienceDto;
import com.portfolio.dto.PortfolioResponse;
import com.portfolio.dto.ProfileDto;
import com.portfolio.dto.ProjectDto;
import com.portfolio.dto.ResearchDto;
import com.portfolio.dto.SkillCategoryDto;

/**
 * Assembles the whole public site into a single {@link PortfolioResponse}, delegating each section
 * to its own service so the ordering rules live in one place. Backs {@code GET /api/public/portfolio}.
 */
@Service
public class PortfolioService {

    private final ProfileService profileService;
    private final ExperienceService experienceService;
    private final ProjectService projectService;
    private final SkillCategoryService skillCategoryService;
    private final CompetitiveProfileService competitiveProfileService;
    private final AchievementService achievementService;
    private final EducationService educationService;
    private final ResearchService researchService;
    private final ResumeService resumeService;

    public PortfolioService(
            ProfileService profileService,
            ExperienceService experienceService,
            ProjectService projectService,
            SkillCategoryService skillCategoryService,
            CompetitiveProfileService competitiveProfileService,
            AchievementService achievementService,
            EducationService educationService,
            ResearchService researchService,
            ResumeService resumeService) {
        this.profileService = profileService;
        this.experienceService = experienceService;
        this.projectService = projectService;
        this.skillCategoryService = skillCategoryService;
        this.competitiveProfileService = competitiveProfileService;
        this.achievementService = achievementService;
        this.educationService = educationService;
        this.researchService = researchService;
        this.resumeService = resumeService;
    }

    public PortfolioResponse getPortfolio() {
        return new PortfolioResponse(
                profileService.find().map(ProfileDto::from).orElse(null),
                experienceService.list().stream().map(ExperienceDto::from).toList(),
                projectService.list().stream().map(ProjectDto::from).toList(),
                skillCategoryService.list().stream().map(SkillCategoryDto::from).toList(),
                competitiveProfileService.list().stream().map(CompetitiveProfileDto::from).toList(),
                achievementService.list().stream().map(AchievementDto::from).toList(),
                educationService.list().stream().map(EducationDto::from).toList(),
                researchService.list().stream().map(ResearchDto::from).toList(),
                resumeService.exists());
    }
}
