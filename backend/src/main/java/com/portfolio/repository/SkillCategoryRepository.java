package com.portfolio.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.portfolio.model.SkillCategory;

public interface SkillCategoryRepository extends MongoRepository<SkillCategory, String> {

    List<SkillCategory> findAllByOrderByOrderAsc();
}
