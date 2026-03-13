# 05 - Controladores e Tratamento de Erros

Neste passo, vamos expor nossos serviços via HTTP e garantir que Erros sejam tratados de forma amigável.

## Controller (MediaController)

Crie a classe `MediaController.java` no pacote `com.midialog.controller`:

```java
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
```

---

## Tratamento Global de Erros (GlobalExceptionHandler)

Crie a classe `GlobalExceptionHandler.java` no pacote `com.midialog.exception`:

```java
package com.midialog.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(RuntimeException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public Map<String, String> handleRuntime(RuntimeException ex) {
        return Map.of("error", ex.getMessage());
    }

    @ExceptionHandler(Exception.class)
    @ResponseStatus(HttpStatus.INTERNAL_SERVER_ERROR)
    public Map<String, String> handleGeneric(Exception ex) {
        return Map.of("error", "Ocorreu um erro interno inesperado.");
    }
}
```

---

## O que é esse Header `X-User-Id`?

Conforme os requisitos, a autenticação ocorre em outro serviço. O backend do MidiaLog apenas confia no valor enviado nesse header para identificar de quem são os dados. Em um sistema real, haveria um Gateway ou Interceptor para validar se esse header é legítimo.
