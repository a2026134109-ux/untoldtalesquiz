// teste.js — interação do questionário + botões "Iniciar" e "Refazer"
(function () {
  'use strict';

  var contexto = window.UntoldContexto;

  // --- 1. "Iniciar" (Home) — limpa o progresso antes de começar ---
  document.querySelectorAll('[data-iniciar]').forEach(function (el) {
    el.addEventListener('click', function (ev) {
      ev.preventDefault();
      if (contexto) contexto.limpar();
      window.location.href = el.getAttribute('href') || 'pergunta-1.html';
    });
  });

  // --- 2. "Refazer" — limpa o progresso e volta para P0 ---
  document.querySelectorAll('[data-refazer]').forEach(function (el) {
    el.addEventListener('click', function (ev) {
      ev.preventDefault();
      if (contexto) contexto.limpar();
      window.location.href = el.getAttribute('href') || 'index.html';
    });
  });

  // --- 3. Lógica do questionário (só corre se houver form) ---
  var form = document.querySelector('.pergunta-form');
  if (!form || !contexto) return;

  var numero = Number(form.getAttribute('data-pergunta'));
  var botoes = Array.prototype.slice.call(form.querySelectorAll('.alternativa'));

  // Se o utilizador voltar atrás (histórico do browser), marca a escolha anterior.
  // Numa nova tentativa a Home já limpou, por isso isto só acontece
  // se o utilizador recarregar uma página de pergunta a meio.
  var anterior = contexto.obterResposta(numero);
  if (anterior) {
    botoes.forEach(function (b) {
      if (b.getAttribute('data-valor') === anterior) b.classList.add('selecionada');
    });
  }

  botoes.forEach(function (botao) {
    botao.addEventListener('click', function () {
      if (botao.disabled) return;
      botoes.forEach(function (b) { b.disabled = true; });

      var valor = botao.getAttribute('data-valor');
      botao.classList.add('selecionada');
      contexto.registarResposta(numero, valor);

      var main = form.closest('main');
      if (main) main.classList.add('fade-out');

      var proxima = numero < 6 ? 'pergunta-' + (numero + 1) + '.html' : null;

      setTimeout(function () {
        if (proxima) {
          window.location.href = proxima;
        } else {
          var resultado = contexto.calcularResultado();
          var mapa = {
            rainha: 'resultado-rainha.html',
            ursula: 'resultado-ursula.html',
            malevola: 'resultado-malevola.html',
            cruella: 'resultado-cruella.html'
          };
          window.location.href = mapa[resultado.vencedora] || 'resultado-rainha.html';
        }
      }, 280);
    });
  });

  var main = form.closest('main');
  if (main) main.classList.add('fade-in');
})();