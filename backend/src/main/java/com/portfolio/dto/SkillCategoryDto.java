package com.portfolio.dto;

import java.util.List;

import com.portfolio.model.SkillCategory;

import jakarta.validation.constraints.NotBlank;

/** Request/response payload for a {@link SkillCategory}. */
public record SkillCategoryDto(
        String id,
        @NotBlank String name,
        List<String> items,
        int order) {

    public static SkillCategoryDto from(SkillCategory s) {
        return new SkillCategoryDto(s.getId(), s.getName(), s.getItems(), s.getOrder());
    }

    public SkillCategory toEntity() {
        return SkillCategory.builder()
                .id(id)
                .name(name)
                .items(items)
                .order(order)
                .build();
    }
}
