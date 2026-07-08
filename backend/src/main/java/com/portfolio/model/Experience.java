package com.portfolio.model;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * A work experience entry. A null {@code endDate} means the role is ongoing ("Present").
 */
@Document(collection = "experiences")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Experience implements OrderedDocument {

    @Id
    private String id;

    @NotBlank
    private String company;

    @NotBlank
    private String role;

    private String location;

    @NotNull
    private LocalDate startDate;

    /** Null indicates the role is current ("Present"). */
    private LocalDate endDate;

    private List<String> bullets;

    private int order;
}
