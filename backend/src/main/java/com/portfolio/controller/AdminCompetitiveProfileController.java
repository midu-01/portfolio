package com.portfolio.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.portfolio.dto.CompetitiveProfileDto;
import com.portfolio.model.CompetitiveProfile;
import com.portfolio.service.CompetitiveProfileService;

@RestController
@RequestMapping("/api/admin/competitive-profiles")
public class AdminCompetitiveProfileController
        extends OrderedCrudController<CompetitiveProfile, CompetitiveProfileDto> {

    public AdminCompetitiveProfileController(CompetitiveProfileService service) {
        super(service);
    }

    @Override
    protected CompetitiveProfileDto toDto(CompetitiveProfile entity) {
        return CompetitiveProfileDto.from(entity);
    }

    @Override
    protected CompetitiveProfile toEntity(CompetitiveProfileDto dto) {
        return dto.toEntity();
    }
}
