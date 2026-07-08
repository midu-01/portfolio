package com.portfolio.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.portfolio.model.Experience;
import com.portfolio.repository.ExperienceRepository;

@Service
public class ExperienceService extends OrderedCrudService<Experience> {

    private final ExperienceRepository experienceRepository;

    public ExperienceService(ExperienceRepository experienceRepository) {
        super(experienceRepository, "Experience");
        this.experienceRepository = experienceRepository;
    }

    @Override
    public List<Experience> list() {
        return experienceRepository.findAllByOrderByOrderAsc();
    }
}
