package com.portfolio.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.portfolio.model.Research;
import com.portfolio.repository.ResearchRepository;

@Service
public class ResearchService extends OrderedCrudService<Research> {

    private final ResearchRepository researchRepository;

    public ResearchService(ResearchRepository researchRepository) {
        super(researchRepository, "Research");
        this.researchRepository = researchRepository;
    }

    @Override
    public List<Research> list() {
        return researchRepository.findAllByOrderByOrderAsc();
    }
}
