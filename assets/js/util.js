/* =====================================================================
   FUNÇÕES UTILITÁRIAS (datas, textos, links de contato)
   ===================================================================== */
window.APAE = window.APAE || {};

APAE.util = (function () {
  var MESES_CURTOS = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"];

  /* Escapa texto antes de inserir no HTML (evita XSS quando os dados
     vierem de uma API no futuro). */
  function esc(valor) {
    return String(valor == null ? "" : valor)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* "2026-12-12" -> Date no fuso local (sem o deslocamento de UTC) */
  function lerData(texto) {
    if (!texto) return null;
    var p = String(texto).split("-");
    return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
  }

  function hoje() {
    var d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }

  /* "sábado, 12 de dezembro de 2026" */
  function dataPorExtenso(texto) {
    var d = lerData(texto);
    if (!d) return "";
    return d.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  }

  /* "12 de dezembro de 2026" */
  function dataLonga(texto) {
    var d = lerData(texto);
    return d ? d.toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" }) : "";
  }

  function diaMes(texto) {
    var d = lerData(texto);
    return d ? { dia: String(d.getDate()).padStart(2, "0"), mes: MESES_CURTOS[d.getMonth()] } : null;
  }

  /* Período: "21 a 28 de agosto de 2026" ou data única por extenso */
  function periodoEvento(evento) {
    if (!evento.dataFim || evento.dataFim === evento.data) return dataPorExtenso(evento.data);
    var ini = lerData(evento.data);
    var fim = lerData(evento.dataFim);
    if (ini.getMonth() === fim.getMonth() && ini.getFullYear() === fim.getFullYear()) {
      return ini.getDate() + " a " + dataLonga(evento.dataFim);
    }
    return dataLonga(evento.data) + " a " + dataLonga(evento.dataFim);
  }

  function formatarMoeda(valor) {
    return Number(valor || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
  }

  function formatarNumero(valor) {
    return Number(valor || 0).toLocaleString("pt-BR");
  }

  function apenasDigitos(texto) {
    return String(texto || "").replace(/\D/g, "");
  }

  /* (19) 99999-0000 */
  function formatarTelefone(texto) {
    var n = apenasDigitos(texto);
    if (n.length === 11) return "(" + n.slice(0, 2) + ") " + n.slice(2, 7) + "-" + n.slice(7);
    if (n.length === 10) return "(" + n.slice(0, 2) + ") " + n.slice(2, 6) + "-" + n.slice(6);
    return texto || "";
  }

  function contato() {
    return APAE.dados.site.contato;
  }

  /* Links de contato: retornam null quando o dado oficial não existe,
     para que os componentes não criem botões que não levam a lugar nenhum. */
  function linkWhatsApp(mensagem) {
    var n = apenasDigitos(contato().whatsapp);
    if (!n) return null;
    var url = "https://wa.me/55" + n;
    return mensagem ? url + "?text=" + encodeURIComponent(mensagem) : url;
  }

  function linkTelefone() {
    var n = apenasDigitos(contato().telefone);
    return n ? "tel:+55" + n : null;
  }

  function linkEmail() {
    return contato().email ? "mailto:" + contato().email : null;
  }

  function enderecoCompleto() {
    var e = contato().endereco;
    var partes = [e.logradouro, e.bairro, e.cidade && e.uf ? e.cidade + " - " + e.uf : e.cidade, e.cep ? "CEP " + e.cep : ""];
    return partes.filter(Boolean).join(", ");
  }

  function enderecoConfirmado() {
    return Boolean(contato().endereco.logradouro);
  }

  /* Enquanto o endereço não é confirmado, o mapa mostra a cidade. */
  function consultaMapa() {
    return enderecoConfirmado()
      ? "APAE " + enderecoCompleto()
      : "APAE " + APAE.dados.site.cidade + " " + APAE.dados.site.uf;
  }

  function linkMapa(consulta) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(consulta || consultaMapa());
  }

  function parametro(nome) {
    return new URLSearchParams(window.location.search).get(nome);
  }

  function porcentagem(parte, total) {
    if (!total) return 0;
    return Math.round((parte / total) * 100);
  }

  return {
    esc: esc,
    lerData: lerData,
    hoje: hoje,
    dataPorExtenso: dataPorExtenso,
    dataLonga: dataLonga,
    diaMes: diaMes,
    periodoEvento: periodoEvento,
    formatarMoeda: formatarMoeda,
    formatarNumero: formatarNumero,
    formatarTelefone: formatarTelefone,
    linkWhatsApp: linkWhatsApp,
    linkTelefone: linkTelefone,
    linkEmail: linkEmail,
    linkMapa: linkMapa,
    consultaMapa: consultaMapa,
    enderecoCompleto: enderecoCompleto,
    enderecoConfirmado: enderecoConfirmado,
    parametro: parametro,
    porcentagem: porcentagem
  };
})();
