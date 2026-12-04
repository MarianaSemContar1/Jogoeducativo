/*
 * FLORESTA DAS PLANTAS — Jogo educativo de Ciências
 */
(function () {
  "use strict";

  var CONFIG = { title: "Floresta das Plantas", totalPlantas: 8, pontosPorAcerto: 1 };

  // Posições arrumadas para formar a plantinha
  var PLANTAS = [
    { nome: "Muda", partes: [
      { id: "flor",  rotulo: "Flor",  x: 50, y: 20 },
      { id: "folha", rotulo: "Folha", x: 35, y: 40 },
      { id: "caule", rotulo: "Caule", x: 50, y: 60 },
      { id: "raiz",  rotulo: "Raiz",  x: 50, y: 82 }
    ]},
    { nome: "Planta", partes: [
      { id: "flor",  rotulo: "Flor",  x: 50, y: 20 },
      { id: "folha", rotulo: "Folha", x: 65, y: 40 },
      { id: "caule", rotulo: "Caule", x: 50, y: 60 },
      { id: "raiz",  rotulo: "Raiz",  x: 50, y: 82 }
    ]},
    { nome: "Flor", partes: [
      { id: "flor",  rotulo: "Flor",  x: 50, y: 20 },
      { id: "folha", rotulo: "Folha", x: 35, y: 40 },
      { id: "caule", rotulo: "Caule", x: 50, y: 60 },
      { id: "raiz",  rotulo: "Raiz",  x: 50, y: 82 }
    ]},
    { nome: "Árvore", partes: [
      { id: "flor",  rotulo: "Flor",  x: 50, y: 20 },
      { id: "folha", rotulo: "Folha", x: 65, y: 40 },
      { id: "caule", rotulo: "Caule", x: 50, y: 60 },
      { id: "raiz",  rotulo: "Raiz",  x: 50, y: 82 }
    ]},
    { nome: "Mata", partes: [
      { id: "flor",  rotulo: "Flor",  x: 50, y: 20 },
      { id: "folha", rotulo: "Folha", x: 35, y: 40 },
      { id: "caule", rotulo: "Caule", x: 50, y: 60 },
      { id: "raiz",  rotulo: "Raiz",  x: 50, y: 82 }
    ]},
    { nome: "Pomar", partes: [
      { id: "flor",  rotulo: "Flor",  x: 50, y: 20 },
      { id: "folha", rotulo: "Folha", x: 65, y: 40 },
      { id: "caule", rotulo: "Caule", x: 50, y: 60 },
      { id: "raiz",  rotulo: "Raiz",  x: 50, y: 82 }
    ]},
    { nome: "Grande", partes: [
      { id: "flor",  rotulo: "Flor",  x: 50, y: 20 },
      { id: "folha", rotulo: "Folha", x: 35, y: 40 },
      { id: "caule", rotulo: "Caule", x: 50, y: 60 },
      { id: "raiz",  rotulo: "Raiz",  x: 50, y: 82 }
    ]},
    { nome: "Floresta", partes: [
      { id: "flor",  rotulo: "Flor",  x: 50, y: 20 },
      { id: "folha", rotulo: "Folha", x: 65, y: 40 },
      { id: "caule", rotulo: "Caule", x: 50, y: 60 },
      { id: "raiz",  rotulo: "Raiz",  x: 50, y: 82 }
    ]}
  ];

  var estado = { pontuacao: 0, erros: 0, indicePlanta: 0, partesFaltando: 0, comecou: false, terminou: false, iniciadoEm: null, timerId: null };
  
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
  
  var maxPontos = PLANTAS.length * 4;

  window.parent.postMessage({ type: "vrgame:ready" }, "*");

  function iniciarTimer() {
    if (estado.iniciadoEm) return;
    estado.iniciadoEm = Date.now();
    estado.timerId = window.setInterval(function () {
      document.title = CONFIG.title;
    }, 500);
  }

  function pararTimer() {
    if (estado.timerId) { window.clearInterval(estado.timerId); estado.timerId = null; }
  }

  function desenhoDaParte(id) {
    if (id === "raiz") return '<svg viewBox="0 0 100 100"><path d="M50 5 Q 40 40 30 70 Q 25 85 15 95" stroke="#8d6e4a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M50 5 Q 55 45 60 75 Q 65 88 78 95" stroke="#8d6e4a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M50 5 L 50 85" stroke="#6b4f30" stroke-width="7" fill="none" stroke-linecap="round"/></svg>';
    if (id === "caule") return '<svg viewBox="0 0 100 100"><rect x="44" y="0" width="12" height="100" rx="6" fill="#2e7d32"/><rect x="47" y="0" width="4" height="100" rx="2" fill="#66bb6a" opacity="0.7"/></svg>';
    if (id === "folha") return '<svg viewBox="0 0 100 100"><path d="M10 80 Q 20 20 90 10 Q 80 80 20 90 Z" fill="#66bb6a" stroke="#2e7d32" stroke-width="3"/><path d="M20 75 Q 50 50 85 15" stroke="#1b5e20" stroke-width="2" fill="none"/></svg>';
    if (id === "flor") return '<svg viewBox="0 0 100 100"><g fill="#f8bbd0" stroke="#e91e63" stroke-width="2"><ellipse cx="50" cy="22" rx="14" ry="20"/><ellipse cx="50" cy="22" rx="14" ry="20" transform="rotate(45 50 50)"/><ellipse cx="50" cy="22" rx="14" ry="20" transform="rotate(90 50 50)"/><ellipse cx="50" cy="22" rx="14" ry="20" transform="rotate(135 50 50)"/><ellipse cx="50" cy="22" rx="14" ry="20" transform="rotate(180 50 50)"/><ellipse cx="50" cy="22" rx="14" ry="20" transform="rotate(225 50 50)"/><ellipse cx="50" cy="22" rx="14" ry="20" transform="rotate(270 50 50)"/><ellipse cx="50" cy="22" rx="14" ry="20" transform="rotate(315 50 50)"/></g><circle cx="50" cy="50" r="14" fill="#f9a825" stroke="#e65100" stroke-width="2"/></svg>';
    return "";
  }

  function comecarPlanta() {
    var planta = PLANTAS[estado.indicePlanta];
    estado.partesFaltando = planta.partes.length;
    estado.comecou = true;

    tela.tabuleiro.innerHTML = "";
    if (tela.dicaInicio) tela.dicaInicio.hidden = true;
    tela.comecar.hidden = true;
    tela.pontuacao.textContent = String(estado.indicePlanta + 1);
    tela.erros.textContent = String(estado.erros);

    var fundo = document.createElement("div");
    fundo.className = "fundo-chao";
    tela.tabuleiro.appendChild(fundo);

    planta.partes.forEach(function (parte) {
      var zona = document.createElement("div");
      zona.className = "zone";
      zona.dataset.id = parte.id;
      zona.style.left = parte.x + "%";
      zona.style.top = parte.y + "%";
      zona.style.transform = "translate(-50%, -50%)";
      zona.innerHTML = '<div class="desenho">' + desenhoDaParte(parte.id) + '</div><div class="rotulo">?</div>';
      tela.tabuleiro.appendChild(zona);
    });

    var nomes = planta.partes.map(function (p) { return p.rotulo; });
    for (var i = nomes.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var temp = nomes[i]; nomes[i] = nomes[j]; nomes[j] = temp;
    }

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
    if (estado.terminou || !estado.comecou) return;
    iniciarTimer();

    var ret = etiqueta.getBoundingClientRect();
    arrastoAtual = { etiqueta: etiqueta, offsetX: xCliente - ret.left, offsetY: yCliente - ret.top };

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

  function tentarEncaixar(etiqueta, zona) {
    var planta = PLANTAS[estado.indicePlanta];
    var parte = planta.partes.filter(function (p) { return p.id === zona.dataset.id; })[0];
    var acertou = parte && etiqueta.dataset.rotulo === parte.rotulo;

    if (acertou) {
      zona.classList.add("filled");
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
    }
  }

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
    tela.textoResultado.textContent = "Você completou " + PLANTAS.length + " plantas com " + estado.erros + (estado.erros === 1 ? " erro" : " erros") + " em " + (tempoMs/1000).toFixed(1).replace(".", ",") + "s.";

    window.parent.postMessage({
      type: "vrgame:finish",
      score: estado.pontuacao,
      maxScore: maxPontos,
      timeMs: tempoMs,
      detail: { jogo: "floresta-das-plantas" }
    }, "*");
  }

  function reiniciar() {
    pararTimer();
    estado.pontuacao = 0; estado.erros = 0; estado.indicePlanta = 0; estado.partesFaltando = 0;
    estado.comecou = false; estado.terminou = false; estado.iniciadoEm = null;

    tela.tabuleiro.innerHTML = "";
    var p = document.createElement("p");
    p.id = "start-hint";
    p.className = "start-hint";
    p.textContent = 'Toque em "Começar" para iniciar';
    tela.tabuleiro.appendChild(p);
    
    tela.resultado.hidden = true;
    tela.comecar.hidden = false;
    tela.pontuacao.textContent = "1";
    tela.erros.textContent = "0";
  }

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
  window.addEventListener("resize", avisarAltura);
  if ("ResizeObserver" in window) new ResizeObserver(avisarAltura).observe(document.body);
  window.requestAnimationFrame(avisarAltura);

  tela.titulo.textContent = CONFIG.title;
  tela.total.textContent = String(PLANTAS.length);
})();