(function () {
  var CSS =
    '.mobile-menu-btn{display:none;width:42px;height:42px;border-radius:8px;background:none;border:none;cursor:pointer;align-items:center;justify-content:center;color:#111;flex-shrink:0;margin-right:6px}' +
    '.mobile-menu-btn:hover{background:rgba(0,0,0,.06)}' +
    '.mobile-menu-btn svg{width:22px;height:22px}' +
    '.mm-overlay{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:998;opacity:0;pointer-events:none;transition:opacity .25s ease}' +
    '.mm-overlay.on{opacity:1;pointer-events:auto}' +
    '.mm-drawer{position:fixed;top:0;left:0;bottom:0;width:min(320px,88vw);background:#fff;z-index:999;transform:translateX(-100%);transition:transform .3s cubic-bezier(.4,0,.2,1);overflow-y:auto;display:flex;flex-direction:column;box-shadow:4px 0 24px rgba(0,0,0,.15)}' +
    '.mm-drawer.on{transform:translateX(0)}' +
    '.mm-drawer-head{display:flex;align-items:center;justify-content:space-between;padding:18px 20px;border-bottom:1px solid #eee}' +
    '.mm-drawer-head img{height:28px}' +
    '.mm-drawer-head .mm-close{width:36px;height:36px;border:none;background:#f0f0f0;border-radius:50%;font-size:1.1rem;cursor:pointer;color:#111;display:flex;align-items:center;justify-content:center}' +
    '.mm-drawer-cat{padding:8px 0}' +
    '.mm-drawer-cat>button{width:100%;padding:14px 20px;background:none;border:none;text-align:left;font-size:.95rem;font-weight:700;color:#111;display:flex;align-items:center;justify-content:space-between;cursor:pointer;font-family:inherit}' +
    '.mm-drawer-cat>button:hover{background:#fafafa}' +
    '.mm-drawer-cat .mm-arr{font-size:.65rem;color:#888;transition:transform .2s}' +
    '.mm-drawer-cat.open .mm-arr{transform:rotate(180deg)}' +
    '.mm-drawer-sub{display:none;background:#fafafa;padding:4px 0}' +
    '.mm-drawer-cat.open .mm-drawer-sub{display:block}' +
    '.mm-drawer-sub a{display:block;padding:11px 36px;font-size:.88rem;color:#444;font-weight:500}' +
    '.mm-drawer-sub a:hover{background:#f0f0f0;color:#111}' +
    '.mm-drawer-foot{margin-top:auto;padding:16px 20px;border-top:1px solid #eee}' +
    '.mm-drawer-foot a{display:block;padding:8px 0;font-size:.85rem;color:#555}' +
    '@media (max-width:768px){.mobile-menu-btn{display:inline-flex}.main-nav{display:none!important}.header-inner{grid-template-columns:auto 1fr auto!important;padding:0 16px!important;height:56px!important}.logo-center img{height:28px!important}.logo-center a{font-size:1rem!important}.corp-link{display:none!important}.icon-btn{width:36px!important;height:36px!important}}';

  var DRAWER_HTML =
    '<div class="mm-overlay" id="mmOverlay"></div>' +
    '<aside class="mm-drawer" id="mmDrawer">' +
      '<div class="mm-drawer-head">' +
        '<a href="index.html"><img src="https://loja.elements.com.br/cdn/shop/files/Prancheta_1_6_1_1.png?v=1720108403&width=300" alt="Elements"></a>' +
        '<button class="mm-close" id="mmClose" aria-label="Fechar">✕</button>' +
      '</div>' +
      '<div class="mm-drawer-cat" id="mmCat-cad"><button>Cadeiras<span class="mm-arr">▼</span></button>' +
        '<div class="mm-drawer-sub">' +
          '<a href="colecao.html">Cadeiras Ergonômicas</a>' +
          '<a href="colecao-gamer.html">Cadeiras Gamer</a>' +
          '<a href="colecao-altos.html">Cadeiras para Altos</a>' +
          '<a href="openbox.html">Open Box</a>' +
          '<a href="colecao-todas.html">Ver Todas</a>' +
        '</div>' +
      '</div>' +
      '<div class="mm-drawer-cat" id="mmCat-ace"><button>Acessórios<span class="mm-arr">▼</span></button>' +
        '<div class="mm-drawer-sub">' +
          '<a href="colecao-suportes.html">Suportes de Monitor</a>' +
          '<a href="colecao-moveis.html">Organizador de Fios</a>' +
        '</div>' +
      '</div>' +
      '<div class="mm-drawer-cat" id="mmCat-mov"><button>Móveis<span class="mm-arr">▼</span></button>' +
        '<div class="mm-drawer-sub">' +
          '<a href="colecao-moveis.html">Ver Todos</a>' +
          '<a href="colecao-gaveteiros.html">Gaveteiro</a>' +
          '<a href="colecao-armarios.html">Armários</a>' +
          '<a href="colecao-corporativa.html">Corporativa</a>' +
          '<a href="colecao-banquetas.html">Banqueta</a>' +
          '<a href="colecao-tampos.html">Tampos</a>' +
        '</div>' +
      '</div>' +
      '<div class="mm-drawer-cat" id="mmCat-mes"><button>Mesas<span class="mm-arr">▼</span></button>' +
        '<div class="mm-drawer-sub">' +
          '<a href="colecao-mesas.html">Ver Todas</a>' +
        '</div>' +
      '</div>' +
      '<div class="mm-drawer-foot">' +
        '<a href="#">Venda Corporativa</a>' +
        '<a href="carrinho.html">Meu Carrinho</a>' +
      '</div>' +
    '</aside>';

  var BTN_HTML =
    '<button class="mobile-menu-btn" id="mmBtn" aria-label="Menu">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>' +
    '</button>';

  function init() {
    if (document.getElementById('mmDrawer')) return;
    var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s);
    var wrap = document.createElement('div'); wrap.innerHTML = DRAWER_HTML;
    while (wrap.firstChild) document.body.appendChild(wrap.firstChild);
    var headerInner = document.querySelector('.header-inner');
    if (headerInner) {
      var b = document.createElement('div'); b.innerHTML = BTN_HTML;
      headerInner.insertBefore(b.firstChild, headerInner.firstChild);
    }
    var btn = document.getElementById('mmBtn');
    var drawer = document.getElementById('mmDrawer');
    var overlay = document.getElementById('mmOverlay');
    var close = document.getElementById('mmClose');
    function open() { drawer.classList.add('on'); overlay.classList.add('on'); document.body.style.overflow = 'hidden'; }
    function shut() { drawer.classList.remove('on'); overlay.classList.remove('on'); document.body.style.overflow = ''; }
    if (btn) btn.onclick = open;
    if (close) close.onclick = shut;
    if (overlay) overlay.onclick = shut;
    document.querySelectorAll('.mm-drawer-cat>button').forEach(function (b) {
      b.onclick = function () { b.parentElement.classList.toggle('open'); };
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') shut(); });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else { init(); }
})();
