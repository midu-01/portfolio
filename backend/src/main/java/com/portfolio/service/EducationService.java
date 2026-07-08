package com.portfolio.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.portfolio.model.Education;
import com.portfolio.repository.EducationRepository;

@Service
public class EducationService extends OrderedCrudService<Education> {

    private final EducationRepository educationRepository;

    public EducationService(EducationRepository educationRepository) {
        super(educationRepository, "Education");
        this.educationRepository = educationRepository;
    }

    @Override
    public List<Education> list() {
        return educationRepository.findAllByOrderByOrderAsc();
    }
}
