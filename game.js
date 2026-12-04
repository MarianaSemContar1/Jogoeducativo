/*
 * FLORESTA DAS PLANTAS — Jogo educativo de Ciências
 * Conteúdo: partes da planta (raiz, caule, folha, flor, fruto)
 * Mecânica: arrastar o nome da parte para o lugar certo na planta
 *
 * Contrato com o portal (não mudar):
 *  - avisa que carregou (vrgame:ready)
 *  - escuta tema (vrgame:theme) e tela cheia (vrgame:fullscreen)
 *  - avisa quando termina (vrgame:finish) com score, maxScore, timeMs e detail
 *  - avisa a altura quando a tela muda (vrgame:resize)
 */
(function () {
  "use strict";

  // ------------------ CONFIGURAÇÃO DO JOGO ------------------
  var CONFIG = {
    title: "Floresta das Plantas",
    totalPlantas: 8,
    pontosPorAcerto: 1
  };

  // Cada planta tem as partes que o jogador precisa encaixar.
  // "x" e "y" são posições em porcentagem dentro do tabuleiro.
  var PLANTAS = [
    {
      nome: "Muda pequena",
      partes: [
        { id: "raiz",  rotulo: "Raiz",  x: 50, y: 78, dica: "Fixa a planta no solo e puxa água." },
        { id: "caule", rotulo: "Caule", x: 50, y: 58, dica: "Sustenta a planta e leva água até as folhas." },
        { id: "folha", rotulo: "Folha", x: 68, y: 42, dica: "Produz o alimento pela fotossíntese." }
      ]
    },
    {
      nome: "Planta do quintal",
      partes: [
        { id: "raiz",  rotulo: "Raiz",  x: 50, y: 78, dica: "Fixa a planta no solo e puxa água." },
        { id: "caule", rotulo: "Caule", x: 50, y: 58, dica: "Sustenta a planta e leva água até as folhas." },
        { id: "folha", rotulo: "Folha", x: 30, y: 44, dica: "Produz o alimento pela fotossíntese." },
        { id: "flor",  rotulo: "Flor",  x: 50, y: 26, dica: "Atrai polinizadores e forma o fruto." }
      ]
    },
    {
      nome: "Flor do jardim",
      partes: [
        { id: "raiz",  rotulo: "Raiz",  x: 50, y: 80, dica: "Fixa a planta no solo e puxa água." },
        { id: "caule", rotulo: "Caule", x: 50, y: 60, dica: "Sustenta a planta e leva água até as folhas." },
        { id: "folha", rotulo: "Folha", x: 28, y: 48, dica: "Produz o alimento pela fotossíntese." },
        { id: "flor",  rotulo: "Flor",  x: 50, y: 24, dica: "Atrai polinizadores e forma o fruto." },
        { id: "fruto", rotulo: "Fruto", x: 72, y: 44, dica: "Guarda as sementes da planta." }
      ]
    },
    {
      nome: "Árvore do bosque",
      partes: [
        { id: "raiz",  rotulo: "Raiz",  x: 50, y: 82, dica: "Fixa a planta no solo e puxa água." },
        { id: "caule", rotulo: "Caule", x: 50, y: 60, dica: "Sustenta a planta e leva água até as folhas." },
        { id: "folha", rotulo: "Folha", x: 26, y: 38, dica: "Produz o alimento pela fotossíntese." },
        { id: "flor",  rotulo: "Flor",  x: 74, y: 30, dica: "Atrai polinizadores e forma o fruto." },
        { id: "fruto", rotulo: "Fruto", x: 74, y: 52, dica: "Guarda as sementes da planta." }
      ]
    },
    {
      nome: "Mata verde",
      partes: [
        { id: "raiz",  rotulo: "Raiz",  x: 50, y: 82, dica: "Fixa a planta no solo e puxa água." },
        { id: "caule", rotulo: "Caule", x: 50, y: 60, dica: "Sustenta a planta e leva água até as folhas." },
        { id: "folha", rotulo: "Folha", x: 28, y: 36, dica: "Produz o alimento pela fotossíntese." },
        { id: "flor",  rotulo: "Flor",  x: 72, y: 28, dica: "Atrai polinizadores e forma o fruto." },
        { id: "fruto", rotulo: "Fruto", x: 72, y: 50, dica: "Guarda as sementes da planta." }
      ]
    },
    {
      nome: "Pomar",
      partes: [
        { id: "raiz",  rotulo: "Raiz",  x: 50, y: 84, dica: "Fixa a planta no solo e puxa água." },
        { id: "caule", rotulo: "Caule", x: 50, y: 62, dica: "Sustenta a planta e leva água até as folhas." },
        { id: "folha", rotulo: "Folha", x: 26, y: 42, dica: "Produz o alimento pela fotossíntese." },
        { id: "flor",  rotulo: "Flor",  x: 74, y: 36, dica: "Atrai polinizadores e forma o fruto." },
        { id: "fruto", rotulo: "Fruto", x: 74, y: 58, dica: "Guarda as sementes da planta." }
      ]
    },
    {
      nome: "Grande árvore",
      partes: [
        { id: "raiz",  rotulo: "Raiz",  x: 50, y: 84, dica: "Fixa a planta no solo e puxa água." },
        { id: "caule", rotulo: "Caule", x: 50, y: 62, dica: "Sustenta a planta e leva água até as folhas." },
        { id: "folha", rotulo: "Folha", x: 24, y: 38, dica: "Produz o alimento pela fotossíntese." },
        { id: "flor",  rotulo: "Flor",  x: 76, y: 32, dica: "Atrai polinizadores e forma o fruto." },
        { id: "fruto", rotulo: "Fruto", x: 76, y: 56, dica: "Guarda as sementes da planta." }
      ]
    },
    {
      nome: "Floresta das Plantas",
      partes: [
        { id: "raiz",  rotulo: "Raiz",  x: 50, y: 84, dica: "Fixa a planta no solo e puxa água." },
        { id: "caule", rotulo: "Caule", x: 50, y: 62, dica: "Sustenta a planta e leva água até as folhas." },
        { id: "folha", rotulo: "Folha", x: 24, y: 38, dica: "Produz o alimento pela fotossíntese." },
        { id: "flor",  rotulo: "Flor",  x: 76, y: 32, dica: "Atrai polinizadores e forma o fruto." },
        { id: "fruto", rotulo: "Fruto", x: 76, y: 56, dica: "Guarda as sementes da planta." }
      ]
    }
  ];

  // ------------------ ESTADO DO JOGO ------------------
  var estado = {
    pontuacao: 0,
    erros: 0,
    indicePlanta: 0,
    partesFaltando: 0,
    comecou: false,
    terminou: false,
    iniciadoEm: null,
    timerId: null
  };

  // Elementos da tela
  var tela = {
    tabuleiro: document.getElementById("board"),
    pontuacao: document.getElementById("round"),
    erros: document.getElementById("errors"),
    total: document.getElementById("total"),
    dicaInicio: document.getElementById("start-hint"),
    reiniciar: document.getElementById("restart"),
    comecar: document.getElementById("start"),
    resultado: document.getElementById("result"),
    textoResultado: document.getElementById("result-text"),
    jogarDeNovo: document.getElementById("play-again"),
    titulo: document.getElementById("title")
  };

  var maxPontos = PLANTAS.length * 5;

  window.parent.postMessage({ type: "vrgame:ready" }, "*");

  // ------------------ UTILITÁRIOS ------------------
  function formatarTempo(ms) {
    return (ms / 1000).toFixed(1).replace(".", ",") + "s";
  }

  function iniciarTimer() {
    if (estado.iniciadoEm) return;
    estado.iniciadoEm = Date.now();
    estado.timerId = window.setInterval(function () {
      document.title = CONFIG.title + " · " + formatarTempo(Date.now() - estado.iniciadoEm);
    }, 500);
  }

  function pararTimer() {
    if (estado.timerId) {
      window.clearInterval(estado.timerId);
      estado.timerId = null;
    }
  }

  // ------------------ DESENHOS DE CADA PARTE ------------------
  // Cada parte vira um "desenho" feito com formas (SVG inline, sem imagem externa).
  function desenhoDaParte(id) {
    if (id === "raiz") {
      return '' +
        '<svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">' +
        '  <path d="M50 5 Q 40 40 30 70 Q 25 85 15 95" stroke="#8d6e4a" stroke-width="6" fill="none" stroke-linecap="round"/>' +
        '  <path d="M50 5 Q 55 45 60 75 Q 65 88 78 95" stroke="#8d6e4a" stroke-width="6" fill="none" stroke-linecap="round"/>' +
        '  <path d="M50 5 L 50 85" stroke="#6b4f30" stroke-width="7" fill="none" stroke-linecap="round"/>' +
        '</svg>';
    }
    if (id === "caule") {
      return '' +
        '<svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">' +
        '  <rect x="44" y="0" width="12" height="100" rx="6" fill="#2e7d32"/>' +
        '  <rect x="47" y="0" width="4" height="100" rx="2" fill="#66bb6a" opacity="0.7"/>' +
        '</svg>';
    }
    if (id === "folha") {
      return '' +
        '<svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">' +
        '  <path d="M10 80 Q 20 20 90 10 Q 80 80 20 90 Z" fill="#66bb6a" stroke="#2e7d32" stroke-width="3"/>' +
        '  <path d="M20 75 Q 50 50 85 15" stroke="#1b5e20" stroke-width="2" fill="none"/>' +
        '</svg>';
    }
    if (id === "flor") {
      return '' +
        '<svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">' +
        '  <g fill="#f8bbd0" stroke="#e91e63" stroke-width="2">' +
        '    <ellipse cx="50" cy="22" rx="14" ry="20"/>' +
        '    <ellipse cx="50" cy="22" rx="14" ry="20" transform="rotate(45 50 50)"/>' +
        '    <ellipse cx="50" cy="22" rx="14" ry="20" transform="rotate(90 50 50)"/>' +
        '    <ellipse cx="50" cy="22" rx="14" ry="20" transform="rotate(135 50 50)"/>' +
        '    <ellipse cx="50" cy="22" rx="14" ry="20" transform="rotate(180 50 50)"/>' +
        '    <ellipse cx="50" cy="22" rx="14" ry="20" transform="rotate(225 50 50)"/>' +
        '    <ellipse cx="50" cy="22" rx="14" ry="20" transform="rotate(270 50 50)"/>' +
        '    <ellipse cx="50" cy="22" rx="14" ry="20" transform="rotate(315 50 50)"/>' +
        '  </g>' +
        '  <circle cx="50" cy="50" r="14" fill="#f9a825" stroke="#e65100" stroke-width="2"/>' +
        '</svg>';
    }
    if (id === "fruto") {
      return '' +
        '<svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">' +
        '  <circle cx="50" cy="58" r="32" fill="#e53935" stroke="#b71c1c" stroke-width="3"/>' +
        '  <circle cx="40" cy="48" r="6" fill="#ff8a80" opacity="0.8"/>' +
        '  <path d="M50 26 Q 55 12 68 10" stroke="#2e7d32" stroke-width="4" fill="none" stroke-linecap="round"/>' +
        '  <path d="M50 26 Q 42 14 30 14 Q 38 24 50 26 Z" fill="#43a047"/>' +
        '</svg>';
    }
    return "";
  }

  // ------------------ INICIAR A PLANTA ATUAL ------------------
  function comecarPlanta() {
    var planta = PLANTAS[estado.indicePlanta];
    estado.partesFaltando = planta.partes.length;
    estado.comecou = true;

    tela.tabuleiro.innerHTML = "";
    tela.dicaInicio.hidden = true;
    tela.comecar.hidden = true;

    tela.pontuacao.textContent = String(estado.indicePlanta + 1);
    tela.erros.textContent = String(estado.erros);

    // Fundo: chão marrom na base
    var fundo = document.createElement("div");
    fundo.className = "fundo-chao";
    tela.tabuleiro.appendChild(fundo);

    // Cria uma "zona" para cada parte, JÁ COM O DESENHO DA PARTE
    planta.partes.forEach(function (parte) {
      var zona = document.createElement("div");
      zona.className = "zone parte-" + parte.id;
      zona.dataset.id = parte.id;
      zona.style.left = parte.x + "%";
      zona.style.top = parte.y + "%";
      zona.style.transform = "translate(-50%, -50%)";
      // desenho da parte + nome "?" embaixo
      zona.innerHTML = '<div class="desenho">' + desenhoDaParte(parte.id) + '</div>' +
                       '<div class="rotulo">?</div>';
      tela.tabuleiro.appendChild(zona);
    });

    // Embaralha os nomes e cria as etiquetas arrastáveis
    var nomes = planta.partes.map(function (p) { return p.rotulo; });
    embaralhar(nomes);

    var faixa = document.createElement("div");
    faixa.className = "faixa-nomes";
    nomes.forEach(function (rotulo) {
      var etiqueta = document.createElement("button");
      etiqueta.type = "button";
      etiqueta.className = "tag";
      etiqueta.textContent = rotulo;
      etiqueta.dataset.rotulo = rotulo;
      ativarArrasto(etiqueta);
      faixa.appendChild(etiqueta);
    });
    tela.tabuleiro.appendChild(faixa);
  }

  function embaralhar(lista) {
    for (var i = lista.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var temp = lista[i];
      lista[i] = lista[j];
      lista[j] = temp;
    }
  }

  // ------------------ ARRASTAR E SOLTAR ------------------
  var arrastoAtual = null;
  var zonaSobMouse = null;

  function ativarArrasto(etiqueta) {
    etiqueta.addEventListener("mousedown", function (evento) {
      iniciarArrasto(etiqueta, evento.clientX, evento.clientY);
      evento.preventDefault();
    });
    etiqueta.addEventListener("touchstart", function (evento) {
      var toque = evento.touches[0];
      iniciarArrasto(etiqueta, toque.clientX, toque.clientY);
      evento.preventDefault();
    }, { passive: false });
  }

  function iniciarArrasto(etiqueta, xCliente, yCliente) {
    if (estado.terminou) return;
    if (!estado.comecou) return;
    iniciarTimer();

    var ret = etiqueta.getBoundingClientRect();
    arrastoAtual = {
      etiqueta: etiqueta,
      offsetX: xCliente - ret.left,
      offsetY: yCliente - ret.top
    };

    etiqueta.classList.add("dragging");
    etiqueta.style.position = "fixed";
    etiqueta.style.left = ret.left + "px";
    etiqueta.style.top = ret.top + "px";
    etiqueta.style.width = ret.width + "px";
    document.body.appendChild(etiqueta);
  }

  function moverArrasto(xCliente, yCliente) {
    if (!arrastoAtual) return;
    var etiqueta = arrastoAtual.etiqueta;
    etiqueta.style.left = (xCliente - arrastoAtual.offsetX) + "px";
    etiqueta.style.top = (yCliente - arrastoAtual.offsetY) + "px";

    var zona = zonaNaPosicao(xCliente, yCliente);
    if (zonaSobMouse && zonaSobMouse !== zona) zonaSobMouse.classList.remove("hover");
    if (zona) zona.classList.add("hover");
    zonaSobMouse = zona;
  }

  function soltarArrasto() {
    if (!arrastoAtual) return;
    var etiqueta = arrastoAtual.etiqueta;
    var zona = zonaSobMouse;

    etiqueta.classList.remove("dragging");
    etiqueta.style.position = "";
    etiqueta.style.left = "";
    etiqueta.style.top = "";
    etiqueta.style.width = "";

    var faixa = tela.tabuleiro.querySelector(".faixa-nomes");
    if (faixa && etiqueta.parentNode !== faixa) faixa.appendChild(etiqueta);

    if (zona) tentarEncaixar(etiqueta, zona);

    if (zonaSobMouse) zonaSobMouse.classList.remove("hover");
    zonaSobMouse = null;
    arrastoAtual = null;
  }

  function zonaNaPosicao(x, y) {
    var zonas = tela.tabuleiro.querySelectorAll(".zone");
    for (var i = 0; i < zonas.length; i++) {
      var z = zonas[i];
      if (z.classList.contains("filled")) continue;
      var r = z.getBoundingClientRect();
      if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return z;
    }
    return null;
  }

  // ------------------ ACERTO / ERRO ------------------
  function tentarEncaixar(etiqueta, zona) {
    var planta = PLANTAS[estado.indicePlanta];
    var parte = planta.partes.filter(function (p) { return p.id === zona.dataset.id; })[0];
    var acertou = parte && etiqueta.dataset.rotulo === parte.rotulo;

    if (acertou) {
      zona.classList.add("filled");
      // Troca o "?" pelo nome certo
      var rotulo = zona.querySelector(".rotulo");
      if (rotulo) rotulo.textContent = etiqueta.dataset.rotulo;
      etiqueta.classList.add("placed");
      estado.pontuacao += CONFIG.pontosPorAcerto;
      estado.partesFaltando -= 1;
      if (estado.partesFaltando === 0) proximaPlanta();
    } else {
      estado.erros += 1;
      tela.erros.textContent = String(estado.erros);
      etiqueta.classList.add("wrong");
      window.setTimeout(function () { etiqueta.classList.remove("wrong"); }, 320);
      if (parte) {
        etiqueta.setAttribute("aria-label", "Tente outra vez. Dica: " + parte.dica);
      }
    }
  }

  // ------------------ PRÓXIMA / FIM ------------------
  function proximaPlanta() {
    estado.indicePlanta += 1;
    if (estado.indicePlanta >= PLANTAS.length) { finalizar(); return; }
    window.setTimeout(function () { comecarPlanta(); }, 700);
  }

  function finalizar() {
    estado.terminou = true;
    pararTimer();
    var tempoMs = estado.iniciadoEm ? Date.now() - estado.iniciadoEm : 0;

    tela.resultado.hidden = false;
    tela.textoResultado.textContent =
      "Você completou " + PLANTAS.length + " plantas com " +
      estado.erros + (estado.erros === 1 ? " erro" : " erros") +
      " em " + formatarTempo(tempoMs) + ".";

    window.parent.postMessage({
      type: "vrgame:finish",
      score: estado.pontuacao,
      maxScore: maxPontos,
      timeMs: tempoMs,
      detail: { jogo: "floresta-das-plantas" }
    }, "*");
  }

  // ------------------ REINICIAR ------------------
  function reiniciar() {
    pararTimer();
    estado.pontuacao = 0;
    estado.erros = 0;
    estado.indicePlanta = 0;
    estado.partesFaltando = 0;
    estado.comecou = false;
    estado.terminou = false;
    estado.iniciadoEm = null;

    tela.tabuleiro.innerHTML = "";
    var p = document.createElement("p");
    p.id = "start-hint";
    p.className = "start-hint";
    p.textContent = 'Toque em "Começar" para iniciar';
    tela.tabuleiro.appendChild(p);
    tela.dicaInicio = p;
    tela.resultado.hidden = true;
    tela.comecar.hidden = false;
    tela.pontuacao.textContent = "1";
    tela.erros.textContent = "0";
    tela.total.textContent = String(PLANTAS.length);
  }

  // ------------------ TEMA / TELA CHEIA / ALTURA ------------------
  function aplicarTema(tema) {
    if (tema === "dark" || tema === "light") document.documentElement.dataset.theme = tema;
  }

  function temaPreferido() {
    try {
      var q = new URLSearchParams(window.location.search).get("theme");
      if (q === "dark" || q === "light") return q;
    } catch (e) {}
    try {
      var salvo = window.localStorage.getItem("theme");
      if (salvo === "dark" || salvo === "light") return salvo;
    } catch (e) {}
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  var ultimaAltura = 0;
  function avisarAltura() {
    var altura = Math.ceil(document.body.getBoundingClientRect().height);
    if (Math.abs(altura - ultimaAltura) < 4) return;
    ultimaAltura = altura;
    window.parent.postMessage({ type: "vrgame:resize", height: altura }, "*");
  }

  window.addEventListener("message", function (evento) {
    if (!evento.data) return;
    if (evento.data.type === "vrgame:theme") aplicarTema(evento.data.theme);
    if (evento.data.type === "vrgame:fullscreen") {
      document.documentElement.classList.toggle("is-fullscreen", Boolean(evento.data.fullscreen));
    }
  });

  // ------------------ EVENTOS GLOBAIS ------------------
  document.addEventListener("mousemove", function (e) { moverArrasto(e.clientX, e.clientY); });
  document.addEventListener("mouseup", soltarArrasto);
  document.addEventListener("touchmove", function (e) {
    if (!arrastoAtual) return;
    var t = e.touches[0];
    moverArrasto(t.clientX, t.clientY);
    e.preventDefault();
  }, { passive: false });
  document.addEventListener("touchend", soltarArrasto);
  document.addEventListener("touchcancel", soltarArrasto);

  tela.reiniciar.addEventListener("click", reiniciar);
  tela.jogarDeNovo.addEventListener("click", reiniciar);
  tela.comecar.addEventListener("click", comecarPlanta);

  aplicarTema(temaPreferido());
  if (window.self === window.top) document.documentElement.classList.add("is-standalone");
  window.addEventListener("storage", function (e) { if (e.key === "theme") aplicarTema(e.newValue); });
  window.addEventListener("resize", avisarAltura);
  if ("ResizeObserver" in window) new ResizeObserver(avisarAltura).observe(document.body);
  window.requestAnimationFrame(avisarAltura);

  tela.titulo.textContent = CONFIG.title;
  tela.total.textContent = String(PLANTAS.length);
})();