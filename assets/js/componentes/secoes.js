/* =====================================================================
   COMPONENTES: SEÇÕES REUTILIZÁVEIS
   (cabeçalho das páginas internas, avisos, botões de contato, etc.)
   ===================================================================== */
window.APAE = window.APAE || {};
APAE.componentes = APAE.componentes || {};

(function () {
  var u = APAE.util;
  var ic = APAE.icone;

  /* Seção padrão: título (h2), descrição opcional, conteúdo e botão final */
  APAE.componentes.secao = function (o) {
    return (
      '<section class="secao' + (o.classe ? " " + o.classe : "") + '"' + (o.ancora ? ' id="' + o.ancora + '"' : "") +
      ' aria-labelledby="' + o.id + '"><div class="container">' +
      '<div class="secao__cabecalho">' +
      (o.sobretitulo ? '<p class="sobretitulo">' + u.esc(o.sobretitulo) + "</p>" : "") +
      '<h2 id="' + o.id + '">' + (o.icone ? ic(o.icone, "icone--titulo") : "") + "<span>" + u.esc(o.titulo) + "</span></h2>" +
      (o.descricao ? '<p class="secao__descricao">' + u.esc(o.descricao) + "</p>" : "") +
      "</div>" +
      o.conteudo +
      (o.acao ? '<div class="secao__acao">' + o.acao + "</div>" : "") +
      "</div></section>"
    );
  };

  /* Grade de cards */
  APAE.componentes.grade = function (itens, renderizar, classe) {
    return '<div class="grade' + (classe ? " " + classe : "") + '">' + itens.map(renderizar).join("") + "</div>";
  };

  /* Faixa final de chamada para ação */
  APAE.componentes.chamadaAjuda = function () {
    return (
      '<section class="chamada" aria-labelledby="titulo-chamada"><div class="container chamada__interna">' +
      '<div><h2 id="titulo-chamada">Faça parte desta história</h2>' +
      "<p>Com a sua ajuda, a APAE continua acolhendo e transformando vidas em Estiva Gerbi.</p></div>" +
      '<div class="grupo-acoes">' +
      '<a class="botao botao--destaque botao--grande" href="como-ajudar.html">' + ic("coracao") + "<span>Quero ajudar</span></a>" +
      '<a class="botao botao--claro botao--grande" href="contato.html">' + ic("telefone") + "<span>Fale conosco</span></a>" +
      "</div></div></section>"
    );
  };

  /* Faixa de título das páginas internas, com "Você está em" (migalhas) */
  APAE.componentes.cabecalhoPagina = function (opcoes) {
    var trilha = [{ rotulo: "Início", href: "index.html" }].concat(opcoes.trilha || []);
    var migalhas = trilha.map(function (item, i) {
      var ultimo = i === trilha.length - 1;
      return "<li>" + (ultimo || !item.href
        ? '<span aria-current="page">' + u.esc(item.rotulo) + "</span>"
        : '<a href="' + u.esc(item.href) + '">' + u.esc(item.rotulo) + "</a>") + "</li>";
    }).join("");

    return (
      '<div class="cabecalho-pagina"><div class="container">' +
      '<nav class="migalhas" aria-label="Você está em"><span class="migalhas__rotulo">Você está em:</span><ol>' + migalhas + "</ol></nav>" +
      '<div class="cabecalho-pagina__titulo">' +
      (opcoes.icone ? '<span class="cabecalho-pagina__icone">' + ic(opcoes.icone) + "</span>" : "") +
      "<h1>" + u.esc(opcoes.titulo) + "</h1></div>" +
      (opcoes.descricao ? '<p class="cabecalho-pagina__descricao">' + u.esc(opcoes.descricao) + "</p>" : "") +
      "</div></div>"
    );
  };

  /* Caixa para conteúdos que a APAE ainda vai enviar (não inventamos dados) */
  APAE.componentes.pendente = function (texto) {
    return (
      '<div class="pendente">' + ic("info") +
      "<p>" + u.esc(texto || "Este conteúdo será publicado assim que a APAE de Estiva Gerbi enviar o texto oficial.") + "</p></div>"
    );
  };

  /* Aviso para itens de demonstração */
  /* Galeria de fotos: miniaturas grandes, com link escrito para ampliar */
  APAE.componentes.galeriaFotos = function (fotos) {
    return '<ul class="galeria-fotos">' + fotos.map(function (f) {
      return '<li><figure class="galeria-fotos__item">' +
        '<img src="' + u.esc(f.src) + '" alt="' + u.esc(f.alt) + '" loading="lazy" width="1200" height="800">' +
        '<figcaption><a href="' + u.esc(f.src) + '" target="_blank" rel="noopener">' + ic("lupa") +
        '<span>Ver foto ampliada<span class="sr-only"> (abre em nova aba)</span></span></a></figcaption>' +
        "</figure></li>";
    }).join("") + "</ul>";
  };

  APAE.componentes.avisoExemplo = function (item) {
    if (!item || !item.exemplo) return "";
    return '<p class="aviso-exemplo">' + ic("info") + "<span>Conteúdo de exemplo, criado para demonstrar o funcionamento do site.</span></p>";
  };

  /* Mensagem para listas vazias, sempre com um caminho a seguir */
  APAE.componentes.vazio = function (mensagem, acao) {
    return (
      '<div class="vazio">' + ic("calendario") + "<p>" + u.esc(mensagem) + "</p>" +
      (acao ? '<a class="botao botao--contorno" href="' + u.esc(acao.href) + '">' + u.esc(acao.rotulo) + "</a>" : "") +
      "</div>"
    );
  };

  /* Botão grande de contato. Se o dado oficial ainda não existe,
     mostra um bloco "a confirmar" que NÃO é um link (não engana o usuário). */
  APAE.componentes.botaoContato = function (opcoes) {
    var classe = "botao botao--grande botao--bloco " + (opcoes.classe || "botao--primario");
    if (!opcoes.href) {
      return (
        '<div class="botao botao--grande botao--bloco botao--indisponivel">' + ic(opcoes.icone) +
        "<span>" + u.esc(opcoes.rotulo) + '<small>Contato a confirmar pela APAE</small></span></div>'
      );
    }
    var externo = opcoes.externo ? ' target="_blank" rel="noopener"' : "";
    return (
      '<a class="' + classe + '" href="' + u.esc(opcoes.href) + '"' + externo + ">" + ic(opcoes.icone) +
      "<span>" + u.esc(opcoes.rotulo) + (opcoes.detalhe ? "<small>" + u.esc(opcoes.detalhe) + "</small>" : "") +
      (opcoes.externo ? '<span class="sr-only"> (abre em nova aba)</span>' : "") + "</span></a>"
    );
  };

  /* WhatsApp com mensagem pronta; sem WhatsApp oficial, leva à página Contato */
  APAE.componentes.botaoFalarComApae = function (mensagem, rotulo) {
    var link = u.linkWhatsApp(mensagem);
    if (link) {
      return '<a class="botao botao--whatsapp botao--grande" href="' + u.esc(link) + '" target="_blank" rel="noopener">' +
        ic("whatsapp") + "<span>" + u.esc(rotulo || "Tirar dúvidas pelo WhatsApp") + '<span class="sr-only"> (abre em nova aba)</span></span></a>';
    }
    return '<a class="botao botao--contorno botao--grande" href="contato.html">' + ic("telefone") + "<span>Ver formas de contato</span></a>";
  };

  /* Botão "Compartilhar" (usa o compartilhamento do celular ou copia o link) */
  APAE.componentes.botaoCompartilhar = function () {
    return '<button type="button" class="botao botao--contorno botao--grande" data-compartilhar>' + ic("compartilhar") +
      "<span>Compartilhar</span></button>" + '<p class="mensagem-status" role="status" aria-live="polite"></p>';
  };

  APAE.componentes.iniciarCompartilhar = function (titulo) {
    var botao = document.querySelector("[data-compartilhar]");
    if (!botao) return;
    var status = botao.nextElementSibling;
    botao.addEventListener("click", function () {
      var dados = { title: titulo, text: titulo + " — " + APAE.dados.site.nome, url: window.location.href };
      if (navigator.share) {
        navigator.share(dados).catch(function () { /* usuário cancelou */ });
        return;
      }
      copiarTexto(window.location.href, status, "Link copiado! Agora é só colar na conversa.");
    });
  };

  function copiarTexto(texto, status, mensagem) {
    function avisar(msg) { if (status) status.textContent = msg; }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(texto).then(function () { avisar(mensagem); }, function () { avisar("Não foi possível copiar. Copie o endereço na barra do navegador."); });
    } else {
      var campo = document.createElement("textarea");
      campo.value = texto;
      campo.setAttribute("readonly", "");
      campo.style.position = "absolute";
      campo.style.left = "-9999px";
      document.body.appendChild(campo);
      campo.select();
      try { document.execCommand("copy"); avisar(mensagem); } catch (e) { avisar("Não foi possível copiar."); }
      document.body.removeChild(campo);
    }
  }
  APAE.componentes.copiarTexto = copiarTexto;

  /* Página de detalhe não encontrada (link antigo ou digitado errado) */
  APAE.componentes.naoEncontrado = function (titulo, voltar) {
    return (
      '<div class="container secao"><div class="vazio vazio--grande">' + ic("alerta") +
      "<h1>" + u.esc(titulo) + "</h1>" +
      "<p>O conteúdo que você procura pode ter sido removido ou o endereço está incorreto.</p>" +
      '<a class="botao botao--primario botao--grande" href="' + u.esc(voltar.href) + '">' + ic("setaEsquerda") + "<span>" + u.esc(voltar.rotulo) + "</span></a>" +
      "</div></div>"
    );
  };
})();
