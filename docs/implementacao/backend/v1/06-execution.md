# 06 - Execução e Testes

Neste passo final, vamos ver como rodar o projeto e validar se tudo está funcionando.

## Forma 1: Usando Docker Compose (Recomendado)

Se você tem o Docker instalado, basta rodar o comando na raiz do projeto:

```bash
docker-compose up --build
```

O comando irá:

1. Subir o MongoDB.
2. Compilar o backend Java.
3. Subir o backend na porta 8080.

---

## Forma 2: Terminal Local (Desenvolvimento Rápido)

Se quiser rodar o Java diretamente na sua máquina:

1. Suba apenas o banco: `docker-compose up -d mongodb`
2. Na pasta `backend`, rode:
   ```bash
   mvn spring-boot:run
   ```

---

## Como Testar a API

### 1. Criar um Livro

```bash
curl -X POST http://localhost:8080/api/media \
     -H "Content-Type: application/json" \
     -H "X-User-Id: user-123" \
     -d '{
       "title": "O Hobbit",
       "creator": "J.R.R. Tolkien",
       "type": "Livro",
       "category": "Fantasia"
     }'
```

### 2. Listar Itens (do mesmo usuário)

```bash
curl -H "X-User-Id: user-123" http://localhost:8080/api/media
```

### 3. Listar Itens (usuário diferente - deve retornar vazio)

```bash
curl -H "X-User-Id: user-abc" http://localhost:8080/api/media
```

---

## Próximos Passos (Stretch Goals)

Agora que o backend básico está pronto e containerizado, você pode:

- Implementar filtros por status no `MediaController`.
- Adicionar o Swagger/OpenAPI para documentar os endpoints visualmente.
- Criar testes unitários usando JUnit e Mockito.
