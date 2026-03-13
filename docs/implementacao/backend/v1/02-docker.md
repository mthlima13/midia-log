# 02 - Docker e Docker Compose

Neste passo, vamos configurar a conteinerização da aplicação e do banco de dados MongoDB.

## Dockerfile

Crie o arquivo `Dockerfile` na raiz da pasta `backend/`:

```dockerfile
# Estágio de Build
FROM maven:3.9.6-eclipse-temurin-21 AS build
WORKDIR /app
COPY . .
RUN mvn clean package -DskipTests

# Estágio de Execução
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

---

## Docker Compose

Crie o arquivo `docker-compose.yml` na raiz do projeto (uma pasta acima do backend):

```yaml
services:
  mongodb:
    image: mongo:latest
    container_name: midialog-db
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db

  app:
    build: ./backend
    container_name: midialog-app
    ports:
      - "8080:8080"
    environment:
      - MONGODB_URI=mongodb://mongodb:27017/midialog
    depends_on:
      - mongodb

volumes:
  mongo-data:
```

---

## Por que essa configuração?

1. **Multi-stage Build**: O `Dockerfile` primeiro compila o código e depois cria uma imagem leve apenas com o JRE, garantindo segurança e menor tamanho.
2. **Volumes**: O volume `mongo-data` garante que seus dados não sumam quando o container for parado.
3. **Rede Interna**: No Compose, o app se conecta ao banco usando o nome do serviço `mongodb` no lugar de `localhost`.

---

## Comandos Úteis

- **Subir tudo**: `docker-compose up -d`
- **Subir apenas o banco**: `docker-compose up -d mongodb` (útil para rodar o app via terminal)
- **Parar**: `docker-compose down`
