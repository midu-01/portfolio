package com.portfolio.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.portfolio.model.Message;

public interface MessageRepository extends MongoRepository<Message, String> {

    List<Message> findAllByOrderByCreatedAtDesc();

    List<Message> findByReadFalseOrderByCreatedAtDesc();
}
