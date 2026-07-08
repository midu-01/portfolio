package com.portfolio.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.portfolio.model.SkillCategory;
import com.portfolio.repository.SkillCategoryRepository;

@Service
public class SkillCategoryService extends OrderedCrudService<SkillCategory> {

    private final SkillCategoryRepository skillCategoryRepository;

    public SkillCategoryService(SkillCategoryRepository skillCategoryRepository) {
        super(skillCategoryRepository, "SkillCategory");
        this.skillCategoryRepository = skillCategoryRepository;
    }

    @Override
    public List<SkillCategory> list() {
        return skillCategoryRepository.findAllByOrderByOrderAsc();
    }
}
