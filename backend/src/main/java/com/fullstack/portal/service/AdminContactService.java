package com.fullstack.portal.service;

import com.fullstack.portal.dto.ContactMessageDto;
import com.fullstack.portal.entity.ContactMessage;
import com.fullstack.portal.repository.ContactMessageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AdminContactService {

    private final ContactMessageRepository contactMessageRepository;

    public List<ContactMessageDto> findAll() {
        return contactMessageRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    @Transactional
    public void markAsRead(Long id) {
        contactMessageRepository.findById(id).ifPresent(m -> m.setRead(true));
    }

    private ContactMessageDto toDto(ContactMessage e) {
        return ContactMessageDto.builder()
                .id(e.getId())
                .name(e.getName())
                .email(e.getEmail())
                .message(e.getMessage())
                .read(e.getRead())
                .createdAt(e.getCreatedAt())
                .build();
    }
}
