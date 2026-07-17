# Independent Yu Sleep Review

Landing page de pré-venda (review page + VSL) para promover o Yu Sleep como afiliado ClickBank, em conformidade com as diretrizes anti-claims/FTC descritas no briefing.

## Rodando localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000

## Antes de publicar — configure isto

Edite **`lib/config.ts`**:

- `AFFILIATE_URL` — já preenchido com seu link de afiliado.
- `VSL_VIDEO_URL` / `VSL_POSTER_URL` — coloque a URL do seu vídeo (mp4 hospedado, ou embed) e a imagem de capa. Sem isso, a seção da VSL mostra um placeholder.
- `GA4_ID`, `META_PIXEL_ID`, `TIKTOK_PIXEL_ID`, `CLARITY_ID` — deixe em branco até ter os IDs reais; os scripts só carregam quando preenchidos.
- `SITE_URL` — troque pelo domínio final antes do deploy (usado no SEO/sitemap).

Os links do rodapé (`components/Footer.tsx`) para Privacy Policy, Terms of Use e Do Not Sell apontam para rotas (`/privacy-policy` etc.) que ainda não existem — crie essas páginas antes de rodar tráfego pago, pois a maioria das plataformas de anúncio exige políticas publicadas.

## Deploy

Pronto para publicar na Vercel:

```bash
npx vercel
```

## Sobre compliance

- Nunca é apresentada como o site oficial do fabricante — isso é reforçado no topo, no hero e no FAQ.
- Não usa claims médicos absolutos ("cura", "trata"), depoimentos falsos, contadores regressivos falsos ou estoque falso.
- Contém disclosure de afiliado, disclaimer da FDA e aviso médico no rodapé.
- Revise o texto sempre que a página oficial do produto mudar a fórmula, os ingredientes ou a garantia.
