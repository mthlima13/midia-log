## 4. MidiaLog - Catálogo Pessoal (Livros, Filmes, Músicas)

### Pitch

O MidiaLog é o seu hub centralizado para organizar tudo o que você consome. Cansado de esquecer qual livro parou na metade ou qual filme queria ver no final de semana? O MidiaLog permite que você registre, avalie e acompanhe o progresso de suas mídias favoritas em um só lugar, com estatísticas que mostram seus hábitos de consumo.

### Modelo

```javascript
user {
  _id,
  name,
  email,
  preferences: {
    favoriteCategory: String,
    itemsPerPage: Number
  }
}

mediaItem {
  _id,
  userId,
  title,
  creator, // Autor, Artista, Diretor
  type, // "Livro", "Filme", "Série", "Música"
  category,
  status, // "Pendente", "Em Andamento", "Concluído"
  progress, // Ex: "Página 120", "Episódio 5", "70%"
  rating, // 1-5 estrelas
  review, // Texto curto do usuário
  coverUrl, // Link para imagem da capa
  createdAt
}
```

---

## Funcionalidades Principais

### 1. Gestão de Catálogo (CRUD)

**O que o usuário faz:**

- Cadastra novos itens informando título, autor/artista e categoria.
- Edita informações de itens existentes.
- Exclui itens que não deseja mais manter no catálogo.

**Valor para o usuário:**
Organização total de sua biblioteca pessoal de mídias de forma digital e acessível.

### 2. Controle de Status e Progresso

**O que o usuário faz:**

- Atualiza o estado da mídia (Pendente, Em Andamento, Concluído).
- Registra o progresso atual para retomar exatamente de onde parou.

**Valor para o usuário:**
Clareza sobre o que está sendo consumido no momento e o que ainda está na fila, evitando o abandono de conteúdos.

### 3. Avaliações e Reviews

**O que o usuário faz:**

- Dá uma nota de 1 a 5 estrelas após consumir a mídia.
- Escreve uma breve resenha ou comentário sobre a experiência.

**Valor para o usuário:**
Cria um histórico crítico pessoal, facilitando recomendações para amigos ou relembrando impressões passadas.

### 4. Dashboards e Estatísticas

**O que o usuário faz:**

- Visualiza gráficos simples de quanto consumiu por mês ou por categoria.
- Vê o total de páginas lidas, horas de filmes assistidos, etc.

**Valor para o usuário:**
Gamifica o consumo de mídia e oferece insights sobre seus próprios gostos e produtividade cultural.

---

## Fluxo de Dados (Visão de Produto)

### Adicionando uma Nova Mídia

```
[FRONT] → Usuário preenche formulário de cadastro (Título, Tipo, Autor)
       → Envia dados para o back-end
[BACK]  → Valida se o título está presente e se o tipo é válido
       → Faz busca (opcional) em API externa para buscar capa automaticamente
[DB]    → Salva documento 'mediaItem' vinculado ao usuário
[BACK]  → Retorna confirmação do item criado
[FRONT] → Atualiza a grid de cards com a capa do novo item
```

### Atualizando Progresso e Nota

```
[FRONT] → Usuário abre o modal do item e altera status para "Concluído"
       → Define a nota e escreve o review
[BACK]  → Recebe o payload de atualização
       → Atualiza campos no banco de dados
[DB]    → Persiste as mudanças no documento específico
[BACK]  → Retorna sucesso
[FRONT] → Move o item da seção "Em Andamento" para "Concluídos" visualmente
```

---

## Jornada do Usuário (História Completa)

### Organizando a Estante Digital

1. **Entrada:** João tem dezenas de livros físicos e digitais espalhados. Ele cria sua conta no MidiaLog.
2. **Cadastro:** Ele passa 20 minutos cadastrando os 10 livros que mais quer ler este ano. O sistema busca as capas automaticamente, deixando a interface linda.
3. **Início:** Ele marca "O Senhor dos Anéis" como "Em Andamento" e define que está na página 50.
4. **Progresso:** Toda vez que termina um capítulo, João atualiza o MidiaLog pelo celular. Ele sente satisfação ao ver a barra de progresso crescer.
5. **Conclusão:** Ao terminar, ele marca como "Concluído", dá 5 estrelas e escreve: "Melhor leitura da vida!".
6. **Análise:** No final do mês, João olha o dashboard e vê que leu 3 livros e assistiu 5 filmes, motivando-o a ler mais no mês seguinte.

---

## Endpoints

- `GET /items?userId=&status=&type=` (Lista itens com filtros)
- `POST /items` (Cria novo registro)
- `PUT /items/:id` (Atualiza status, progresso, nota e review)
- `DELETE /items/:id` (Remove item)
- `GET /stats/:userId` (Retorna agregados para o dashboard)

---

## Desafios

- Integração com APIs externas (Google Books, TMDB) para busca de metadados e capas.
- Gerenciamento de estado na UI para filtros rápidos sem recarregar a página.
- Upload e armazenamento eficiente de imagens (se as capas não vierem de APIs).

---

## Stretch Goals

- Compartilhamento de reviews em redes sociais.
- Importação de dados do Goodreads ou Letterboxd.
- Sistema de recomendações baseado nas notas dadas.
