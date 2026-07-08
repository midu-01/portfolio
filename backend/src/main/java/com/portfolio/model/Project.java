package com.portfolio.model;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * A portfolio project.
 */
@Document(collection = "projects")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Project implements OrderedDocument {

    @Id
    private String id;

    @NotBlank
    private String title;

    private String description;

    private List<String> techStack;

    private String liveUrl;

    private String repoUrl;

    private String imageUrl;

    private LocalDate startDate;

    private LocalDate endDate;

    private boolean featured;

    private int order;
}
