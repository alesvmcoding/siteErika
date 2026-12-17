# Site Érika Sales Vieira

Site institucional da psicóloga infantil Érika Sales Vieira (CRP 06/216276), com atendimento presencial em São José dos Campos (SP). A página está publicada em [erikasalesvieira.com.br](https://erikasalesvieira.com.br/) via GitHub Pages (`CNAME`).

O projeto usa HTML, CSS e JavaScript sem etapa de build. As imagens ficam em `fotos/` com versões em WebP para carregamento responsivo (`<picture>` e `srcset`), há botões de contato pelo WhatsApp, seção de dúvidas frequentes, menu mobile acessível, Google Analytics 4 (`gtag.js`) e Microsoft Clarity. No carrossel do Instagram (`@psi.erikasales`), o `script.js` permite plugar um feed JSON em `data-feed-url`, mantendo as capas estáticas como reserva quando nenhuma URL está configurada.

## Estrutura de arquivos

```text
siteErika/
├── fotos/                             # Imagens do site (WebP, PNG e JPG)
├── CNAME                              # Domínio customizado (erikasalesvieira.com.br)
├── google02efbdb95ae443ed.html        # Verificação do Google Search Console
├── index.html                         # Estrutura da página
├── script.js                          # Menu mobile, animações e feed opcional do Instagram
└── styles.css                         # Estilos da página
```

## Como rodar localmente

Por ser um site estático, basta abrir `index.html` no navegador ou subir um servidor HTTP simples:

```bash
git clone https://github.com/alesvmcoding/siteErika.git
cd siteErika
python3 -m http.server 8000
```

Depois, acesse `http://localhost:8000`.
