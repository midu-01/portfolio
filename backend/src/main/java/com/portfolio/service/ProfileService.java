package com.portfolio.service;

import java.util.Optional;

import org.springframework.stereotype.Service;

import com.portfolio.exception.ResourceNotFoundException;
import com.portfolio.model.Profile;
import com.portfolio.repository.ProfileRepository;

/**
 * The profile is a single-document collection, so there is no create/delete — reads return the one
 * document and {@code save} upserts it, preserving the existing id.
 */
@Service
public class ProfileService {

    private final ProfileRepository profileRepository;

    public ProfileService(ProfileRepository profileRepository) {
        this.profileRepository = profileRepository;
    }

    /** The single profile, or empty if none has been seeded yet. */
    public Optional<Profile> find() {
        return profileRepository.findAll().stream().findFirst();
    }

    /** The single profile, or 404 if none exists — used by the admin GET. */
    public Profile get() {
        return find().orElseThrow(() -> new ResourceNotFoundException("Profile", "singleton"));
    }

    /** Replace the profile, keeping the existing document's id if one is already present. */
    public Profile save(Profile profile) {
        profile.setId(find().map(Profile::getId).orElse(null));
        return profileRepository.save(profile);
    }
}
