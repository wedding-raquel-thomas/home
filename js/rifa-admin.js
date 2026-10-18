(function () {
  var cfg = window.RIFA_CONFIG || {};
  var SCRIPT_URL = (cfg.SCRIPT_URL || '').trim();
  var SENHA_KEY = 'rifaAdminSenha';

  function $(id) { return document.getElementById(id); }

  function money(n) {
    return 'R$ ' + Number(n).toFixed(2).replace('.', ',');
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function uuid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'r' + Date.now() + Math.random().toString(16).slice(2);
  }

  function jsonp(params) {
    return new Promise(function (resolve, reject) {
      var cb = 'rifaAdm' + Date.now() + Math.floor(Math.random() * 1000);
      var timeout = setTimeout(function () {
        cleanup();
        reject(new Error('Demorou demais.'));
      }, 25000);
      function cleanup() {
        clearTimeout(timeout);
        delete window[cb];
        if (script && script.parentNode) script.parentNode.removeChild(script);
      }
      window[cb] = function (data) {
        cleanup();
        resolve(data);
      };
      var script = document.createElement('script');
      var q = new URLSearchParams(params);
      q.set('callback', cb);
      script.src = SCRIPT_URL + (SCRIPT_URL.indexOf('?') === -1 ? '?' : '&') + q.toString();
      script.onerror = function () {
        cleanup();
        reject(new Error('Google ainda não liberou o sistema. Abra o link abaixo com willkulminare@gmail.com, clique em Permitir, e tente de novo.'));
      };
      document.body.appendChild(script);
    });
  }

  function postNoCors(payload) {
    return fetch(SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });
  }

  function sleep(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }

  function senha() {
    return sessionStorage.getItem(SENHA_KEY) || '';
  }

  function setMsg(text, isError) {
    var el = $('admin-msg');
    el.textContent = text || '';
    el.classList.toggle('is-hidden', !text);
    el.classList.toggle('is-error', !!isError);
  }

  function statusPt(s) {
    return {
      pendente: 'Aguardando pagamento',
      aguardando_aprovacao: 'Aguardando sua aprovação',
      pago: 'Pago',
      expirado: 'Expirado',
      cancelado: 'Cancelado'
    }[s] || s;
  }

  function drivePreview(url) {
    if (!url) return '';
    if (String(url).indexOf('data:image/') === 0) return url;
    var m = String(url).match(/\/d\/([a-zA-Z0-9_-]+)/);
    if (m) return 'https://drive.google.com/thumbnail?id=' + m[1] + '&sz=w800';
    return url;
  }

  function render(res) {
    var r = res.resumo || {};
    $('resumo').innerHTML =
      '<li><strong>' + (r.vendidos || 0) + '</strong> vendidos</li>' +
      '<li><strong>' + (r.reservados || 0) + '</strong> reservados</li>' +
      '<li><strong>' + (r.disponiveis || 0) + '</strong> livres</li>';

    var list = $('lista');
    var pedidos = res.pedidos || [];
    if (!pedidos.length) {
      list.innerHTML = '<div class="empty-state"><p>Nenhum pedido ainda.</p><p class="muted">Quando alguém comprar, o pedido aparece aqui para você aprovar.</p></div>';
      return;
    }
    list.innerHTML = pedidos.map(function (p) {
      var actions = '';
      if (p.status === 'aguardando_aprovacao' || p.status === 'pendente' || p.status === 'expirado') {
        actions =
          '<button class="btn btn-primary btn-sm" data-act="aprovar" data-id="' + esc(p.id) + '">Aprovar</button> ' +
          (p.status === 'expirado' ? '' : '<button class="btn btn-outline btn-sm" data-act="recusar" data-id="' + esc(p.id) + '">Recusar</button>');
      }
      var preview = drivePreview(p.comprovanteUrl);
      var img = preview
        ? (String(p.comprovanteUrl).indexOf('data:') === 0
          ? '<img class="comprovante-img" alt="Comprovante" src="' + esc(preview) + '">'
          : '<p><a href="' + esc(p.comprovanteUrl) + '" target="_blank" rel="noopener">Ver comprovante</a></p>' +
            '<img class="comprovante-img" alt="Comprovante" src="' + esc(preview) + '">')
        : '<p class="muted">Sem comprovante</p>';
      return (
        '<article class="pedido-card status-' + esc(p.status) + '">' +
          '<header><strong>#' + esc(p.id) + '</strong> · ' + esc(statusPt(p.status)) + '</header>' +
          '<p>' + esc(p.nome) + ' · ' + esc(p.quantidade) + ' número(s) · ' + money(p.valor) + '</p>' +
          '<p>Números: ' + esc(p.numerosTexto || '—') + '</p>' +
          img +
          '<div class="pedido-actions">' + actions + '</div>' +
        '</article>'
      );
    }).join('');
  }

  function renderConfirmacoes(lista) {
    lista = lista || [];
    var sim = lista.filter(function (c) { return c.presenca === 'sim'; });
    $('rsvp-resumo').innerHTML =
      '<li><strong>' + sim.length + '</strong> vão</li>' +
      '<li><strong>' + (lista.length - sim.length) + '</strong> não vão</li>';
    if (!lista.length) {
      $('rsvp-lista').innerHTML = '<p class="muted">Ninguém confirmou ainda.</p>';
      return;
    }
    $('rsvp-lista').innerHTML = lista.map(function (c) {
      var extras = [
        c.acompanhantes ? 'Acompanhantes: ' + esc(c.acompanhantes) : '',
        c.whatsapp ? 'WhatsApp: ' + esc(c.whatsapp) : '',
        c.restricao ? 'Restrição: ' + esc(c.restricao) : '',
        c.mensagem ? 'Mensagem: ' + esc(c.mensagem) : ''
      ].filter(Boolean).map(function (x) { return '<p>' + x + '</p>'; }).join('');
      var quando = c.criadoEm ? new Date(c.criadoEm).toLocaleString('pt-BR') : '';
      return (
        '<article class="pedido-card status-' + (c.presenca === 'sim' ? 'pago' : 'cancelado') + '">' +
          '<header><strong>' + esc(c.nome) + '</strong> · ' + (c.presenca === 'sim' ? 'Vai' : 'Não vai') +
          (c.idioma === 'en' ? ' · inglês' : '') + ' <span class="muted">' + esc(quando) + '</span></header>' +
          extras +
        '</article>'
      );
    }).join('');
  }

  async function carregar() {
    setMsg('Carregando...');
    var res = await jsonp({ action: 'adminListar', senha: senha() });
    if (!res.ok) throw new Error(res.error || 'Falha ao listar.');
    setMsg('');
    render(res);
    renderConfirmacoes(res.confirmacoes);
  }

  async function postAndWait(payload) {
    var requestId = uuid();
    payload.requestId = requestId;
    payload.senha = senha();
    await postNoCors(payload);
    for (var i = 0; i < 30; i++) {
      await sleep(900);
      var r = await jsonp({ action: 'consultarRequest', requestId: requestId });
      if (r && !r.pending) return r;
    }
    return { ok: false, error: 'Sem resposta do sistema. Clique em Atualizar e confira.' };
  }

  async function agir(act, pedidoId) {
    setMsg(act === 'aprovar' ? 'Aprovando...' : 'Recusando...');
    var res = await postAndWait({ action: act === 'aprovar' ? 'adminAprovar' : 'adminRecusar', pedidoId: pedidoId });
    await carregar();
    if (!res.ok) return setMsg(res.error || 'Não deu certo.', true);
    setMsg(act === 'aprovar'
      ? 'Pedido ' + pedidoId + ' aprovado.'
      : 'Pedido ' + pedidoId + ' recusado. Números liberados.');
  }

  async function venderExterno(ev) {
    ev.preventDefault();
    var numeros = $('externo-numeros').value;
    var nome = $('externo-nome').value.trim();
    if (!numeros.trim()) return setMsg('Digite os números.', true);
    $('btn-externo').disabled = true;
    setMsg('Marcando como vendidos...');
    try {
      var res = await postAndWait({ action: 'adminVenderExterno', numeros: numeros, nome: nome });
      await carregar();
      if (!res.ok) return setMsg(res.error || 'Não deu certo.', true);
      $('externo-numeros').value = '';
      setMsg('Marcados como vendidos: ' + (res.pedido && res.pedido.numerosTexto) + '.');
    } finally {
      $('btn-externo').disabled = false;
    }
  }

  function init() {
    var liberar = $('link-liberar');
    if (liberar && SCRIPT_URL) {
      liberar.href = SCRIPT_URL + '?action=status';
    }
    if (!SCRIPT_URL) {
      $('login').classList.add('is-hidden');
      $('painel').classList.add('is-hidden');
      setMsg('Cole a URL do Apps Script em js/rifa-config.js', true);
      return;
    }

    $('form-login').addEventListener('submit', function (ev) {
      ev.preventDefault();
      sessionStorage.setItem(SENHA_KEY, $('senha').value);
      $('login').classList.add('is-hidden');
      $('painel').classList.remove('is-hidden');
      carregar().catch(function (err) {
        setMsg(err.message, true);
        $('login').classList.remove('is-hidden');
        $('painel').classList.add('is-hidden');
        sessionStorage.removeItem(SENHA_KEY);
      });
    });

    $('form-externo').addEventListener('submit', function (ev) {
      venderExterno(ev).catch(function (err) { setMsg(err.message, true); });
    });

    $('btn-atualizar').addEventListener('click', function () {
      carregar().catch(function (err) { setMsg(err.message, true); });
    });

    $('lista').addEventListener('click', function (ev) {
      var btn = ev.target.closest('button[data-act]');
      if (!btn) return;
      agir(btn.getAttribute('data-act'), btn.getAttribute('data-id'))
        .catch(function (err) { setMsg(err.message, true); });
    });

    if (senha()) {
      $('login').classList.add('is-hidden');
      $('painel').classList.remove('is-hidden');
      carregar().catch(function (err) {
        setMsg(err.message, true);
        $('login').classList.remove('is-hidden');
        $('painel').classList.add('is-hidden');
      });
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
