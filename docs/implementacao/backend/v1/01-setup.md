# 01 - Setup Inicial do Projeto Backend

Neste passo, vamos configurar a base do projeto Spring Boot usando o Java 21.

## Spring Initializr

Acesse [start.spring.io](https://start.spring.io) e configure o projeto com as seguintes opções:

- **Project**: Maven
- **Language**: Java
- **Spring Boot**: 3.2.x (ou a versão estável mais recente)
- **Group**: `com.midialog`
- **Artifact**: `backend`
- **Name**: `midialog-backend`
- **Description**: Backend para o sistema de catálogo de mídias MidiaLog
- **Package name**: `com.midialog`
- **Packaging**: Jar
- **Java**: 21

### Dependências

Adicione as seguintes dependências:

1. **Spring Web**: Para criar a API REST.
2. **Spring Data MongoDB**: Para integração com o banco de dados NoSQL.
3. **Lombok**: Para reduzir o boilerplate (getters, setters, construtores).
4. **Validation**: Para validar os dados de entrada.

---

## Estrutura de Pastas

Após baixar e extrair o projeto, organize o código seguindo este padrão:

```text
src/main/java/com/midialog/
├── controller/       # Endpoints da API
├── service/          # Regras de negócio
├── repository/       # Interfaces de acesso ao MongoDB
├── domain/           # Entidades/Documentos do banco
├── dto/              # Objetos de transferência de dados (Request/Response)
├── exception/        # Tratamento global de erros
└── config/           # Configurações do Spring (CORS, etc.)
```

---

## Configuração Inicial (application.yml)

Crie o arquivo `src/main/resources/application.yml` (ou renomeie o `.properties`):

```yaml
spring:
  data:
    mongodb:
      uri: ${MONGODB_URI:mongodb://localhost:27017/midialog}

server:
  port: 8080
```

> [!NOTE]
> Usamos `${MONGODB_URI:...}` para que possamos passar a URL do banco via variável de ambiente no Docker, mantendo um fallback seguro para rodar localmente.
