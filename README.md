# kullai-website

Landing page de vendas do kullAi. Site estático em Next.js, separado do app.

## Rodar

```bash
cp .env.example .env.local
npm install
npm run dev        # http://localhost:3001
npm run check      # lint + typecheck
```

## Variáveis

| Nome | Para quê |
| --- | --- |
| `NEXT_PUBLIC_APP_URL` | Endereço do app kullAi. Os botões "Entrar" e "Criar conta" apontam para `/login` e `/cadastro` lá. Obrigatória no build de produção. |
| `NEXT_PUBLIC_SITE_URL` | Endereço público deste site. Usado no canonical, no sitemap, no robots e nas imagens de compartilhamento. Padrão: `https://kullai.com.br`. |

## SEO

- Título, descrição, canonical, Open Graph e Twitter em `src/app/layout.tsx`; textos em `src/lib/site.ts`.
- Imagem de compartilhamento gerada no build em `src/app/opengraph-image.tsx` (1200×630).
- `robots.txt` e `sitemap.xml` em `src/app/robots.ts` e `src/app/sitemap.ts`.
- Dados estruturados (Organization, WebSite, SoftwareApplication com os planos, FAQPage) em `src/app/page.tsx`, gerados das mesmas constantes que a página mostra: mudou preço ou dúvida, o JSON-LD acompanha.
- O texto do topo entra só com deslocamento, sem partir de opacidade 0, para o título continuar sendo o LCP.

## Estrutura

- `src/app/page.tsx`: a página inteira, seção por seção.
- `src/components/landing/`: demonstração animada do grupo (`grupo-demo.tsx`), revelação ao rolar (`revelador.tsx`) e peças visuais (`primitives.tsx`).
- `src/app/globals.css`: paleta e utilitários compartilhados com o app, mais as animações. Tudo respeita `prefers-reduced-motion`.
