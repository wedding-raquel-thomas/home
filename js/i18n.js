(function () {
  var STORAGE_KEY = 'siteLang';

  // Portuguese lives in the HTML itself; only English is kept here.
  var EN = {
    'title': 'Raquel & Tom’s Wedding',
    'hero.sub': 'The day we’ve been waiting for is almost here!',
    'couple.title': 'Save the Date!',
    'couple.date': 'July 14, 2027, Peterborough, England',
    'couple.invite': 'You are invited to be part of the most important ceremony of our lives',
    'couple.groom': 'Born in Northampton, England, in 1996, son of Helen Ruth Jones',
    'couple.bride': 'Born in Goiânia, Brazil, in July 1993, daughter of Leodolfo Nascimento and Mônica Auxiliadora',
    'event.kicker': 'Location &amp; Times',
    'event.title': 'Wedding Details',
    'event.ceremony': 'Ceremony',
    'event.party': 'Wedding Reception',
    'event.day': 'Wednesday 14',
    'event.month': 'July 2027',
    'gallery.title': 'A little more about us!',
    'rsvp.title': 'Will you celebrate with us?',
    'rsvp.lead': 'Please fill in the form below to confirm your attendance. Thank you!',
    'rsvp.name': 'Full name',
    'rsvp.going': 'Are you coming?',
    'rsvp.yes': 'Yes, I’ll be there!',
    'rsvp.no': 'Sorry, I can’t make it',
    'rsvp.plus': 'Plus-ones (only if already agreed with the couple)',
    'rsvp.diet': 'Dietary restrictions',
    'rsvp.msg': 'Message for the couple (optional)',
    'rsvp.send': 'Send RSVP',
    'rsvp.another': 'RSVP for someone else',
    'faq.title': 'FAQ',
    'faq.lead': 'More information about our special day!',
    'faq.q1': 'How do I get to the venues?',
    'faq.a1': 'We recommend <strong>going by car/Uber</strong> to both venues for convenience, and please keep an eye on the times so you <strong>don’t arrive late</strong>. Remember the wedding is on a <strong>Saturday</strong> and you will need <strong>2 trips</strong>: one to get to Nossa Senhora do Brasil Church and, after the ceremony, another to the reception venue, Palacete Rosa.',
    'faq.q2': 'Where can I park?',
    'faq.a2': 'Both Nossa Senhora do Brasil Parish and Palacete Rosa will have <strong>valet parking</strong>. In June 2024 it cost R$ 20 per car at the church and R$ 30 per car at Palacete Rosa. <strong>Don’t drink and drive!</strong>',
    'faq.q3': 'Is there a dress code?',
    'faq.a3': 'As the ceremony takes place in a church, we ask women <strong>not to wear dresses with low necklines or open backs</strong>, so please keep this in mind when planning your outfit.',
    'faq.q4': 'Can I bring a plus-one?',
    'faq.a4': 'Please <strong>ask us first</strong> whether it’s possible, as the guest count is fixed and <strong>people who are not on the list will not be allowed in!</strong>',
    'faq.q5': 'What gift should I give the couple?',
    'faq.a5': '<p>To celebrate this very special moment with you, we have lovingly put together a <strong>gift list</strong>.</p><p>We would prefer to receive the <strong>value of the gift in money</strong> rather than the item itself. That way we can decide together how best to use it in this new chapter of our lives.</p><p><strong>Thank you so much for your love, for being here and for being part of such an important moment for us!</strong></p>',
    'faq.q6': 'More questions?',
    'faq.a6': 'Send us a message!',
    'gifts.title': 'Gift List',
    'gifts.p1': 'Thank you for helping us in this new chapter of our lives!',
    'gifts.p2': 'We would prefer to receive the value of the gift in money or by PIX. But if you’d rather give us the item itself, please send us a message so we can make sure another guest isn’t giving the same thing!',
    'gifts.pix': 'PIX key: (62) 99943-3035',
    'gift.1': '1 Honeymoon share | Goal: 0/100',
    'gift.2': 'Mondial air fryer',
    'gift.3': 'Tramontina cookware set',
    'gift.4': 'Reclining sofa',
    'gift.5': 'Mondial stand mixer',
    'gift.6': 'Bohemia glass set',
    'gift.7': 'Oster coffee maker',
    'gift.8': 'Electrolux water filter',
    'gift.9': 'Philco electric oven',
    'gift.10': 'Fondue set',
    'gift.11': 'Oster blender',
    'gift.12': 'Britânia sandwich maker',
    'gift.13': 'Tramontina cutlery set',
    'gift.14': 'Panasonic microwave',
    'gift.15': 'Electrolux robot vacuum',
    'gift.16': 'Electrolux dishwasher',
    'gift.17': 'Consul washing machine',
    'gift.18': 'Brastemp 4-burner stove',
    'gift.19': 'Mondial electric grill',
    'gift.20': 'Porcelain dinnerware set',
    'gift.21': 'Zelo duvet',
    'gift.22': 'Spice rack',
    'gift.23': '5-piece towel set',
    'gift.24': '4-piece bed sheet set',
    'raffle.title': 'Raffle',
    'raffle.p1': 'We’re running a raffle to help Raquel’s parents travel to our party in England. The raffle is not part of the wedding gifts.',
    'raffle.p2': 'Each number costs R$ 20, paid by PIX.',
    'raffle.btn': 'See numbers and buy',
    'footer.copy': '&copy; Raquel &amp; Tom’s Wedding',

    'r.title': 'Raffle | Raquel & Tom’s Wedding',
    'r.h1': 'Raffle',
    'r.per': 'per number',
    'r.sold': 'sold',
    'r.avail': 'available',
    'r.buy': 'Buy numbers',
    'r.buy.lead': 'Each number costs R$ 20. Click the numbers you want on the grid below (up to 20). The numbers are only yours once your payment is confirmed.',
    'r.name': 'Your name',
    'r.name.ph': 'Full name',
    'r.chosen': 'Chosen:',
    'r.clear': 'Clear selection',
    'r.create': 'Create payment',
    'r.pay': 'Pay with PIX',
    'r.order': 'Order',
    'r.numbers': 'Numbers:',
    'r.amount': 'Amount:',
    'r.hold': 'The numbers are held for 30 minutes. After paying by PIX, send the receipt.',
    'r.expired': 'The 30-minute hold is over. If you have already paid, send the receipt anyway: if the numbers are still free, they stay yours.',
    'r.copy': 'Copy PIX code',
    'r.receipt': 'Receipt photo',
    'r.send': 'Send receipt',
    'r.cancel': 'Cancel and choose other numbers',
    'r.wait': 'Receipt sent',
    'r.wait.p': 'Got it. As soon as we confirm the payment, your numbers will show up here. You can keep this page open or come back later.',
    'r.another': 'Place another order',
    'r.yours': 'Your numbers',
    'r.keep': 'Keep this screen. Payment confirmed.',
    'r.more': 'Buy more',
    'r.board': 'Numbers',
    'r.legend': 'Click to choose. Grey = sold. Dark beige = held by someone else. Brown outline = your current choice. Solid brown = your confirmed numbers (on this phone only).',
    'r.back': 'Back to the website'
  };

  // Messages built in JavaScript or sent by the raffle system, keyed by the Portuguese text.
  var EN_TEXT = {
    'Demorou demais. Tente de novo.': 'This took too long. Please try again.',
    'Não conseguiu falar com o sistema da rifa.': 'Couldn’t reach the raffle system. Please try again.',
    'Não recebemos resposta. Tente de novo.': 'We didn’t get a reply. Please try again.',
    'nenhum ainda': 'none yet',
    'Pague o PIX abaixo': 'Pay the PIX below',
    'Comprovante recebido. Esperando confirmação.': 'Receipt received. Waiting for confirmation.',
    'Pagamento confirmado!': 'Payment confirmed!',
    'Reserva expirou.': 'Hold expired.',
    'Pedido cancelado.': 'Order cancelled.',
    'Falha ao carregar a rifa.': 'Failed to load the raffle.',
    'Informe seu nome.': 'Please enter your name.',
    'Clique nos números que quer na grade.': 'Click the numbers you want on the grid.',
    'Reservando números...': 'Holding numbers...',
    'Não deu para reservar.': 'Couldn’t hold the numbers.',
    'Erro ao criar pedido.': 'Error creating the order.',
    'Gerar pagamento': 'Create payment',
    'Não leu o arquivo.': 'Couldn’t read the file.',
    'Foto grande demais. Envie um print da tela do PIX.': 'Photo too large. Send a screenshot of the PIX screen.',
    'Imagem inválida.': 'Invalid image.',
    'Escolha a foto do comprovante.': 'Choose the receipt photo.',
    'Pedido não encontrado. Recarregue.': 'Order not found. Please reload the page.',
    'Enviando...': 'Sending...',
    'Falha ao enviar.': 'Failed to send.',
    'Erro ao enviar comprovante.': 'Error sending the receipt.',
    'Enviar comprovante': 'Send receipt',
    'Copiado!': 'Copied!',
    'Copiar código PIX': 'Copy PIX code',
    'Sistema ocupado. Tente de novo em alguns segundos.': 'System busy. Please try again in a few seconds.',
    'Escolha os números na grade.': 'Choose the numbers on the grid.',
    'Pedido inválido. Recarregue a página.': 'Invalid order. Please reload the page.',
    'Pedido não encontrado.': 'Order not found.',
    'Este pedido já foi confirmado.': 'This order has already been confirmed.',
    'Este pedido foi cancelado. Fale com os noivos.': 'This order was cancelled. Please contact the couple.',
    'Envie a foto do comprovante.': 'Send the receipt photo.',
    'Ação inválida.': 'Invalid action.',
    'Diga se você vai ou não.': 'Please tell us whether you’re coming.',
    'Enviar confirmação': 'Send RSVP',
    'Obrigado! Sua presença está confirmada. Nos vemos lá!': 'Thank you! Your attendance is confirmed. See you there!',
    'Que pena! Obrigado por avisar.': 'We’ll miss you! Thanks for letting us know.',
    'Não conseguimos enviar. Tente de novo ou mande mensagem para os noivos.': 'We couldn’t send it. Please try again or message the couple.'
  };

  var EN_PATTERNS = [
    [/^Máximo de (\d+) números por vez\.$/, 'Maximum of $1 numbers at a time.'],
    [/^Estes números não estão mais livres: (.+)\. Escolha outros\.$/, 'These numbers are no longer available: $1. Please choose others.'],
    [/^A reserva expirou e estes números já foram pegos: (.+)\. Fale com os noivos pelo WhatsApp com o comprovante\.$/, 'The hold expired and these numbers were taken: $1. Please send your receipt to the couple on WhatsApp.']
  ];

  function detect() {
    var fromUrl = (new URLSearchParams(location.search).get('lang') || '').toLowerCase();
    if (fromUrl === 'en' || fromUrl === 'pt') {
      try { localStorage.setItem(STORAGE_KEY, fromUrl); } catch (e) {}
      return fromUrl;
    }
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'pt') return saved;
    } catch (e) {}
    var nav = String(navigator.language || 'pt').toLowerCase();
    return nav.indexOf('pt') === 0 ? 'pt' : 'en';
  }

  var current = detect();

  function t(pt) {
    if (current !== 'en' || pt == null) return pt;
    var s = String(pt);
    if (EN_TEXT[s]) return EN_TEXT[s];
    for (var i = 0; i < EN_PATTERNS.length; i++) {
      if (EN_PATTERNS[i][0].test(s)) return s.replace(EN_PATTERNS[i][0], EN_PATTERNS[i][1]);
    }
    return s;
  }

  function apply() {
    document.documentElement.setAttribute('lang', current === 'en' ? 'en' : 'pt-BR');
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var asText = el.tagName === 'TITLE';
      if (el._i18nPt == null) el._i18nPt = asText ? el.textContent : el.innerHTML;
      var value = current === 'en' && EN[key] != null ? EN[key] : el._i18nPt;
      if (asText) el.textContent = value;
      else el.innerHTML = value;
    });
    document.querySelectorAll('[data-lang-only]').forEach(function (el) {
      el.style.display = el.getAttribute('data-lang-only') === current ? '' : 'none';
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-ph');
      if (el._i18nPh == null) el._i18nPh = el.getAttribute('placeholder') || '';
      el.setAttribute('placeholder', current === 'en' && EN[key] != null ? EN[key] : el._i18nPh);
    });
    document.querySelectorAll('.lang-toggle button').forEach(function (b) {
      var on = b.getAttribute('data-lang') === current;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function setLang(lang) {
    if (lang === current) return;
    current = lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    if (document.body.hasAttribute('data-i18n-reload')) {
      var url = new URL(location.href);
      url.searchParams.delete('lang');
      location.replace(url.toString());
      return;
    }
    apply();
    document.dispatchEvent(new CustomEvent('i18n:change', { detail: { lang: lang } }));
  }

  function addToggle() {
    var box = document.createElement('div');
    box.className = 'lang-toggle';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Idioma / Language');
    box.innerHTML = '<button type="button" data-lang="pt">PT</button><button type="button" data-lang="en">EN</button>';
    box.addEventListener('click', function (ev) {
      var b = ev.target.closest('button[data-lang]');
      if (b) setLang(b.getAttribute('data-lang'));
    });
    document.body.appendChild(box);
  }

  window.I18N = { t: t, lang: function () { return current; }, set: setLang };

  document.addEventListener('DOMContentLoaded', function () {
    addToggle();
    apply();
  });
})();
