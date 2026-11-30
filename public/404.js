// Página 404 (public/404.html). Fica num arquivo próprio porque a CSP do site
// (vercel.json) não permite <script> embutido.
(function () {
  // Mesmo idioma do site: escolha salva ou idioma do navegador.
  var lang = 'pt';
  try {
    var saved = localStorage.getItem('portfolio-aero:lang');
    if (saved === 'pt' || saved === 'en') lang = saved;
    else lang = (navigator.language || 'pt').toLowerCase().indexOf('pt') === 0 ? 'pt' : 'en';
  } catch (e) {
    lang = (navigator.language || 'pt').toLowerCase().indexOf('pt') === 0 ? 'pt' : 'en';
  }
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  if (lang === 'en') document.title = 'Page not found (404) — Pedro Paulo de Lima';

  document.getElementById('path').textContent = location.pathname + location.search;

  // "% concluído": sobe até 100 e para. Sem redirecionar sozinho (quem lê devagar
  // ou usa leitor de tela decide quando voltar). Com movimento reduzido, vai direto a 100.
  var el = document.getElementById('percent');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) {
    el.textContent = '100';
    return;
  }
  var value = 0;
  var timer = setInterval(function () {
    value = Math.min(100, value + Math.ceil(Math.random() * 12));
    el.textContent = String(value);
    if (value >= 100) clearInterval(timer);
  }, 450);
})();
