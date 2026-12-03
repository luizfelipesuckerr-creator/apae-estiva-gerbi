/* PÁGINAS: MURAL DE NOTÍCIAS e NOTÍCIA COMPLETA */
window.APAE = window.APAE || {};
APAE.paginas = APAE.paginas || {};

APAE.paginas.noticias = function (main) {
  var C = APAE.componentes;
  var lista = APAE.conteudo.noticias.recentes();

  main.innerHTML =
    C.cabecalhoPagina({
      titulo: "Notícias e novidades",
      icone: "jornal",
      trilha: [{ rotulo: "Notícias" }],
      descricao: "Acompanhe as atividades, conquistas, campanhas e ações da APAE de Estiva Gerbi."
    }) +
    C.secao({
      id: "titulo-mural",
      titulo: "Mural de notícias",
      descricao: "Da mais recente para a mais antiga.",
      conteudo: lista.length ? C.grade(lista, C.cardNoticia) : C.vazio("Ainda não há notícias publicadas.")
    });
};

APAE.paginas.noticia = function (main) {
  var u = APAE.util;
  var ic = APAE.icone;
  var C = APAE.componentes;
  var n = APAE.conteudo.noticias.porId(u.parametro("id"));

  if (!n) {
    document.title = "Notícia não encontrada | " + APAE.dados.site.nome;
    main.innerHTML = C.naoEncontrado("Notícia não encontrada", { href: "noticias.html", rotulo: "Ver todas as notícias" });
    return;
  }

  document.title = n.titulo + " | Notícias | " + APAE.dados.site.nome;
  var outras = APAE.conteudo.noticias.recentes().filter(function (x) { return x.id !== n.id; }).slice(0, 3);

  main.innerHTML =
    C.cabecalhoPagina({
      titulo: n.titulo,
      trilha: [{ rotulo: "Notícias", href: "noticias.html" }, { rotulo: n.titulo }]
    }) +
    '<div class="container secao"><article class="artigo">' +
    '<a class="link-voltar" href="noticias.html">' + ic("setaEsquerda") + "<span>Voltar para todas as notícias</span></a>" +
    '<p class="card__meta"><span class="etiqueta etiqueta--azul-claro">' + u.esc(n.categoria) + "</span>" +
    '<time datetime="' + u.esc(n.data) + '">' + ic("calendario") + "<span>Publicada em " + u.dataLonga(n.data) + "</span></time></p>" +
    '<img class="detalhe__imagem" src="' + u.esc(n.imagem) + '" alt="' + u.esc(n.imagemAlt) + '" width="1200" height="750">' +
    '<p class="texto-destaque">' + u.esc(n.resumo) + "</p>" +
    '<div class="texto-corrido">' + n.conteudo.map(function (p) { return "<p>" + u.esc(p) + "</p>"; }).join("") + "</div>" +
    (n.fonte ? '<p class="nota">' + ic("info") + "<span>Fonte: " + u.esc(n.fonte) + "</span></p>" : "") +
    C.avisoExemplo(n) +
    '<div class="grupo-acoes">' + C.botaoCompartilhar() + "</div>" +
    "</article></div>" +
    (outras.length
      ? C.secao({ id: "titulo-outras", classe: "secao--alternada", titulo: "Outras notícias", conteudo: C.grade(outras, C.cardNoticia) })
      : "");

  C.iniciarCompartilhar(n.titulo);
};
