package com.portfolio.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.portfolio.dto.ResearchDto;
import com.portfolio.model.Research;
import com.portfolio.service.ResearchService;

@RestController
@RequestMapping("/api/admin/research")
public class AdminResearchController extends OrderedCrudController<Research, ResearchDto> {

    public AdminResearchController(ResearchService service) {
        super(service);
    }

    @Override
    protected ResearchDto toDto(Research entity) {
        return ResearchDto.from(entity);
    }

    @Override
    protected Research toEntity(ResearchDto dto) {
        return dto.toEntity();
    }
}
