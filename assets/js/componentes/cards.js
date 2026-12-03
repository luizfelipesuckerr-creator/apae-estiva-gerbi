/* =====================================================================
   COMPONENTES: CARDS (eventos, campanhas, notícias, patrocinadores)
   Cada função recebe um item de dados e devolve o HTML do card.
   ===================================================================== */
window.APAE = window.APAE || {};
APAE.componentes = APAE.componentes || {};

(function () {
  var u = APAE.util;
  var ic = APAE.icone;

  var STATUS_EVENTO = {
    proximo: { rotulo: "Próximo evento", classe: "etiqueta--azul" },
    hoje: { rotulo: "Acontecendo hoje", classe: "etiqueta--amarela" },
    realizado: { rotulo: "Evento realizado", classe: "etiqueta--cinza" },
    cancelado: { rotulo: "Evento cancelado", classe: "etiqueta--vermelha" }
  };

  var STATUS_CAMPANHA = {
    ativa: { rotulo: "Em andamento", classe: "etiqueta--verde" },
    "em-breve": { rotulo: "Em breve", classe: "etiqueta--azul" },
    encerrada: { rotulo: "Encerrada", classe: "etiqueta--cinza" },
    cancelada: { rotulo: "Cancelada", classe: "etiqueta--vermelha" }
  };

  function etiqueta(info) {
    return '<span class="etiqueta ' + info.classe + '">' + u.esc(info.rotulo) + "</span>";
  }

  function imagem(src, alt) {
    return '<img src="' + u.esc(src) + '" alt="' + u.esc(alt) + '" loading="lazy" width="1200" height="750">';
  }

  /* Linha de informação com ícone + rótulo escrito (nunca só o ícone) */
  function info(icone, rotulo, valor) {
    if (!valor) return "";
    return "<li>" + ic(icone) + "<span><strong>" + rotulo + ":</strong> " + u.esc(valor) + "</span></li>";
  }

  /* ---------------- Evento ---------------- */
  APAE.componentes.etiquetaEvento = function (status) {
    return etiqueta(STATUS_EVENTO[status]);
  };

  APAE.componentes.cardEvento = function (e) {
    var dm = u.diaMes(e.data);
    var cancelado = e.status === "cancelado";
    return (
      '<article class="card card-evento' + (cancelado ? " card--cancelado" : "") + '">' +
      '<div class="card__midia">' + imagem(e.imagem, e.imagemAlt) +
      '<div class="selo-data" aria-hidden="true"><span class="selo-data__dia">' + dm.dia + '</span><span class="selo-data__mes">' + dm.mes + "</span></div>" +
      "</div>" +
      '<div class="card__corpo">' +
      "<p>" + etiqueta(STATUS_EVENTO[e.status]) + "</p>" +
      '<h3 class="card__titulo">' + u.esc(e.titulo) + "</h3>" +
      '<ul class="info-lista">' +
      info("calendario", "Data", u.periodoEvento(e)) +
      info("relogio", "Horário", e.horario) +
      info("local", "Local", e.local.nome) +
      "</ul>" +
      (cancelado && e.motivoCancelamento ? '<p class="card__alerta">' + ic("alerta") + "<span>" + u.esc(e.motivoCancelamento) + "</span></p>" : "") +
      '<p class="card__resumo">' + u.esc(e.resumo) + "</p>" +
      '<a class="botao botao--primario botao--bloco card__acao" href="evento.html?id=' + encodeURIComponent(e.id) + '">' +
      "<span>Ver detalhes<span class=\"sr-only\"> do evento " + u.esc(e.titulo) + "</span></span>" + ic("setaDireita") + "</a>" +
      "</div></article>"
    );
  };

  /* ---------------- Campanha ---------------- */
  APAE.componentes.etiquetaCampanha = function (status) {
    return etiqueta(STATUS_CAMPANHA[status]);
  };

  function valorMeta(c, valor) {
    return c.tipoMeta === "dinheiro" ? u.formatarMoeda(valor) : u.formatarNumero(valor) + " " + u.esc(c.unidade || "itens");
  }

  /* Barra de progresso: só aparece com autorização da APAE */
  APAE.componentes.progressoCampanha = function (c) {
    if (!c.progressoAutorizado) {
      return '<div class="progresso progresso--sem-dados">' +
        (c.meta ? "<p><strong>Meta:</strong> " + valorMeta(c, c.meta) + "</p>" : "") +
        "<p>" + ic("info") + "<span>O andamento desta campanha será divulgado pela APAE.</span></p></div>";
    }
    var pct = u.porcentagem(c.arrecadado, c.meta);
    var largura = Math.min(pct, 100);
    var arrecadadoTexto = c.tipoMeta === "dinheiro"
      ? u.formatarMoeda(c.arrecadado) + " arrecadados de " + u.formatarMoeda(c.meta)
      : u.formatarNumero(c.arrecadado) + " de " + u.formatarNumero(c.meta) + " " + u.esc(c.unidade || "itens");
    return (
      '<div class="progresso">' +
      '<p class="progresso__texto"><strong>' + arrecadadoTexto + "</strong></p>" +
      '<div class="progresso__barra" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + largura +
      '" aria-label="Progresso da campanha ' + u.esc(c.titulo) + '"><span style="width:' + largura + '%"></span></div>' +
      '<p class="progresso__porcentagem">' + (pct >= 100 ? ic("check") + "<span>Meta alcançada! (" + pct + "%)</span>" : "<span>" + pct + "% da meta</span>") + "</p>" +
      "</div>"
    );
  };

  APAE.componentes.cardCampanha = function (c) {
    var ativa = c.status === "ativa";
    return (
      '<article class="card card-campanha">' +
      '<div class="card__midia">' + imagem(c.imagem, c.imagemAlt) + "</div>" +
      '<div class="card__corpo">' +
      "<p>" + etiqueta(STATUS_CAMPANHA[c.status]) + "</p>" +
      '<h3 class="card__titulo">' + u.esc(c.titulo) + "</h3>" +
      '<p class="card__objetivo">' + ic("alvo") + "<span><strong>Objetivo:</strong> " + u.esc(c.objetivo) + "</span></p>" +
      '<p class="card__resumo">' + u.esc(c.resumo) + "</p>" +
      APAE.componentes.progressoCampanha(c) +
      '<a class="botao ' + (ativa ? "botao--destaque" : "botao--contorno") + ' botao--bloco card__acao" href="campanha.html?id=' + encodeURIComponent(c.id) + '">' +
      "<span>" + (ativa ? "Saiba como contribuir" : "Ver detalhes") + '<span class="sr-only"> da campanha ' + u.esc(c.titulo) + "</span></span>" +
      ic("setaDireita") + "</a>" +
      "</div></article>"
    );
  };

  /* ---------------- Notícia ---------------- */
  APAE.componentes.cardNoticia = function (n) {
    return (
      '<article class="card card-noticia">' +
      '<div class="card__midia">' + imagem(n.imagem, n.imagemAlt) + "</div>" +
      '<div class="card__corpo">' +
      '<p class="card__meta"><span class="etiqueta etiqueta--azul-claro">' + u.esc(n.categoria) + "</span>" +
      '<time datetime="' + u.esc(n.data) + '">' + ic("calendario") + "<span>" + u.dataLonga(n.data) + "</span></time></p>" +
      '<h3 class="card__titulo">' + u.esc(n.titulo) + "</h3>" +
      '<p class="card__resumo">' + u.esc(n.resumo) + "</p>" +
      '<a class="botao botao--contorno botao--bloco card__acao" href="noticia.html?id=' + encodeURIComponent(n.id) + '">' +
      "<span>Ler notícia completa<span class=\"sr-only\">: " + u.esc(n.titulo) + "</span></span>" + ic("setaDireita") + "</a>" +
      "</div></article>"
    );
  };

  /* ---------------- Patrocinador ---------------- */
  function linkExterno(href, icone, rotulo, nome) {
    return '<a class="link-externo" href="' + u.esc(href) + '" target="_blank" rel="noopener">' + ic(icone) +
      "<span>" + rotulo + '<span class="sr-only"> de ' + u.esc(nome) + " (abre em nova aba)</span></span></a>";
  }

  APAE.componentes.cardPatrocinador = function (p) {
    var links = "";
    if (p.site) links += linkExterno(p.site, "externo", "Visitar site", p.nome);
    if (p.instagram) links += linkExterno(p.instagram, "instagram", "Instagram", p.nome);
    return (
      '<article class="card card-patrocinador">' +
      '<div class="card-patrocinador__logo"><img src="' + u.esc(p.logo) + '" alt="Logotipo de ' + u.esc(p.nome) + '" loading="lazy" width="400" height="200"></div>' +
      '<div class="card__corpo">' +
      '<h3 class="card__titulo">' + u.esc(p.nome) + "</h3>" +
      '<p class="card__resumo">' + u.esc(p.descricao) + "</p>" +
      (links ? '<div class="card-patrocinador__links">' + links + "</div>" : "") +
      "</div></article>"
    );
  };

  /* Versão compacta (somente logotipo e nome) usada na página inicial */
  APAE.componentes.logoPatrocinador = function (p) {
    return (
      '<li class="logo-parceiro"><img src="' + u.esc(p.logo) + '" alt="" loading="lazy" width="400" height="200">' +
      '<span class="logo-parceiro__nome">' + u.esc(p.nome) + "</span></li>"
    );
  };
})();
