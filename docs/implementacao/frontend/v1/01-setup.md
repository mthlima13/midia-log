# 01 - Setup Inicial do Frontend (Next.js)

Neste passo, vamos criar a estrutura base do projeto frontend usando Next.js 14 e Tailwind CSS.

## Criação do Projeto

No seu terminal, rode o comando para iniciar um novo projeto Next.js:

```bash
npx create-next-app@latest frontend
```

Responda às perguntas conforme abaixo:

- **Would you like to use TypeScript?** Yes
- **Would you like to use ESLint?** Yes
- **Would you like to use Tailwind CSS?** Yes
- **Would you like to use `src/` directory?** Yes
- **Would you like to use App Router? (recommended)** Yes
- **Would you like to customize the default import alias (@/\*)?** Yes

---

## Estrutura de Pastas Recomendada

Organize o diretório `src/` para facilitar a manutenção:

```text
src/
├── app/              # Rotas e Páginas (App Router)
├── components/       # Componentes React reutilizáveis
├── services/         # Chamadas de API e lógica de dados
├── types/            # Definições de interfaces TypeScript
├── hooks/            # Custom hooks (opcional)
└── utils/            # Funções utilitárias
```

---

## Variáveis de Ambiente

Crie o arquivo `.env.local` na raiz da pasta `frontend/`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
NEXT_PUBLIC_USER_ID=meu-usuario-teste
```

> [!IMPORTANT]
> O `NEXT_PUBLIC_USER_ID` está aqui para simular o ID que viria do serviço de autenticação externo. No código, usaremos esse valor para enviar o header `X-User-Id`.

---

## Limpeza Inicial

Remova o conteúdo padrão do arquivo `src/app/page.tsx` e `src/app/globals.css` para começar com uma tela limpa e apenas as diretivas do Tailwind no CSS.
