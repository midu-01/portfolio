package com.portfolio.service;

import java.time.Instant;
import java.util.List;

import org.springframework.stereotype.Service;

import com.portfolio.exception.ResourceNotFoundException;
import com.portfolio.model.Message;
import com.portfolio.repository.MessageRepository;

/**
 * Contact-form messages: created by the public endpoint, then read/marked/deleted from the admin
 * inbox. New messages are stamped server-side and start unread.
 */
@Service
public class MessageService {

    private final MessageRepository messageRepository;

    public MessageService(MessageRepository messageRepository) {
        this.messageRepository = messageRepository;
    }

    /** Persist a visitor submission, stamping {@code createdAt} and forcing {@code read = false}. */
    public Message create(Message message) {
        message.setId(null);
        message.setCreatedAt(Instant.now());
        message.setRead(false);
        return messageRepository.save(message);
    }

    /** Inbox listing, newest first. */
    public List<Message> list() {
        return messageRepository.findAllByOrderByCreatedAtDesc();
    }

    public Message markRead(String id) {
        Message message = get(id);
        message.setRead(true);
        return messageRepository.save(message);
    }

    public void delete(String id) {
        get(id);
        messageRepository.deleteById(id);
    }

    private Message get(String id) {
        return messageRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Message", id));
    }
}
