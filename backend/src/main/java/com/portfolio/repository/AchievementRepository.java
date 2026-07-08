package com.portfolio.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.portfolio.model.Achievement;

public interface AchievementRepository extends MongoRepository<Achievement, String> {

    List<Achievement> findAllByOrderByOrderAsc();
}
