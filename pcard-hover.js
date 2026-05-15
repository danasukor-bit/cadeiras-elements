(function () {
  var CDN = 'https://loja.elements.com.br/cdn/shop/files/';
  var HOVER = {
    serena: CDN + 'Cadeira_ergonomica_SERENA.jpg?v=1776695248&width=400',
    samaia: CDN + 'cadeira-ergonomica-Samaia-BrancaeCinza-8copia3.jpg?v=1771965615&width=400',
    aiven: CDN + 'cadeira-ergonomica-elements-Aiven-ambientada.jpg?v=1767897628&width=400',
    albari: CDN + 'cadeira-ergonomica-Albari-Ambientada.jpg?v=1769115380&width=400',
    rasala: CDN + 'Cadeira-ergonomica-rasala-Ambientada_d7e7de62-eac6-44f8-86c1-aaa5f8340f83.jpg?v=1773689324&width=400',
    sophy: CDN + 'Cadeira-ergonomica-Sophy-Ambientada_copia.jpg?v=1776388463&width=400',
    vertta: CDN + 'Cadeira-ergonomica-Vertta-Pro_Ambientada-41_c2d33884-e40b-4e98-ac6f-ff9c22dd620e.webp?v=1764108413&width=400',
    'vertta-special': CDN + 'Cadeira-ergonomica-Vertta-Pro_Ambientada-41_c2d33884-e40b-4e98-ac6f-ff9c22dd620e.webp?v=1764108413&width=400',
    'vertta-pro': CDN + 'Cadeira-ergonomica-Vertta-Pro_Ambientada-41_c2d33884-e40b-4e98-ac6f-ff9c22dd620e.webp?v=1764108413&width=400',
    eterea: CDN + 'cadeira-ergonomica-Eterea-Preta.jpg?v=1773774352&width=400',
    calaena: CDN + 'cadeira-ergonomica-elements-Calaena-Kano-preta-3_ad44560c-bb18-43f0-9d5e-3e6c812d5b12.jpg?v=1775742618&width=400',
    egea: CDN + 'cadeira-ergonomica-elements-Egea-ambientada.jpg?v=1772496455&width=400',
    galatea: CDN + 'cadeira-ergonomica-Galatea-ambientada_0ae14bf8-dee3-438c-ac44-a43df106ea41.jpg?v=1773691161&width=400',
    vector: CDN + 'cadeira-ergonomica-Vector-Ambientada.png?v=1774891885&width=400',
    nimea: CDN + 'cadeira-ergonomica-Nimea-Ambientada-15.jpg?v=1772108989&width=400',
    aniara: CDN + 'cadeira-ergonomica-Aniara-Ambientada.jpg?v=1769189157&width=400',
    magna: CDN + 'Cadeira_Magna-ambientada.jpg?v=1770302132&width=400',
    lunari: CDN + 'CadeiraLunariFearles-Ambientada-16.jpg?v=1768243314&width=400',
    'lunari-fearless': CDN + 'CadeiraLunariFearles-Ambientada-16.jpg?v=1768243314&width=400',
    astra: CDN + 'Astra_e_Mish_Ambientada_-_08-02-2024-21.jpg?v=1737720832&width=400',
    'astra-pro': CDN + 'cadeira-ergonomica-astra-pro-01.jpg?v=1740414539&width=400',
    'ob-albari': CDN + 'cadeira-ergonomica-Albari-Ambientada.jpg?v=1769115380&width=400'
  };

  var CSS =
    '.pcard-img{position:relative}' +
    '.pcard-img-alt{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:center;padding:8px;opacity:0;pointer-events:none;background:#fff;}' +
    '@media (hover:hover) and (min-width:769px){' +
      '.pcard-img-alt{transition:opacity .35s ease, transform .35s ease;}' +
      '.pcard-img-main{transition:opacity .35s ease, transform .35s ease;}' +
      '.pcard:hover .pcard-img-alt{opacity:1;transform:scale(1.05);}' +
      '.pcard:hover .pcard-img-main{opacity:0;}' +
    '}';

  function injectStyle() {
    if (document.getElementById('pcard-hover-style')) return;
    var s = document.createElement('style');
    s.id = 'pcard-hover-style';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function init() {
    injectStyle();
    var cards = document.querySelectorAll('.pcard');
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var href = card.getAttribute('href') || '';
      var m = href.match(/[?&]id=([\w-]+)/);
      if (!m) continue;
      var id = m[1];
      var url = HOVER[id];
      if (!url) continue;
      var wrap = card.querySelector('.pcard-img');
      if (!wrap || wrap.querySelector('.pcard-img-alt')) continue;
      var mainImg = wrap.querySelector('img');
      if (!mainImg) continue;
      mainImg.classList.add('pcard-img-main');
      var alt = document.createElement('img');
      alt.className = 'pcard-img-alt';
      alt.loading = 'lazy';
      alt.alt = (mainImg.alt || '') + ' (verso)';
      alt.src = url;
      wrap.insertBefore(alt, mainImg.nextSibling);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
