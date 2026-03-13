package com.midialog.domain;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "media_items")
public class MediaItem {

    @Id
    private String id;
    private String userId; // UUID do usuário vindo do Header
    private String title;
    private String creator;
    private String type; // Livro, Filme, etc.
    private String category;
    private String status; // Pendente, Em Andamento, Concluído
    private String progress;
    private Integer rating;
    private String review;
    private String coverUrl;
    private LocalDateTime createdAt;
}
