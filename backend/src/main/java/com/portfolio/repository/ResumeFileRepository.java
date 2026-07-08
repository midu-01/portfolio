package com.portfolio.repository;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.portfolio.model.ResumeFile;

public interface ResumeFileRepository extends MongoRepository<ResumeFile, String> {
}
