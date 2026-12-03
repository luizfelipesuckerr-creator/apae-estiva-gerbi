/* =====================================================================
   EVENTOS
   ---------------------------------------------------------------------
   Como cadastrar um novo evento: copie um bloco { ... } inteiro, cole
   no fim da lista e altere os textos. Veja docs/GUIA-DE-ATUALIZACAO.md.

   - id:        identificador único, sem espaços nem acentos (vai no link)
   - data:      "AAAA-MM-DD"   |  dataFim: opcional (eventos de vários dias)
   - cancelado: true somente se o evento foi cancelado
   O status (Próximo / Acontecendo hoje / Realizado) é calculado
   AUTOMATICAMENTE pela data — não é preciso mudar nada depois do evento.

   ATENÇÃO: os eventos marcados com  exemplo: true  são EXEMPLOS para
   demonstração do site. Substitua pelos eventos reais informados pela APAE.
   Os eventos REALIZADOS (sem "exemplo") vieram da galeria de fotos do site
   oficial: textos, datas e fotos são os publicados lá.

   - galeria: lista opcional de fotos { src, alt } mostrada no detalhe
   - fonte:   de onde veio a informação (aparece no detalhe)
   - horario e local podem ficar "" quando não forem informados
   ===================================================================== */
window.APAE = window.APAE || {};
APAE.dados = APAE.dados || {};

