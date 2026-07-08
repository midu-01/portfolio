package com.portfolio.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.portfolio.model.Project;
import com.portfolio.repository.ProjectRepository;

@Service
public class ProjectService extends OrderedCrudService<Project> {

    private final ProjectRepository projectRepository;

    public ProjectService(ProjectRepository projectRepository) {
        super(projectRepository, "Project");
        this.projectRepository = projectRepository;
    }

    @Override
    public List<Project> list() {
        return projectRepository.findAllByOrderByOrderAsc();
    }
}
