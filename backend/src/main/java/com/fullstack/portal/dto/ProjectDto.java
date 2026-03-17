package com.fullstack.portal.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.time.Instant;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProjectDto {
    private Long id;
    @NotBlank(message = "Title is required")
    private String title;
    private String description;
    private String techStack;
    private String repoUrl;
    private String demoUrl;
    private String imageUrl;
    @NotNull
    private Integer sortOrder;
    private Boolean published;
    private Instant createdAt;
    private Instant updatedAt;
}
