package com.fullstack.portal.service;

import com.fullstack.portal.dto.ContactRequest;
import com.fullstack.portal.entity.ContactMessage;
import com.fullstack.portal.repository.ContactMessageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ContactService {

    private final ContactMessageRepository contactMessageRepository;

    @Transactional
    public void send(ContactRequest request) {
        ContactMessage msg = ContactMessage.builder()
                .name(request.getName())
                .email(request.getEmail())
                .message(request.getMessage())
                .build();
        contactMessageRepository.save(msg);
    }
}
