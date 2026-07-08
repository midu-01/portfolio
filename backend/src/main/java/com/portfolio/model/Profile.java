package com.portfolio.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * The site owner's personal profile. There is only ever one Profile document.
 */
@Document(collection = "profile")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Profile {

    @Id
    private String id;

    @NotBlank
    private String fullName;

    @NotBlank
    private String title;

    private String tagline;

    private String bio;

    @Email
    @NotBlank
    private String email;

    private String phone;

    private String location;

    private SocialLinks socialLinks;

    private String resumeUrl;

    private String avatarUrl;

    /**
     * Outbound links to profiles on other platforms. Any field may be null.
     */
    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class SocialLinks {
        private String github;
        private String linkedin;
        private String portfolio;
        private String codeforces;
        private String atcoder;
        private String leetcode;
    }
}
