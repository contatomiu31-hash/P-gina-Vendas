

// Cartão de embarque do topo: troca o destino a cada 3,5 segundos
(function(){
  var pass = document.querySelector('.pass');
  if (!pass || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var fotos = pass.querySelectorAll('.pass-photo img'), nome = pass.querySelector('.pass-dest b'), para = pass.querySelector('.to'), i = 0;
  if (fotos.length < 2) return;
  setInterval(function(){
    if (document.hidden) return;
    fotos[i].classList.remove('on');
    i = (i + 1) % fotos.length;
    fotos[i].classList.add('on');
    pass.classList.add('swap');
    setTimeout(function(){
      nome.textContent = fotos[i].getAttribute('data-name');
      para.textContent = fotos[i].getAttribute('data-to');
      pass.classList.remove('swap');
    }, 350);
  }, 3500);
})();
