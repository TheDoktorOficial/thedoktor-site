---
title: 'Bem-vindo ao The Doktor'
description: 'O que esperar por aqui e como publicar um novo post em poucos passos.'
pubDate: '2026-12-14'
tags: ['meta']
draft: true
---

Este é o meu cantinho para registrar projetos práticos, experimentos de infraestrutura e análises do dia a dia. O site é estático, rápido e feito para ser fácil de manter.

## Como publicar um post

1. Crie um arquivo `.md` (ou `.mdx`) em `src/content/blog/`. O nome do arquivo vira a URL: `meu-post.md` fica em `/blog/meu-post/`.
2. Comece o arquivo com o cabeçalho (frontmatter):

```md
---
title: 'Título do post'
description: 'Uma frase que resume o assunto.'
pubDate: '2026-12-20'
tags: ['linux', 'redes']
draft: true
---
```

3. Escreva o conteúdo em Markdown logo abaixo.

Enquanto `draft: true` estiver presente, o post aparece apenas no `npm run dev`. Remova essa linha (ou troque por `false`) para publicá-lo de verdade.

## Notícias

A página de [Notícias](/noticias) reúne manchetes de feeds RSS públicos. Para trocar as fontes, edite a lista em `src/data/feeds.ts`.
