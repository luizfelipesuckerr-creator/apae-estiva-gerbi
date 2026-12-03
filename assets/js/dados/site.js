/* =====================================================================
   DADOS GERAIS DO SITE — APAE de Estiva Gerbi
   ---------------------------------------------------------------------
   Este arquivo concentra as informações institucionais e de contato.
   Para atualizar o site, altere SOMENTE os textos entre aspas.

   IMPORTANTE (LGPD e veracidade):
   - Preencha contatos, endereço, CNPJ e PIX APENAS com dados oficiais
     confirmados pela diretoria da APAE.
   - Campo vazio ("") = informação ainda não confirmada. O site mostra
     automaticamente o aviso "a confirmar" e esconde botões sem destino.
   ===================================================================== */
window.APAE = window.APAE || {};
APAE.dados = APAE.dados || {};

APAE.dados.site = {
  /* Mostra a faixa "Versão de demonstração" no topo de todas as páginas.
     Mude para false quando todo o conteúdo tiver sido validado pela APAE. */
  modoDemonstracao: true,

  nome: "APAE de Estiva Gerbi",
  nomeCompleto: "Associação de Pais e Amigos dos Excepcionais de Estiva Gerbi",
  cidade: "Estiva Gerbi",
  uf: "SP",
  cnpj: "02.281.536/0001-58", // fonte: site oficial apaeestivagerbi.org.br (consultado em dez/2026)

  /* Textos da página inicial (validar redação com a APAE) */
  frase: "Acolher, incluir e cuidar: juntos fazemos a diferença.",
  apresentacao:
    "A APAE de Estiva Gerbi é uma associação sem fins lucrativos dedicada às pessoas com deficiência intelectual e múltipla e às suas famílias. Trabalhamos pela inclusão, pelo respeito e pela qualidade de vida, com o apoio de toda a comunidade.",
  imagemPrincipal: {
    src: "assets/img/fotos/sede.jpg",
    alt: "Entrada da sede da APAE de Estiva Gerbi: muro de blocos com portão aberto, pátio interno, prédio de telhado vermelho e um micro-ônibus escolar amarelo estacionado."
  },

  contato: {
    endereco: {
      /* Fonte: site oficial apaeestivagerbi.org.br (consultado em dez/2026).
         CEP não informado no site oficial — confirmar com a APAE. */
      logradouro: "Rua Leonildo da Silva Junior, 50",
      bairro: "Parque São José",
      cidade: "Estiva Gerbi",
      uf: "SP",
      cep: ""
    },
    telefone: "1938689604", // (19) 3868-9604 — fonte: site oficial
    whatsapp: "", // somente números com DDD, ex.: "19999990000"
    email: "administrativo@apaeestivagerbi.org.br", // fonte: site oficial
    horarioAtendimento: "Segunda a sexta, das 8h às 17h (horário de exemplo, a confirmar)",
    redes: {
      instagram: "https://www.instagram.com/apaeestivagerbi/", // fonte: site oficial
      facebook: "https://www.facebook.com/apae.deestivagerbi/", // fonte: site oficial
      youtube: ""
    }
  },

  /* Doações financeiras: preencha e mude "confirmado" para true
     SOMENTE depois que a diretoria confirmar oficialmente os dados. */
  pix: {
    confirmado: false,
    tipoChave: "", // ex.: "CNPJ"
    chave: "",
    favorecido: "" // nome que aparece no aplicativo do banco
  },

  /* Doação online oficial: é o link do botão "doe agora" do site oficial da
     APAE de Estiva Gerbi (plataforma Causei o Bem, da Feapaes-SP).
     O nosso site apenas encaminha para lá: não processa pagamentos. */
  doacaoOnline: {
    url: "https://causeiobem.org/instituicoes/doacao-online/feapaesp/estiva-gerbi",
    plataforma: "Causei o Bem (Federação das APAEs do Estado de São Paulo)"
  },

  /* Site oficial atual da instituição */
  siteOficial: "https://apaeestivagerbi.org.br",

  /* Créditos do projeto acadêmico */
  equipe: {
    nome: "CodeCrush",
    projeto: "Projeto Integrador II — Análise e Desenvolvimento de Sistemas (ADS)"
  },

  /* Menu principal (ordem = ordem de exibição) */
  menu: [
    { id: "inicio", rotulo: "Início", href: "index.html", icone: "casa" },
    { id: "sobre", rotulo: "Sobre a APAE", href: "sobre.html", icone: "info" },
    { id: "eventos", rotulo: "Eventos", href: "eventos.html", icone: "calendario" },
    { id: "campanhas", rotulo: "Campanhas", href: "campanhas.html", icone: "megafone" },
    { id: "patrocinadores", rotulo: "Patrocinadores", href: "patrocinadores.html", icone: "medalha" },
    { id: "noticias", rotulo: "Notícias", href: "noticias.html", icone: "jornal" },
    { id: "como-ajudar", rotulo: "Como ajudar", href: "como-ajudar.html", icone: "coracao" },
    { id: "contato", rotulo: "Contato", href: "contato.html", icone: "telefone" }
  ]
};
