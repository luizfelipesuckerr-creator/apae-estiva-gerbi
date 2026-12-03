/* Aplica as preferências de acessibilidade ANTES de a página aparecer,
   evitando que o texto "pule" de tamanho. Carregado no <head>.
   Salva apenas preferências visuais no navegador (não são dados pessoais). */
(function () {
  var raiz = document.documentElement;
  raiz.classList.add("js");
  try {
    var tamanho = localStorage.getItem("apae-tamanho-texto");
    if (tamanho !== null) raiz.setAttribute("data-tamanho", tamanho);
    if (localStorage.getItem("apae-contraste") === "alto") raiz.classList.add("alto-contraste");
  } catch (e) {
    /* navegador bloqueou o armazenamento: segue com o padrão */
  }
})();
