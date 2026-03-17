package com.fullstack.portal.controller;

import com.fullstack.portal.dto.ContactMessageDto;
import com.fullstack.portal.service.AdminContactService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin/contact")
@RequiredArgsConstructor
public class AdminContactController {

    private final AdminContactService adminContactService;

    @GetMapping
    public List<ContactMessageDto> getAll() {
        return adminContactService.findAll();
    }

    @PatchMapping("/{id}/read")
    public void markAsRead(@PathVariable Long id) {
        adminContactService.markAsRead(id);
    }
}
