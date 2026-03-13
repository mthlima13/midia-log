package com.midialog.controller;

import com.midialog.domain.MediaItem;
import com.midialog.dto.MediaRequest;
import com.midialog.service.MediaService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/media")
@RequiredArgsConstructor
public class MediaController {

    private final MediaService service;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public MediaItem create(
            @RequestHeader("X-User-Id") String userId,
            @RequestBody @Valid MediaRequest request) {
        return service.create(userId, request);
    }

    @GetMapping
    public List<MediaItem> listAll(@RequestHeader("X-User-Id") String userId) {
        return service.listAll(userId);
    }

    @PutMapping("/{id}")
    public MediaItem update(
            @RequestHeader("X-User-Id") String userId,
            @PathVariable String id,
            @RequestBody @Valid MediaRequest request) {
        return service.update(userId, id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(
            @RequestHeader("X-User-Id") String userId,
            @PathVariable String id) {
        service.delete(userId, id);
    }
}
