# Site Institucional — APAE de Estiva Gerbi

> **Projeto Integrador II** · Análise e Desenvolvimento de Sistemas (ADS) · Equipe **CodeCrush**

Site institucional, acessível e responsivo, para aproximar a APAE de Estiva Gerbi da comunidade. Ele divulga eventos e campanhas, valoriza os patrocinadores e facilita o contato com a instituição.

O princípio que orientou cada decisão foi este: **uma pessoa idosa, ou com pouca familiaridade com tecnologia, deve conseguir encontrar um evento, conhecer uma campanha ou falar com a APAE sem precisar de ajuda.**

---

## Sumário

1. [Situação atual do conteúdo](#1-situação-atual-do-conteúdo)
2. [Tecnologias utilizadas](#2-tecnologias-utilizadas)
3. [Como executar](#3-como-executar)
4. [Estrutura de pastas](#4-estrutura-de-pastas)
5. [Páginas desenvolvidas](#5-páginas-desenvolvidas)
6. [Mapa de navegação](#6-mapa-de-navegação)
7. [Identidade visual](#7-identidade-visual)
8. [Acessibilidade e usabilidade](#8-acessibilidade-e-usabilidade)
9. [Responsividade e evidências de funcionamento](#9-responsividade-e-evidências-de-funcionamento)
10. [Arquitetura e organização do código](#10-arquitetura-e-organização-do-código)
11. [Segurança e LGPD](#11-segurança-e-lgpd)
12. [Site institucional × sistema de gestão CodeCrush](#12-site-institucional--sistema-de-gestão-codecrush)
13. [Testes automatizados](#13-testes-automatizados)
14. [Publicação](#14-publicação)
15. [Checklist antes de publicar oficialmente](#15-checklist-antes-de-publicar-oficialmente)

---

## 1. Situação atual do conteúdo

Esta é uma **versão de demonstração**. Seguindo a regra do projeto de **não inventar dados institucionais**:

| Conteúdo | Situação | Onde alterar |
|---|---|---|
| Logotipo | **Oficial**, retirado do site da instituição | `assets/img/logo-apae-estiva-gerbi.jpg` |
| Endereço, telefone, e-mail, Instagram, Facebook e CNPJ | **Oficiais**, retirados do site da instituição | `assets/js/dados/site.js` |
| Doação online | **Oficial**: link do botão "doe agora" do site da APAE (plataforma Causei o Bem, da Feapaes-SP) | `assets/js/dados/site.js` |
| Diretoria executiva | **Oficial**, retirada da página "Diretoria" do site da APAE | `assets/js/dados/instituicao.js` |
| Notícias | **Reais**: 5 notícias publicadas pela APAE, com imagens ilustrativas | `assets/js/dados/noticias.js` |
| WhatsApp e CEP | **Pendentes**: não constam no site oficial | `assets/js/dados/site.js` |
| Horário de atendimento | **Exemplo**: "Segunda a sexta, das 8h às 17h", com a observação "a confirmar" | `assets/js/dados/site.js` |
| História, missão, visão, valores, objetivos e atuação | **Textos de exemplo** escritos pela equipe e marcados com o selo "Conteúdo de exemplo". Usam só fatos do site oficial, sem números de atendidos nem nomes inventados | `assets/js/dados/instituicao.js` |
| Chave PIX | **Oculta** até `confirmado: true` | `assets/js/dados/site.js` |
| Eventos realizados | **Reais**: 10 eventos da galeria de fotos do site oficial (2022 a 2025), com os textos, as datas e as fotos publicados lá | `assets/js/dados/eventos.js` |
| Próximos eventos, campanhas e patrocinadores | **Exemplos** marcados com `exemplo: true` | `assets/js/dados/*.js` |
| Foto da sede | **Real**: fachada da sede (Rua Leonildo da Silva Junior, 50), enviada pela equipe | `assets/img/fotos/sede.jpg` |
| Fotos das atividades, dos eventos realizados e da diretoria | **Reais**: 28 fotos da galeria do site oficial, otimizadas para a web (até 215 KB cada) | `assets/img/fotos/galeria/` |
| Imagens de notícias, próximos eventos e campanhas | **Ilustrações provisórias** com o selo "Imagem ilustrativa" | `assets/img/fotos/*.svg` |

Uma faixa amarela em todas as páginas avisa que se trata de uma demonstração. Para removê-la depois da validação, use `modoDemonstracao: false` em `site.js`.

**Fontes dos dados oficiais:** o site atual da instituição, [apaeestivagerbi.org.br](https://apaeestivagerbi.org.br), consultado em dezembro de 2026. Esse site traz o aviso "Proibido cópia ou reprodução sem prévia autorização". Por isso, **o uso do logotipo e dos textos deve ser autorizado pela diretoria da APAE**. As fotos da galeria do site oficial foram usadas **somente nesta versão de demonstração**. Muitas mostram pessoas atendidas, inclusive crianças. Antes de publicar, a APAE precisa confirmar que tem o **termo de autorização de uso de imagem** de todas as pessoas que aparecem (LGPD, art. 14, para menores). Foto que não tiver autorização deve ser retirada da lista `galeria` do evento.

Os únicos textos institucionais já preenchidos são descrições gerais e públicas do que é uma APAE (associação sem fins lucrativos, criada em 1954 no Rio de Janeiro e voltada às pessoas com deficiência intelectual e múltipla). **Mesmo esses textos devem ser revisados pela diretoria.**

---

## 2. Tecnologias utilizadas

| Tecnologia | Uso |
|---|---|
| **HTML5** | Estrutura semântica (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`) |
| **CSS3** | Layout *mobile first* com Grid e Flexbox, variáveis CSS (temas normal e alto contraste), `clamp()` para tipografia fluida e `prefers-reduced-motion` |
| **JavaScript (ES5+/ES2015)** | Componentes reutilizáveis, camada de serviço de dados e interações (menu, tamanho do texto, contraste, compartilhar) |
| **Atkinson Hyperlegible** | Fonte criada pelo Braille Institute para leitores com baixa visão. Fica hospedada no próprio projeto (licença SIL OFL) |
| **SVG** | Ícones e ilustrações leves, nítidos em qualquer tela |
| **Playwright** *(opcional, só para testes)* | Verificação automática e capturas de tela |

**Nenhuma dependência é necessária para o site funcionar**: não há frameworks, bibliotecas externas, CDNs nem etapa de compilação.

> **Por que não React/Vite?** Para um site institucional de conteúdo, HTML, CSS e JavaScript puros entregam o mesmo resultado com menos complexidade. O site abre direto no navegador, é fácil de hospedar de graça e pode ser mantido por qualquer integrante da equipe. A organização em componentes (seção 10) mantém a mesma ideia de reutilização.

---

## 3. Como executar

### Opção 1: abrir direto no navegador (mais simples)

Dê dois cliques no arquivo `index.html`. O site funciona sem servidor porque os dados são carregados como scripts comuns, não por `fetch`.

### Opção 2: servidor local (recomendado para desenvolver)

Com Python instalado, na pasta do projeto:

```bash
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000`.

No **VS Code**, também é possível usar a extensão *Live Server* (botão direito em `index.html` → *Open with Live Server*).

---

## 4. Estrutura de pastas

```
apae-estiva-gerbi/
├── index.html               ← Início
├── sobre.html               ← Sobre a APAE
├── eventos.html             ← Lista de eventos
├── evento.html              ← Detalhe de um evento (evento.html?id=...)
├── campanhas.html           ← Lista de campanhas
├── campanha.html            ← Detalhe de uma campanha (campanha.html?id=...)
├── patrocinadores.html      ← Patrocinadores e parceiros
├── noticias.html            ← Mural de notícias
├── noticia.html             ← Notícia completa (noticia.html?id=...)
├── como-ajudar.html         ← Como ajudar
├── contato.html             ← Contato
├── privacidade.html         ← Aviso de privacidade (LGPD)
├── 404.html                 ← Página não encontrada
│
├── assets/
│   ├── css/
│   │   ├── variaveis.css    ← cores, fonte, tamanhos, tema de alto contraste
│   │   ├── base.css         ← reset, tipografia, foco, animações
│   │   ├── layout.css       ← cabeçalho, menu, seções, grades, rodapé
│   │   ├── componentes.css  ← botões, cards, etiquetas, progresso, avisos
│   │   └── paginas.css      ← estilos específicos de cada página
│   ├── fonts/               ← Atkinson Hyperlegible (woff2 + licença)
│   ├── img/
│   │   ├── logo-apae-estiva-gerbi.jpg   ← logotipo oficial
│   │   ├── favicon.png, apple-touch-icon.png, simbolo-apae.png
│   │   ├── fotos/           ← foto da sede + ilustrações provisórias
│   │   │   └── galeria/     ← fotos reais da galeria do site oficial
│   │   └── patrocinadores/  ← logotipos (exemplos)
│   └── js/
│       ├── dados/           ← ★ CONTEÚDO DO SITE (o que a equipe edita)
│       │   ├── site.js            (nome, contatos, PIX, menu)
│       │   ├── instituicao.js     (história, missão, visão, valores...)
│       │   ├── eventos.js
│       │   ├── campanhas.js
│       │   ├── noticias.js
│       │   └── patrocinadores.js
│       ├── servicos/
│       │   └── conteudo.js  ← camada de acesso aos dados (pronta para API)
│       ├── componentes/
│       │   ├── icones.js    ← ícones SVG
│       │   ├── cabecalho.js ← cabeçalho + menu + barra de acessibilidade
│       │   ├── rodape.js    ← rodapé
│       │   ├── cards.js     ← cards de evento, campanha, notícia e patrocinador
│       │   └── secoes.js    ← seções, título de página, avisos, botões de contato
│       ├── paginas/         ← um script por página (monta o conteúdo)
│       ├── util.js          ← datas, telefone, links de WhatsApp/mapa
│       ├── preferencias.js  ← aplica tamanho do texto/contraste antes de exibir
│       └── app.js           ← inicialização
│
├── docs/
│   ├── GUIA-DE-ATUALIZACAO.md   ← passo a passo para atualizar o conteúdo
│   └── capturas/                ← evidências (computador, tablet, celular)
└── ferramentas/
    └── verificar-site.mjs       ← testes automáticos e capturas (opcional)
```

---

## 5. Páginas desenvolvidas

| Página | O que apresenta |
|---|---|
| **Início** | Boas-vindas com foto, nome, frase acolhedora e os botões "Conheça a APAE" e "Veja nossos eventos"; **atalhos grandes** ("O que você deseja fazer?"); próximos eventos; campanhas em destaque com progresso; "Conheça nosso trabalho"; patrocinadores; chamada para ajudar |
| **Sobre a APAE** | Apresentação, o Movimento Apaeano, história, missão, visão, valores, objetivos, atuação na comunidade e fotos das atividades |
| **Eventos** | Atalhos "Ir direto para"; próximos eventos (em ordem cronológica), eventos realizados e eventos cancelados com o motivo |
| **Detalhe do evento** | Imagem, status, data por extenso, horário, local, descrição, **galeria de fotos com "Ver foto ampliada"**, fonte, informações importantes, botões "Tirar dúvidas pelo WhatsApp", "Ver local no mapa" e "Compartilhar", e outros eventos |
| **Campanhas** | Aviso de transparência; campanhas em andamento, em breve e encerradas, com barra de progresso **somente quando autorizada** |
| **Detalhe da campanha** | Objetivo, descrição, período, andamento, **passo a passo de como contribuir** numerado, "Quero ajudar nesta campanha" e "Compartilhar" |
| **Patrocinadores** | Por que as parcerias são importantes; grade de patrocinadores, parceiros e apoiadores (logotipo, nome, descrição e links); convite para novas empresas |
| **Notícias** | Mural de notícias (foto, categoria, data, título e resumo) e página de notícia completa |
| **Como ajudar** | Aviso "Doe com segurança"; campanhas ativas com botão "Ver orientações"; doações em dinheiro (PIX somente após confirmação), alimentos e itens, patrocínio, voluntariado, parcerias e participação em eventos |
| **Contato** | Botões grandes (WhatsApp, Ligar, E-mail, Abrir localização), informações, mapa incorporado e redes sociais |
| **Privacidade** | Explicação simples sobre privacidade e LGPD |
| **404 / não encontrado** | Mensagem clara com botão para voltar |

**Status automático:** os eventos mudam sozinhos de "Próximo evento" para "Acontecendo hoje" e depois para "Evento realizado", conforme a data. O mesmo acontece com as campanhas ("Em breve", "Em andamento", "Encerrada"). Ninguém precisa lembrar de atualizar o status depois que um evento acontece.

---

## 6. Mapa de navegação

```mermaid
flowchart TD
    I[Início] --> S[Sobre a APAE]
    I --> E[Eventos]
    I --> C[Campanhas]
    I --> P[Patrocinadores]
    I --> N[Notícias]
    I --> A[Como ajudar]
    I --> T[Contato]
    E --> ED[Detalhe do evento]
    C --> CD[Detalhe da campanha]
    N --> ND[Notícia completa]
    CD -->|Como contribuir| A
    A -->|Ver orientações| CD
    A -->|Quero ser patrocinador| P
    ED -->|Tirar dúvidas| W((WhatsApp))
    CD -->|Quero ajudar| W
    T --> W
    T --> M((Mapa))
    I -.rodapé.-> PR[Privacidade]
```

O menu principal (8 itens) e o rodapé com os links rápidos aparecem em **todas** as páginas. O logotipo leva sempre ao Início. Nas páginas internas, a linha "Você está em: Início › Eventos › …" mostra onde a pessoa está.

---

## 7. Identidade visual

- **Cores retiradas do logotipo oficial**: o verde das folhas (`#2B7A33`, escurecido para garantir contraste com texto branco) é a cor principal; o amarelo da flor (`#FFC20E`) é usado nos destaques e nos botões "Quero ajudar"; e o cinza quente das mãos inspira os tons neutros. O fundo é claro e quente (`#FBFAF5`), e o rodapé usa um verde bem escuro (`#1F3322`). Todas as combinações foram medidas e atendem ao contraste WCAG AA.
- **Tipografia**: Atkinson Hyperlegible, com texto principal de **18 px** e títulos grandes e fluidos.
- **Formas**: cantos arredondados, sombras suaves e bastante espaço entre os elementos.
- **Ícones**: sempre acompanhados de texto escrito.
- **Imagens**: fotos sempre ao lado do texto, nunca embaixo dele, para que nenhum texto fique sobre foto sem contraste. As datas sobre as imagens dos cards ficam em um selo com fundo sólido.

> O **logotipo oficial** da APAE de Estiva Gerbi (mãos, flor e folhas) aparece no cabeçalho e no rodapé. O símbolo recortado é usado como ícone da aba do navegador (`favicon.png`) e do celular (`apple-touch-icon.png`). Se a APAE fornecer uma versão em maior qualidade (SVG ou PNG transparente), basta substituir o arquivo `assets/img/logo-apae-estiva-gerbi.jpg`.

---

## 8. Acessibilidade e usabilidade

Requisitos implementados, tendo como referência a WCAG 2.1, nível AA:

- **Texto principal com 18 px** e linhas espaçadas (altura de linha 1,65).
- **Controles de tamanho do texto** (A−, A, A+), com 6 níveis de 93,75% a 150%. A escolha fica salva no navegador.
- **Modo de alto contraste** (preto, branco e amarelo), também salvo no navegador.
- **Botões grandes**: mínimo de 44 px de altura (o padrão é 52 a 60 px), sempre com texto.
- **Menu do celular** acionado por um botão escrito **"Menu"** (e não apenas um ícone), que abre uma lista de botões grandes. No computador, o menu fica sempre visível.
- **Atalhos na página inicial** para as 4 tarefas mais comuns.
- **Navegação por teclado**: link "Pular para o conteúdo principal", foco visível com anel duplo verde e amarelo, e Esc para fechar o menu.
- **Leitores de tela**: HTML semântico, `aria-current` na página atual, `aria-expanded` no menu, `aria-live` para avisos, `role="progressbar"` nas barras, textos alternativos em todas as imagens e aviso "(abre em nova aba)" nos links externos.
- **Contraste**: todas as combinações de cor atendem ao nível AA. Nenhum texto fica sobre foto.
- **Datas por extenso** ("sábado, 12 de dezembro de 2026") e rótulos escritos ("Data:", "Horário:", "Local:").
- **Movimento reduzido**: quem ativa "reduzir movimento" no sistema não vê animações.
- **Nenhuma ação depende de passar o mouse.**
- **Listas vazias** sempre oferecem um próximo passo, como "Fale com a APAE".
- **Botões sem destino não existem**: se um contato não foi confirmado, aparece "a confirmar" em vez de um link que não funciona.

---

## 9. Responsividade e evidências de funcionamento

O layout foi desenvolvido **primeiro para o celular**. Grades com `auto-fit` e `minmax(min(100%, …))` se adaptam a qualquer largura, sem rolagem horizontal. As imagens usam `object-fit: cover`, por isso nunca ficam distorcidas.

A ferramenta de testes (seção 13) verificou automaticamente **15 páginas × 4 tamanhos de tela** (celular de 320 px, celular de 390 px, tablet de 820 px e computador de 1366 px). Resultado: **nenhum problema encontrado**. Foram verificados erros de JavaScript, rolagem horizontal, imagens sem texto alternativo, títulos `h1`, texto menor que 18 px e alvos de toque menores que 44 px.

### Computador

| Início | Eventos | Detalhe do evento |
|---|---|---|
| ![Início no computador](docs/capturas/computador-inicio.png) | ![Eventos no computador](docs/capturas/computador-eventos.png) | ![Detalhe do evento](docs/capturas/computador-evento-detalhe.png) |

| Campanhas | Como ajudar | Contato |
|---|---|---|
| ![Campanhas](docs/capturas/computador-campanhas.png) | ![Como ajudar](docs/capturas/computador-como-ajudar.png) | ![Contato](docs/capturas/computador-contato.png) |

Mais capturas: [Sobre](docs/capturas/computador-sobre.png) · [Detalhe da campanha](docs/capturas/computador-campanha-detalhe.png) · [Patrocinadores](docs/capturas/computador-patrocinadores.png) · [Notícias](docs/capturas/computador-noticias.png) · [Notícia](docs/capturas/computador-noticia-detalhe.png) · [Evento realizado com galeria](docs/capturas/computador-evento-realizado.png) · [Foco pelo teclado](docs/capturas/computador-foco-teclado.png) · [Tablet](docs/capturas/tablet-inicio.png)

### Celular

| Menu aberto | Texto ampliado | Alto contraste |
|---|---|---|
| ![Menu do celular](docs/capturas/celular-menu-aberto.png) | ![Texto ampliado](docs/capturas/celular-texto-ampliado.png) | ![Alto contraste](docs/capturas/celular-alto-contraste.png) |

Páginas inteiras no celular: [Início](docs/capturas/celular-inicio.png) · [Eventos](docs/capturas/celular-eventos.png) · [Evento](docs/capturas/celular-evento-detalhe.png) · [Evento realizado](docs/capturas/celular-evento-realizado.png) · [Campanhas](docs/capturas/celular-campanhas.png) · [Como ajudar](docs/capturas/celular-como-ajudar.png) · [Contato](docs/capturas/celular-contato.png)

---

## 10. Arquitetura e organização do código

O código foi organizado em **três camadas separadas**:

```
 DADOS (assets/js/dados)  →  SERVIÇO (servicos/conteudo.js)  →  COMPONENTES + PÁGINAS
   o que o site diz            como os dados são obtidos           como o site mostra
```

1. **Dados**: arquivos simples com listas de eventos, campanhas e outros conteúdos. Quem atualiza o site mexe **somente aqui**.
2. **Serviço de conteúdo**: as páginas pedem os dados para `APAE.conteudo` (por exemplo, `APAE.conteudo.eventos.proximos(3)`) e nunca leem os arquivos de dados diretamente. Ordenação e cálculo de status também ficam aqui.
3. **Componentes**: funções reutilizáveis que recebem dados e devolvem HTML (`cardEvento`, `cardCampanha`, `cabecalho`, `rodape`, `secao`, `botaoContato`…). Os **scripts de página** apenas combinam esses componentes.

Outras boas práticas:

- Todo texto vindo dos dados passa por `APAE.util.esc()` antes de entrar no HTML, o que previne XSS quando os dados vierem de uma API.
- Os nomes de arquivos, funções e classes CSS estão em português, para facilitar a leitura pela equipe e pela banca.
- As classes CSS seguem o padrão BEM (`card__titulo`, `botao--grande`).
- Cores e tamanhos ficam centralizados em variáveis CSS. Por isso, o modo de alto contraste troca apenas as variáveis.
- Erros em uma página não derrubam o menu nem o rodapé: aparece uma mensagem amigável no lugar do conteúdo.

---

## 11. Segurança e LGPD

- **O site não coleta dados pessoais**: não há formulários, cadastro, login, cookies de rastreamento nem ferramentas de análise. A página Contato explica ao visitante por que não há formulário.
- O navegador guarda apenas **duas preferências visuais** (tamanho do texto e contraste), que não identificam ninguém.
- **Nenhum dado de pessoas atendidas**, de doadores ou financeiro interno é publicado. As barras de progresso só aparecem com `progressoAutorizado: true`.
- **Sem pagamentos fictícios**: o site não processa nem simula doações. O PIX só aparece depois da confirmação oficial e vem acompanhado de um aviso para conferir o nome do favorecido.
- O aviso **"Doe com segurança"** orienta contra golpes ("a APAE nunca pede senhas…").
- Links externos usam `rel="noopener"`.
- Os comentários nos arquivos de dados lembram a regra de usar **fotos de pessoas somente com termo de autorização de uso de imagem**.
- A página [Privacidade](privacidade.html) explica tudo isso em linguagem simples.

---

## 12. Site institucional × sistema de gestão CodeCrush

| | **Site institucional (este projeto)** | **Sistema de gestão CodeCrush (próximos semestres)** |
|---|---|---|
| Público | Comunidade em geral | Equipe interna da APAE |
| Finalidade | Divulgar informações públicas | Gerenciar a instituição |
| Dados | Apenas leitura de conteúdo público | Usuários, doações, estoque, finanças, relatórios, perfis de acesso |
| Login | Não tem | Tem (controle por perfis) |

O site **não contém** módulos administrativos, gestão de assistidos, prontuários nem controle financeiro.

**Preparação para integração futura:** quando o sistema de gestão existir, ele poderá oferecer uma API pública somente de leitura (por exemplo, `GET /api/publico/eventos`). Bastará alterar `assets/js/servicos/conteudo.js` para buscar os dados nessa API. As páginas e os componentes não precisarão mudar, e as duas soluções continuarão separadas.

---

## 13. Testes automatizados

A ferramenta opcional `ferramentas/verificar-site.mjs` abre todas as páginas em 4 tamanhos de tela e verifica automaticamente:

- erros de JavaScript;
- rolagem horizontal;
- imagens sem texto alternativo;
- presença de um único `h1`;
- texto principal com pelo menos 18 px;
- alvos de toque com pelo menos 44 px.

Com a opção `--capturas`, ela também gera as imagens de `docs/capturas/`.

```bash
npm install --no-save playwright
```

```bash
npx playwright install chromium
```

```bash
node ferramentas/verificar-site.mjs --capturas
```

---

## 14. Publicação

Por ser um site estático, ele pode ser hospedado **gratuitamente**, por exemplo:

- **GitHub Pages**: envie o projeto para um repositório e ative *Settings → Pages → Deploy from a branch*.
- **Netlify** ou **Vercel**: arraste a pasta do projeto no painel ou conecte o repositório.

- **Endereço de publicação:** *a definir pela equipe*
- **Repositório GitHub:** *a definir pela equipe*

> Recomendação: publique em um endereço aberto somente **depois** que a APAE validar os conteúdos (veja o checklist abaixo). Até lá, mantenha a faixa de demonstração ativa.

---

## 15. Checklist antes de publicar oficialmente

Materiais e confirmações que a APAE precisa enviar:

- [ ] Autorização da diretoria para usar o logotipo e os textos do site oficial
- [ ] Logotipo em maior qualidade, se houver (SVG ou PNG com fundo transparente)
- [ ] WhatsApp, CEP e horário de atendimento
- [ ] História, missão, visão, valores, objetivos e descrição da atuação
- [ ] CNPJ e dados de doação (PIX), se a diretoria autorizar a divulgação
- [ ] Fotografias reais, com **termo de autorização de uso de imagem** de todas as pessoas que aparecem
- [ ] Eventos e campanhas reais (a rifa do Fusca, por exemplo). Depois, apague os exemplos (`exemplo: true`)
- [ ] Logotipos e autorização dos patrocinadores
- [ ] Autorização para divulgar metas e resultados das campanhas
- [ ] Revisão final dos textos pela diretoria
- [ ] Mudar `modoDemonstracao` para `false` em `assets/js/dados/site.js`

---

**Equipe CodeCrush** · Projeto Integrador II · Análise e Desenvolvimento de Sistemas

