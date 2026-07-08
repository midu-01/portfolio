package com.portfolio.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.portfolio.dto.AchievementDto;
import com.portfolio.model.Achievement;
import com.portfolio.service.AchievementService;

@RestController
@RequestMapping("/api/admin/achievements")
public class AdminAchievementController extends OrderedCrudController<Achievement, AchievementDto> {

    public AdminAchievementController(AchievementService service) {
        super(service);
    }

    @Override
    protected AchievementDto toDto(Achievement entity) {
        return AchievementDto.from(entity);
    }

    @Override
    protected Achievement toEntity(AchievementDto dto) {
        return dto.toEntity();
    }
}
