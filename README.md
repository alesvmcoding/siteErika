# Site Institucional — Érika Sales Vieira

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=for-the-badge&logo=githubpages&logoColor=white)
![Status](https://img.shields.io/badge/Status-Em%20produ%C3%A7%C3%A3o-brightgreen?style=for-the-badge)

## Sobre o projeto

Site institucional desenvolvido para **Érika Sales Vieira**, psicóloga infantil (CRP 06/216276) com atendimento presencial em São José dos Campos (SP), focado em psicoterapia infantil, ABA (*Applied Behavior Analysis*), acompanhamento terapêutico e orientação parental.

**Acesse em produção:** [erikasalesvieira.com.br](https://erikasalesvieira.com.br/) (hospedado via GitHub Pages com domínio customizado via `CNAME`).

## Destaques técnicos

- **Stack pura (sem etapa de build):** HTML5 semântico, CSS3 moderno e JavaScript vanilla.
- **Acessibilidade e experiência do usuário:** `skip-link`, atributos ARIA (`aria-expanded`, `aria-label`, `aria-controls`), menu responsivo acessível e animações discretas com `IntersectionObserver` respeitando `prefers-reduced-motion`.
- **Otimização de mídia:** imagens responsivas em formato WebP (`<picture>`, `srcset`, `sizes`), `preload` da imagem principal, `fetchpriority="high"` e `loading="lazy"` nas demais seções.
- **Feed do Instagram opcional:** suporte em `script.js` para carregar publicações recentes dinamicamente via `data-feed-url` (compatível com Behold e API do Instagram), mantendo capas estáticas como *fallback* automático.
- **Conversão e métricas:** botões diretos para WhatsApp, seção de dúvidas frequentes (FAQ), carrossel de conteúdos do Instagram (`@psi.erikasales`), Google Analytics 4 (`gtag.js`), Microsoft Clarity e verificação do Google Search Console.

## Estrutura de arquivos

```text
siteErika/
├── fotos/                             # Imagens otimizadas (WebP, PNG e JPG)
├── CNAME                              # Domínio customizado (erikasalesvieira.com.br)
├── google02efbdb95ae443ed.html        # Verificação do Google Search Console
├── index.html                         # Estrutura semântica da página
├── script.js                          # Menu acessível, animações e feed do Instagram
└── styles.css                         # Estilização responsiva e variáveis visuais
```

## Como executar localmente

Como o projeto é totalmente estático, basta abrir `index.html` ou subir um servidor HTTP local:

```bash
git clone https://github.com/alesvmcoding/siteErika.git
cd siteErika
python3 -m http.server 8000
```

Acesse `http://localhost:8000` no navegador.
