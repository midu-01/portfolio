package com.portfolio.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.portfolio.model.CompetitiveProfile;

public interface CompetitiveProfileRepository extends MongoRepository<CompetitiveProfile, String> {

    List<CompetitiveProfile> findAllByOrderByOrderAsc();
}
