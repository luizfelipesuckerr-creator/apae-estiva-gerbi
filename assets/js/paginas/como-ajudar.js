/* PÁGINA: COMO AJUDAR
   Importante: este site NÃO processa pagamentos e NÃO simula doações.
   Ele apenas orienta e encaminha para os canais oficiais da APAE. */
window.APAE = window.APAE || {};
APAE.paginas = APAE.paginas || {};

APAE.paginas["como-ajudar"] = function (main) {
  var u = APAE.util;
  var ic = APAE.icone;
  var C = APAE.componentes;
  var site = APAE.conteudo.site();
  var pix = site.pix;

  /* Dados para doação financeira: somente após confirmação oficial */
  var doacao = site.doacaoOnline;
  function botaoDoacaoOnline(classe) {
    if (!doacao || !doacao.url) return "";
    return '<a class="botao ' + (classe || "botao--destaque") + ' botao--grande" href="' + u.esc(doacao.url) + '" target="_blank" rel="noopener">' +
      ic("coracao") + '<span>Doar online<span class="sr-only"> (abre em nova aba, no site ' + u.esc(doacao.plataforma) + ")</span></span></a>";
  }

  function blocoPix() {
    if (doacao && doacao.url && (!pix.confirmado || !pix.chave)) {
      return '<p class="nota">' + ic("escudo") + "<span>A doação online é feita na plataforma oficial " + u.esc(doacao.plataforma) +
        ", indicada pela própria APAE de Estiva Gerbi. Este site não recebe pagamentos.</span></p>";
    }
    if (!pix.confirmado || !pix.chave) {
      return C.pendente("Os dados oficiais para doação em dinheiro (como a chave PIX) serão publicados aqui somente após a confirmação da diretoria da APAE. Enquanto isso, fale com a instituição para saber como doar.");
    }
    return (
      '<div class="pix">' +
      '<p class="pix__rotulo">Chave PIX' + (pix.tipoChave ? " (" + u.esc(pix.tipoChave) + ")" : "") + ":</p>" +
      '<p class="pix__chave" id="chave-pix">' + u.esc(pix.chave) + "</p>" +
      (pix.favorecido ? "<p><strong>Favorecido:</strong> " + u.esc(pix.favorecido) + "</p>" : "") +
      '<button type="button" class="botao botao--primario botao--grande" data-copiar-pix>' + ic("copiar") + "<span>Copiar chave PIX</span></button>" +
      '<p class="mensagem-status" role="status" aria-live="polite" id="status-pix"></p>' +
      '<p class="pix__dica">' + ic("escudo") + "<span>Antes de confirmar no aplicativo do banco, confira se o nome do favorecido é o da APAE.</span></p>" +
      "</div>"
    );
  }

  var formas = [
    {
      ancora: "doacao-financeira", icone: "moeda", titulo: "Doações em dinheiro",
      texto: "Contribuições financeiras ajudam a manter as atividades e o atendimento da instituição.",
      extra: blocoPix(),
      acao: botaoDoacaoOnline() || (pix.confirmado ? "" : C.botaoFalarComApae("Olá! Gostaria de fazer uma doação em dinheiro para a APAE. Como posso doar?", "Perguntar como doar"))
    },
    {
      ancora: "doacao-itens", icone: "pacote", titulo: "Alimentos e outros itens",
      texto: "Alimentos não perecíveis, produtos de higiene e limpeza e outros materiais são sempre bem-vindos.",
      passos: ["Pergunte antes quais itens a APAE está precisando.", "Confira a validade e o estado dos produtos.", "Entregue na sede, no horário de atendimento."],
      acao: C.botaoFalarComApae("Olá! Gostaria de doar alimentos ou outros itens. O que a APAE está precisando?", "Perguntar o que doar")
    },
    {
      ancora: "patrocinio", icone: "predio", titulo: "Patrocínio",
      texto: "Empresas podem patrocinar eventos, campanhas e projetos, e ter sua marca divulgada como apoiadora.",
      passos: ["Entre em contato com a APAE.", "Conheça os projetos e eventos que precisam de apoio.", "Defina junto com a instituição a melhor forma de patrocínio."],
      acao: C.botaoFalarComApae("Olá! Represento uma empresa e gostaria de patrocinar a APAE.", "Quero patrocinar") +
        '<a class="botao botao--contorno botao--grande" href="patrocinadores.html">' + ic("medalha") + "<span>Ver patrocinadores</span></a>"
    },
    {
      ancora: "voluntariado", icone: "pessoas", titulo: "Voluntariado",
      texto: "Ofereça seu tempo e seus talentos: ajuda em eventos, oficinas, manutenção, divulgação e muito mais.",
      passos: ["Fale com a APAE e conte como gostaria de ajudar.", "Combine os dias e horários disponíveis.", "Participe das atividades com acompanhamento da equipe."],
      acao: C.botaoFalarComApae("Olá! Gostaria de ser voluntário(a) na APAE.", "Quero ser voluntário(a)")
    },
    {
      ancora: "parcerias", icone: "estrela", titulo: "Parcerias",
      texto: "Escolas, igrejas, associações, profissionais e outras organizações podem desenvolver ações em conjunto com a APAE.",
      acao: C.botaoFalarComApae("Olá! Gostaria de conversar sobre uma parceria com a APAE.", "Propor uma parceria")
    },
    {
      ancora: "participar", icone: "calendario", titulo: "Participe dos eventos e campanhas",
      texto: "Comparecer aos eventos, comprar nos bazares e divulgar as campanhas para amigos e familiares também é uma forma de ajudar.",
      acao: '<a class="botao botao--primario botao--grande" href="eventos.html">' + ic("calendario") + "<span>Ver eventos</span></a>" +
        '<a class="botao botao--contorno botao--grande" href="campanhas.html">' + ic("megafone") + "<span>Ver campanhas</span></a>"
    }
  ];

  var cartoes = formas.map(function (f) {
    return (
      '<article class="forma-ajuda" id="' + f.ancora + '" tabindex="-1">' +
      '<div class="forma-ajuda__topo"><span class="forma-ajuda__icone">' + ic(f.icone) + "</span><h3>" + f.titulo + "</h3></div>" +
      "<p>" + f.texto + "</p>" +
      (f.passos ? '<h4 class="forma-ajuda__subtitulo">Como fazer:</h4><ol class="passos passos--compacto">' + f.passos.map(function (p, i) {
        return '<li><span class="passos__numero" aria-hidden="true">' + (i + 1) + "</span><span>" + p + "</span></li>";
      }).join("") + "</ol>" : "") +
      (f.extra || "") +
      (f.acao ? '<div class="grupo-acoes">' + f.acao + "</div>" : "") +
      "</article>"
    );
  }).join("");

  var ativas = APAE.conteudo.campanhas.ativas();
  var campanhasAtivas = ativas.length
    ? C.secao({
        id: "titulo-campanhas-ativas", classe: "secao--destaque", icone: "megafone",
        titulo: "Campanhas acontecendo agora",
        descricao: "Escolha uma campanha para ver as orientações de como contribuir.",
        conteudo: '<ul class="lista-campanhas">' + ativas.map(function (c) {
          return '<li class="lista-campanhas__item"><div><h3>' + u.esc(c.titulo) + "</h3><p>" + u.esc(c.objetivo) + "</p></div>" +
            '<a class="botao botao--destaque botao--grande" href="campanha.html?id=' + encodeURIComponent(c.id) + '#como-contribuir">' +
            ic("lista") + '<span>Ver orientações<span class="sr-only"> da campanha ' + u.esc(c.titulo) + "</span></span></a></li>";
        }).join("") + "</ul>"
      })
    : "";

  var seguranca =
    '<div class="container espaco-topo"><div class="alerta alerta--aviso revelar" role="note">' + ic("escudo") +
    "<div><strong>Doe com segurança</strong>" +
    "<p>Este site não recebe pagamentos. A APAE nunca pede senhas, códigos ou dados de cartão por telefone ou mensagem. Em caso de dúvida, confirme sempre pelos canais oficiais da página <a href=\"contato.html\">Contato</a>.</p></div></div></div>";

  main.innerHTML =
    C.cabecalhoPagina({
      titulo: "Como ajudar",
      icone: "coracao",
      trilha: [{ rotulo: "Como ajudar" }],
      descricao: "Toda ajuda faz diferença. Veja as formas de apoiar a APAE de Estiva Gerbi e escolha a que combina com você."
    }) +
    seguranca +
    campanhasAtivas +
    C.secao({
      id: "titulo-formas",
      titulo: "Formas de ajudar",
      conteudo: '<div class="grade grade--2">' + cartoes + "</div>"
    });

  var botaoPix = document.querySelector("[data-copiar-pix]");
  if (botaoPix) {
    botaoPix.addEventListener("click", function () {
      C.copiarTexto(pix.chave, document.getElementById("status-pix"), "Chave PIX copiada! Cole no aplicativo do seu banco.");
    });
  }
};
