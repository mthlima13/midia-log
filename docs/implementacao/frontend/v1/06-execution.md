# 06 - Execução e Ajustes Finais

Neste último passo, vamos aprender como rodar o frontend e garantir que ele se conecte ao backend corretamente.

## Rodando o Projeto

No terminal, dentro da pasta `frontend`, rode:

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:3000`.

---

## Resolvendo Erros de CORS

Como o frontend (`3000`) e o backend (`8080`) rodam em portas diferentes, você provavelmente receberá um erro de **CORS** (Cross-Origin Resource Sharing).

Para resolver isso, você deve adicionar uma configuração no seu **Backend Spring Boot** (conforme planejado no Passo 01 do Backend):

```java
// No backend: src/main/java/com/midialog/config/WebConfig.java
@Configuration
public class WebConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**")
                .allowedOrigins("http://localhost:3000") // URL do seu frontend
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*");
    }
}
```

---

## Dicas de Teste

1. **Abra o Console do Navegador (F12)**: Verifique se as requisições para `/api/media` estão acontecendo com sucesso.
2. **Inspecione o Header**: Veja se o header `X-User-Id` está sendo enviado com o valor definido no seu `.env.local`.
3. **Crie Mídias**: Teste o formulário e veja os cards aparecendo instantaneamente na home.

---

## Conclusão

Parabéns! Você implementou um sistema completo de ponta a ponta (Full Stack) seguindo uma arquitetura moderna, containerizada e com separação clara de responsabilidades.
