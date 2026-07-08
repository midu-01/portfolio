package com.portfolio.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.portfolio.model.Project;

public interface ProjectRepository extends MongoRepository<Project, String> {

    List<Project> findAllByOrderByOrderAsc();

    List<Project> findByFeaturedTrueOrderByOrderAsc();
}
