/* PÁGINA: CONTATO
   Sem formulário de propósito: o site não coleta dados pessoais (LGPD).
   O visitante fala direto com a APAE pelos canais oficiais. */
window.APAE = window.APAE || {};
APAE.paginas = APAE.paginas || {};

APAE.paginas.contato = function (main) {
  var u = APAE.util;
  var ic = APAE.icone;
  var C = APAE.componentes;
  var site = APAE.conteudo.site();
  var c = site.contato;
  var r = c.redes;

  var botoes = [
    C.botaoContato({ href: u.linkWhatsApp("Olá! Vim pelo site da APAE e gostaria de mais informações."), icone: "whatsapp", rotulo: "Conversar pelo WhatsApp", detalhe: u.formatarTelefone(c.whatsapp), classe: "botao--whatsapp", externo: true }),
    C.botaoContato({ href: u.linkTelefone(), icone: "telefone", rotulo: "Ligar para a APAE", detalhe: u.formatarTelefone(c.telefone) }),
    C.botaoContato({ href: u.linkEmail(), icone: "email", rotulo: "Enviar e-mail", detalhe: c.email }),
    C.botaoContato({ href: u.linkMapa(), icone: "mapa", rotulo: "Abrir localização no mapa", detalhe: "Google Maps", classe: "botao--contorno", externo: true })
  ];

  var redes = [
    { chave: "instagram", rotulo: "Instagram" },
    { chave: "facebook", rotulo: "Facebook" },
    { chave: "youtube", rotulo: "YouTube" }
  ].filter(function (x) { return r[x.chave]; });

  var blocoRedes = redes.length
    ? '<div class="grade grade--botoes">' + redes.map(function (x) {
        return C.botaoContato({ href: r[x.chave], icone: x.chave, rotulo: "Acessar o " + x.rotulo, classe: "botao--contorno", externo: true });
      }).join("") + "</div>"
    : C.pendente("Os perfis oficiais da APAE nas redes sociais serão divulgados aqui após confirmação da instituição.");

  function cartaoInfo(icone, titulo, valor) {
    return '<article class="cartao-info">' + ic(icone) + "<div><h3>" + titulo + "</h3><p>" +
      (valor ? u.esc(valor) : '<span class="a-confirmar">A confirmar pela APAE</span>') + "</p></div></article>";
  }

  var informacoes =
    '<div class="grade grade--2">' +
    cartaoInfo("local", "Endereço", u.enderecoConfirmado() ? u.enderecoCompleto() : "") +
    cartaoInfo("relogio", "Horário de atendimento", c.horarioAtendimento) +
    cartaoInfo("telefone", "Telefone", u.formatarTelefone(c.telefone)) +
    cartaoInfo("email", "E-mail", c.email) +
    "</div>";

  var notaMapa = u.enderecoConfirmado()
    ? ""
    : '<p class="nota">' + ic("info") + "<span>Enquanto o endereço oficial não é confirmado, o mapa mostra a cidade de " + u.esc(site.cidade) + ".</span></p>";

  var mapa =
    '<div class="mapa">' +
    '<iframe title="Mapa com a localização da ' + u.esc(site.nome) + '" src="https://maps.google.com/maps?q=' + encodeURIComponent(u.consultaMapa()) +
    '&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>' +
    notaMapa +
    '<div class="secao__acao">' +
    '<a class="botao botao--primario botao--grande" href="' + u.esc(u.linkMapa()) + '" target="_blank" rel="noopener">' + ic("mapa") +
    '<span>Abrir no Google Maps<span class="sr-only"> (abre em nova aba)</span></span></a></div>';

  main.innerHTML =
    C.cabecalhoPagina({
      titulo: "Contato",
      icone: "telefone",
      trilha: [{ rotulo: "Contato" }],
      descricao: "Escolha a forma que preferir para falar com a APAE de Estiva Gerbi."
    }) +
    C.secao({
      id: "titulo-canais",
      titulo: "Fale com a gente",
      conteudo: '<div class="grade grade--botoes">' + botoes.join("") + "</div>"
    }) +
    C.secao({ id: "titulo-informacoes", classe: "secao--alternada", titulo: "Informações", conteudo: informacoes }) +
    C.secao({ id: "titulo-localizacao", ancora: "localizacao", icone: "local", titulo: "Localização", conteudo: mapa }) +
    C.secao({ id: "titulo-redes", classe: "secao--alternada", icone: "estrela", titulo: "Redes sociais", conteudo: blocoRedes }) +
    '<div class="container secao secao--compacta"><div class="alerta alerta--info revelar" role="note">' + ic("escudo") +
    "<div><strong>Por que não há formulário nesta página?</strong>" +
    '<p>Para proteger a sua privacidade, este site não coleta dados pessoais. Fale diretamente com a APAE pelos canais acima. Saiba mais em <a href="privacidade.html">Privacidade e uso de dados</a>.</p></div></div></div>';
};
