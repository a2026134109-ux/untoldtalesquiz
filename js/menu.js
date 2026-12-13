// menu.js — comportamento do cabeçalho + reset do progresso na Home
(function () {
  'use strict';

  if (!window.UntoldContexto) return;

  var caminho = window.location.pathname.split('/').pop() || 'index.html';

  if (caminho === '' || caminho === 'index.html') {
    window.UntoldContexto.limpar();
  }
})();