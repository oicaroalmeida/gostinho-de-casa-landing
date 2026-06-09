# Gostinho de Casa — Landing Page

Landing page estática (SPA) da **Gostinho de Casa**, alimentação saudável para crianças.

Reescrita a partir do projeto legado (TanStack Start + SSR, gerado pelo Lovable) para
uma **SPA estática pura**, sem SSR, sem TanStack Start e sem dependências do Lovable.

## Stack

- **Vite 5** + **React 18** + **TypeScript 5**
- **Tailwind CSS 3** (theme portado 1:1 do legado, cores em OKLCH)
- **shadcn/ui** (apenas o componente `Sheet`, usado no menu mobile)
- **lucide-react** (ícones)

## Desenvolvimento

```bash
npm install
npm run dev        # servidor de desenvolvimento
npm run build      # gera dist/ (index.html + assets/)
npm run preview    # serve o build localmente
npm run lint       # ESLint
```

Requer **Node >= 20**.

## Estrutura

```
src/
  assets/            imagens e logos (svg/jpg)
  components/ui/     componentes shadcn (sheet)
  hooks/             hooks customizados (use-mobile)
  lib/               utilitários (cn)
  App.tsx            a landing page inteira (single page)
  main.tsx           entry point
  index.css          theme Tailwind + CSS vars (OKLCH)
```

## Deploy

Build estático puro — a Vercel detecta `dist/` automaticamente. Nenhum adapter
ou configuração de SSR é necessária.

## TODOs (ver seção no relatório de migração)

- Domínio customizado na Vercel
- Analytics (não existe no legado)
- Backend do CTA de contato (atualmente links diretos para WhatsApp)
- SEO avançado: sitemap.xml / robots.txt
