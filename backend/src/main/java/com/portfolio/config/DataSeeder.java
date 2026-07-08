package com.portfolio.config;

import java.time.LocalDate;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.portfolio.model.Achievement;
import com.portfolio.model.AdminUser;
import com.portfolio.model.CompetitiveProfile;
import com.portfolio.model.Education;
import com.portfolio.model.Experience;
import com.portfolio.model.Profile;
import com.portfolio.model.Project;
import com.portfolio.model.Research;
import com.portfolio.model.SkillCategory;
import com.portfolio.repository.AchievementRepository;
import com.portfolio.repository.AdminUserRepository;
import com.portfolio.repository.CompetitiveProfileRepository;
import com.portfolio.repository.EducationRepository;
import com.portfolio.repository.ExperienceRepository;
import com.portfolio.repository.ProfileRepository;
import com.portfolio.repository.ProjectRepository;
import com.portfolio.repository.ResearchRepository;
import com.portfolio.repository.SkillCategoryRepository;

import lombok.RequiredArgsConstructor;

/**
 * Seeds the database with the site owner's real resume data on startup, but only
 * when the relevant collections are empty. Existing data is never overwritten, so
 * this runner is safe to leave enabled in every environment.
 */
@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    private final ProfileRepository profileRepository;
    private final ExperienceRepository experienceRepository;
    private final ProjectRepository projectRepository;
    private final SkillCategoryRepository skillCategoryRepository;
    private final CompetitiveProfileRepository competitiveProfileRepository;
    private final AchievementRepository achievementRepository;
    private final EducationRepository educationRepository;
    private final ResearchRepository researchRepository;
    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${ADMIN_PASSWORD:admin}")
    private String adminPassword;

    @Override
    public void run(String... args) {
        seedProfile();
        seedExperiences();
        seedProjects();
        seedSkills();
        seedCompetitiveProfiles();
        seedAchievements();
        seedEducation();
        seedResearch();
        seedAdminUser();
    }

    private void seedProfile() {
        if (profileRepository.count() > 0) {
            return;
        }
        profileRepository.save(Profile.builder()
                .fullName("Midu Mojumder")
                .title("Software Engineer")
                .tagline(null)
                .bio("Software Engineer with experience in full-stack development using PHP, React, "
                        + "and scalable backend systems. Skilled in API integration, performance "
                        + "optimization, and AI-powered workflows. Strong problem-solving background "
                        + "with 2000+ coding problems solved.")
                .email("midumojumder8@gmail.com")
                .phone("+8801794532606")
                .location("Mohakhali, Dhaka, Bangladesh")
                // The resume links to Portfolio / LinkedIn / GitHub and to each competitive profile,
                // but the underlying URLs are not recoverable from its text. Fill these in when known.
                .socialLinks(Profile.SocialLinks.builder()
                        .github(null)
                        .linkedin(null)
                        .portfolio(null)
                        .codeforces(null)
                        .atcoder(null)
                        .leetcode(null)
                        .build())
                .resumeUrl(null)
                .avatarUrl(null)
                .build());
        log.info("Seeded profile for Midu Mojumder");
    }

    private void seedExperiences() {
        if (experienceRepository.count() > 0) {
            return;
        }
        experienceRepository.saveAll(List.of(
                Experience.builder()
                        .company("Wedevs")
                        .role("Junior Software Engineer")
                        .location(null)
                        .startDate(LocalDate.of(2025, 11, 1))
                        .endDate(LocalDate.of(2026, 3, 31))
                        .bullets(List.of(
                                "Engineered backend features using PHP and MySQL, improving API response "
                                        + "time by ~20% and enhancing system scalability.",
                                "Optimized WordPress plugin functionality, reducing bug reports by ~15% "
                                        + "and improving system reliability.",
                                "Developed React components and integrated REST APIs and LLM workflows, "
                                        + "reducing page load time by ~25%."))
                        .order(0)
                        .build(),
                Experience.builder()
                        .company("Selegic Inc")
                        .role("Software Developer Intern")
                        .location(null)
                        .startDate(LocalDate.of(2025, 6, 1))
                        .endDate(LocalDate.of(2025, 9, 30))
                        .bullets(List.of(
                                "Designed and maintained internal tools using Salesforce CRM and Angular, "
                                        + "reducing manual workflow effort by ~25%.",
                                "Collaborated with cross-functional teams to automate full-stack "
                                        + "applications, improving system efficiency and reducing processing "
                                        + "time by ~20%."))
                        .order(1)
                        .build()));
        log.info("Seeded {} experiences", experienceRepository.count());
    }

    private void seedProjects() {
        if (projectRepository.count() > 0) {
            return;
        }
        projectRepository.saveAll(List.of(
                Project.builder()
                        .title("IntelliAssist")
                        .description("An AI-powered chatbot built with Dialogflow and Firebase that delivers "
                                + "real-time academic support to students. Improved response accuracy and "
                                + "reduced manual query handling through automated workflows.")
                        .techStack(List.of("Firebase", "Dialogflow", "Flutter"))
                        .liveUrl(null)
                        .repoUrl(null)
                        .imageUrl(null)
                        .startDate(LocalDate.of(2023, 12, 1))
                        .endDate(LocalDate.of(2024, 6, 30))
                        .featured(true)
                        .order(0)
                        .build(),
                Project.builder()
                        .title("BloodConnect — Smart Blood Donation System")
                        .description("A location-based blood donation platform that connects donors and "
                                + "recipients in real time, with automated eligibility filtering for "
                                + "efficient, relevant notification delivery.")
                        .techStack(List.of("Firebase", "MySQL", "Flutter"))
                        .liveUrl(null)
                        .repoUrl(null)
                        .imageUrl(null)
                        .startDate(LocalDate.of(2023, 6, 1))
                        .endDate(LocalDate.of(2023, 12, 31))
                        .featured(true)
                        .order(1)
                        .build()));
        log.info("Seeded {} projects", projectRepository.count());
    }

    private void seedSkills() {
        if (skillCategoryRepository.count() > 0) {
            return;
        }
        skillCategoryRepository.saveAll(List.of(
                SkillCategory.builder()
                        .name("Languages")
                        .items(List.of("Java", "C++", "C", "Python", "PHP", "TypeScript"))
                        .order(0)
                        .build(),
                SkillCategory.builder()
                        .name("Frontend")
                        .items(List.of("HTML", "CSS", "SCSS", "Angular", "React"))
                        .order(1)
                        .build(),
                SkillCategory.builder()
                        .name("Backend")
                        .items(List.of("PHP", "REST APIs", "MySQL"))
                        .order(2)
                        .build(),
                SkillCategory.builder()
                        .name("AI/ML")
                        .items(List.of("LLMs", "LangChain", "LangGraph", "LangSmith"))
                        .order(3)
                        .build(),
                SkillCategory.builder()
                        .name("Tools")
                        .items(List.of("Git", "Figma", "Mermaid"))
                        .order(4)
                        .build()));
        log.info("Seeded {} skill categories", skillCategoryRepository.count());
    }

    private void seedCompetitiveProfiles() {
        if (competitiveProfileRepository.count() > 0) {
            return;
        }
        competitiveProfileRepository.saveAll(List.of(
                CompetitiveProfile.builder()
                        .platform("CodeForces")
                        .rating(1542)
                        .rankTitle("Specialist")
                        .problemsSolved("1000+")
                        .profileUrl(null)
                        .order(0)
                        .build(),
                CompetitiveProfile.builder()
                        .platform("AtCoder")
                        .rating(776)
                        .rankTitle(null)
                        .problemsSolved("300+")
                        .profileUrl(null)
                        .order(1)
                        .build(),
                CompetitiveProfile.builder()
                        .platform("LeetCode")
                        .rating(null)
                        .rankTitle(null)
                        .problemsSolved("200+")
                        .profileUrl(null)
                        .order(2)
                        .build(),
                CompetitiveProfile.builder()
                        .platform("Others")
                        .rating(null)
                        .rankTitle(null)
                        .problemsSolved("500+")
                        .profileUrl(null)
                        .order(3)
                        .build()));
        log.info("Seeded {} competitive profiles", competitiveProfileRepository.count());
    }

    private void seedAchievements() {
        if (achievementRepository.count() > 0) {
            return;
        }
        achievementRepository.saveAll(List.of(
                Achievement.builder()
                        .title("Ranked top 300th in 1st Round of Samsung Code Contest 2024")
                        .description(null)
                        .date("2024")
                        .order(0)
                        .build(),
                Achievement.builder()
                        .title("Rank 25 in Brain Craft Intra SUST Programming Contest 2023")
                        .description(null)
                        .date("2023")
                        .order(1)
                        .build()));
        log.info("Seeded {} achievements", achievementRepository.count());
    }

    private void seedEducation() {
        if (educationRepository.count() > 0) {
            return;
        }
        educationRepository.save(Education.builder()
                .institution("Shahjalal University of Science and Technology")
                .degree("BSc in Computer Science & Engineering")
                .cgpa(3.36)
                .startDate(LocalDate.of(2020, 2, 1))
                .endDate(LocalDate.of(2025, 7, 31))
                .order(0)
                .build());
        log.info("Seeded education");
    }

    private void seedResearch() {
        if (researchRepository.count() > 0) {
            return;
        }
        researchRepository.save(Research.builder()
                .title("Sylheti to Standard Bangla Neural Machine Translation")
                .description("Undergraduate thesis.")
                .supervisor("Dr. Mohammad Shahidur Rahman (Professor, Shahjalal University of Science "
                        + "and Technology, Sylhet)")
                .order(0)
                .build());
        log.info("Seeded research");
    }

    private void seedAdminUser() {
        if (adminUserRepository.count() > 0) {
            return;
        }
        if ("admin".equals(adminPassword)) {
            log.warn("ADMIN_PASSWORD env var not set — seeding admin user with insecure default "
                    + "password 'admin'. Set ADMIN_PASSWORD before running in any real environment.");
        }
        adminUserRepository.save(AdminUser.builder()
                .username("admin")
                .passwordHash(passwordEncoder.encode(adminPassword))
                .role("ADMIN")
                .build());
        log.info("Seeded admin user 'admin'");
    }
}
