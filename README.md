# 🦷 Dra. Caroline Pamela | Landing page

![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

🔗 **Site no ar:** https://dracarolinepamela.vercel.app

<!-- Adicione aqui um print da versão desktop e outro da versão mobile -->
<!-- ![Desktop](docs/desktop.png) ![Mobile](docs/mobile.png) -->

## Sobre o projeto

Site institucional desenvolvido para uma **cliente real**: a Dra. Caroline Pamela, cirurgiã-dentista em Manaus especializada em **sedação consciente** e no atendimento humanizado de **bebês, crianças e pacientes com TEA ou PCD**.

### Para que serve

- **Apresentar a profissional e os serviços** de forma clara e acolhedora para pais e responsáveis.
- **Gerar agendamentos:** o visitante fala direto com o consultório pelo WhatsApp, com um botão fixo em todas as telas.
- **Transmitir confiança:** o site mostra avaliações reais do Google, vídeos do Instagram e fotos de atendimentos.
- **Ser encontrado no Google** por buscas como "sedação consciente infantil Manaus" e "dentista TEA Manaus".

### Como foi desenvolvido

O projeto foi feito sob demanda, com ciclos de revisão junto à cliente. O trabalho foi organizado em **branches e pull requests**: são mais de 15 PRs e 45 commits, incluindo ajustes de textos, imagens e layout pedidos pela própria cliente.

## ✨ Funcionalidades

- **Seções:** início, serviços, sedação consciente, sobre a profissional, galeria de mídia, avaliações e contato com mapa
- **Avaliações do Google em tempo real:** integração com a **Google Places API** por meio de uma rota de API própria
- **Vídeos do Instagram** incorporados com carregamento sob demanda
- **Botão flutuante do WhatsApp** visível em todas as telas
- **Responsivo:** pensado primeiro para o celular, de onde vem a maioria dos acessos
- **Animações de entrada** ao rolar a página
- **SEO:** título, descrição, palavras-chave e Open Graph para compartilhamento em redes sociais

## 🔒 Segurança

Mesmo sendo um site institucional, o projeto aplica boas práticas de segurança:

- **Chave da API do Google só no servidor:** o navegador nunca recebe a chave, porque as avaliações são buscadas por uma rota de API do Next.js.
- **Links de avaliações validados:** apenas URLs `https://` são aceitas, o que bloqueia links `javascript:`.
- **Cabeçalhos HTTP de segurança** configurados no `next.config.ts`:

| Cabeçalho | Proteção |
|---|---|
| `Content-Security-Policy` | Bloqueia clickjacking, plugins e envio de formulários para outros sites |
| `Strict-Transport-Security` | Força HTTPS |
| `X-Frame-Options: DENY` | Impede o site de ser exibido dentro de outro site |
| `X-Content-Type-Options` | Impede o navegador de "adivinhar" o tipo de arquivo |
| `Referrer-Policy` | Limita o que é enviado ao abrir links externos |
| `Permissions-Policy` | Desliga câmera, microfone, localização e pagamento |

Além disso, o cabeçalho `X-Powered-By` foi removido.

## 🛠️ Tecnologias

| Uso | Tecnologia |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| Interface | React 19, Tailwind CSS 4, Lucide Icons |
| Linguagem | TypeScript |
| Integrações | Google Places API, Instagram Embed, WhatsApp |
| Qualidade | ESLint |
| Deploy | Vercel |

## 🗂️ Estrutura do projeto

```
src/
├── app/
│   ├── api/reviews/       # busca as avaliações do Google no servidor
│   ├── faq/               # página de perguntas frequentes
│   ├── layout.tsx         # metadados de SEO
│   └── page.tsx           # monta as seções da página
├── components/
│   ├── layout/            # cabeçalho, rodapé, botão do WhatsApp
│   ├── sections/          # cada seção da página em um componente
│   └── ui/                # componentes reutilizáveis (cards, Instagram, animações)
├── data/                  # textos e informações da clínica separados do código
└── types/                 # tipos TypeScript
```

**Decisão de organização:** os textos, serviços e dados de contato ficam em `src/data/`, separados dos componentes. Assim, para atender a um pedido de mudança da cliente, quase sempre basta editar um arquivo de dados, sem mexer no layout.

## 🚀 Como rodar localmente

```bash
git clone https://github.com/samyr-melo/Landing-page-dra-caroline.git
cd Landing-page-dra-caroline
npm install
npm run dev
```

Acesse http://localhost:3000.

### Variáveis de ambiente (opcionais)

Para exibir as avaliações do Google, crie um arquivo `.env.local`:

```dotenv
GOOGLE_PLACES_API_KEY=sua-chave
GOOGLE_PLACE_ID=id-do-local
```

Sem essas variáveis, o restante do site funciona normalmente; apenas as avaliações do Google não são carregadas.

## 📌 Próximos passos

- [ ] Reativar a seção de perguntas frequentes na página inicial
- [ ] Otimizar as imagens com `next/image` e formatos modernos (WebP/AVIF)
- [ ] Medir e documentar a nota do Lighthouse
- [ ] Integrar o Google Analytics para medir cliques no WhatsApp

## 👤 Autor

**Samyr Melo**, desenvolvedor full stack em Manaus – AM
[LinkedIn](https://www.linkedin.com/in/dev-samyrmelo) · [GitHub](https://github.com/samyr-melo)

> As imagens de atendimentos são usadas com autorização da profissional responsável. O conteúdo e a marca pertencem à Dra. Caroline Pamela.
