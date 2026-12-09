# Alterações solicitadas pela stakeholder — Site Dra. Caroline Pamela

> Fonte: documento "Alterações para o site.pdf" enviado pela cliente.
> Projeto: Next.js + Tailwind (leia `AGENTS.md` antes de mexer no código — a versão do Next.js tem mudanças incompatíveis).
> Branch de trabalho: `feature/alteracoes-stakeholder`.

## Contexto

Você vai aplicar no landing page da Dra. Caroline Pamela (odontologia humanizada em Manaus, sedação consciente, pacientes TEA/PCD) as alterações abaixo. O tom do site continua acolhedor e profissional, em português do Brasil. **Não invente informações clínicas, formações, números ou depoimentos**: use somente os textos fornecidos aqui; onde faltar dado, deixe um marcador `{/* TODO: ... */}` e liste-o no final do trabalho.

Itens marcados com **[BLOQUEADO]** dependem de material da cliente. Prepare a estrutura, mas não preencha com conteúdo fictício.

---

## 1) Hero — trocar a logomarca pela foto da Dra.

- Arquivo: `src/components/sections/Hero/HeroSection.tsx` (lado direito, `<Image src="/assets/images/Foto%2023-01-2026,%2015%2031%2048.png" ...>`).
- Substituir a logomarca por uma foto da Dra. Caroline. Foto disponível: `public/assets/images/draCaroline/DSC02588.jpg` (confirmar com a cliente se é a foto desejada).
- Ajustar o enquadramento para foto (ex.: `object-cover`, cantos arredondados, proporção retrato ou quadrada) em vez de `object-contain` de logo. Manter `priority` e um `alt` descritivo ("Dra. Caroline Pamela, cirurgiã-dentista").
- Hoje a imagem fica oculta no mobile (`hidden lg:flex`). Avaliar exibir a foto também no mobile, já que agora é o rosto da profissional.

## 2) Hero — alterar o texto de apoio

- Arquivo: `src/components/sections/Hero/HeroSection.tsx` (parágrafo abaixo do `<h1>`).
- Trocar "com técnicas avançadas e sedação consciente" por **"com técnicas atuais, humanizadas e sedação consciente"**.
- Texto final sugerido:
  > Atendimento odontológico acolhedor para crianças, bebês e pacientes neurodivergentes (TEA e PCD) com técnicas atuais, humanizadas e sedação consciente.

## 3) Especialidades — alterar o subtítulo

- Arquivo: `src/components/sections/Services/ServicesSection.tsx` (parágrafo abaixo de "Tratamentos planejados para cada fase").
- Trocar "pacientes especiais" por **"Pacientes com Necessidades Especiais (PCD)"**.
- Texto final sugerido:
  > Abordagem personalizada em Manaus que combina recursos sensoriais, afeto e suporte para crianças, bebês e Pacientes com Necessidades Especiais (PCD).
- Fazer a mesma padronização nos outros lugares que falam em "pacientes especiais" (ex.: `src/app/layout.tsx`, metadata description), se fizer sentido.

## 4) Especialidades — acrescentar novos procedimentos

- Arquivo de dados: `src/data/servicesData.ts` (`clinicSpecialties`). Renderizados por `ServicesSection.tsx` com `SpecialtyCard`.
- Hoje existem 3 cards: Sedação Consciente, Acolhimento TEA & PCD e Reabilitação & Cirurgia.
- Acrescentar especialidades explícitas:
  - **Canal** (tratamento endodôntico)
  - **Extração**
  - **Limpeza Dental**
  - **Restaurações**
