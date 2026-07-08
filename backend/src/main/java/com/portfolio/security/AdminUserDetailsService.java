package com.portfolio.security;

import java.util.List;

import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.portfolio.model.AdminUser;
import com.portfolio.repository.AdminUserRepository;

import lombok.RequiredArgsConstructor;

/**
 * Loads admin accounts from Mongo for Spring Security. The stored {@link AdminUser#getRole()}
 * (e.g. {@code "ADMIN"}) is exposed as the {@code ROLE_ADMIN} authority, so route rules can use
 * {@code hasRole("ADMIN")}.
 */
@Service
@RequiredArgsConstructor
public class AdminUserDetailsService implements UserDetailsService {

    private final AdminUserRepository adminUserRepository;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        AdminUser admin = adminUserRepository.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("Unknown admin user: " + username));
        return new User(
                admin.getUsername(),
                admin.getPasswordHash(),
                List.of(new SimpleGrantedAuthority("ROLE_" + admin.getRole())));
    }
}
