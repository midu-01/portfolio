package com.portfolio.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.portfolio.dto.EducationDto;
import com.portfolio.model.Education;
import com.portfolio.service.EducationService;

@RestController
@RequestMapping("/api/admin/educations")
public class AdminEducationController extends OrderedCrudController<Education, EducationDto> {

    public AdminEducationController(EducationService service) {
        super(service);
    }

    @Override
    protected EducationDto toDto(Education entity) {
        return EducationDto.from(entity);
    }

    @Override
    protected Education toEntity(EducationDto dto) {
        return dto.toEntity();
    }
}