- Cada item precisa de `id`, `title`, `badge`, `description`, `imageSrc` e `fullDetails`. Escreva descrições curtas, genéricas e acolhedoras, sem prometer resultados.
- Imagens: usar as fotos já existentes em `public/assets/images/` quando combinarem (ex.: `sedacao/Sedação para canal endodôntico.jpg` para Canal, `sedacao/Foto dente 64 restaurado.png` para Restaurações). Onde não houver foto adequada, deixar TODO.
- Revisar "Reabilitação & Cirurgia", que hoje já cita restaurações, para não duplicar conteúdo.
- Verificar o layout do grid com 7 cards (a regra atual centraliza o último card quando o total é ímpar). Considerar cards menores para os procedimentos gerais, ou uma lista/grade secundária "Outros procedimentos".

## 5) Trocar "criança" por "paciente"

A cliente quer ampliar o público: o site não deve soar exclusivamente infantil nesses trechos.
- `src/components/sections/SedationSpecial/SedationSection.tsx`:
  - Parágrafo: "...permitindo que **a criança** relaxe sem perder a consciência" → "...permitindo que **o paciente** relaxe sem perder a consciência".
  - Também revisar "Muitos pais têm receio..." (pode virar "Muitos pacientes e famílias têm receio...").
  - Ponto "Segurança e Consciência": "A criança não dorme profundamente..." → "O paciente não dorme profundamente...".
- `src/components/sections/MediaGallery/MediaSection.tsx`: "...recursos adaptados para cada **criança**" → "...para cada **paciente**".
- Fazer uma varredura (`grep -ri "criança"`) e aplicar a mesma troca onde o texto fala do público atendido em geral. **Manter** "criança" quando o contexto for de fato infantil (ex.: hero que lista "crianças, bebês e pacientes...", textos alternativos de fotos de crianças).

## 6) Sedação consciente — explicar melhor

- Arquivo: `src/components/sections/SedationSpecial/SedationSection.tsx`.
- Expandir a seção para responder com clareza:
  1. **O que é**: sedação consciente com óxido nitroso ("gás do riso"), que promove relaxamento e reduz a ansiedade sem fazer o paciente dormir; o paciente permanece consciente, responde a comandos e respira normalmente, com monitoramento contínuo.
  2. **O que dá para fazer com sedação**: procedimentos odontológicos em geral feitos com mais conforto (ex.: canal, extrações, restaurações, procedimentos mais longos).
  3. **Para quem é indicada**: pacientes com medo ou ansiedade, pacientes com necessidades especiais (TEA/PCD) e quem precisa de procedimentos longos. Sempre após avaliação da Dra. Caroline, que verifica se é necessária e segura para aquele paciente.
- Usar como base os textos das dúvidas do item 9 (óxido nitroso, segurança, indicação). Não acrescentar alegações clínicas além delas.
- Sugestão de estrutura: manter o título; adicionar blocos/abas "O que é", "Indicada para" e "O que dá para fazer"; manter os 3 pontos atuais (já com "paciente" no lugar de "criança") e o CTA do WhatsApp.

## 7) Sobre a Dra. — completar os dados **[BLOQUEADO]**

- Arquivo: `src/components/sections/About/AboutSection.tsx` (array `highlights`).
- O card "Especialista Dedicada" está com placeholder: `'Formação em XXXXXXX e atendimento infantil preventivo.'`.
- **A Dra. Carol precisa enviar** formação, especializações e cursos (incluindo a habilitação em sedação consciente). Até lá, não preencher com dados fictícios; deixar TODO claro.
- Conferir o CRO exibido (`src/data/clinicInfo.ts` → `cro: 'CRO/AM 8928'`) com a Dra.

## 8) Vídeos institucionais **[BLOQUEADO — produção]**

Vídeos que a cliente vai produzir para o site:
- **Sobre a Dra. Carol** (apresentação)
- **O que é sedação consciente**
- **Como eu trabalho** (como é a consulta, estrutura do consultório, com fotos ao longo do vídeo)

Preparar os espaços:
- `src/data/mediaGallery.ts` (`clinicReels`) hoje tem thumbnails do Unsplash e vídeos de exemplo do Google. Substituir pelas 3 entradas acima, com `videoSrc`/`thumbnail` marcados como TODO até a entrega.
- Avaliar onde cada vídeo encaixa melhor: apresentação na seção About, sedação na seção de Sedação, "Como eu trabalho" na galeria de mídia.

