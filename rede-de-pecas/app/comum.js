// =====================================================================
// REDE DE PEÇAS - Funções usadas pelas duas telas (cliente e lojista)
// Liga no Supabase quando o config.js está preenchido.
// Sem config, usa o MODO DEMONSTRAÇÃO (dados de exemplo só na memória).
// =====================================================================
(function () {
  "use strict";

  var CFG = window.REDE_CONFIG || {};
  var demo = !CFG.SUPABASE_URL || !CFG.SUPABASE_ANON_KEY;
  var sb = null;
  if (!demo) {
    sb = window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY);
  }
  var CIDADE = CFG.CIDADE || "João Pessoa";
  var ESTADO = CFG.ESTADO || "PB";

  // ---------- ícones (desenhados aqui, sem biblioteca) ----------
  var I = {
    logo: '<svg viewBox="0 0 24 24" class="icone" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/></svg>',
    busca: '<svg viewBox="0 0 24 24" class="icone" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    local: '<svg viewBox="0 0 24 24" class="icone" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    whats: '<svg viewBox="0 0 24 24" class="icone" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3 1 2.5c.1.2 1.6 2.5 4 3.5 1.5.6 2 .7 2.8.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3z"/></svg>',
    catalogo: '<svg viewBox="0 0 24 24" class="icone" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h6v16H4zM14 4h6v16h-6z"/></svg>',
    usuario: '<svg viewBox="0 0 24 24" class="icone" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
    loja: '<svg viewBox="0 0 24 24" class="icone" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l1.5-5h15L21 9M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0zM5 13v8h14v-8"/></svg>',
    caixa: '<svg viewBox="0 0 24 24" class="icone" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 7l9-4 9 4-9 4zM3 7v10l9 4 9-4V7M12 11v10"/></svg>',
    planilha: '<svg viewBox="0 0 24 24" class="icone" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M4 15h16M10 3v18"/></svg>',
    grafico: '<svg viewBox="0 0 24 24" class="icone" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    cartao: '<svg viewBox="0 0 24 24" class="icone" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>',
    relogio: '<svg viewBox="0 0 24 24" class="icone" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    check: '<svg viewBox="0 0 24 24" class="icone" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4 10-10"/></svg>',
    mais: '<svg viewBox="0 0 24 24" class="icone" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    menos: '<svg viewBox="0 0 24 24" class="icone" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 12h14"/></svg>',
    lapis: '<svg viewBox="0 0 24 24" class="icone" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
    lixo: '<svg viewBox="0 0 24 24" class="icone" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
    fechar: '<svg viewBox="0 0 24 24" class="icone" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    sair: '<svg viewBox="0 0 24 24" class="icone" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/></svg>'
  };

  // ---------- utilidades ----------
  function esc(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function semAcento(t) {
    return String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }
  function dinheiro(v) {
    if (v == null || v === "") return "Consultar";
    return Number(v).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }
  function numeroBR(v) {
    if (v == null || v === "") return null;
    if (typeof v === "number") return v;
    var s = String(v).replace(/[R$\s]/g, "");
    if (s.indexOf(",") >= 0) s = s.replace(/\./g, "").replace(",", ".");
    var n = Number(s);
    return isNaN(n) ? null : n;
  }
  function soDigitos(t) { return String(t || "").replace(/\D/g, ""); }
  function linkWhats(numero, texto) {
    var d = soDigitos(numero);
    if (!d) return null;
    if (d.length <= 11) d = "55" + d;
    return "https://wa.me/" + d + "?text=" + encodeURIComponent(texto || "");
  }
  function linkSeguro(url) {
    // só aceita links que começam com https:// (evita links perigosos)
    return /^https:\/\//i.test(String(url || "")) ? String(url) : null;
  }
  function tempoAtras(data) {
    if (!data) return "nunca atualizado";
    var min = Math.round((Date.now() - new Date(data).getTime()) / 60000);
    if (min < 2) return "agora mesmo";
    if (min < 60) return "há " + min + " min";
    var h = Math.round(min / 60);
    if (h < 24) return "há " + h + " h";
    var d = Math.round(h / 24);
    return d === 1 ? "há 1 dia" : "há " + d + " dias";
  }
  function dataBR(data) {
    if (!data) return "-";
    return new Date(data).toLocaleDateString("pt-BR");
  }
  function iniciais(nome) {
    return String(nome || "?").split(/\s+/).filter(Boolean).slice(0, 2)
      .map(function (p) { return p[0]; }).join("").toUpperCase();
  }
  function aviso(msg) {
    var el = document.createElement("div");
    el.className = "aviso-toast";
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 3800);
  }
  function erroLegivel(e) {
    var m = (e && (e.message || e.error_description || e.msg)) || String(e);
    if (/Invalid login credentials/i.test(m)) return "E-mail ou senha incorretos.";
    if (/Email not confirmed/i.test(m)) return "Confirme seu e-mail pelo link que o Supabase enviou e tente de novo.";
    if (/already registered/i.test(m)) return "Este e-mail já tem conta. Use a aba Entrar.";
    if (/Password should be at least/i.test(m)) return "A senha precisa ter pelo menos 6 caracteres.";
    if (/duplicate key.*codigo_sku/i.test(m)) return "Já existe uma peça com esse código (SKU) na sua loja.";
    return m;
  }
  var DIAS_FREQ = { diaria: 1, a_cada_2_dias: 2, semanal: 7, quinzenal: 15 };
  var NOME_FREQ = { diaria: "Todo dia", a_cada_2_dias: "A cada 2 dias", semanal: "Toda semana", quinzenal: "A cada 15 dias" };
  var NOME_PLANO = { gratuito: "Gratuito", mei_29: "MEI", pro_99: "Pro", vip_destaque: "VIP Destaque" };
  // Planos que o lojista pode pedir pelo painel (valores do plano de negócios; cobrança só depois do período de marketing)
  var PLANOS_PAGOS = [
    { id: "mei_29", nome: "MEI", preco: "R$ 29/mês", limite: 3000, itens: ["Até 3.000 peças", "Catálogo profissional com a sua marca", "Relatório das peças mais procuradas"] },
    { id: "pro_99", nome: "Pro", preco: "R$ 99/mês", limite: 15000, itens: ["Até 15.000 peças", "Catálogo profissional com fotos e categorias", "Mais destaque na busca do bairro"] },
    { id: "vip_destaque", nome: "VIP Destaque", preco: "Valor a combinar", limite: null, itens: ["Peças sem limite", "Topo da busca na sua região", "Montagem do catálogo pela equipe"] }
  ];
  var WHATSAPP_EQUIPE = CFG.WHATSAPP_EQUIPE || "";
  function estoqueEmDia(ultima, freq) {
    if (!ultima) return false;
    return Date.now() - new Date(ultima).getTime() < (DIAS_FREQ[freq] || 1) * 86400000;
  }
  function atualizadoHoje(ultima) {
    if (!ultima) return false;
    var d = new Date(ultima), h = new Date();
    return d.getFullYear() === h.getFullYear() && d.getMonth() === h.getMonth() && d.getDate() === h.getDate();
  }
  function distanciaKm(lat1, lon1, lat2, lon2) {
    if ([lat1, lon1, lat2, lon2].some(function (v) { return v == null; })) return null;
    var r = Math.PI / 180;
    var a = Math.pow(Math.sin((lat2 - lat1) * r / 2), 2) +
      Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.pow(Math.sin((lon2 - lon1) * r / 2), 2);
    return Math.round(6371 * 2 * Math.asin(Math.sqrt(a)) * 10) / 10;
  }

  // =====================================================================
  // MODO DEMONSTRAÇÃO: dados de exemplo (só na memória do navegador)
  // =====================================================================
  var horas = function (h) { return new Date(Date.now() - h * 3600000).toISOString(); };
  var D = {
    usuario: null,
    lojas: [
      { id: "L1", owner_id: "demo-lojista", nome_fantasia: "Moto Peças Centro", cnpj_ou_mei: "", whatsapp: "83999990001", url_catalogo_digital: "", cidade: CIDADE, estado: ESTADO, bairro: "Centro", endereco: "Rua de exemplo, 100", latitude: -7.1195, longitude: -34.882, plano_atual: "gratuito", limite_pecas: 1000, status_assinatura: "ativo", frequencia_atualizacao: "diaria", ultima_atualizacao_estoque: horas(30), codigo_indicacao: "DEMO1234" },
      { id: "L2", owner_id: "x2", nome_fantasia: "Auto Peças Mangabeira", whatsapp: "83999990002", url_catalogo_digital: "", cidade: CIDADE, estado: ESTADO, bairro: "Mangabeira", latitude: -7.1696, longitude: -34.8402, status_assinatura: "ativo", frequencia_atualizacao: "semanal", ultima_atualizacao_estoque: horas(50) },
      { id: "L3", owner_id: "x3", nome_fantasia: "Speed Motos Manaíra", whatsapp: "83999990003", url_catalogo_digital: "", cidade: CIDADE, estado: ESTADO, bairro: "Manaíra", latitude: -7.0965, longitude: -34.838, status_assinatura: "ativo", frequencia_atualizacao: "diaria", ultima_atualizacao_estoque: horas(3) }
    ],
    pecas: [],
    buscas: [],
    contatos: 0
  };
  var seq = 1;
  function pecaDemo(loja, sku, nome, cat, marca, modelo, ano, preco, qtd) {
    D.pecas.push({ id: "P" + (seq++), loja_id: loja, codigo_sku: sku, nome_peca: nome, categoria: cat, marca_veiculo: marca, modelo_veiculo: modelo, ano_aplicacao: ano, preco: preco, quantidade_estoque: qtd, disponivel: qtd > 0 });
  }
  pecaDemo("L1", "A001", "Pastilha de freio dianteira", "moto", "Honda", "CG 160", "2016-2024", 35.9, 4);
  pecaDemo("L1", "A002", "Kit relação completo", "moto", "Honda", "Fan 160", "2016-2024", 129.9, 2);
  pecaDemo("L1", "A003", "Cabo de embreagem", "moto", "Yamaha", "Factor 150", "2016-2023", 24.5, 0);
  pecaDemo("L1", "A004", "Lâmpada farol H4", "moto", "Universal", "", "", 18, 12);
  pecaDemo("L2", "B001", "Filtro de óleo", "carro", "Fiat", "Uno", "2010-2021", 22.9, 9);
  pecaDemo("L2", "B002", "Pastilha de freio dianteira", "moto", "Honda", "CG 160", "2016-2024", 32, 6);
  pecaDemo("L2", "B003", "Amortecedor dianteiro", "carro", "Volkswagen", "Gol G5", "2009-2016", 189.9, 3);
  pecaDemo("L3", "C001", "Kit relação completo", "moto", "Honda", "Fan 160", "2016-2024", 139, 5);
  pecaDemo("L3", "C002", "Pneu traseiro 90/90-18", "moto", "Honda", "CG / Fan", "", 219.9, 4);
  pecaDemo("L3", "C003", "Pastilha de freio dianteira", "moto", "Yamaha", "Fazer 250", "2018-2024", 45, 3);
  ["pastilha cg 160", "kit relacao fan", "kit relacao fan", "retrovisor bros", "retrovisor bros", "retrovisor bros", "filtro oleo uno", "bateria pop 110"].forEach(function (t, i) {
    D.buscas.push({ termo: t, cidade: CIDADE, estado: ESTADO, resultados: /retrovisor|bateria/.test(t) ? 0 : 2, created_at: horas(i * 5), cliente_id: null });
  });
  function lojaDemoDoUsuario() {
    return D.usuario && D.usuario.tipo === "lojista"
      ? D.lojas.find(function (l) { return l.owner_id === D.usuario.id; }) || null : null;
  }
  function espera(v) { return new Promise(function (r) { setTimeout(function () { r(v); }, 150); }); }

  var demoApi = {
    sessao: function () { return espera(D.usuario); },
    entrar: function (email) {
      D.usuario = { id: /loja|demo/i.test(email) ? "demo-lojista" : "demo-cliente", email: email, tipo: /loja|demo/i.test(email) ? "lojista" : "cliente" };
      return espera(D.usuario);
    },
    entrarDemoLojista: function () { D.usuario = { id: "demo-lojista", email: "demo@redepecas", tipo: "lojista" }; return espera(D.usuario); },
    criarConta: function (email, senha, tipo) { D.usuario = { id: "novo-" + tipo, email: email, tipo: tipo }; return espera({ precisaConfirmar: false }); },
    sair: function () { D.usuario = null; return espera(); },
    meuCliente: function () {
      return espera(D.usuario && D.usuario.tipo === "cliente" ? (D.cliente || null) : null);
    },
    salvarCliente: function (dados) { D.cliente = Object.assign({ id: D.usuario.id }, dados); return espera(D.cliente); },
    buscar: function (termo, lat, lon) {
      var palavras = semAcento(termo).trim().split(/\s+/).filter(Boolean);
      if (semAcento(termo).trim().length < 2) return espera([]);
      var res = D.pecas.filter(function (p) {
        if (!p.disponivel) return false;
        var texto = semAcento([p.nome_peca, p.marca_veiculo, p.modelo_veiculo, p.ano_aplicacao, p.codigo_sku].join(" "));
        return palavras.every(function (w) { return texto.indexOf(w) >= 0; });
      }).map(function (p) {
        var l = D.lojas.find(function (x) { return x.id === p.loja_id; });
        return {
          peca_id: p.id, nome_peca: p.nome_peca, categoria: p.categoria, marca_veiculo: p.marca_veiculo,
          modelo_veiculo: p.modelo_veiculo, ano_aplicacao: p.ano_aplicacao, preco: p.preco,
          quantidade_estoque: p.quantidade_estoque, loja_nome: l.nome_fantasia, loja_whatsapp: l.whatsapp,
          loja_catalogo: l.url_catalogo_digital, loja_bairro: l.bairro, loja_endereco: l.endereco,
          ultima_atualizacao_estoque: l.ultima_atualizacao_estoque,
          estoque_em_dia: estoqueEmDia(l.ultima_atualizacao_estoque, l.frequencia_atualizacao),
          atualizado_hoje: atualizadoHoje(l.ultima_atualizacao_estoque),
          distancia_km: distanciaKm(lat, lon, l.latitude, l.longitude)
        };
      });
      res.sort(function (a, b) {
        if (a.atualizado_hoje !== b.atualizado_hoje) return a.atualizado_hoje ? -1 : 1;
        if (a.distancia_km != null && b.distancia_km != null && a.distancia_km !== b.distancia_km) return a.distancia_km - b.distancia_km;
        if (a.estoque_em_dia !== b.estoque_em_dia) return a.estoque_em_dia ? -1 : 1;
        return (a.preco || 0) - (b.preco || 0);
      });
      return espera(res);
    },
    registrarBusca: function (termo, n) {
      D.buscas.unshift({ termo: semAcento(termo).trim(), cidade: CIDADE, estado: ESTADO, resultados: n, created_at: new Date().toISOString(), cliente_id: D.usuario && D.usuario.tipo === "cliente" ? D.usuario.id : null });
      return espera();
    },
    minhasBuscas: function () {
      return espera(D.buscas.filter(function (b) { return D.usuario && b.cliente_id === D.usuario.id; }).slice(0, 15));
    },
    registrarContato: function () { D.contatos++; return espera(); },
    // ----- lojista -----
    minhaLoja: function () { return espera(lojaDemoDoUsuario()); },
    criarLoja: function (dados) {
      var l = Object.assign({ id: "L" + Date.now(), owner_id: D.usuario.id, cidade: CIDADE, estado: ESTADO, plano_atual: "gratuito", limite_pecas: 1000, status_assinatura: "ativo", frequencia_atualizacao: "diaria", ultima_atualizacao_estoque: null, codigo_indicacao: "NOVA0001" }, dados);
      D.lojas.push(l);
      return espera(l);
    },
    atualizarLoja: function (dados) { Object.assign(lojaDemoDoUsuario(), dados); return espera(lojaDemoDoUsuario()); },
    listarPecas: function () {
      var l = lojaDemoDoUsuario();
      return espera(D.pecas.filter(function (p) { return l && p.loja_id === l.id; }).map(function (p) { return Object.assign({}, p); }));
    },
    salvarPeca: function (p) {
      var l = lojaDemoDoUsuario();
      var dup = D.pecas.find(function (x) { return x.loja_id === l.id && x.codigo_sku === p.codigo_sku && x.id !== p.id; });
      if (dup) return Promise.reject(new Error("Já existe uma peça com esse código (SKU) na sua loja."));
      p.disponivel = Number(p.quantidade_estoque) > 0;
      if (p.id) Object.assign(D.pecas.find(function (x) { return x.id === p.id; }), p);
      else { p.id = "P" + (seq++); p.loja_id = l.id; D.pecas.push(p); }
      l.ultima_atualizacao_estoque = new Date().toISOString();
      return espera(p);
    },
    mudarQuantidade: function (id, q) {
      var p = D.pecas.find(function (x) { return x.id === id; });
      p.quantidade_estoque = q; p.disponivel = q > 0;
      lojaDemoDoUsuario().ultima_atualizacao_estoque = new Date().toISOString();
      return espera(p);
    },
    excluirPeca: function (id) { D.pecas = D.pecas.filter(function (x) { return x.id !== id; }); return espera(); },
    importarPecas: function (linhas) {
      var l = lojaDemoDoUsuario();
      linhas.forEach(function (r) {
        var p = D.pecas.find(function (x) { return x.loja_id === l.id && x.codigo_sku === r.codigo_sku; });
        r.disponivel = r.quantidade_estoque > 0;
        if (p) Object.assign(p, r); else D.pecas.push(Object.assign({ id: "P" + (seq++), loja_id: l.id }, r));
      });
      l.ultima_atualizacao_estoque = new Date().toISOString();
      return espera(linhas.length);
    },
    confirmarEstoque: function () { var l = lojaDemoDoUsuario(); l.ultima_atualizacao_estoque = new Date().toISOString(); return espera(l.ultima_atualizacao_estoque); },
    pedirUpgrade: function (plano) {
      var l = lojaDemoDoUsuario();
      if (l.plano_atual === plano) return Promise.reject(new Error("Sua loja já está nesse plano."));
      l.plano_solicitado = plano; l.plano_solicitado_em = new Date().toISOString();
      return espera({ plano_solicitado: plano, plano_solicitado_em: l.plano_solicitado_em });
    },
    maisProcuradas: function () {
      var mapa = {};
      D.buscas.forEach(function (b) {
        mapa[b.termo] = mapa[b.termo] || { termo: b.termo, vezes: 0, sem_resultado: 0 };
        mapa[b.termo].vezes++;
        if (!b.resultados) mapa[b.termo].sem_resultado++;
      });
      return espera(Object.values(mapa).sort(function (a, b) { return b.vezes - a.vezes; }));
    },
    minhasAssinaturas: function () { return espera([]); },
    meusCreditos: function () { return espera({ creditos_ligados: false, saldo: 0, contatos_7_dias: 3 + D.contatos, contatos_30_dias: 11 + D.contatos }); }
  };

  // =====================================================================
  // MODO REAL: Supabase
  // =====================================================================
  function ok(r) { if (r.error) throw r.error; return r.data; }
  var lojaCache = null;
  var sbApi = {
    sessao: function () {
      return sb.auth.getSession().then(function (r) { return r.data.session ? r.data.session.user : null; });
    },
    entrar: function (email, senha) {
      return sb.auth.signInWithPassword({ email: email, password: senha }).then(function (r) { ok(r); return r.data.user; });
    },
    criarConta: function (email, senha) {
      return sb.auth.signUp({ email: email, password: senha }).then(function (r) {
        ok(r);
        return { precisaConfirmar: !r.data.session };
      });
    },
    sair: function () { lojaCache = null; return sb.auth.signOut(); },
    meuCliente: function () {
      return sb.from("clientes").select("*").maybeSingle().then(ok);
    },
    salvarCliente: function (dados) {
      return sb.auth.getUser().then(function (u) {
        var linha = Object.assign({ id: u.data.user.id }, dados);
        return sb.from("clientes").upsert(linha).select().single().then(ok);
      });
    },
    buscar: function (termo, lat, lon) {
      return sb.rpc("buscar_pecas", { p_termo: termo, p_latitude: lat, p_longitude: lon, p_cidade: CIDADE, p_estado: ESTADO, p_limite: 60 }).then(ok);
    },
    registrarBusca: function (termo, n) {
      return sb.rpc("registrar_busca", { p_termo: termo, p_cidade: CIDADE, p_estado: ESTADO, p_resultados: n }).then(ok);
    },
    minhasBuscas: function () {
      return sb.from("buscas").select("termo, resultados, created_at").order("created_at", { ascending: false }).limit(15).then(ok);
    },
    registrarContato: function (pecaId) { return sb.rpc("registrar_contato", { p_peca_id: pecaId }).then(ok); },
    minhaLoja: function () {
      return sb.from("lojas").select("*").maybeSingle().then(function (r) { lojaCache = ok(r); return lojaCache; });
    },
    criarLoja: function (dados) {
      return sb.auth.getUser().then(function (u) {
        var linha = Object.assign({ owner_id: u.data.user.id, cidade: CIDADE, estado: ESTADO }, dados);
        return sb.from("lojas").insert(linha).select().single().then(function (r) { lojaCache = ok(r); return lojaCache; });
      });
    },
    atualizarLoja: function (dados) {
      return sb.from("lojas").update(dados).eq("id", lojaCache.id).select().single().then(function (r) { lojaCache = ok(r); return lojaCache; });
    },
    listarPecas: function () {
      return sb.from("pecas").select("*").order("nome_peca").limit(5000).then(ok);
    },
    salvarPeca: function (p) {
      var dados = Object.assign({}, p);
      delete dados.disponivel; delete dados.texto_busca; delete dados.created_at; delete dados.updated_at;
      if (p.id) {
        var id = dados.id; delete dados.id; delete dados.loja_id;
        return sb.from("pecas").update(dados).eq("id", id).select().single().then(ok);
      }
      delete dados.id;
      dados.loja_id = lojaCache.id;
      return sb.from("pecas").insert(dados).select().single().then(ok);
    },
    mudarQuantidade: function (id, q) {
      return sb.from("pecas").update({ quantidade_estoque: q }).eq("id", id).select().single().then(ok);
    },
    excluirPeca: function (id) { return sb.from("pecas").delete().eq("id", id).then(ok); },
    importarPecas: function (linhas) {
      var dados = linhas.map(function (r) { return Object.assign({ loja_id: lojaCache.id }, r); });
      var lotes = [];
      for (var i = 0; i < dados.length; i += 500) lotes.push(dados.slice(i, i + 500));
      return lotes.reduce(function (p, lote) {
        return p.then(function () {
          return sb.from("pecas").upsert(lote, { onConflict: "loja_id,codigo_sku" }).then(ok);
        });
      }, Promise.resolve()).then(function () { return dados.length; });
    },
    confirmarEstoque: function () { return sb.rpc("confirmar_estoque").then(ok); },
    pedirUpgrade: function (plano) {
      return sb.rpc("pedir_upgrade", { p_plano: plano }).then(ok).then(function (r) {
        var linha = Array.isArray(r) ? r[0] : r;
        if (lojaCache && linha) { lojaCache.plano_solicitado = linha.plano_solicitado; lojaCache.plano_solicitado_em = linha.plano_solicitado_em; }
        return linha;
      });
    },
    maisProcuradas: function () { return sb.rpc("mais_procuradas", { p_dias: 30 }).then(ok); },
    minhasAssinaturas: function () {
      return sb.from("assinaturas").select("plano, valor_mensal, status, inicio, proximo_vencimento, contatos_inclusos_mes").order("created_at", { ascending: false }).then(ok);
    },
    meusCreditos: function () {
      return sb.rpc("meus_creditos").then(function (r) { var d = ok(r); return (d && d[0]) || null; });
    }
  };

  window.Rede = {
    demo: demo, api: demo ? demoApi : sbApi, I: I, CIDADE: CIDADE, ESTADO: ESTADO,
    esc: esc, semAcento: semAcento, dinheiro: dinheiro, numeroBR: numeroBR, linkWhats: linkWhats,
    linkSeguro: linkSeguro, tempoAtras: tempoAtras, dataBR: dataBR, iniciais: iniciais, aviso: aviso,
    erroLegivel: erroLegivel, DIAS_FREQ: DIAS_FREQ, NOME_FREQ: NOME_FREQ, NOME_PLANO: NOME_PLANO, PLANOS_PAGOS: PLANOS_PAGOS, WHATSAPP_EQUIPE: WHATSAPP_EQUIPE,
    estoqueEmDia: estoqueEmDia,
    atualizadoHoje: atualizadoHoje
  };
})();
