package com.portfolio.model;

import java.time.LocalDate;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * An education entry.
 */
@Document(collection = "education")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Education implements OrderedDocument {

    @Id
    private String id;

    @NotBlank
    private String institution;

    @NotBlank
    private String degree;

    private Double cgpa;

    private LocalDate startDate;

    private LocalDate endDate;

    private int order;
}
