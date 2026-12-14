---
title: 'Guia rápido de Markdown'
description: 'Os elementos mais usados para escrever posts, com exemplos prontos para copiar.'
pubDate: '2026-12-13'
tags: ['markdown', 'referência']
---

Uma colinha com o que você mais vai usar ao escrever.

## Texto

Use **negrito**, _itálico_ e `código inline`. Links ficam assim: [Documentação do Astro](https://docs.astro.build).

> Citações aparecem com uma barra vermelha ao lado.

## Listas

- Item simples
- Outro item
  - Sub-item

1. Primeiro passo
2. Segundo passo

## Código

Blocos de código ganham realce de sintaxe, com tema claro ou escuro conforme o seu sistema:

```bash
# listar os 5 maiores arquivos de uma pasta
ls -S | head -n 5
```

```ts
const saudacao = (nome: string) => `Olá, ${nome}!`;
```

## Tabelas

| Comando          | O que faz                     |
| ---------------- | ----------------------------- |
| `npm run dev`    | Servidor local de desenvolvimento |
| `npm run build`  | Gera o site final em `dist/`  |
| `npm run preview`| Pré-visualiza o build         |
