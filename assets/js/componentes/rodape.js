/* =====================================================================
   COMPONENTE: RODAPÉ
   ===================================================================== */
window.APAE = window.APAE || {};
APAE.componentes = APAE.componentes || {};

(function () {
  var u = APAE.util;
  var ic = APAE.icone;

  function linhaContato(icone, rotulo, valor, href, externo) {
    var conteudo;
    if (valor && href) {
      conteudo = '<a href="' + u.esc(href) + '"' + (externo ? ' target="_blank" rel="noopener"' : "") + ">" + u.esc(valor) + "</a>";
    } else if (valor) {
      conteudo = u.esc(valor);
    } else {
      conteudo = '<span class="a-confirmar">a confirmar</span>';
    }
    return "<li>" + ic(icone) + "<span><strong>" + rotulo + ":</strong> " + conteudo + "</span></li>";
  }

  function redes() {
    var r = APAE.dados.site.contato.redes;
    var itens = [
      { chave: "instagram", rotulo: "Instagram" },
      { chave: "facebook", rotulo: "Facebook" },
      { chave: "youtube", rotulo: "YouTube" }
    ].filter(function (x) { return r[x.chave]; });

    if (!itens.length) {
      return '<p class="rodape__texto">Os perfis oficiais nas redes sociais serão divulgados em breve.</p>';
    }
    return '<ul class="rodape__redes">' + itens.map(function (x) {
      return '<li><a class="rodape__rede" href="' + u.esc(r[x.chave]) + '" target="_blank" rel="noopener">' +
        ic(x.chave) + "<span>" + x.rotulo + '<span class="sr-only"> (abre em nova aba)</span></span></a></li>';
    }).join("") + "</ul>";
  }

  APAE.componentes.rodape = function () {
    var site = APAE.dados.site;
    var c = site.contato;
    var ano = new Date().getFullYear();

    var links = site.menu.map(function (item) {
      return '<li><a href="' + u.esc(item.href) + '">' + u.esc(item.rotulo) + "</a></li>";
    }).join("") + '<li><a href="privacidade.html">Privacidade e uso de dados</a></li>';

    return (
      '<footer class="rodape">' +
      '<div class="container rodape__grade">' +
      '<section class="rodape__coluna" aria-labelledby="rodape-instituicao">' +
      '<div class="rodape__marca"><img class="rodape__logo" src="assets/img/logo-apae-estiva-gerbi.jpg" alt="" width="640" height="278" loading="lazy"></div>' +
      '<h2 id="rodape-instituicao" class="rodape__titulo-marca">' + u.esc(site.nome) + "</h2>" +
      '<p class="rodape__texto">' + u.esc(site.nomeCompleto) + ". Instituição sem fins lucrativos.</p>" +
      (site.cnpj ? '<p class="rodape__texto">CNPJ: ' + u.esc(site.cnpj) + "</p>" : "") +
      "</section>" +

      '<section class="rodape__coluna" aria-labelledby="rodape-contato">' +
      '<h2 id="rodape-contato" class="rodape__titulo">Fale com a APAE</h2>' +
      '<ul class="rodape__contatos">' +
      linhaContato("local", "Endereço", u.enderecoConfirmado() ? u.enderecoCompleto() : "", null) +
      linhaContato("telefone", "Telefone", u.formatarTelefone(c.telefone), u.linkTelefone()) +
      linhaContato("whatsapp", "WhatsApp", u.formatarTelefone(c.whatsapp), u.linkWhatsApp(), true) +
      linhaContato("email", "E-mail", c.email, u.linkEmail()) +
      (c.horarioAtendimento ? linhaContato("relogio", "Atendimento", c.horarioAtendimento, null) : "") +
      "</ul></section>" +

      '<nav class="rodape__coluna" aria-labelledby="rodape-links">' +
      '<h2 id="rodape-links" class="rodape__titulo">Links rápidos</h2>' +
      '<ul class="rodape__links">' + links + "</ul></nav>" +

      '<section class="rodape__coluna" aria-labelledby="rodape-redes">' +
      '<h2 id="rodape-redes" class="rodape__titulo">Redes sociais</h2>' + redes() +
      '<a class="botao botao--destaque rodape__ajudar" href="como-ajudar.html">' + ic("coracao") + "<span>Quero ajudar</span></a>" +
      "</section>" +
      "</div>" +

      '<div class="rodape__base"><div class="container rodape__base-interna">' +
      "<p>© " + ano + " " + u.esc(site.nome) + ". Todos os direitos reservados.</p>" +
      "<p>Site desenvolvido pela equipe <strong>" + u.esc(site.equipe.nome) + "</strong> — " + u.esc(site.equipe.projeto) + ".</p>" +
      '<a class="botao botao--claro botao--pequeno" href="#topo">' + ic("setaCima") + "<span>Voltar ao topo</span></a>" +
      "</div></div>" +
      "</footer>"
    );
  };
})();
