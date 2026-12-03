/* =====================================================================
   COMPONENTE: CABEÇALHO + MENU + BARRA DE ACESSIBILIDADE
   ===================================================================== */
window.APAE = window.APAE || {};
APAE.componentes = APAE.componentes || {};

(function () {
  var u = APAE.util;
  var ic = APAE.icone;
  var CHAVE_TAMANHO = "apae-tamanho-texto";
  var CHAVE_CONTRASTE = "apae-contraste";
  var TAMANHO_MIN = -1;
  var TAMANHO_MAX = 4;
  var ROTULOS_TAMANHO = { "-1": "pequeno", "0": "normal", "1": "médio", "2": "grande", "3": "muito grande", "4": "extra grande" };

  function itensMenu(paginaAtual) {
    return APAE.dados.site.menu
      .map(function (item) {
        var atual = item.id === paginaAtual;
        return (
          '<li class="menu__item">' +
          '<a class="menu__link" href="' + u.esc(item.href) + '"' + (atual ? ' aria-current="page"' : "") + ">" +
          ic(item.icone) + "<span>" + u.esc(item.rotulo) + "</span></a></li>"
        );
      })
      .join("");
  }

  function botaoContatoCabecalho() {
    var whats = u.linkWhatsApp("Olá! Vim pelo site da APAE e gostaria de mais informações.");
    if (whats) {
      return '<a class="botao botao--whatsapp" href="' + u.esc(whats) + '" target="_blank" rel="noopener">' +
        ic("whatsapp") + "<span>WhatsApp</span></a>";
    }
    return '<a class="botao botao--contorno" href="contato.html">' + ic("telefone") + "<span>Fale conosco</span></a>";
  }

  APAE.componentes.cabecalho = function (paginaAtual) {
    var site = APAE.dados.site;
    var aviso = site.modoDemonstracao
      ? '<div class="aviso-demonstracao" role="note"><div class="container">' + ic("info") +
        "<p><strong>Versão de demonstração</strong> — projeto acadêmico da equipe " + u.esc(site.equipe.nome) +
        ". Imagens marcadas como ilustrativas e conteúdos marcados como exemplo aguardam confirmação da APAE.</p></div></div>"
      : "";

    return (
      '<a class="pular-link" href="#conteudo">Pular para o conteúdo principal</a>' +
      '<div class="barra-acessibilidade" id="topo">' +
      '<div class="container barra-acessibilidade__interna">' +
      '<span class="barra-acessibilidade__titulo" id="rotulo-tamanho">Tamanho do texto:</span>' +
      '<div class="barra-acessibilidade__grupo" role="group" aria-labelledby="rotulo-tamanho">' +
      '<button type="button" class="botao-acess" data-acao="diminuir" aria-label="Diminuir o tamanho do texto">' +
      '<span aria-hidden="true">A−</span><span class="texto-opcional">Diminuir</span></button>' +
      '<button type="button" class="botao-acess" data-acao="normal" aria-label="Voltar ao tamanho normal do texto">' +
      '<span aria-hidden="true">A</span><span class="texto-opcional">Normal</span></button>' +
      '<button type="button" class="botao-acess" data-acao="aumentar" aria-label="Aumentar o tamanho do texto">' +
      '<span aria-hidden="true">A+</span><span class="texto-opcional">Aumentar</span></button>' +
      "</div>" +
      '<button type="button" class="botao-acess botao-acess--contraste" data-acao="contraste" aria-pressed="false">' +
      ic("contraste") + "<span>Alto contraste</span></button>" +
      '<p class="sr-only" aria-live="polite" id="anuncio-acessibilidade"></p>' +
      "</div></div>" +
      aviso +
      '<header class="cabecalho">' +
      '<div class="container cabecalho__topo">' +
      '<a class="marca" href="index.html" aria-label="' + u.esc(site.nome) + ' — ir para a página inicial">' +
      '<img class="marca__logo" src="assets/img/logo-apae-estiva-gerbi.jpg" alt="Logotipo da APAE de Estiva Gerbi" width="640" height="278">' +
      "</a>" +
      '<div class="cabecalho__acoes">' + botaoContatoCabecalho() +
      '<a class="botao botao--destaque" href="como-ajudar.html">' + ic("coracao") + "<span>Quero ajudar</span></a></div>" +
      '<button type="button" class="botao-menu" aria-expanded="false" aria-controls="menu-principal">' +
      '<span class="botao-menu__abrir">' + ic("menu") + "<span>Menu</span></span>" +
      '<span class="botao-menu__fechar">' + ic("fechar") + "<span>Fechar</span></span></button>" +
      "</div>" +
      '<nav class="navegacao" aria-label="Menu principal">' +
      '<div class="container"><ul class="menu" id="menu-principal">' + itensMenu(paginaAtual) + "</ul></div>" +
      "</nav>" +
      "</header>"
    );
  };

  /* ---------- Comportamentos do cabeçalho ---------- */
  function salvar(chave, valor) {
    try { localStorage.setItem(chave, valor); } catch (e) { /* ignora */ }
  }

  function tamanhoAtual() {
    return Number(document.documentElement.getAttribute("data-tamanho") || 0);
  }

  function anunciar(texto) {
    var el = document.getElementById("anuncio-acessibilidade");
    if (!el) return;
    el.textContent = "";
    window.setTimeout(function () { el.textContent = texto; }, 50);
  }

  function definirTamanho(nivel) {
    nivel = Math.max(TAMANHO_MIN, Math.min(TAMANHO_MAX, nivel));
    document.documentElement.setAttribute("data-tamanho", String(nivel));
    salvar(CHAVE_TAMANHO, String(nivel));
    atualizarBotoesTamanho(nivel);
    anunciar("Tamanho do texto: " + ROTULOS_TAMANHO[String(nivel)]);
  }

  function atualizarBotoesTamanho(nivel) {
    var menos = document.querySelector('[data-acao="diminuir"]');
    var mais = document.querySelector('[data-acao="aumentar"]');
    if (menos) menos.disabled = nivel <= TAMANHO_MIN;
    if (mais) mais.disabled = nivel >= TAMANHO_MAX;
  }

  function alternarContraste(botao) {
    var ativo = document.documentElement.classList.toggle("alto-contraste");
    botao.setAttribute("aria-pressed", ativo ? "true" : "false");
    salvar(CHAVE_CONTRASTE, ativo ? "alto" : "normal");
    anunciar(ativo ? "Alto contraste ativado" : "Alto contraste desativado");
  }

  APAE.componentes.iniciarCabecalho = function () {
    /* Controles de acessibilidade */
    document.querySelectorAll(".barra-acessibilidade [data-acao]").forEach(function (botao) {
      botao.addEventListener("click", function () {
        var acao = botao.getAttribute("data-acao");
        if (acao === "aumentar") definirTamanho(tamanhoAtual() + 1);
        if (acao === "diminuir") definirTamanho(tamanhoAtual() - 1);
        if (acao === "normal") definirTamanho(0);
        if (acao === "contraste") alternarContraste(botao);
      });
    });
    atualizarBotoesTamanho(tamanhoAtual());
    var contraste = document.querySelector('[data-acao="contraste"]');
    if (contraste && document.documentElement.classList.contains("alto-contraste")) {
      contraste.setAttribute("aria-pressed", "true");
    }

    /* Menu do celular */
    var botaoMenu = document.querySelector(".botao-menu");
    var cabecalho = document.querySelector(".cabecalho");
    if (!botaoMenu || !cabecalho) return;

    function fecharMenu(devolverFoco) {
      cabecalho.classList.remove("menu-aberto");
      botaoMenu.setAttribute("aria-expanded", "false");
      if (devolverFoco) botaoMenu.focus();
    }

    botaoMenu.addEventListener("click", function () {
      var abrir = botaoMenu.getAttribute("aria-expanded") !== "true";
      cabecalho.classList.toggle("menu-aberto", abrir);
      botaoMenu.setAttribute("aria-expanded", abrir ? "true" : "false");
      if (abrir) {
        var primeiro = cabecalho.querySelector(".menu__link");
        if (primeiro) primeiro.focus();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && cabecalho.classList.contains("menu-aberto")) fecharMenu(true);
    });
  };
})();
