package com.fullstack.portal.config;

import com.fullstack.portal.dto.ProfileDto;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class ProfileConfig {

    @Value("${app.profile.name:Full Stack Developer}")
    private String name;

    @Value("${app.profile.title:Senior Full Stack - Spring Boot}")
    private String title;

    @Value("${app.profile.bio:Desarrollador con experiencia en Spring Boot, APIs REST, seguridad JWT y frontend moderno. Arquitectura limpia, testing y despliegue con Docker.}")
    private String bio;

    @Value("${app.profile.email:contact@example.com}")
    private String email;

    @Value("${app.profile.linkedin:}")
    private String linkedInUrl;

    @Value("${app.profile.github:}")
    private String githubUrl;

    @Value("${app.profile.location:}")
    private String location;

    @Bean
    public ProfileDto profileDto() {
        return ProfileDto.builder()
                .name(name)
                .title(title)
                .bio(bio)
                .email(email)
                .linkedInUrl(linkedInUrl)
                .githubUrl(githubUrl)
                .location(location)
                .build();
    }
}
