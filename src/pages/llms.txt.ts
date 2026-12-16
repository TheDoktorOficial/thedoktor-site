import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
    const siteUrl = site ? site.toString().replace(/\/$/, '') : 'https://www.thedoktor.com.br';

    // Busca as páginas institucionais visíveis (ex: sobre, recomendações)
    const visiblePages = await getCollection('pages', ({ data }) => data.visible !== false);

    // Busca todos os posts e tutoriais públicos do blog
    const blogPosts = await getCollection('blog', ({ data }) => !data.draft);

    // Ordena dos mais recentes para os mais antigos
    const sortedPosts = blogPosts.sort(
        (a, b) => new Date(b.data.pubDate).valueOf() - new Date(a.data.pubDate).valueOf()
    );

    // Formata as páginas principais (assumindo rota na raiz: /[id])
    const pagesList = visiblePages
        .map((page) => {
            const url = `${siteUrl}/${page.id}`;
            const description = page.data.description ? `: ${page.data.description}` : '';
            return `- [${page.data.title}](${url})${description}`;
        })
        .join('\n');

    // Formata os artigos e tutoriais (assumindo rota em /blog/[id])
    const postsList = sortedPosts
        .map((post) => {
            const url = `${siteUrl}/blog/${post.id}`;
            const tags = post.data.tags.length > 0 ? ` [${post.data.tags.join(', ')}]` : '';
            return `- [${post.data.title}](${url}): ${post.data.description}${tags}`;
        })
        .join('\n');

    const content = `# The Doktor's Lab

> Laboratório digital focado em projetos práticos de tecnologia, infraestrutura, servidores domésticos, hardware, emulação e análises.

Este arquivo orienta modelos de linguagem sobre a estrutura e os conteúdos principais do portal www.thedoktor.com.br.

## Páginas Principais

- [Início](${siteUrl}/): Página principal com os destaques recentes do laboratório.
- [Blog](${siteUrl}/blog): Lista completa de artigos, experimentos e guias técnicos.
${pagesList ? `${pagesList}\n` : ''}
## Artigos e Tutoriais Publicados

${postsList || '- Nenhum artigo publicado ainda.'}
`;

    return new Response(content, {
        headers: {
            'Content-Type': 'text/plain; charset=utf-8',
        },
    });
};
