package com.midialog.repository;

import com.midialog.domain.MediaItem;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MediaItemRepository extends MongoRepository<MediaItem, String> {

    // Busca todos os itens de um usuário específico
    List<MediaItem> findByUserId(String userId);

    // Busca itens por usuário e status
    List<MediaItem> findByUserIdAndStatus(String userId, String status);

    // Busca itens por usuário e tipo
    List<MediaItem> findByUserIdAndType(String userId, String type);
}
