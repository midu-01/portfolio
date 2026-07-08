package com.portfolio.repository;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.portfolio.model.Profile;

public interface ProfileRepository extends MongoRepository<Profile, String> {
}
