/* PÁGINA INICIAL */
window.APAE = window.APAE || {};
APAE.paginas = APAE.paginas || {};

APAE.paginas.inicio = function (main) {
  var u = APAE.util;
  var ic = APAE.icone;
  var C = APAE.componentes;
  var site = APAE.conteudo.site();
  var inst = APAE.conteudo.instituicao();

  /* 1. Boas-vindas (texto ao lado da foto, nunca sobre ela) */
  var hero =
    '<section class="hero" aria-labelledby="titulo-inicio"><div class="container hero__grade">' +
    '<div class="hero__texto">' +
    '<p class="sobretitulo">Seja bem-vindo(a)!</p>' +
    '<h1 id="titulo-inicio">' + u.esc(site.nome) + "</h1>" +
    '<p class="hero__frase">' + u.esc(site.frase) + "</p>" +
    '<p class="hero__descricao">' + u.esc(site.apresentacao) + "</p>" +
    '<div class="grupo-acoes">' +
    '<a class="botao botao--primario botao--grande" href="sobre.html">' + ic("info") + "<span>Conheça a APAE</span></a>" +
    '<a class="botao botao--contorno botao--grande" href="eventos.html">' + ic("calendario") + "<span>Veja nossos eventos</span></a>" +
    "</div></div>" +
    '<div class="hero__imagem"><img src="' + u.esc(site.imagemPrincipal.src) + '" alt="' + u.esc(site.imagemPrincipal.alt) + '" width="1200" height="800" fetchpriority="high"></div>' +
    "</div></section>";

  /* 2. Atalhos grandes para as tarefas mais comuns */
  var atalhos = [
    { href: "eventos.html", icone: "calendario", titulo: "Ver eventos", texto: "Datas, horários e locais" },
    { href: "como-ajudar.html", icone: "coracao", titulo: "Quero ajudar", texto: "Doações, voluntariado e parcerias" },
    { href: "contato.html", icone: "telefone", titulo: "Falar com a APAE", texto: "WhatsApp, telefone e e-mail" },
    { href: "contato.html#localizacao", icone: "mapa", titulo: "Como chegar", texto: "Endereço e mapa" }
  ];
  var acessoRapido =
    '<section class="secao secao--compacta" aria-labelledby="titulo-acesso"><div class="container">' +
    '<h2 id="titulo-acesso" class="titulo-acesso">O que você deseja fazer?</h2>' +
    '<ul class="acesso-rapido">' +
    atalhos.map(function (a) {
      return '<li><a class="acesso-rapido__item" href="' + a.href + '">' +
        '<span class="acesso-rapido__icone">' + ic(a.icone) + "</span>" +
        '<span class="acesso-rapido__titulo">' + a.titulo + "</span>" +
        '<span class="acesso-rapido__texto">' + a.texto + "</span></a></li>";
    }).join("") +
    "</ul></div></section>";

  /* 3. Próximos eventos */
  var proximos = APAE.conteudo.eventos.proximos(3);
  var secaoEventos = C.secao({
    id: "titulo-eventos",
    sobretitulo: "Agenda",
    titulo: "Próximos eventos",
    descricao: "Participe! Os eventos aproximam a comunidade e ajudam a manter as atividades da APAE.",
    conteudo: proximos.length
      ? C.grade(proximos, C.cardEvento)
      : C.vazio("No momento não há eventos agendados. Volte em breve!", { href: "eventos.html", rotulo: "Ver eventos realizados" }),
    acao: '<a class="botao botao--primario botao--grande" href="eventos.html">' + ic("calendario") + "<span>Ver todos os eventos</span></a>"
  });

  /* 4. Campanhas em destaque */
  var ativas = APAE.conteudo.campanhas.ativas(3);
  var secaoCampanhas = C.secao({
    id: "titulo-campanhas",
    classe: "secao--alternada",
    sobretitulo: "Solidariedade",
    titulo: "Campanhas em destaque",
    descricao: "Conheça as campanhas em andamento e veja como você pode contribuir.",
    conteudo: ativas.length
      ? C.grade(ativas, C.cardCampanha)
      : C.vazio("No momento não há campanhas em andamento.", { href: "como-ajudar.html", rotulo: "Outras formas de ajudar" }),
    acao: '<a class="botao botao--primario botao--grande" href="campanhas.html">' + ic("megafone") + "<span>Ver todas as campanhas</span></a>"
  });

  /* 5. Conheça nosso trabalho */
  var atividades = inst.atividades.map(function (a) {
    return '<figure class="foto-atividade"><img src="' + u.esc(a.imagem) + '" alt="' + u.esc(a.alt) + '" loading="lazy" width="1200" height="800">' +
      "<figcaption><strong>" + u.esc(a.titulo) + "</strong><span>" + u.esc(a.descricao) + "</span>" +
      (a.link ? '<a class="foto-atividade__link" href="' + u.esc(a.link) + '">' + "<span>Ver fotos<span class=\"sr-only\">: " + u.esc(a.titulo) + "</span></span>" + ic("setaDireita") + "</a>" : "") +
      "</figcaption></figure>";
  });
  var secaoTrabalho = C.secao({
    id: "titulo-trabalho",
    sobretitulo: "Nosso dia a dia",
    titulo: "Conheça nosso trabalho",
    descricao: inst.apresentacao.paragrafos[0],
    conteudo: '<div class="grade grade--4">' + atividades.join("") + "</div>",
    acao: '<a class="botao botao--contorno botao--grande" href="sobre.html">' + ic("info") + "<span>Saiba mais sobre a APAE</span></a>"
  });

  /* 6. Patrocinadores */
  var destaques = APAE.conteudo.patrocinadores.destaques();
  var secaoPatrocinadores = C.secao({
    id: "titulo-patrocinadores",
    classe: "secao--alternada",
    sobretitulo: "Quem caminha com a gente",
    titulo: "Nossos patrocinadores",
    descricao: "Empresas e pessoas que acreditam no nosso trabalho. Muito obrigado!",
    conteudo: '<ul class="logos-parceiros">' + destaques.map(C.logoPatrocinador).join("") + "</ul>",
    acao:
      '<a class="botao botao--contorno botao--grande" href="patrocinadores.html">' + ic("medalha") + "<span>Ver todos os apoiadores</span></a>" +
      '<a class="botao botao--primario botao--grande" href="como-ajudar.html#patrocinio">' + ic("predio") + "<span>Quero ser patrocinador</span></a>"
  });

  main.innerHTML = hero + acessoRapido + secaoEventos + secaoCampanhas + secaoTrabalho + secaoPatrocinadores + C.chamadaAjuda();
};
