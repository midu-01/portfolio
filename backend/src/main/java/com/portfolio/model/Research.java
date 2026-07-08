package com.portfolio.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * A research project or publication.
 */
@Document(collection = "research")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Research implements OrderedDocument {

    @Id
    private String id;

    @NotBlank
    private String title;

    private String description;

    private String supervisor;

    private int order;
}
