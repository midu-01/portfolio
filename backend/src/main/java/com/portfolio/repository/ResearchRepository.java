package com.portfolio.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.portfolio.model.Research;

public interface ResearchRepository extends MongoRepository<Research, String> {

    List<Research> findAllByOrderByOrderAsc();
}
