/* =====================================================================
   CAMPANHAS DE ARRECADAÇÃO
   ---------------------------------------------------------------------
   - tipoMeta: "dinheiro" (valores em reais) ou "quantidade" (itens)
   - meta / arrecadado: números SEM pontos, ex.: 15000
   - progressoAutorizado: true SOMENTE se a diretoria autorizou divulgar
     o andamento. Se false, a barra de progresso não aparece.
   - O status (Em andamento / Em breve / Encerrada) é calculado pelas
     datas. Use cancelada: true se a campanha for cancelada.

   LGPD: nunca coloque aqui nomes de doadores, valores individuais ou
   dados financeiros internos.

   ATENÇÃO: as campanhas abaixo são EXEMPLOS para demonstração do site.
   ===================================================================== */
window.APAE = window.APAE || {};
APAE.dados = APAE.dados || {};

APAE.dados.campanhas = [
  {
    id: "natal-solidario-cestas",
    exemplo: true,
    titulo: "Natal Solidário: Cestas Básicas",
    dataInicio: "2026-11-01",
    dataFim: "2026-12-20",
    imagem: "assets/img/fotos/campanha-cestas.svg",
    imagemAlt: "Ilustração de uma caixa de doações representando a arrecadação de cestas básicas.",
    objetivo: "Arrecadar cestas básicas para as famílias atendidas pela APAE no período de fim de ano.",
    resumo: "Ajude a garantir um Natal com mais dignidade para as famílias atendidas.",
    descricao: [
      "Neste fim de ano, a APAE de Estiva Gerbi está arrecadando cestas básicas completas ou alimentos não perecíveis.",
      "Cada doação faz diferença e é recebida com muito carinho."
    ],
    tipoMeta: "quantidade",
    unidade: "cestas básicas",
    meta: 100,
    arrecadado: 64,
    progressoAutorizado: true,
    comoContribuir: [
      "Monte uma cesta ou separe alimentos não perecíveis (arroz, feijão, óleo, açúcar, café, macarrão).",
      "Confira a data de validade dos produtos.",
      "Entregue na sede da APAE em horário de atendimento.",
      "Em caso de dúvida, fale com a APAE pelos canais oficiais da página Contato."
    ]
  },
  {
    id: "reforma-parquinho",
    exemplo: true,
    titulo: "Reforma do Parquinho",
    dataInicio: "2026-09-01",
    dataFim: "2027-03-31",
    imagem: "assets/img/fotos/campanha-parquinho.svg",
    imagemAlt: "Ilustração de árvore representando a reforma do espaço de lazer.",
    objetivo: "Reformar o espaço de lazer, tornando-o mais seguro e acessível.",
    resumo: "Um espaço de brincar seguro e acessível para todos.",
    descricao: [
      "O espaço de lazer precisa de reparos e de adaptações de acessibilidade.",
      "A campanha recebe doações e o apoio de empresas parceiras para a compra de materiais e mão de obra."
    ],
    tipoMeta: "dinheiro",
    meta: 15000,
    arrecadado: 0,
    progressoAutorizado: false,
    comoContribuir: [
      "Empresas podem apoiar com materiais ou serviços: entre em contato com a APAE.",
      "Doações financeiras somente pelos meios oficiais divulgados na página Como ajudar.",
      "Desconfie de pedidos de doação feitos por pessoas ou contas não oficiais."
    ]
  },
  {
    id: "campanha-do-agasalho-2026",
    exemplo: true,
    titulo: "Campanha do Agasalho 2026",
    dataInicio: "2026-05-01",
    dataFim: "2026-07-31",
    imagem: "assets/img/fotos/campanha-agasalho.svg",
    imagemAlt: "Ilustração de camiseta representando a campanha do agasalho.",
    objetivo: "Arrecadar roupas de frio e cobertores para as famílias atendidas.",
    resumo: "Agasalhos e cobertores para aquecer o inverno de quem precisa.",
    descricao: ["Campanha realizada durante o inverno com grande participação da comunidade."],
    tipoMeta: "quantidade",
    unidade: "peças",
    meta: 300,
    arrecadado: 352,
    progressoAutorizado: true,
    comoContribuir: ["Campanha encerrada. Obrigado a todos que participaram!"]
  }
];
