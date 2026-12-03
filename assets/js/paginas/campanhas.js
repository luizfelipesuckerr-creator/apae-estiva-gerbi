/* PÁGINAS: LISTA DE CAMPANHAS e DETALHE DA CAMPANHA */
window.APAE = window.APAE || {};
APAE.paginas = APAE.paginas || {};

APAE.paginas.campanhas = function (main) {
  var ic = APAE.icone;
  var C = APAE.componentes;
  var cp = APAE.conteudo.campanhas;
  var ativas = cp.ativas();
  var emBreve = cp.emBreve();
  var encerradas = cp.encerradas();

  var transparencia =
    '<div class="container"><div class="alerta alerta--info revelar" role="note">' + ic("escudo") +
    "<div><strong>Transparência e privacidade</strong>" +
    "<p>Metas e resultados só aparecem quando autorizados pela APAE. Não divulgamos nomes de doadores, valores individuais nem dados financeiros internos.</p></div></div></div>";

  main.innerHTML =
    C.cabecalhoPagina({
      titulo: "Campanhas",
      icone: "megafone",
      trilha: [{ rotulo: "Campanhas" }],
      descricao: "Ações de arrecadação da APAE. Escolha uma campanha e veja como contribuir."
    }) +
    '<div class="espaco-topo">' + transparencia + "</div>" +
    C.secao({
      id: "titulo-ativas", icone: "coracao",
      titulo: "Campanhas em andamento",
      conteudo: ativas.length
        ? C.grade(ativas, C.cardCampanha)
        : C.vazio("No momento não há campanhas em andamento.", { href: "como-ajudar.html", rotulo: "Outras formas de ajudar" })
    }) +
    (emBreve.length
      ? C.secao({ id: "titulo-em-breve", icone: "calendario", titulo: "Em breve", conteudo: C.grade(emBreve, C.cardCampanha) })
      : "") +
    (encerradas.length
      ? C.secao({
          id: "titulo-encerradas", classe: "secao--alternada", icone: "check",
          titulo: "Campanhas encerradas",
          descricao: "Obrigado a todos que participaram!",
          conteudo: C.grade(encerradas, C.cardCampanha)
        })
      : "") +
    C.chamadaAjuda();
};

APAE.paginas.campanha = function (main) {
  var u = APAE.util;
  var ic = APAE.icone;
  var C = APAE.componentes;
  var c = APAE.conteudo.campanhas.porId(u.parametro("id"));

  if (!c) {
    document.title = "Campanha não encontrada | " + APAE.dados.site.nome;
    main.innerHTML = C.naoEncontrado("Campanha não encontrada", { href: "campanhas.html", rotulo: "Ver todas as campanhas" });
    return;
  }

  document.title = c.titulo + " | Campanhas | " + APAE.dados.site.nome;
  var ativa = c.status === "ativa";
  var periodo = c.dataInicio && c.dataFim ? "De " + u.dataLonga(c.dataInicio) + " a " + u.dataLonga(c.dataFim) : "";

  var passos = '<ol class="passos">' + c.comoContribuir.map(function (p, i) {
    return '<li><span class="passos__numero" aria-hidden="true">' + (i + 1) + "</span><span>" + u.esc(p) + "</span></li>";
  }).join("") + "</ol>";

  var aviso = ativa ? "" :
    '<div class="alerta" role="note">' + ic("info") + "<div><strong>" +
    (c.status === "em-breve" ? "Esta campanha ainda vai começar." : "Esta campanha foi encerrada.") +
    "</strong><p>" + (c.status === "em-breve" ? "Acompanhe o site para saber quando começar." : "Obrigado a todos que participaram! Veja as campanhas em andamento.") + "</p></div></div>";

  main.innerHTML =
    C.cabecalhoPagina({
      titulo: c.titulo,
      trilha: [{ rotulo: "Campanhas", href: "campanhas.html" }, { rotulo: c.titulo }]
    }) +
    '<div class="container secao detalhe">' +
    '<a class="link-voltar" href="campanhas.html">' + ic("setaEsquerda") + "<span>Voltar para todas as campanhas</span></a>" +
    aviso +
    '<div class="detalhe__grade">' +
    '<div class="detalhe__principal">' +
    '<img class="detalhe__imagem" src="' + u.esc(c.imagem) + '" alt="' + u.esc(c.imagemAlt) + '" width="1200" height="750">' +
    "<h2>Objetivo</h2><p class=\"texto-destaque\">" + u.esc(c.objetivo) + "</p>" +
    "<h2>Sobre a campanha</h2>" +
    '<div class="texto-corrido">' + c.descricao.map(function (p) { return "<p>" + u.esc(p) + "</p>"; }).join("") + "</div>" +
    '<h2 id="como-contribuir">' + (ativa ? "Como contribuir" : "Orientações") + "</h2>" + passos +
    C.avisoExemplo(c) +
    "</div>" +
    '<aside class="detalhe__lateral" aria-label="Resumo da campanha"><div class="caixa-info">' +
    "<p>" + C.etiquetaCampanha(c.status) + "</p>" +
    (periodo ? '<ul class="info-lista info-lista--grande"><li>' + ic("calendario") + "<span><strong>Período:</strong> " + u.esc(periodo) + "</span></li></ul>" : "") +
    "<h2 class=\"caixa-info__titulo\">Andamento</h2>" +
    C.progressoCampanha(c) +
    '<div class="grupo-acoes grupo-acoes--coluna">' +
    (ativa ? C.botaoFalarComApae("Olá! Quero ajudar na campanha “" + c.titulo + "”. Como posso contribuir?", "Quero ajudar nesta campanha") : "") +
    '<a class="botao botao--contorno botao--grande" href="como-ajudar.html">' + ic("coracao") + "<span>Outras formas de ajudar</span></a>" +
    C.botaoCompartilhar() +
    "</div></div></aside>" +
    "</div></div>";

  C.iniciarCompartilhar(c.titulo);
};
