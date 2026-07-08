package com.portfolio.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * A notable achievement or award.
 */
@Document(collection = "achievements")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Achievement implements OrderedDocument {

    @Id
    private String id;

    @NotBlank
    private String title;

    private String description;

    /** When the achievement occurred, e.g. "2024". Free-form as the resume records only a year. */
    private String date;

    private int order;
}
