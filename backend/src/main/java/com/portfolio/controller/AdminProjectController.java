package com.portfolio.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.portfolio.dto.ProjectDto;
import com.portfolio.model.Project;
import com.portfolio.service.ProjectService;

@RestController
@RequestMapping("/api/admin/projects")
public class AdminProjectController extends OrderedCrudController<Project, ProjectDto> {

    public AdminProjectController(ProjectService service) {
        super(service);
    }

    @Override
    protected ProjectDto toDto(Project entity) {
        return ProjectDto.from(entity);
    }

    @Override
    protected Project toEntity(ProjectDto dto) {
        return dto.toEntity();
    }
}