APAE.dados.eventos = [
  {
    id: "bazar-beneficente-natal",
    exemplo: true,
    titulo: "Bazar Beneficente de Natal",
    data: "2026-12-12",
    horario: "Das 9h às 16h",
    local: { nome: "Sede da APAE de Estiva Gerbi", endereco: "" },
    imagem: "assets/img/fotos/evento-bazar.svg",
    imagemAlt: "Ilustração de etiqueta de preço representando o bazar beneficente.",
    resumo: "Roupas, calçados, brinquedos e utilidades a preços simbólicos. Toda a renda é revertida para a APAE.",
    descricao: [
      "Venha garimpar presentes de Natal e, ao mesmo tempo, ajudar a APAE de Estiva Gerbi.",
      "O bazar terá roupas, calçados, brinquedos e utilidades domésticas em bom estado, todos recebidos por doação da comunidade."
    ],
    informacoes: [
      "Entrada gratuita.",
      "Leve sua própria sacola.",
      "Formas de pagamento a confirmar com a organização."
    ]
  },
  {
    id: "cantata-de-natal",
    exemplo: true,
    titulo: "Apresentação de Natal",
    data: "2026-12-18",
    horario: "Às 19h",
    local: { nome: "Local a confirmar", endereco: "" },
    imagem: "assets/img/fotos/evento-natal.svg",
    imagemAlt: "Ilustração de estrela de Natal.",
    resumo: "Uma noite de música e confraternização para celebrar o Natal com as famílias e a comunidade.",
    descricao: [
      "Encerramento das atividades do ano com uma apresentação natalina aberta às famílias e à comunidade.",
      "Um momento de alegria, união e agradecimento a todos que apoiaram a APAE durante o ano."
    ],
    informacoes: ["Evento gratuito e aberto ao público.", "Local com acessibilidade."]
  },
  {
    id: "almoco-beneficente-2027",
    exemplo: true,
    titulo: "Almoço Beneficente",
    data: "2027-03-14",
    horario: "A partir das 11h30",
    local: { nome: "Local a confirmar", endereco: "" },
    imagem: "assets/img/fotos/evento-almoco.svg",
    imagemAlt: "Ilustração de prato e talheres representando o almoço beneficente.",
    resumo: "Almoço especial com renda destinada à manutenção das atividades da APAE.",
    descricao: [
      "Reúna a família e os amigos para um almoço especial em prol da APAE de Estiva Gerbi.",
      "Os convites poderão ser adquiridos com antecedência. Informações sobre valores serão divulgadas pela instituição."
    ],
    informacoes: ["Convites antecipados.", "Opção de retirada no local (a confirmar)."]
  },
  {
    id: "festa-junina-2027",
    exemplo: true,
    titulo: "Festa Junina da APAE",
    data: "2027-06-19",
    horario: "Das 17h às 22h",
    local: { nome: "Local a confirmar", endereco: "" },
    imagem: "assets/img/fotos/evento-festa-junina.svg",
    imagemAlt: "Ilustração de bandeirinhas coloridas de festa junina.",
    resumo: "Comidas típicas, brincadeiras e apresentações para toda a família.",
    descricao: [
      "A tradicional festa junina com barracas de comidas típicas, brincadeiras e muita animação.",
      "Toda a renda das barracas é destinada às atividades da APAE."
    ],
    informacoes: ["Entrada gratuita.", "Barracas com valores acessíveis."]
  },
  {
    id: "caminhada-inclusao-2026",
    exemplo: true,
    cancelado: true,
    motivoCancelamento: "Cancelado por causa da previsão de chuva forte. Uma nova data será divulgada.",
    titulo: "Caminhada pela Inclusão",
    data: "2026-11-15",
    horario: "Às 8h",
    local: { nome: "Saída da praça central (a confirmar)", endereco: "" },
    imagem: "assets/img/fotos/evento-caminhada.svg",
    imagemAlt: "Ilustração de caminho representando a caminhada pela inclusão.",
    resumo: "Caminhada aberta à comunidade para conscientizar sobre a inclusão das pessoas com deficiência.",
    descricao: ["Uma caminhada leve e acessível, aberta a todas as idades, para celebrar a inclusão."],
    informacoes: ["Use roupas confortáveis.", "Leve sua garrafa de água."]
  },

  /* ---------- Eventos realizados (fonte: galeria do site oficial) ---------- */
  {
    id: "nova-diretoria-2026-2028",
    titulo: "Apresentação da Nova Diretoria – Gestão 2026 a 2028",
    data: "2025-11-07",
    horario: "",
    local: { nome: "", endereco: "" },
    imagem: "assets/img/fotos/galeria/diretoria-1.jpg",
    imagemAlt: "Reunião em uma sala com cadeiras em roda e uma mesa redonda, onde membros da diretoria e convidados estão sentados.",
    resumo: "A APAE apresentou sua nova diretoria para o período de 2026 a 2028.",
    descricao: [
      "A APAE de Estiva Gerbi apresenta sua nova diretoria para o período de 2026 a 2028, que assume com o compromisso de dar continuidade ao trabalho de amor, dedicação e inclusão realizado pela instituição."
    ],
    galeria: [
      { src: "assets/img/fotos/galeria/diretoria-1.jpg", alt: "Reunião em uma sala com cadeiras em roda e uma mesa redonda, onde membros da diretoria e convidados estão sentados." },
      { src: "assets/img/fotos/galeria/diretoria-2.jpg", alt: "Homem assina um documento sobre a mesa redonda durante a posse da diretoria." },
      { src: "assets/img/fotos/galeria/diretoria-3.jpg", alt: "Mulher assina um documento sobre a mesa redonda, observada pelos demais participantes." }
    ],
    fonte: "Galeria de fotos do site oficial da APAE de Estiva Gerbi"
  },
  {
    id: "autodefensores-2025",
    titulo: "Autodefensores da Instituição",
    data: "2025-11-06",
    horario: "",
    local: { nome: "", endereco: "" },
    imagem: "assets/img/fotos/galeria/autodefensores-2.jpg",
    imagemAlt: "Montagem com seis fotos de participantes votando em uma urna de papelão, com o apoio da equipe.",
    resumo: "Agradecimento aos alunos e assistidos que se candidataram para serem autodefensores da APAE.",
    descricao: [
      "A APAE de Estiva Gerbi agradece a todos os alunos e assistidos que se candidataram para serem autodefensores da instituição."
    ],
    galeria: [
      { src: "assets/img/fotos/galeria/autodefensores-2.jpg", alt: "Montagem com seis fotos de participantes votando em uma urna de papelão, com o apoio da equipe." },
      { src: "assets/img/fotos/galeria/autodefensores-1.jpg", alt: "Cartazes do Programa de Autogestão e Autodefensoria com os candidatos a autodefensores da eleição de 2025 e as orientações para a votação." }
    ],
    fonte: "Galeria de fotos do site oficial da APAE de Estiva Gerbi"
  },
  {
    id: "aniversario-25-anos",
    titulo: "Aniversário de 25 anos da APAE",
    data: "2023-03-18",
    horario: "",
    local: { nome: "", endereco: "" },
    imagem: "assets/img/fotos/galeria/aniversario-4.jpg",
    imagemAlt: "Equipe e convidados reunidos em frente ao prédio da APAE durante a comemoração.",
    resumo: "Comemoração dos 25 anos da APAE de Estiva Gerbi.",
    descricao: [
      "É com imensa alegria e gratidão que no dia 18 de março comemoramos os 25 anos da APAE de Estiva Gerbi.",
      "Nossa instituição ao longo desses anos vem com muita dedicação e respeito atendendo centenas de pessoas com deficiência e auxiliando suas famílias na garantia de direitos, promovendo assim, a inclusão social e melhoria da qualidade de vida."
    ],
    galeria: [
      { src: "assets/img/fotos/galeria/aniversario-4.jpg", alt: "Equipe e convidados reunidos em frente ao prédio da APAE durante a comemoração." },
      { src: "assets/img/fotos/galeria/aniversario-3.jpg", alt: "Grupo de mulheres sorridentes posando juntas ao ar livre na festa de aniversário." },
      { src: "assets/img/fotos/galeria/aniversario-1.jpg", alt: "Dois jovens sorrindo para a foto no pátio da APAE." }
    ],
    fonte: "Galeria de fotos do site oficial da APAE de Estiva Gerbi"
  },
  {
    id: "treinamento-primeiros-socorros-2023",
    titulo: "Treinamento de primeiros socorros",
    data: "2023-01-20",
    horario: "",
    local: { nome: "", endereco: "" },
    imagem: "assets/img/fotos/galeria/palestra-1.jpg",
    imagemAlt: "Instrutor de uniforme vermelho demonstra massagem cardíaca em um boneco de treinamento, observado pela equipe.",
    resumo: "Treinamento de primeiros socorros com a equipe da APAE, pensando na segurança dos assistidos.",
    descricao: [
      "Hoje, pensando na maior segurança dos nossos assistidos e maior qualidade dos nossos trabalhos, foi realizado um treinamento de primeiros socorros com a equipe da APAE de Estiva Gerbi."
    ],
    galeria: [
      { src: "assets/img/fotos/galeria/palestra-1.jpg", alt: "Instrutor de uniforme vermelho demonstra massagem cardíaca em um boneco de treinamento, observado pela equipe." },
      { src: "assets/img/fotos/galeria/palestra-2.jpg", alt: "Instrutora mostra como socorrer um bebê usando um boneco, ao lado de um guarda municipal." }
    ],
    fonte: "Galeria de fotos do site oficial da APAE de Estiva Gerbi"
  },
  {
    id: "semana-nacional-pcd-2022",
    titulo: "Semana Nacional da Pessoa com Deficiência Intelectual e Múltipla 2022",
    data: "2022-08-23",
    horario: "",
    local: { nome: "", endereco: "" },
    imagem: "assets/img/fotos/galeria/semana-2.jpg",
    imagemAlt: "Grande grupo de assistidos, familiares e equipe posando em frente a uma carreta colorida decorada com personagens.",
    resumo: "Um dia de alegria e diversão com a visita da Carreta Branca de Neve.",
    descricao: [
      "Nossa terça feira foi de grande alegria e diversão, vivenciamos uma experiência fantástica oferecida pelos amigos da Carreta Branca de Neve, que de maneira esplêndida nos proporcionaram momentos memoráveis."
    ],
    galeria: [
      { src: "assets/img/fotos/galeria/semana-2.jpg", alt: "Grande grupo de assistidos, familiares e equipe posando em frente a uma carreta colorida decorada com personagens." },
      { src: "assets/img/fotos/galeria/semana-1.jpg", alt: "Montagem com fotos de participantes sorrindo durante a visita à carreta." }
    ],
    fonte: "Galeria de fotos do site oficial da APAE de Estiva Gerbi"
  },
  {
    id: "inauguracao-sala-integracao-sensorial",
    titulo: "Inauguração da Sala de Integração Sensorial",
    data: "2022-07-16",
    horario: "",
    local: { nome: "", endereco: "" },
    imagem: "assets/img/fotos/galeria/sala-4.jpg",
    imagemAlt: "Grupo de pessoas em frente às portas de madeira da nova sala, decoradas com desenhos, com uma fita vermelha de inauguração.",
    resumo: "A APAE inaugurou sua Sala de Integração Sensorial.",
    descricao: [
      "Inauguração da Sala de Integração Sensorial da APAE de Estiva Gerbi."
    ],
    galeria: [
      { src: "assets/img/fotos/galeria/sala-4.jpg", alt: "Grupo de pessoas em frente às portas de madeira da nova sala, decoradas com desenhos, com uma fita vermelha de inauguração." },
      { src: "assets/img/fotos/galeria/sala-3.jpg", alt: "Duas pessoas seguram a fita vermelha de inauguração presa a um colchonete vermelho." },
      { src: "assets/img/fotos/galeria/sala-1.jpg", alt: "Mulher e homem sorrindo em frente à porta da sala, decorada com um macaquinho desenhado." },
      { src: "assets/img/fotos/galeria/sala-2.jpg", alt: "Convidados conhecendo a sala pela porta aberta." }
    ],
    fonte: "Galeria de fotos do site oficial da APAE de Estiva Gerbi"
  },
  {
    id: "arraia-2022",
    titulo: "Arraiá 2022",
    data: "2022-06-15",
    horario: "",
    local: { nome: "", endereco: "" },
    imagem: "assets/img/fotos/galeria/arraia-2.jpg",
    imagemAlt: "Três pessoas com chapéus e roupas de festa junina sorrindo para a foto.",
    resumo: "Festa junina na APAE, com comidas típicas e apresentação dos cães da Guarda Municipal.",
    descricao: [
      "E hoje o arraiá foi na APAE, uma festa linda, cheia de alegria e delícias típicas, com a presença dos queridos amigos da Guarda Municipal, que realizaram uma apresentação com os cães e mais uma vez encantaram nossos assistidos."
    ],
    galeria: [
      { src: "assets/img/fotos/galeria/arraia-2.jpg", alt: "Três pessoas com chapéus e roupas de festa junina sorrindo para a foto." },
      { src: "assets/img/fotos/galeria/arraia-1.jpg", alt: "Pessoa com chapéu de palha sendo maquiada para a festa junina." }
    ],
    fonte: "Galeria de fotos do site oficial da APAE de Estiva Gerbi"
  },
  {
    id: "desfile-civico-2022",
    titulo: "Desfile Cívico",
    data: "2022-05-22",
    horario: "",
    local: { nome: "", endereco: "" },
    imagem: "assets/img/fotos/galeria/desfile-4.jpg",
    imagemAlt: "Três mulheres fantasiadas com roupas típicas de diferentes países, uma delas segurando um globo terrestre, durante o desfile.",
    resumo: "Participação da APAE no Desfile Cívico.",
    descricao: [
      "Participação da APAE de Estiva Gerbi no Desfile Cívico."
    ],
    galeria: [
      { src: "assets/img/fotos/galeria/desfile-4.jpg", alt: "Três mulheres fantasiadas com roupas típicas de diferentes países, uma delas segurando um globo terrestre, durante o desfile." },
      { src: "assets/img/fotos/galeria/desfile-1.jpg", alt: "Participantes fantasiados durante o desfile, com o público assistindo na calçada." },
      { src: "assets/img/fotos/galeria/desfile-3.jpg", alt: "Participantes com fantasias e asas brancas caminham na avenida." },
      { src: "assets/img/fotos/galeria/desfile-2.jpg", alt: "Participantes com pompons prateados sorrindo durante o desfile." }
    ],
    fonte: "Galeria de fotos do site oficial da APAE de Estiva Gerbi"
  },
  {
    id: "recreacao-2022",
    titulo: "Recreação",
    data: "2022-04-06",
    horario: "",
    local: { nome: "", endereco: "" },
    imagem: "assets/img/fotos/galeria/recreacao-2.jpg",
    imagemAlt: "Crianças, jovens e adultos brincando juntos em uma quadra de areia ao ar livre.",
    resumo: "Vivências de lazer e convivência que celebram a inclusão.",
    descricao: [
      "A sociedade se torna cada vez mais rica e completa quando abre os braços para inclusão e possibilita vivências únicas e memoráveis."
    ],
    galeria: [
      { src: "assets/img/fotos/galeria/recreacao-2.jpg", alt: "Crianças, jovens e adultos brincando juntos em uma quadra de areia ao ar livre." },
      { src: "assets/img/fotos/galeria/recreacao-1.jpg", alt: "Participante descendo de um brinquedo de madeira no parquinho, com a ajuda de uma monitora." }
    ],
    fonte: "Galeria de fotos do site oficial da APAE de Estiva Gerbi"
  },
  {
    id: "dia-mundial-autismo-2022",
    titulo: "2 de Abril – Dia Mundial da Conscientização do Autismo",
    data: "2022-04-02",
    horario: "",
    local: { nome: "", endereco: "" },
    imagem: "assets/img/fotos/galeria/autismo-1.jpg",
    imagemAlt: "Grupo de pessoas vestindo azul, com balões e cartazes, reunido em frente a um prédio durante a ação.",
    resumo: "Ação de conscientização sobre o autismo, com balões e cartazes azuis.",
    descricao: [
      "Dia Mundial da Conscientização do Autismo."
    ],
    galeria: [
      { src: "assets/img/fotos/galeria/autismo-1.jpg", alt: "Grupo de pessoas vestindo azul, com balões e cartazes, reunido em frente a um prédio durante a ação." },
      { src: "assets/img/fotos/galeria/autismo-4.jpg", alt: "Cartaz colorido com marcas de mãos e a frase “2 de abril, Dia Mundial da Conscientização do Autismo, por um mundo mais azul”." },
      { src: "assets/img/fotos/galeria/autismo-3.jpg", alt: "Participantes com balões azuis e uma cesta de lembrancinhas na praça." },
      { src: "assets/img/fotos/galeria/autismo-2.jpg", alt: "Grupo vestido de azul segurando cartazes na calçada em frente a um prédio." }
    ],
    fonte: "Galeria de fotos do site oficial da APAE de Estiva Gerbi"
  }
];
