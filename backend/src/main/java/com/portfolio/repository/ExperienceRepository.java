package com.portfolio.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.portfolio.model.Experience;

public interface ExperienceRepository extends MongoRepository<Experience, String> {

    List<Experience> findAllByOrderByOrderAsc();
}
