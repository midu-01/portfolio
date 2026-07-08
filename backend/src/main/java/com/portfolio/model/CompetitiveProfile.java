package com.portfolio.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * A competitive-programming profile on a platform such as CodeForces, AtCoder or LeetCode.
 */
@Document(collection = "competitive_profiles")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CompetitiveProfile implements OrderedDocument {

    @Id
    private String id;

    @NotBlank
    private String platform;

    /** Numeric rating on the platform; null when the platform exposes no rating. */
    private Integer rating;

    /** Rank label, e.g. "Specialist". Null when the platform has none. */
    private String rankTitle;

    /** Free-form count of problems solved, e.g. "1000+". */
    private String problemsSolved;

    private String profileUrl;

    private int order;
}
