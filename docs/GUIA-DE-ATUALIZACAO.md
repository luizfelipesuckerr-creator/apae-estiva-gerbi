# Guia de atualização do conteúdo

Este guia é para quem precisa **atualizar o site sem programar**. Todo o conteúdo fica na pasta `assets/js/dados/`. Os arquivos dessa pasta podem ser abertos em qualquer editor de texto. O **VS Code** é o recomendado, porque mostra os erros de digitação em vermelho.

## Regras de ouro

1. Altere **somente o texto entre aspas** `"assim"`.
2. Não apague vírgulas `,`, chaves `{ }` ou colchetes `[ ]`.
3. Datas sempre no formato `"AAAA-MM-DD"`. Exemplo: `"2027-03-14"`.
4. Depois de salvar, abra o site no navegador e confira o resultado. Se a página ficar em branco ou mostrar "Não foi possível carregar", provavelmente falta uma vírgula ou aspas.
5. **LGPD**: nunca publique nomes completos, diagnósticos ou dados de pessoas atendidas, nem nomes de doadores ou valores individuais. Fotos de pessoas só podem ser publicadas com o termo de autorização de uso de imagem assinado.

---

## Adicionar um evento (`eventos.js`)

Copie o modelo abaixo, cole antes do último `];` do arquivo e preencha:

```js
  {
    id: "bingo-beneficente-2027",          // sem espaços nem acentos; vira o link do evento
    titulo: "Bingo Beneficente",
    data: "2027-05-08",
    // dataFim: "2027-05-10",              // só para eventos de vários dias
    horario: "Das 14h às 18h",
    local: { nome: "Salão da comunidade", endereco: "Rua Exemplo, 100 - Estiva Gerbi - SP" },
    imagem: "assets/img/fotos/bingo.jpg",
    imagemAlt: "Cartela de bingo e prêmios sobre a mesa.",   // descreva a imagem para quem não enxerga
    resumo: "Uma tarde divertida com prêmios e renda para a APAE.",
    descricao: [
      "Primeiro parágrafo da descrição.",
      "Segundo parágrafo da descrição."
    ],
    informacoes: ["Entrada gratuita.", "Cartelas vendidas no local."]
  },
```

- Para mostrar mais fotos no detalhe do evento, acrescente uma lista `galeria`:
  `galeria: [ { src: "assets/img/fotos/galeria/foto-1.jpg", alt: "Descrição da foto." } ],`
- **Não é preciso mudar o status depois que o evento acontece**: o site faz isso sozinho.
- Se o evento for cancelado, acrescente `cancelado: true,` e `motivoCancelamento: "Explique o motivo.",`.

## Adicionar uma campanha (`campanhas.js`)

Campos importantes:

- `tipoMeta`: `"dinheiro"` (valores em reais) ou `"quantidade"` (itens). Neste caso, preencha também `unidade`, por exemplo `"cestas básicas"`.
- `meta` e `arrecadado`: números **sem pontos** (`15000`, não `15.000`).
- `progressoAutorizado`: deixe `false` até a diretoria autorizar a divulgação do andamento. Use `meta: 0` se nem a meta puder ser divulgada.
- `comoContribuir`: lista de passos simples. Eles aparecem numerados na página da campanha.

Para atualizar o andamento, basta mudar o número em `arrecadado`.

## Publicar uma notícia (`noticias.js`)

Preencha `titulo`, `data`, `categoria`, `imagem`, `imagemAlt`, `resumo` e `conteudo` (uma lista de parágrafos). As notícias aparecem automaticamente da mais nova para a mais antiga.

## Patrocinadores (`patrocinadores.js`)

- `tipo`: `"patrocinador"`, `"parceiro"` ou `"apoiador"`.
- `destaque: true` faz o logotipo aparecer também na página inicial.
- Salve o logotipo em `assets/img/patrocinadores/` e informe o caminho em `logo`.
- `site` e `instagram`: endereço completo começando com `https://`, ou `""` se não houver.

## Contatos, PIX e textos institucionais

- **`site.js`**: endereço, telefone, WhatsApp (somente números, com DDD), e-mail, redes sociais e PIX.
  - O PIX só aparece com `confirmado: true`. **Use apenas dados confirmados pela diretoria.**
  - Ao preencher o WhatsApp, todos os botões "Tirar dúvidas pelo WhatsApp" passam a funcionar automaticamente, já com uma mensagem pronta.
- **`instituicao.js`**: história, missão, visão, valores, objetivos e atuação. Cole o texto oficial e mude `pendente: true` para `pendente: false`.

## Trocar as imagens ilustrativas por fotos reais

1. Coloque as fotos na pasta `assets/img/fotos/`. Prefira os formatos `.jpg` ou `.webp`, com cerca de 1200 px de largura e no máximo 300 KB cada.
2. Troque o caminho da imagem no arquivo de dados correspondente.
3. Escreva um bom `imagemAlt` (texto alternativo), descrevendo o que aparece na foto.

## Logotipo oficial

O site já usa o logotipo oficial (`assets/img/logo-apae-estiva-gerbi.jpg`). Para trocar por uma versão de melhor qualidade, substitua o arquivo mantendo o mesmo nome. Se o novo arquivo for PNG, altere também a extensão em `componentes/cabecalho.js` e `componentes/rodape.js`.

## Quando tudo estiver validado

Em `site.js`, mude `modoDemonstracao: true` para `false`. Isso remove a faixa amarela de demonstração. Depois, apague os itens de exemplo (`exemplo: true`) que ainda restarem.
