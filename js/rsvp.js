(function () {
  var cfg = window.RIFA_CONFIG || {};
  var SCRIPT_URL = (cfg.SCRIPT_URL || '').trim();

  function $(id) { return document.getElementById(id); }

  function t(s) { return window.I18N ? I18N.t(s) : s; }

  function uuid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'r' + Date.now() + Math.random().toString(16).slice(2);
  }

  function sleep(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }

  function jsonp(params) {
    return new Promise(function (resolve, reject) {
      var cb = 'rsvpCb' + Date.now() + Math.floor(Math.random() * 1000);
      var script = document.createElement('script');
      var timeout = setTimeout(function () { cleanup(); reject(new Error('timeout')); }, 20000);
      function cleanup() {
        clearTimeout(timeout);
        delete window[cb];
        if (script.parentNode) script.parentNode.removeChild(script);
      }
      window[cb] = function (data) { cleanup(); resolve(data); };
      var q = new URLSearchParams(params);
      q.set('callback', cb);
      script.src = SCRIPT_URL + (SCRIPT_URL.indexOf('?') === -1 ? '?' : '&') + q.toString();
      script.onerror = function () { cleanup(); reject(new Error('network')); };
      document.body.appendChild(script);
    });
  }

  async function postAndWait(payload) {
    await fetch(SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });
    for (var i = 0; i < 30; i++) {
      await sleep(900);
      var r = null;
      try { r = await jsonp({ action: 'consultarRequest', requestId: payload.requestId }); } catch (e) {}
      if (r && !r.pending) return r;
    }
    return null;
  }

  function setError(msg) {
    $('rsvp-erro').textContent = msg || '';
    $('rsvp-erro').classList.toggle('is-hidden', !msg);
  }

  function presenca() {
    var el = document.querySelector('input[name="rsvp-presenca"]:checked');
    return el ? el.value : '';
  }

  function syncChoice() {
    document.querySelector('.rsvp-only-yes').classList.toggle('is-hidden', presenca() === 'nao');
  }

  var requestId = null;

  async function enviar(ev) {
    ev.preventDefault();
    setError('');
    var nome = $('rsvp-nome').value.trim();
    var vai = presenca();
    if (nome.length < 2) return setError(t('Informe seu nome.'));
    if (!vai) return setError(t('Diga se você vai ou não.'));
    if (!SCRIPT_URL) return setError(t('Não conseguimos enviar. Tente de novo ou mande mensagem para os noivos.'));

    var btn = $('btn-rsvp');
    btn.disabled = true;
    btn.textContent = t('Enviando...');
    // Same id on retry, so a double submit is saved only once.
    requestId = requestId || uuid();
    try {
      var res = await postAndWait({
        action: 'confirmarPresenca',
        requestId: requestId,
        nome: nome,
        presenca: vai,
        acompanhantes: vai === 'sim' ? $('rsvp-acompanhantes').value : '',
        restricao: vai === 'sim' ? $('rsvp-restricao').value : '',
        whatsapp: $('rsvp-whatsapp').value,
        mensagem: $('rsvp-mensagem').value,
        idioma: window.I18N ? I18N.lang() : 'pt'
      });
      if (!res || !res.ok) {
        if (res && res.error) requestId = null;
        return setError(t((res && res.error) || 'Não conseguimos enviar. Tente de novo ou mande mensagem para os noivos.'));
      }
      requestId = null;
      $('rsvp-ok-texto').textContent = vai === 'sim'
        ? t('Obrigado! Sua presença está confirmada. Nos vemos lá!')
        : t('Que pena! Obrigado por avisar.');
      $('form-rsvp').classList.add('is-hidden');
      $('rsvp-ok').classList.remove('is-hidden');
    } catch (err) {
      setError(t('Não conseguimos enviar. Tente de novo ou mande mensagem para os noivos.'));
    } finally {
      btn.disabled = false;
      btn.textContent = t('Enviar confirmação');
    }
  }

  function outra() {
    $('form-rsvp').reset();
    syncChoice();
    setError('');
    $('rsvp-ok').classList.add('is-hidden');
    $('form-rsvp').classList.remove('is-hidden');
  }

  document.addEventListener('DOMContentLoaded', function () {
    var form = $('form-rsvp');
    if (!form) return;
    form.addEventListener('submit', enviar);
    form.addEventListener('change', syncChoice);
    $('btn-rsvp-outra').addEventListener('click', outra);
    document.addEventListener('i18n:change', function () { setError(''); });
  });
})();