## 9) Dúvidas frequentes — acrescentar perguntas

- Dados: `src/data/faqs.ts` (`faqList`, categorias `sedacao | tea | primeira-vez | geral`).
- A seção FAQ só aparece na rota `/faq` (`src/app/faq/page.tsx`); na home ela está comentada em `src/app/page.tsx`. Confirmar com a cliente se o FAQ deve voltar para a home.
- Adicionar as perguntas abaixo **com o texto exatamente como fornecido** (apenas corrigir pontuação/espaçamento). Substituir ou mesclar as perguntas atuais que tratam do mesmo assunto (ex.: id 1 "A sedação consciente faz a criança dormir profundamente?" é duplicada por "Meu filho vai dormir durante a sedação?").
- O PDF marca trechos em **negrito**. Se o componente suportar, manter os destaques; senão, usar texto simples.

| Categoria | Pergunta | Resposta |
|---|---|---|
| `primeira-vez` | A primeira consulta | A primeira consulta é um momento de **acolhimento** e **adaptação**. Queremos que a criança conheça o consultório, **crie confiança** e tenha uma **experiência leve e positiva**. Nessa visita, avaliamos a **saúde bucal**, observamos o comportamento da criança, orientamos os responsáveis sobre prevenção e, se necessário, planejamos os próximos passos do tratamento. |
| `sedacao` | O que é óxido nitroso? | O óxido nitroso, conhecido como **"gás do riso"**, é o **fármaco** utilizado na sedação consciente. Sua ação promove **relaxamento** e **reduz a ansiedade** sem fazer o paciente dormir. Durante todo o atendimento, o **paciente permanece consciente**, responde aos comandos normalmente e é monitorado continuamente, seguindo **protocolos rigorosos de segurança**. |
| `sedacao` | A sedação consciente é segura? | Sim. Quando indicada e realizada por uma profissional habilitada, seguindo protocolos de segurança e monitoramento, a sedação consciente é um procedimento seguro. |
| `sedacao` | Meu filho vai dormir durante a sedação? | O paciente não dorme profundamente em nossa cadeira. Trabalhando com sedação consciente, nosso paciente está sempre responsivo e respirando normalmente. |
| `sedacao` | Qualquer criança pode fazer sedação consciente? | Nem sempre. Antes de indicar a sedação, a Dra. Caroline realiza uma avaliação completa para verificar se ela é realmente necessária e segura para aquele paciente. |
| `tea` | Crianças com autismo podem ser atendidas? | Sim. A Dra. Caroline possui experiência no atendimento de pacientes com necessidades especiais e adapta toda a abordagem às necessidades de cada criança. |
| `primeira-vez` | Quanto tempo dura a consulta? | A primeira consulta costuma durar entre 1h30 e 2h, pois realizamos uma avaliação detalhada, conversamos com a família e planejamos o tratamento. Em alguns casos é possível realizar alguns procedimentos, principalmente em casos de urgência. |

> Observação: a regra do item 5 ("criança" → "paciente") **não** se aplica a estes textos de FAQ. Eles foram fornecidos prontos pela cliente e devem ser mantidos como estão.

---

## Critérios de conclusão

- [ ] Itens 1 a 6 e 9 implementados; itens 7 e 8 com estrutura pronta e TODOs claros.
- [ ] `npm run lint` e `npm run build` sem erros.
- [ ] Conferência visual em desktop e mobile: hero com a foto, grid de especialidades, seção de sedação e FAQ.
- [ ] Nenhum texto fictício (formação, CRO, vídeos, depoimentos) foi inventado.
- [ ] Lista final de pendências para a cliente: dados de formação (item 7), vídeos (item 8), fotos faltantes das novas especialidades (item 4), confirmação da foto do hero (item 1) e se o FAQ volta para a home (item 9).
