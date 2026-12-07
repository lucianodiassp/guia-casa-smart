# Guia Casa Smart (`guiacasasmart.com`)

Portal web estático de alta performance construído com **Astro 5**, **Tailwind CSS v4**, **MDX**, **Content Collections com Zod**, **SEO Técnico (JSON-LD)** e **Pagefind** para busca estática instantânea.

Focado em guias práticos, comparativos e soluções para casa inteligente no Brasil em 5 pilares editoriais:
- **Automação** (`automacao`)
- **Pets** (`pet`)
- **Garagem & Carro** (`garagem`)
- **Pequenos Consertos** (`consertos`)
- **Utilidades Domésticas** (`utilidades`)

---

## Estrutura de Pastas

```text
guiacasasmart/
├── public/
│   ├── images/                  # Imagens otimizadas em WebP por pilar
│   │   ├── automacao/
│   │   ├── pet/
│   │   └── og-default.webp
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── layout/              # Header, Footer, Breadcrumbs, ThemeToggle, TOC, FAQ, AuthorBox
│   │   ├── affiliate/           # ProductCard, ComparisonTable, PriceBox, ProsCons, QuickVerdict, AffiliateDisclosure
│   │   ├── tools/               # SmartConsumptionCalculator (Calculadora de Consumo Smart)
│   │   └── seo/                 # SEOHead (OpenGraph, Canonical, Article/FAQPage/BreadcrumbList JSON-LD)
│   ├── content/
│   │   ├── config.ts            # Schemas Zod para `artigos` (MDX) e `produtos` (JSON)
│   │   ├── artigos/             # Artigos .mdx organizados por pilar
│   │   └── produtos/            # Catálogo centralizado de produtos e ofertas de afiliados
│   ├── layouts/
│   │   ├── BaseLayout.astro
│   │   └── ArticleLayout.astro  # TOC automático, tempo de leitura, aviso de afiliados e relacionados
│   ├── lib/                     # Configurações do site, pilares, helpers e cálculo de leitura
│   ├── pages/
│   │   ├── index.astro
│   │   ├── categoria/[slug].astro
│   │   ├── artigos/[slug].astro
│   │   ├── busca.astro          # Busca estática com Pagefind + filtros por pilar
│   │   ├── sobre.astro
│   │   ├── contato.astro
│   │   ├── politica-privacidade.astro
│   │   ├── aviso-afiliados.astro
│   │   ├── rss.xml.ts
│   │   └── 404.astro
│   └── styles/
│       └── global.css
├── astro.config.mjs
└── package.json
```

---

## Comandos

```bash
# Instalar dependências
npm install

# Rodar servidor de desenvolvimento local
npm run dev

# Validar tipos TypeScript e schemas Zod
npm run check

# Build de produção + geração do índice estático Pagefind
npm run build

# Visualizar build de produção localmente (com busca Pagefind ativa)
npm run preview
```

---

## Como adicionar novos artigos e produtos

### 1. Cadastrar um produto reutilizável (opcional — modo híbrido)
Crie um JSON em `src/content/produtos/meu-produto.json` seguindo o schema Zod de `src/content/config.ts`. Depois, basta referenciá-lo em qualquer artigo MDX:

```mdx
<ProductCard id="echo-dot-5" />
```

Você também pode usar `<ProductCard />` com props inline para itens pontuais, ou sobrescrever campos como `badge` e `summary`. Todos os botões de loja aplicam automaticamente `rel="nofollow sponsored noopener noreferrer"`.

### 2. Criar um novo artigo MDX
Crie um arquivo em `src/content/artigos/<pilar>/<slug>.mdx` com frontmatter validado por Zod (`title`, `description`, `pillar`, `publishedDate`, `cover`, `coverAlt`, `faqs`, etc.). As perguntas em `faqs` renderizam automaticamente a sanfona visual no final do artigo e emitem o Schema JSON-LD `FAQPage` sincronizado.

---

## Variáveis de ambiente (`.env`)

Copie `.env.example` para `.env` para configurar opcionalmente:
- `PUBLIC_CONTACT_ENDPOINT` — endpoint Formspree/Web3Forms para o formulário de `/contato` (sem ele, o formulário usa fallback inteligente `mailto:contato@guiacasasmart.com`);
- `PUBLIC_GA4_ID` — Google Analytics 4 (com anonimização de IP);
- `PUBLIC_PLAUSIBLE_DOMAIN` — Plausible Analytics.

---

## Deploy Estático (Hostinger / Cloudflare / Vercel / Netlify)

O projeto gera saída 100% estática em `dist/` (incluindo `dist/.htaccess`, `dist/robots.txt`, `dist/sitemap-index.xml`, `dist/rss.xml` e `dist/pagefind/`):
- **Hostinger (`public_html`):** execute `npm run build` e envie todo o conteúdo da pasta `dist/` (incluindo o arquivo oculto `.htaccess`) para `public_html`.
- **CI/CD (Cloudflare Pages, Vercel, Netlify):** **Build command:** `npm run build` | **Output directory:** `dist`.
