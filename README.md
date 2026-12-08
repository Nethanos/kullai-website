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

## Estrutura

- `src/app/page.tsx`: a página inteira, seção por seção.
- `src/components/landing/`: demonstração animada do grupo (`grupo-demo.tsx`), revelação ao rolar (`revelador.tsx`) e peças visuais (`primitives.tsx`).
- `src/app/globals.css`: paleta e utilitários compartilhados com o app, mais as animações. Tudo respeita `prefers-reduced-motion`.
