package com.portfolio.dto;

import java.time.LocalDate;
import java.util.List;

import com.portfolio.model.Project;

import jakarta.validation.constraints.NotBlank;

/** Request/response payload for a {@link Project}. */
public record ProjectDto(
        String id,
        @NotBlank String title,
        String description,
        List<String> techStack,
        String liveUrl,
        String repoUrl,
        String imageUrl,
        LocalDate startDate,
        LocalDate endDate,
        boolean featured,
        int order) {

    public static ProjectDto from(Project p) {
        return new ProjectDto(p.getId(), p.getTitle(), p.getDescription(), p.getTechStack(),
                p.getLiveUrl(), p.getRepoUrl(), p.getImageUrl(), p.getStartDate(), p.getEndDate(),
                p.isFeatured(), p.getOrder());
    }

    public Project toEntity() {
        return Project.builder()
                .id(id)
                .title(title)
                .description(description)
                .techStack(techStack)
                .liveUrl(liveUrl)
                .repoUrl(repoUrl)
                .imageUrl(imageUrl)
                .startDate(startDate)
                .endDate(endDate)
                .featured(featured)
                .order(order)
                .build();
    }
}
