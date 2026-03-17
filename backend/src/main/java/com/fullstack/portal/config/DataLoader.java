package com.fullstack.portal.config;

import com.fullstack.portal.entity.Project;
import com.fullstack.portal.entity.User;
import com.fullstack.portal.repository.ProjectRepository;
import com.fullstack.portal.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
public class DataLoader implements CommandLineRunner {

    private final UserRepository userRepository;
    private final ProjectRepository projectRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (userRepository.findByUsername("admin").isEmpty()) {
            userRepository.save(User.builder()
                    .username("admin")
                    .passwordHash(passwordEncoder.encode("admin"))
                    .role("ADMIN")
                    .build());
        }
        if (projectRepository.count() == 0) {
            List<Project> samples = List.of(
                    project("Full Stack Portal", "Portal portfolio con Spring Boot, JWT, React y Docker. Demuestra arquitectura en capas, seguridad y despliegue.", "Spring Boot, React, JWT, PostgreSQL, Docker", null, null, 1),
                    project("API REST con Spring Boot", "API REST documentada con validación, manejo de errores y tests de integración.", "Spring Boot, JPA, H2, JUnit, MockMvc", null, null, 2),
                    project("Sistema con autenticación JWT", "Login y recursos protegidos con Spring Security y tokens JWT.", "Spring Security, JWT, BCrypt", null, null, 3)
            );
            projectRepository.saveAll(samples);
        }
    }

    private Project project(String title, String desc, String tech, String repo, String demo, int order) {
        return Project.builder()
                .title(title)
                .description(desc)
                .techStack(tech)
                .repoUrl(repo)
                .demoUrl(demo)
                .sortOrder(order)
                .published(true)
                .build();
    }
}
