/* =====================================================================
   INICIALIZAÇÃO DO SITE
   Monta cabeçalho e rodapé, executa o script da página atual
   (definido em <body data-pagina="...">) e ativa as animações discretas.
   ===================================================================== */
window.APAE = window.APAE || {};
APAE.paginas = APAE.paginas || {};

(function () {
  function montarEstrutura(pagina) {
    var topo = document.getElementById("topo-site");
    var rodape = document.getElementById("rodape-site");
    if (topo) topo.innerHTML = APAE.componentes.cabecalho(pagina);
    if (rodape) rodape.innerHTML = APAE.componentes.rodape();
    APAE.componentes.iniciarCabecalho();
  }

  function mostrarErro(main) {
    main.innerHTML =
      '<div class="container secao"><div class="vazio vazio--grande">' + APAE.icone("alerta") +
      "<h1>Não foi possível carregar esta página</h1>" +
      "<p>Tente atualizar a página. Se o problema continuar, volte para o início.</p>" +
      '<a class="botao botao--primario botao--grande" href="index.html">Ir para a página inicial</a></div></div>';
  }

  /* Animação de entrada suave. Desligada para quem prefere menos movimento. */
  function iniciarAnimacoes() {
    var reduzir = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduzir || !("IntersectionObserver" in window)) return;

    var alvos = document.querySelectorAll(".secao__cabecalho, .grade > *, .acesso-rapido > li, .revelar");
    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          var alvo = entrada.target;
          alvo.classList.add("visivel");
          observador.unobserve(alvo);
          /* depois da entrada, remove o atraso para o efeito de "passar o mouse" responder na hora */
          window.setTimeout(function () { alvo.style.transitionDelay = ""; }, 800);
        }
      });
    }, { rootMargin: "0px 0px -40px 0px", threshold: 0.05 });

    alvos.forEach(function (el) {
      var irmaos = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      el.classList.add("revelar");
      el.style.transitionDelay = Math.min(irmaos, 3) * 70 + "ms";
      observador.observe(el);
    });
    document.documentElement.classList.add("animacoes");
  }

  function iniciar() {
    var pagina = document.body.getAttribute("data-pagina");
    var main = document.getElementById("conteudo");

    try {
      montarEstrutura(pagina);
    } catch (erro) {
      console.error("Erro ao montar cabeçalho/rodapé:", erro);
    }

    try {
      if (APAE.paginas[pagina] && main) APAE.paginas[pagina](main);
    } catch (erro) {
      console.error("Erro ao montar a página:", erro);
      if (main) mostrarErro(main);
    }

    iniciarAnimacoes();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
