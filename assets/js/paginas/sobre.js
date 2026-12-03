/* PÁGINA: SOBRE A APAE */
window.APAE = window.APAE || {};
APAE.paginas = APAE.paginas || {};

APAE.paginas.sobre = function (main) {
  var u = APAE.util;
  var ic = APAE.icone;
  var C = APAE.componentes;
  var site = APAE.conteudo.site();
  var inst = APAE.conteudo.instituicao();

  function paragrafos(lista) {
    return lista.map(function (p) { return "<p>" + u.esc(p) + "</p>"; }).join("");
  }

  function blocoTexto(bloco, avisoPendente) {
    return bloco.pendente || !bloco.paragrafos.length ? C.pendente(avisoPendente) : '<div class="texto-corrido">' + paragrafos(bloco.paragrafos) + "</div>" + C.avisoExemplo(bloco);
  }

  function cartaoPilar(icone, titulo, bloco, tipo) {
    var corpo;
    if (bloco.pendente) {
      corpo = '<p class="pilar__pendente">' + ic("info") + "<span>Aguardando o texto oficial da APAE.</span></p>";
    } else if (tipo === "lista") {
      corpo = '<ul class="lista-check">' + bloco.itens.map(function (i) { return "<li>" + ic("check") + "<span>" + u.esc(i) + "</span></li>"; }).join("") + "</ul>";
    } else {
      corpo = "<p>" + u.esc(bloco.texto) + "</p>";
    }
    return '<article class="pilar"><span class="pilar__icone">' + ic(icone) + "</span><h3>" + titulo + "</h3>" + corpo + "</article>";
  }

  var apresentacao =
    '<section class="secao" aria-labelledby="titulo-apresentacao"><div class="container duas-colunas">' +
    '<div><div class="secao__cabecalho secao__cabecalho--esquerda"><p class="sobretitulo">Quem somos</p>' +
    '<h2 id="titulo-apresentacao">Apresentação</h2></div>' +
    blocoTexto(inst.apresentacao) +
    '<aside class="destaque-info revelar" aria-labelledby="titulo-movimento"><h3 id="titulo-movimento">' + ic("estrela") + "<span>O Movimento Apaeano</span></h3>" +
    paragrafos(inst.movimento.paragrafos) + "</aside></div>" +
    '<div class="imagem-arredondada revelar"><img src="' + u.esc(site.imagemPrincipal.src) + '" alt="' + u.esc(site.imagemPrincipal.alt) + '" width="1200" height="800" loading="lazy"></div>' +
    "</div></section>";

  var historia = C.secao({
    id: "titulo-historia",
    classe: "secao--alternada",
    icone: "livro",
    titulo: "Nossa história",
    conteudo: blocoTexto(inst.historia, "A história da APAE de Estiva Gerbi (fundação, pessoas que fizeram parte e principais conquistas) será publicada aqui após o envio do material oficial pela instituição.")
  });

  var pilares = C.secao({
    id: "titulo-pilares",
    titulo: "Missão, visão e valores",
    descricao: "Os princípios que orientam o trabalho da APAE de Estiva Gerbi.",
    conteudo: '<div class="grade grade--3">' +
      cartaoPilar("bandeira", "Missão", inst.missao) +
      cartaoPilar("olho", "Visão", inst.visao) +
      cartaoPilar("coracao", "Valores", inst.valores, "lista") +
      "</div>" + C.avisoExemplo(inst.missao.exemplo || inst.visao.exemplo || inst.valores.exemplo ? { exemplo: true } : null)
  });

  var objetivos = C.secao({
    id: "titulo-objetivos",
    classe: "secao--alternada",
    icone: "alvo",
    titulo: "Nossos objetivos",
    conteudo: inst.objetivos.pendente
      ? C.pendente("Os objetivos institucionais serão publicados conforme o estatuto e os materiais oficiais da APAE.")
      : '<ul class="lista-check lista-check--grande">' + inst.objetivos.itens.map(function (i) { return "<li>" + ic("check") + "<span>" + u.esc(i) + "</span></li>"; }).join("") + "</ul>" + C.avisoExemplo(inst.objetivos)
  });

  var atividades = inst.atividades.map(function (a) {
    return '<figure class="foto-atividade"><img src="' + u.esc(a.imagem) + '" alt="' + u.esc(a.alt) + '" loading="lazy" width="1200" height="800">' +
      "<figcaption><strong>" + u.esc(a.titulo) + "</strong><span>" + u.esc(a.descricao) + "</span></figcaption></figure>";
  });

  var atuacao = C.secao({
    id: "titulo-atuacao",
    icone: "pessoas",
    titulo: "Atuação na comunidade",
    conteudo: blocoTexto(inst.atuacao, "A descrição dos serviços e projetos realizados em Estiva Gerbi será publicada após confirmação da APAE.") +
      '<h3 class="subtitulo">Fotos das atividades</h3>' +
      '<div class="grade grade--4">' + atividades.join("") + "</div>",
    acao: '<a class="botao botao--primario botao--grande" href="eventos.html">' + ic("calendario") + "<span>Veja nossos eventos</span></a>" +
      '<a class="botao botao--contorno botao--grande" href="noticias.html">' + ic("jornal") + "<span>Leia as notícias</span></a>"
  });

  var dir = inst.diretoria;
  var diretoria = dir && dir.membros && dir.membros.length
    ? C.secao({
        id: "titulo-diretoria",
        classe: "secao--alternada",
        icone: "pessoas",
        titulo: "Diretoria executiva",
        conteudo: (dir.foto
            ? '<figure class="foto-diretoria"><img src="' + u.esc(dir.foto.src) + '" alt="' + u.esc(dir.foto.alt) + '" loading="lazy" width="1200" height="1200">' +
              "<figcaption>" + u.esc(dir.foto.legenda) +
              (dir.foto.link ? ' <a href="' + u.esc(dir.foto.link) + '">Ver todas as fotos</a>' : "") + "</figcaption></figure>"
            : "") +
          '<ul class="lista-diretoria">' + dir.membros.map(function (m) {
          return '<li><span class="lista-diretoria__cargo">' + u.esc(m.cargo) + '</span><span class="lista-diretoria__nome">' + u.esc(m.nome) + "</span></li>";
        }).join("") + "</ul>" +
          '<p class="nota">' + ic("info") + "<span>Fonte: " + u.esc(dir.fonte) + ".</span></p>"
      })
    : "";

  main.innerHTML =
    C.cabecalhoPagina({
      titulo: "Sobre a APAE",
      icone: "info",
      trilha: [{ rotulo: "Sobre a APAE" }],
      descricao: "Conheça quem somos, o que fazemos e os princípios que guiam o nosso trabalho."
    }) + apresentacao + historia + pilares + objetivos + atuacao + diretoria + C.chamadaAjuda();
};
