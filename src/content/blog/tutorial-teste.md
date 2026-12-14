---
title: "Como configurar o Astro com Pages CMS"
description: "Um guia rápido de teste para validar a exibição de postagens e a filtragem por tags no site."
pubDate: 2026-12-14
tags: tags: ['ttutoriais', 'astro', 'github', 'PagesCMS']
draft: false
---

Este é um artigo de teste criado para validar a estrutura de conteúdo do site.

## O que este arquivo testa?

* **Exibição pública:** Como `draft` está marcado como `false`, este post deve aparecer normalmente no site publicado (se mudar para `true`, ele fica oculto).
* **Filtro de Tutoriais:** Como a tag `tutoriais` foi adicionada no cabeçalho, este artigo aparecerá automaticamente na página `/tutoriais`.
* **Formatação Markdown:** Títulos, listas, **negrito** e blocos de código funcionam nativamente.

```javascript
// Exemplo de bloco de código
const status = "Funcionando perfeitamente!";
console.log(status);
```

Você já pode abrir este arquivo no painel do **Pages CMS** para testar a edição visual, alterar o texto ou ativar o modo rascunho.
