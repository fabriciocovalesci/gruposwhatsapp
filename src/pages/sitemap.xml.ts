import type { APIRoute } from 'astro';
import { isGrupoExcluidoDaBusca } from '~/data/config';
import { getGruposAprovados, todasCategorias } from '~/lib/grupos';
import { grupoPath } from '~/lib/grupo-url';

export const GET: APIRoute = async () => {
    const siteUrl = 'https://gruposwhatsapp.online';
    const grupos = (await getGruposAprovados()).filter(
        g => g.id && !isGrupoExcluidoDaBusca(g.id),
    );

    const pages = [
        '',
        '/categorias',
        '/cidades',
        '/planos',
        '/como-revisamos',
        '/enviar-grupo',
        '/sobre',
        '/contato',
        '/termos-de-uso',
        '/politica-de-privacidade',
        '/como-criar-grupo',
        '/como-entrar-em-grupos-de-whatsapp',
        '/como-sair-de-grupo',
    ];

    const categoryPages = todasCategorias.map(c => `/categorias/${c.slug}`);
    const groupPages = grupos.map(g => grupoPath(g));

    const allPages = [...pages, ...categoryPages, ...groupPages];

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${allPages.map(page => `
  <url>
    <loc>${siteUrl}${page}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>daily</changefreq>
    <priority>${page === '' ? '1.0' : '0.8'}</priority>
  </url>`).join('')}
</urlset>`;

    return new Response(sitemap, {
        headers: {
            'Content-Type': 'application/xml',
        },
    });
};
