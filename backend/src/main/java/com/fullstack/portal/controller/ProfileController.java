package com.fullstack.portal.controller;

import com.fullstack.portal.dto.ProfileDto;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/profile")
@RequiredArgsConstructor
public class ProfileController {

    private final ProfileDto profileDto;

    @GetMapping
    public ProfileDto getProfile() {
        return profileDto;
    }
}
