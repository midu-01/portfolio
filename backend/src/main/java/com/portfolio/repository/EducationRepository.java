package com.portfolio.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.portfolio.model.Education;

public interface EducationRepository extends MongoRepository<Education, String> {

    List<Education> findAllByOrderByOrderAsc();
}
