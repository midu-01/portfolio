package com.portfolio.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.portfolio.model.Achievement;
import com.portfolio.repository.AchievementRepository;

@Service
public class AchievementService extends OrderedCrudService<Achievement> {

    private final AchievementRepository achievementRepository;

    public AchievementService(AchievementRepository achievementRepository) {
        super(achievementRepository, "Achievement");
        this.achievementRepository = achievementRepository;
    }

    @Override
    public List<Achievement> list() {
        return achievementRepository.findAllByOrderByOrderAsc();
    }
}
