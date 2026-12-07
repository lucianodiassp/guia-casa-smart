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

Copie `.env.example` para `.env` (ou cadastre em **GitHub → Settings → Secrets and variables → Actions**) para ativar integrações sem alterar código:
- `PUBLIC_WEB3FORMS_KEY` — chave gratuita do Web3Forms para o formulário de `/contato` (ou `PUBLIC_CONTACT_ENDPOINT` para Formspree/Basin; sem elas, usa fallback `mailto:contato@guiacasasmart.com`);
- `PUBLIC_GA4_ID` — Google Analytics 4 (com anonimização de IP);
- `PUBLIC_PLAUSIBLE_DOMAIN` — Plausible Analytics;
- `PUBLIC_ADSENSE_CLIENT` — Publisher ID do Google AdSense (`ca-pub-...`);
- `PUBLIC_GSC_VERIFICATION` — código de verificação do Google Search Console.

---

## Deploy Automático na Hostinger via GitHub Actions

O workflow `.github/workflows/deploy-hostinger.yml` roda automaticamente a cada `git push` na branch `main` (ou manualmente na aba **Actions** do GitHub): valida tipos/Zod, executa `npm run build` (Astro + Sitemap + Pagefind) e publica toda a pasta `dist/` (incluindo `.htaccess`) na Hostinger via FTP.

Configure em **GitHub → Settings → Secrets and variables → Actions**:
- **Secrets (obrigatórios):**
  - `FTP_SERVER`: endereço IP ou hostname FTP da sua conta Hostinger (hPanel → Arquivos → Contas FTP)
  - `FTP_USERNAME`: usuário FTP da Hostinger
  - `FTP_PASSWORD`: senha FTP da Hostinger
- **Variables (opcionais):**
  - `FTP_SERVER_DIR`: diretório remoto (padrão `./`, pois a conta FTP principal da Hostinger geralmente já aponta direto para `public_html/`; altere para `./public_html/` se a conta apontar para a raiz)
  - `FTP_PROTOCOL`: `ftp` (padrão) ou `ftps`
  - `FTP_PORT`: `21` (padrão)
  - `PUBLIC_GA4_ID`, `PUBLIC_ADSENSE_CLIENT`, `PUBLIC_GSC_VERIFICATION`, `PUBLIC_CONTACT_ENDPOINT` (e `PUBLIC_WEB3FORMS_KEY` como Secret).
