package com.portfolio.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.portfolio.dto.SkillCategoryDto;
import com.portfolio.model.SkillCategory;
import com.portfolio.service.SkillCategoryService;

@RestController
@RequestMapping("/api/admin/skill-categories")
public class AdminSkillCategoryController extends OrderedCrudController<SkillCategory, SkillCategoryDto> {

    public AdminSkillCategoryController(SkillCategoryService service) {
        super(service);
    }

    @Override
    protected SkillCategoryDto toDto(SkillCategory entity) {
        return SkillCategoryDto.from(entity);
    }

    @Override
    protected SkillCategory toEntity(SkillCategoryDto dto) {
        return dto.toEntity();
    }
}
