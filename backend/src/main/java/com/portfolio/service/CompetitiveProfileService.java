package com.portfolio.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.portfolio.model.CompetitiveProfile;
import com.portfolio.repository.CompetitiveProfileRepository;

@Service
public class CompetitiveProfileService extends OrderedCrudService<CompetitiveProfile> {

    private final CompetitiveProfileRepository competitiveProfileRepository;

    public CompetitiveProfileService(CompetitiveProfileRepository competitiveProfileRepository) {
        super(competitiveProfileRepository, "CompetitiveProfile");
        this.competitiveProfileRepository = competitiveProfileRepository;
    }

    @Override
    public List<CompetitiveProfile> list() {
        return competitiveProfileRepository.findAllByOrderByOrderAsc();
    }
}
