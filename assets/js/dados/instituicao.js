/* =====================================================================
   CONTEÚDO INSTITUCIONAL — página "Sobre a APAE"
   ---------------------------------------------------------------------
   - pendente: true  -> o site mostra "aguardando o texto oficial"
   - exemplo: true   -> o site mostra o texto com o selo "Conteúdo de exemplo"
   Quando o texto oficial chegar: cole os parágrafos/itens e apague
   a linha "exemplo: true".
   ===================================================================== */
window.APAE = window.APAE || {};
APAE.dados = APAE.dados || {};

APAE.dados.instituicao = {
  apresentacao: {
    pendente: false,
    paragrafos: [
      "A APAE — Associação de Pais e Amigos dos Excepcionais — de Estiva Gerbi é uma organização da sociedade civil, sem fins lucrativos, que atua pelos direitos e pela qualidade de vida das pessoas com deficiência intelectual e múltipla.",
      "Nosso trabalho envolve as pessoas atendidas, suas famílias e toda a comunidade, porque acreditamos que a inclusão se constrói em conjunto."
    ]
  },

  /* Informação pública e geral sobre o Movimento Apaeano (não é dado local) */
  movimento: {
    paragrafos: [
      "As APAEs fazem parte do Movimento Apaeano, que nasceu em 1954, no Rio de Janeiro, a partir da união de pais, amigos e profissionais. Hoje, unidades da APAE estão presentes em muitos municípios de todo o Brasil."
    ]
  },

  /* ---------------------------------------------------------------
     TEXTOS DE EXEMPLO (exemplo: true)
     Escritos pela equipe CodeCrush para demonstrar o site. Usam apenas
     fatos publicados no site oficial (25 anos em março de 2023, Sala de
     Integração Sensorial, autodefensores, nova diretoria); o restante é
     texto genérico. NÃO há números de atendidos nem nomes inventados.
     Quando a APAE enviar o texto oficial: substitua e apague "exemplo: true".
     --------------------------------------------------------------- */
  historia: {
    pendente: false,
    exemplo: true,
    paragrafos: [
      "A APAE de Estiva Gerbi nasceu da união de pais, mães, amigos e profissionais que sonhavam com um lugar onde as pessoas com deficiência intelectual e múltipla da cidade fossem acolhidas, respeitadas e estimuladas a desenvolver todo o seu potencial.",
      "Desde a fundação, a instituição cresceu com o apoio da comunidade, de voluntários, de empresas e do poder público. Cada conquista foi construída em conjunto, com muito trabalho e dedicação.",
      "Em julho de 2022, a APAE inaugurou a sua Sala de Integração Sensorial, um espaço preparado para estimular os sentidos, a atenção e o bem-estar dos assistidos.",
      "Em março de 2023, a APAE de Estiva Gerbi comemorou 25 anos de história, celebrando a dedicação de todos que fazem parte dessa caminhada.",
      "Em 2025, a instituição realizou a eleição de autodefensores, incentivando os próprios assistidos a falarem por si, e apresentou a nova diretoria para a gestão de 2026 a 2028."
    ]
  },

  missao: {
    pendente: false,
    exemplo: true,
    texto: "Promover a defesa de direitos, a inclusão social e a melhoria da qualidade de vida das pessoas com deficiência intelectual e múltipla, apoiando também as suas famílias."
  },
  visao: {
    pendente: false,
    exemplo: true,
    texto: "Ser reconhecida em Estiva Gerbi e região como uma instituição de referência em acolhimento, atendimento e inclusão, construindo uma sociedade mais justa e solidária."
  },
  valores: {
    pendente: false,
    exemplo: true,
    itens: [
      "Respeito às diferenças",
      "Acolhimento e afeto",
      "Inclusão em todos os espaços",
      "Ética e transparência",
      "Solidariedade",
      "Participação das famílias"
    ]
  },
  objetivos: {
    pendente: false,
    exemplo: true,
    itens: [
      "Promover o atendimento e o desenvolvimento das pessoas com deficiência intelectual e múltipla.",
      "Defender os direitos das pessoas com deficiência e de suas famílias.",
      "Orientar e apoiar as famílias no cuidado e na garantia de direitos.",
      "Estimular a autonomia, a convivência e a participação na comunidade.",
      "Conscientizar a sociedade sobre a inclusão e o respeito às diferenças.",
      "Firmar parcerias com o poder público, empresas e voluntários."
    ]
  },

  atuacao: {
    pendente: false,
    exemplo: true,
    paragrafos: [
      "A APAE de Estiva Gerbi oferece um ambiente acolhedor, com atividades que estimulam a aprendizagem, a autonomia, a convivência e o lazer dos assistidos.",
      "As famílias participam de perto: recebem orientação e acolhimento e estão presentes nas festas, nos passeios e nas ações de conscientização.",
      "A instituição também está presente na vida da cidade. Participa do Desfile Cívico, promove ações como o Dia Mundial da Conscientização do Autismo e recebe visitas e apoio de parceiros, como a Guarda Municipal e empresas da região.",
      "Tudo isso só é possível graças à comunidade. Cada doação, cada hora de voluntariado e cada parceria ajudam a manter e ampliar esse trabalho."
    ]
  },

  /* Diretoria executiva — fonte: página "Diretoria" do site oficial
     (apaeestivagerbi.org.br, consultado em dez/2026). Atualizar a cada nova gestão. */
  diretoria: {
    fonte: "Site oficial da APAE de Estiva Gerbi (consultado em dezembro de 2026)",
    foto: {
      src: "assets/img/fotos/galeria/diretoria-1.jpg",
      alt: "Reunião em uma sala com cadeiras em roda e uma mesa redonda, onde membros da diretoria e convidados estão sentados.",
      legenda: "Apresentação da nova diretoria, gestão 2026 a 2028 (novembro de 2025).",
      link: "evento.html?id=nova-diretoria-2026-2028"
    },
    membros: [
      { cargo: "Presidente", nome: "Fabio José Melchiori De Toledo" },
      { cargo: "Vice-presidente", nome: "David Ramos Cirilo" },
      { cargo: "1º Diretor Financeiro", nome: "Antônio Daniel Rodrigues" },
      { cargo: "2º Diretor Financeiro", nome: "Jonas Figueiredo" },
      { cargo: "1º Diretor Secretário", nome: "José Luís Grossi" },
      { cargo: "2º Diretor Secretário", nome: "Clodoaldo Teixeira" },
      { cargo: "Diretor de Patrimônio", nome: "Franciane Miria Vischi Messias" },
      { cargo: "Diretor Social", nome: "Lucas Donisette Jordão" }
    ]
  },

  /* "Conheça nosso trabalho" (página inicial) e galeria (página Sobre).
     Áreas típicas de atuação das APAEs — CONFIRMAR com a instituição
     quais são realizadas em Estiva Gerbi antes da publicação oficial.
     Fotos de pessoas: somente com termo de autorização de uso de imagem. */
  /* Fotos e legendas tiradas da galeria do site oficial (apaeestivagerbi.org.br).
     Antes de publicar, confirme com a APAE a autorização de uso de imagem. */
  atividades: [
    {
      titulo: "Recreação",
      descricao: "Momentos de lazer e convivência que celebram a inclusão.",
      imagem: "assets/img/fotos/galeria/recreacao-2.jpg",
      alt: "Crianças, jovens e adultos brincando juntos em uma quadra de areia ao ar livre.",
      link: "evento.html?id=recreacao-2022"
    },
    {
      titulo: "Sala de Integração Sensorial",
      descricao: "Espaço inaugurado pela APAE em julho de 2022.",
      imagem: "assets/img/fotos/galeria/sala-4.jpg",
      alt: "Grupo de pessoas em frente às portas de madeira da nova sala, decoradas com desenhos, com uma fita vermelha de inauguração.",
      link: "evento.html?id=inauguracao-sala-integracao-sensorial"
    },
    {
      titulo: "Cultura e cidadania",
      descricao: "Participação no Desfile Cívico.",
      imagem: "assets/img/fotos/galeria/desfile-4.jpg",
      alt: "Três mulheres fantasiadas com roupas típicas de diferentes países, uma delas segurando um globo terrestre, durante o desfile.",
      link: "evento.html?id=desfile-civico-2022"
    },
    {
      titulo: "Conscientização",
      descricao: "Ações como o Dia Mundial da Conscientização do Autismo.",
      imagem: "assets/img/fotos/galeria/autismo-4.jpg",
      alt: "Cartaz colorido com marcas de mãos e a frase “2 de abril, Dia Mundial da Conscientização do Autismo, por um mundo mais azul”.",
      link: "evento.html?id=dia-mundial-autismo-2022"
    }
  ]
};
