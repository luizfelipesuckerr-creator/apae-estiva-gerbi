/* =====================================================================
   CAMADA DE SERVIÇO DE CONTEÚDO
   ---------------------------------------------------------------------
   As páginas NUNCA leem os arquivos de dados diretamente: elas pedem
   o conteúdo para este serviço. Assim, no futuro, os dados poderão vir
   de uma API (por exemplo, do sistema de gestão CodeCrush) alterando
   apenas este arquivo, sem mexer nas páginas nem nos componentes.

   O site institucional apenas LÊ informações públicas; ele não cadastra,
   não altera e não armazena dados.
   ===================================================================== */
window.APAE = window.APAE || {};

APAE.conteudo = (function () {
  var u = APAE.util;

  function lista(nome) {
    return (APAE.dados && APAE.dados[nome]) || [];
  }

  /* ---------------- Eventos ---------------- */
  function statusEvento(evento) {
    if (evento.cancelado) return "cancelado";
    var inicio = u.lerData(evento.data);
    var fim = u.lerData(evento.dataFim || evento.data);
    var dia = u.hoje();
    if (fim < dia) return "realizado";
    if (inicio <= dia && dia <= fim) return "hoje";
    return "proximo";
  }

  function comStatus(evento) {
    return Object.assign({}, evento, { status: statusEvento(evento) });
  }

  function porDataCrescente(a, b) {
    return u.lerData(a.data) - u.lerData(b.data);
  }

  function porDataDecrescente(a, b) {
    return u.lerData(b.data) - u.lerData(a.data);
  }

  var eventos = {
    todos: function () {
      return lista("eventos").map(comStatus).sort(porDataCrescente);
    },
    /* Próximos (inclui os que acontecem hoje), do mais perto ao mais distante */
    proximos: function (limite) {
      var r = eventos.todos().filter(function (e) {
        return e.status === "proximo" || e.status === "hoje";
      });
      return limite ? r.slice(0, limite) : r;
    },
    /* Realizados, do mais recente ao mais antigo */
    realizados: function () {
      return eventos.todos().filter(function (e) { return e.status === "realizado"; }).sort(porDataDecrescente);
    },
    cancelados: function () {
      return eventos.todos().filter(function (e) { return e.status === "cancelado"; }).sort(porDataDecrescente);
    },
    porId: function (id) {
      var e = lista("eventos").filter(function (x) { return x.id === id; })[0];
      return e ? comStatus(e) : null;
    }
  };

  /* ---------------- Campanhas ---------------- */
  function statusCampanha(c) {
    if (c.cancelada) return "cancelada";
    var dia = u.hoje();
    if (c.dataFim && u.lerData(c.dataFim) < dia) return "encerrada";
    if (c.dataInicio && u.lerData(c.dataInicio) > dia) return "em-breve";
    return "ativa";
  }

  function campanhaComStatus(c) {
    return Object.assign({}, c, { status: statusCampanha(c) });
  }

  var campanhas = {
    todas: function () {
      return lista("campanhas").map(campanhaComStatus);
    },
    ativas: function (limite) {
      var r = campanhas.todas()
        .filter(function (c) { return c.status === "ativa"; })
        .sort(function (a, b) { return u.lerData(a.dataFim) - u.lerData(b.dataFim); });
      return limite ? r.slice(0, limite) : r;
    },
    emBreve: function () {
      return campanhas.todas().filter(function (c) { return c.status === "em-breve"; });
    },
    encerradas: function () {
      return campanhas.todas()
        .filter(function (c) { return c.status === "encerrada" || c.status === "cancelada"; })
        .sort(function (a, b) { return u.lerData(b.dataFim) - u.lerData(a.dataFim); });
    },
    porId: function (id) {
      var c = lista("campanhas").filter(function (x) { return x.id === id; })[0];
      return c ? campanhaComStatus(c) : null;
    }
  };

  /* ---------------- Notícias ---------------- */
  var noticias = {
    recentes: function (limite) {
      var r = lista("noticias").slice().sort(porDataDecrescente);
      return limite ? r.slice(0, limite) : r;
    },
    porId: function (id) {
      return lista("noticias").filter(function (n) { return n.id === id; })[0] || null;
    }
  };

  /* ---------------- Patrocinadores ---------------- */
  var patrocinadores = {
    todos: function () {
      return lista("patrocinadores");
    },
    destaques: function () {
      return lista("patrocinadores").filter(function (p) { return p.destaque; });
    },
    porTipo: function (tipo) {
      return lista("patrocinadores").filter(function (p) { return p.tipo === tipo; });
    }
  };

  return {
    eventos: eventos,
    campanhas: campanhas,
    noticias: noticias,
    patrocinadores: patrocinadores,
    site: function () { return APAE.dados.site; },
    instituicao: function () { return APAE.dados.instituicao; }
  };
})();
