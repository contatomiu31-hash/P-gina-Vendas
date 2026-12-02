(function(){
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Entrada suave ao rolar
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, {threshold: 0.12, rootMargin: '0px 0px -40px 0px'});
    items.forEach(function(el){
      var i = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      el.style.transitionDelay = Math.min(i, 6) * 90 + 'ms';
      io.observe(el);
    });
  } else {
    items.forEach(function(el){ el.classList.add('in'); });
  }

  // Capa do topo acompanha o mouse (só no computador)
  var tilt = document.querySelector('[data-tilt]');
  if (tilt && !reduce && window.matchMedia('(hover: hover)').matches){
    var book = tilt.querySelector('.book');
    document.querySelector('.hero').addEventListener('mousemove', function(e){
      var r = tilt.getBoundingClientRect();
      var x = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
      var y = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
      book.style.setProperty('--ry', (-12 + x * 18).toFixed(2) + 'deg');
      book.style.setProperty('--rx', (4 - y * 10).toFixed(2) + 'deg');
    });
  }

  // Galeria de páginas
  var pages = document.querySelector('.pages');
  document.querySelectorAll('.pg-btn').forEach(function(b){
    b.addEventListener('click', function(){
      if (!pages) return;
      var fig = pages.querySelector('figure');
      var step = fig ? fig.getBoundingClientRect().width + 26 : 300;
      pages.scrollBy({left: step * Number(b.getAttribute('data-dir')), behavior: reduce ? 'auto' : 'smooth'});
    });
  });

  // Barra de compra no celular: aparece depois do topo
  var mbar = document.querySelector('.mbar'), hero = document.querySelector('.hero');
  if (mbar && hero && 'IntersectionObserver' in window){
    new IntersectionObserver(function(e){ mbar.classList.toggle('show', !e[0].isIntersecting); }).observe(hero);
  } else if (mbar){ mbar.classList.add('show'); }
})();
