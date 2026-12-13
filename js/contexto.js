// contexto.js — gestão de progresso (sessionStorage)
(function () {
  'use strict';

  var CHAVE_TESTE = 'untoldtales:teste';

  function ler() {
    try {
      var raw = sessionStorage.getItem(CHAVE_TESTE);
      return raw ? JSON.parse(raw) : { respostas: {}, atual: 0, resultados: null };
    } catch (e) {
      return { respostas: {}, atual: 0, resultados: null };
    }
  }

  function gravar(dados) {
    try {
      sessionStorage.setItem(CHAVE_TESTE, JSON.stringify(dados));
    } catch (e) { /* ignora quota */ }
  }

  function apagar() {
    try { sessionStorage.removeItem(CHAVE_TESTE); } catch (e) {}
  }

  function registarResposta(numero, valor) {
    var dados = ler();
    dados.respostas[String(numero)] = valor;
    dados.atual = Math.max(dados.atual, Number(numero));
    gravar(dados);
    return dados;
  }

  function obterResposta(numero) {
    return ler().respostas[String(numero)] || null;
  }

  function obterRespostas() {
    return ler().respostas;
  }

  function calcularResultado() {
    var respostas = obterRespostas();
    var contagem = { rainha: 0, ursula: 0, malevola: 0, cruella: 0 };
    Object.keys(respostas).forEach(function (k) {
      var v = respostas[k];
      if (Object.prototype.hasOwnProperty.call(contagem, v)) contagem[v] += 1;
    });

    var max = Math.max(contagem.rainha, contagem.ursula, contagem.malevola, contagem.cruella);
    var empatadas = Object.keys(contagem).filter(function (k) { return contagem[k] === max; });

    var escolhida = empatadas[Math.floor(Math.random() * empatadas.length)];

    var dados = ler();
    dados.resultados = { contagem: contagem, vencedora: escolhida };
    gravar(dados);
    return dados.resultados;
  }

  function limpar() { apagar(); }

  window.UntoldContexto = {
    ler: ler,
    gravar: gravar,
    registarResposta: registarResposta,
    obterResposta: obterResposta,
    obterRespostas: obterRespostas,
    calcularResultado: calcularResultado,
    limpar: limpar
  };
})();