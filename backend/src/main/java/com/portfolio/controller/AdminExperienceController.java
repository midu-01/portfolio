package com.portfolio.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.portfolio.dto.ExperienceDto;
import com.portfolio.model.Experience;
import com.portfolio.service.ExperienceService;

@RestController
@RequestMapping("/api/admin/experiences")
public class AdminExperienceController extends OrderedCrudController<Experience, ExperienceDto> {

    public AdminExperienceController(ExperienceService service) {
        super(service);
    }

    @Override
    protected ExperienceDto toDto(Experience entity) {
        return ExperienceDto.from(entity);
    }

    @Override
    protected Experience toEntity(ExperienceDto dto) {
        return dto.toEntity();
    }
}
