package com.midialog.service;

import com.midialog.domain.MediaItem;
import com.midialog.dto.MediaRequest;
import com.midialog.repository.MediaItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class MediaService {

    private final MediaItemRepository repository;

    public MediaItem create(String userId, MediaRequest request) {
        MediaItem item = MediaItem.builder()
                .userId(userId)
                .title(request.getTitle())
                .creator(request.getCreator())
                .type(request.getType())
                .category(request.getCategory())
                .status(request.getStatus())
                .progress(request.getProgress())
                .rating(request.getRating())
                .review(request.getReview())
                .coverUrl(request.getCoverUrl())
                .createdAt(LocalDateTime.now())
                .build();

        return repository.save(item);
    }

    public List<MediaItem> listAll(String userId) {
        return repository.findByUserId(userId);
    }

    public MediaItem update(String userId, String id, MediaRequest request) {
        MediaItem existing = repository.findById(id)
                .filter(item -> item.getUserId().equals(userId))
                .orElseThrow(() -> new RuntimeException("Mídia não encontrada ou acesso negado"));

        existing.setTitle(request.getTitle());
        existing.setCreator(request.getCreator());
        existing.setStatus(request.getStatus());
        existing.setProgress(request.getProgress());
        existing.setRating(request.getRating());
        existing.setReview(request.getReview());
        existing.setCoverUrl(request.getCoverUrl());

        return repository.save(existing);
    }

    public void delete(String userId, String id) {
        MediaItem existing = repository.findById(id)
                .filter(item -> item.getUserId().equals(userId))
                .orElseThrow(() -> new RuntimeException("Mídia não encontrada ou acesso negado"));

        repository.delete(existing);
    }
}
