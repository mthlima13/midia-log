# 03 - Domínio e Repositório

Neste passo, vamos definir a estrutura dos dados que serão salvos no MongoDB e a interface de acesso a esses dados.

## Domínio (MediaItem)

Crie a classe `MediaItem.java` no pacote `com.midialog.domain`:

```java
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
```

---

## Repositório (MediaItemRepository)

Crie a interface `MediaItemRepository.java` no pacote `com.midialog.repository`:

```java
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
```

---

## Por que usar UUID no userId?

Mesmo sem autenticação interna, o sistema deve ser "multi-tenant" (atender vários usuários separadamente). Ao salvar o `userId` em cada registro, garantimos que um usuário nunca veja os livros/filmes de outro, desde que filtremos sempre por esse ID nas consultas.
