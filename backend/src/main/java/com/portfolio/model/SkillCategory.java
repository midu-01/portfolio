package com.portfolio.model;

import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * A named group of skills, e.g. "Languages", "Frontend", "Backend", "AI/ML", "Tools".
 */
@Document(collection = "skill_categories")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SkillCategory implements OrderedDocument {

    @Id
    private String id;

    @NotBlank
    private String name;

    private List<String> items;

    private int order;
}
