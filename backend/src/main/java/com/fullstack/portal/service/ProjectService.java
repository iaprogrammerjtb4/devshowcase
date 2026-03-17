package com.fullstack.portal.service;

import com.fullstack.portal.dto.ProjectDto;
import com.fullstack.portal.entity.Project;
import com.fullstack.portal.repository.ProjectRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProjectService {

    private final ProjectRepository projectRepository;

    public List<ProjectDto> findPublished() {
        return projectRepository.findByPublishedTrueOrderBySortOrderAsc()
                .stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public List<ProjectDto> findAll() {
        return projectRepository.findAll().stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public ProjectDto findById(Long id) {
        return projectRepository.findById(id)
                .map(this::toDto)
                .orElseThrow(() -> new RuntimeException("Project not found: " + id));
    }

    @Transactional
    public ProjectDto create(ProjectDto dto) {
        Project entity = toEntity(dto);
        entity.setId(null);
        return toDto(projectRepository.save(entity));
    }

    @Transactional
    public ProjectDto update(Long id, ProjectDto dto) {
        Project existing = projectRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Project not found: " + id));
        existing.setTitle(dto.getTitle());
        existing.setDescription(dto.getDescription());
        existing.setTechStack(dto.getTechStack());
        existing.setRepoUrl(dto.getRepoUrl());
        existing.setDemoUrl(dto.getDemoUrl());
        existing.setImageUrl(dto.getImageUrl());
        existing.setSortOrder(dto.getSortOrder() != null ? dto.getSortOrder() : existing.getSortOrder());
        if (dto.getPublished() != null) existing.setPublished(dto.getPublished());
        return toDto(projectRepository.save(existing));
    }

    @Transactional
    public void delete(Long id) {
        if (!projectRepository.existsById(id)) {
            throw new RuntimeException("Project not found: " + id);
        }
        projectRepository.deleteById(id);
    }

    private ProjectDto toDto(Project e) {
        return ProjectDto.builder()
                .id(e.getId())
                .title(e.getTitle())
                .description(e.getDescription())
                .techStack(e.getTechStack())
                .repoUrl(e.getRepoUrl())
                .demoUrl(e.getDemoUrl())
                .imageUrl(e.getImageUrl())
                .sortOrder(e.getSortOrder())
                .published(e.getPublished())
                .createdAt(e.getCreatedAt())
                .updatedAt(e.getUpdatedAt())
                .build();
    }

    private Project toEntity(ProjectDto dto) {
        return Project.builder()
                .id(dto.getId())
                .title(dto.getTitle())
                .description(dto.getDescription())
                .techStack(dto.getTechStack())
                .repoUrl(dto.getRepoUrl())
                .demoUrl(dto.getDemoUrl())
                .imageUrl(dto.getImageUrl())
                .sortOrder(dto.getSortOrder() != null ? dto.getSortOrder() : 0)
                .published(dto.getPublished() != null ? dto.getPublished() : false)
                .build();
    }
}
