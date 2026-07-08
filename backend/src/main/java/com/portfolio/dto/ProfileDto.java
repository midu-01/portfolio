package com.portfolio.dto;

import com.portfolio.model.Profile;
import com.portfolio.model.Profile.SocialLinks;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

/**
 * Request/response payload for the single {@link Profile} document. The {@code id} is ignored on
 * write — the service upserts the one existing profile.
 */
public record ProfileDto(
        String id,
        @NotBlank String fullName,
        @NotBlank String title,
        String tagline,
        String bio,
        @Email @NotBlank String email,
        String phone,
        String location,
        SocialLinksDto socialLinks,
        String resumeUrl,
        String avatarUrl) {

    /** Nested outbound links. Any field may be null. */
    public record SocialLinksDto(
            String github,
            String linkedin,
            String portfolio,
            String codeforces,
            String atcoder,
            String leetcode) {

        static SocialLinksDto from(SocialLinks s) {
            if (s == null) {
                return null;
            }
            return new SocialLinksDto(s.getGithub(), s.getLinkedin(), s.getPortfolio(),
                    s.getCodeforces(), s.getAtcoder(), s.getLeetcode());
        }

        SocialLinks toEntity() {
            return SocialLinks.builder()
                    .github(github)
                    .linkedin(linkedin)
                    .portfolio(portfolio)
                    .codeforces(codeforces)
                    .atcoder(atcoder)
                    .leetcode(leetcode)
                    .build();
        }
    }

    public static ProfileDto from(Profile p) {
        return new ProfileDto(p.getId(), p.getFullName(), p.getTitle(), p.getTagline(), p.getBio(),
                p.getEmail(), p.getPhone(), p.getLocation(), SocialLinksDto.from(p.getSocialLinks()),
                p.getResumeUrl(), p.getAvatarUrl());
    }

    public Profile toEntity() {
        return Profile.builder()
                .id(id)
                .fullName(fullName)
                .title(title)
                .tagline(tagline)
                .bio(bio)
                .email(email)
                .phone(phone)
                .location(location)
                .socialLinks(socialLinks == null ? null : socialLinks.toEntity())
                .resumeUrl(resumeUrl)
                .avatarUrl(avatarUrl)
                .build();
    }
}
