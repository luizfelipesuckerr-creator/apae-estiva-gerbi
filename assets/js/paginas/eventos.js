/* PÁGINAS: LISTA DE EVENTOS e DETALHE DO EVENTO */
window.APAE = window.APAE || {};
APAE.paginas = APAE.paginas || {};

APAE.paginas.eventos = function (main) {
  var C = APAE.componentes;
  var ev = APAE.conteudo.eventos;
  var proximos = ev.proximos();
  var realizados = ev.realizados();
  var cancelados = ev.cancelados();

  var atalhos =
    '<nav class="atalhos-pagina" aria-label="Ir direto para"><div class="container"><span class="atalhos-pagina__rotulo">Ir direto para:</span><ul>' +
    '<li><a href="#proximos">Próximos eventos (' + proximos.length + ")</a></li>" +
    '<li><a href="#realizados">Eventos realizados (' + realizados.length + ")</a></li>" +
    (cancelados.length ? '<li><a href="#cancelados">Cancelados (' + cancelados.length + ")</a></li>" : "") +
    "</ul></div></nav>";

  var secaoProximos = C.secao({
    id: "titulo-proximos", ancora: "proximos", icone: "calendario",
    titulo: "Próximos eventos",
    descricao: "Do mais próximo para o mais distante.",
    conteudo: proximos.length
      ? C.grade(proximos, C.cardEvento)
      : C.vazio("No momento não há eventos agendados. Volte em breve!", { href: "contato.html", rotulo: "Fale com a APAE" })
  });

  var secaoRealizados = C.secao({
    id: "titulo-realizados", ancora: "realizados", classe: "secao--alternada", icone: "check",
    titulo: "Eventos realizados",
    descricao: "Do mais recente para o mais antigo. Obrigado a todos que participaram!",
    conteudo: realizados.length ? C.grade(realizados, C.cardEvento) : C.vazio("Ainda não há eventos realizados cadastrados.")
  });

  var secaoCancelados = cancelados.length
    ? C.secao({
        id: "titulo-cancelados", ancora: "cancelados", icone: "alerta",
        titulo: "Eventos cancelados",
        descricao: "Quando houver nova data, ela será divulgada aqui.",
        conteudo: C.grade(cancelados, C.cardEvento)
      })
    : "";

  main.innerHTML =
    C.cabecalhoPagina({
      titulo: "Eventos",
      icone: "calendario",
      trilha: [{ rotulo: "Eventos" }],
      descricao: "Confira a agenda da APAE de Estiva Gerbi. Para saber mais, toque em “Ver detalhes”."
    }) + atalhos + secaoProximos + secaoRealizados + secaoCancelados +
    C.secao({
      id: "titulo-ajuda-eventos", classe: "secao--compacta",
      titulo: "Ficou com alguma dúvida?",
      conteudo: '<div class="secao__acao">' + C.botaoFalarComApae("Olá! Gostaria de informações sobre os eventos da APAE.") + "</div>"
    });
};

APAE.paginas.evento = function (main) {
  var u = APAE.util;
  var ic = APAE.icone;
  var C = APAE.componentes;
  var e = APAE.conteudo.eventos.porId(u.parametro("id"));

  if (!e) {
    document.title = "Evento não encontrado | " + APAE.dados.site.nome;
    main.innerHTML = C.naoEncontrado("Evento não encontrado", { href: "eventos.html", rotulo: "Ver todos os eventos" });
    return;
  }

  document.title = e.titulo + " | Eventos | " + APAE.dados.site.nome;

  var local = u.esc(e.local.nome) + (e.local.nome && e.local.endereco ? "<br>" : "") + u.esc(e.local.endereco);
  var botaoMapa = e.local.endereco
    ? '<a class="botao botao--contorno botao--grande botao--bloco" href="' + u.esc(u.linkMapa(e.local.endereco)) + '" target="_blank" rel="noopener">' +
      ic("mapa") + '<span>Ver local no mapa<span class="sr-only"> (abre em nova aba)</span></span></a>'
    : "";

  var aviso = "";
  if (e.status === "cancelado") {
    aviso = '<div class="alerta alerta--erro" role="note">' + ic("alerta") + "<div><strong>Este evento foi cancelado.</strong>" +
      (e.motivoCancelamento ? "<p>" + u.esc(e.motivoCancelamento) + "</p>" : "") + "</div></div>";
  } else if (e.status === "realizado") {
    aviso = '<div class="alerta" role="note">' + ic("check") + "<div><strong>Este evento já aconteceu.</strong><p>Obrigado a todos que participaram!</p></div></div>";
  }

  /* Fotos do evento: cada uma pode ser aberta em tamanho grande */
  var fotos = (e.galeria || []).filter(function (f) { return f.src !== e.imagem; });
  var galeria = fotos.length
    ? "<h2>Fotos do evento</h2>" + C.galeriaFotos(fotos)
    : "";

  var outros = APAE.conteudo.eventos.proximos().filter(function (x) { return x.id !== e.id; }).slice(0, 3);

  main.innerHTML =
    C.cabecalhoPagina({
      titulo: e.titulo,
      trilha: [{ rotulo: "Eventos", href: "eventos.html" }, { rotulo: e.titulo }]
    }) +
    '<div class="container secao detalhe">' +
    '<a class="link-voltar" href="eventos.html">' + ic("setaEsquerda") + "<span>Voltar para todos os eventos</span></a>" +
    aviso +
    '<div class="detalhe__grade">' +
    '<div class="detalhe__principal">' +
    '<img class="detalhe__imagem" src="' + u.esc(e.imagem) + '" alt="' + u.esc(e.imagemAlt) + '" width="1200" height="750">' +
    "<h2>Sobre o evento</h2>" +
    '<div class="texto-corrido">' + e.descricao.map(function (p) { return "<p>" + u.esc(p) + "</p>"; }).join("") + "</div>" +
    (e.informacoes && e.informacoes.length
      ? "<h2>Informações importantes</h2><ul class=\"lista-check\">" +
        e.informacoes.map(function (i) { return "<li>" + ic("check") + "<span>" + u.esc(i) + "</span></li>"; }).join("") + "</ul>"
      : "") +
    galeria +
    (e.fonte ? '<p class="nota">' + ic("info") + "<span>Fonte do texto e das fotos: " + u.esc(e.fonte) + ".</span></p>" : "") +
    C.avisoExemplo(e) +
    "</div>" +
    '<aside class="detalhe__lateral" aria-label="Resumo do evento"><div class="caixa-info">' +
    "<p>" + C.etiquetaEvento(e.status) + "</p>" +
    '<ul class="info-lista info-lista--grande">' +
    "<li>" + ic("calendario") + "<span><strong>Data:</strong> " + u.esc(u.periodoEvento(e)) + "</span></li>" +
    (e.horario ? "<li>" + ic("relogio") + "<span><strong>Horário:</strong> " + u.esc(e.horario) + "</span></li>" : "") +
    (local ? "<li>" + ic("local") + "<span><strong>Local:</strong> " + local + "</span></li>" : "") +
    "</ul>" +
    '<div class="grupo-acoes grupo-acoes--coluna">' +
    botaoMapa +
    C.botaoFalarComApae("Olá! Vi no site o evento “" + e.titulo + "” e gostaria de mais informações.") +
    C.botaoCompartilhar() +
    "</div></div></aside>" +
    "</div></div>" +
    (outros.length
      ? C.secao({ id: "titulo-outros", classe: "secao--alternada", titulo: "Outros próximos eventos", conteudo: C.grade(outros, C.cardEvento) })
      : "");

  C.iniciarCompartilhar(e.titulo);
};
