package com.portfolio.repository;

import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.portfolio.model.AdminUser;

public interface AdminUserRepository extends MongoRepository<AdminUser, String> {

    Optional<AdminUser> findByUsername(String username);
}
