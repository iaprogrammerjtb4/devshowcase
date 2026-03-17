package com.fullstack.portal.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProfileDto {
    private String name;
    private String title;
    private String bio;
    private String email;
    private String linkedInUrl;
    private String githubUrl;
    private String location;
}
