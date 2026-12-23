# gruposwhatsapp.online

Diretório de grupos e canais de WhatsApp organizados por categoria. Quem procura encontra comunidades por tema e entra pelo link oficial de convite; quem administra um grupo divulga o link gratuitamente, com moderação antes da publicação.

Site: https://gruposwhatsapp.online/

## Stack

- [Astro](https://astro.build/) (SSR) com adapter da Vercel
- Tailwind CSS 4
- Firebase / Firestore para os dados de grupos, categorias e configurações
- Deploy na Vercel

## Como rodar localmente

Pré-requisitos: Node.js 20+ e npm.

```sh
npm install
npm run dev
```

O servidor de desenvolvimento sobe no endereço indicado no terminal (por padrão, http://localhost:4321).

Outros comandos:

```sh
npm run build    # build de produção
npm run preview  # pré-visualizar o build
```

> As páginas que leem grupos dependem da configuração do Firebase em `src/lib/firebase.ts`. Sem as variáveis do Firebase configuradas, o SSR pode falhar ao renderizar páginas, pois o layout consulta o Firestore. Configure o ambiente antes de testar localmente.

## Estrutura

```text
src/
  components/   # Header, Footer, cards de grupo, formulários
  data/         # configuração do site e menus
  layouts/      # Layout base (SEO, canonical, Open Graph)
  lib/          # categorias, acesso ao Firestore, e-mail
  pages/        # rotas: home, categorias, grupo, enviar-grupo,
                # meus-grupos, páginas institucionais, guias,
                # admin, api e sitemap.xml
  styles/       # CSS global (Tailwind)
public/         # favicon, fontes, robots.txt
firestore.rules # regras de segurança do Firestore
vercel.json     # redirects e headers de cache na Vercel
```

## Rotas principais

- `/` — busca e grupos em destaque
- `/categorias` e `/categorias/<slug>` — diretório por categoria
- `/grupo/<id>` — página do grupo com link de convite
- `/enviar-grupo` — cadastro gratuito de grupo/canal
- `/meus-grupos` — grupos enviados, salvos no navegador
- `/sobre`, `/contato`, `/termos-de-uso`, `/politica-de-privacidade` — institucionais
- `/como-criar-grupo`, `/como-entrar-em-grupos-de-whatsapp`, `/como-sair-de-grupo` — guias

URLs antigas (`/categoria/<slug>`, `/contact`, `/termos`, `/privacidade`) redirecionam permanentemente para as novas via `vercel.json`.

## Deploy

O projeto é publicado na Vercel a partir deste repositório. O build de produção é `npm run build`, com saída SSR pelo adapter `@astrojs/vercel` configurado em `astro.config.mjs`.

## Segurança

- Nunca commite senhas, tokens ou credenciais neste repositório. Segredos ficam nas variáveis de ambiente da Vercel/Firebase.
- Se alguma credencial já foi exposta em commit anterior, ela deve ser considerada comprometida: rotacione a senha/token e só depois limpe o histórico, se necessário.
- As regras do Firestore estão em `firestore.rules`; revise antes de alterar.
