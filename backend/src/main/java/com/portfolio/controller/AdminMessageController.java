package com.portfolio.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.portfolio.dto.MessageResponse;
import com.portfolio.service.MessageService;

/**
 * Admin contact-form inbox: list submissions (newest first), mark one read, and delete one.
 * Creation is public and lives on {@link PublicController}.
 */
@RestController
@RequestMapping("/api/admin/messages")
public class AdminMessageController {

    private final MessageService messageService;

    public AdminMessageController(MessageService messageService) {
        this.messageService = messageService;
    }

    @GetMapping
    public List<MessageResponse> list() {
        return messageService.list().stream().map(MessageResponse::from).toList();
    }

    @PatchMapping("/{id}/read")
    public MessageResponse markRead(@PathVariable String id) {
        return MessageResponse.from(messageService.markRead(id));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable String id) {
        messageService.delete(id);
    }
}
