/* PÁGINA: PATROCINADORES E PARCEIROS */
window.APAE = window.APAE || {};
APAE.paginas = APAE.paginas || {};

APAE.paginas.patrocinadores = function (main) {
  var ic = APAE.icone;
  var C = APAE.componentes;
  var p = APAE.conteudo.patrocinadores;

  var motivos = [
    { icone: "coracao", titulo: "Continuidade", texto: "O apoio de empresas e pessoas ajuda a manter as atividades da APAE ao longo do ano." },
    { icone: "pessoas", titulo: "Mais inclusão", texto: "Cada parceria fortalece a inclusão das pessoas com deficiência na nossa cidade." },
    { icone: "estrela", titulo: "Compromisso social", texto: "Apoiar a APAE é mostrar que sua empresa se importa com a comunidade." }
  ];

  var importancia = C.secao({
    id: "titulo-importancia",
    titulo: "Por que as parcerias são tão importantes?",
    conteudo: '<div class="grade grade--3">' + motivos.map(function (m) {
      return '<article class="pilar"><span class="pilar__icone">' + ic(m.icone) + "</span><h3>" + m.titulo + "</h3><p>" + m.texto + "</p></article>";
    }).join("") + "</div>"
  });

  var grupos = [
    { tipo: "patrocinador", titulo: "Patrocinadores", icone: "medalha" },
    { tipo: "parceiro", titulo: "Parceiros", icone: "predio" },
    { tipo: "apoiador", titulo: "Apoiadores", icone: "coracao" }
  ];

  var listas = grupos.map(function (g, i) {
    var itens = p.porTipo(g.tipo);
    if (!itens.length) return "";
    return C.secao({
      id: "titulo-" + g.tipo,
      classe: i % 2 === 0 ? "secao--alternada" : "",
      icone: g.icone,
      titulo: g.titulo,
      conteudo: C.grade(itens, C.cardPatrocinador, "grade--patrocinadores")
    });
  }).join("");

  var convite =
    '<section class="chamada" aria-labelledby="titulo-convite"><div class="container chamada__interna">' +
    '<div><h2 id="titulo-convite">Sua empresa também pode apoiar</h2>' +
    "<p>Seja patrocinador ou parceiro da APAE de Estiva Gerbi e faça parte desta corrente do bem.</p></div>" +
    '<div class="grupo-acoes">' +
    '<a class="botao botao--destaque botao--grande" href="como-ajudar.html#patrocinio">' + ic("predio") + "<span>Quero ser patrocinador</span></a>" +
    '<a class="botao botao--claro botao--grande" href="contato.html">' + ic("telefone") + "<span>Fale conosco</span></a>" +
    "</div></div></section>";

  main.innerHTML =
    C.cabecalhoPagina({
      titulo: "Patrocinadores e parceiros",
      icone: "medalha",
      trilha: [{ rotulo: "Patrocinadores" }],
      descricao: "Empresas, organizações e pessoas que caminham ao lado da APAE. Muito obrigado!"
    }) + importancia + listas + convite;
};
