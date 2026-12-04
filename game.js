/*
 * FLORESTA DAS PLANTAS — Jogo educativo de Ciências
 */
(function () {
  "use strict";

  var CONFIG = { title: "Floresta das Plantas", totalPlantas: 8, pontosPorAcerto: 1 };

  // As posições (x e y) agora estão bem arrumadas para formar a plantinha
  var PLANTAS = [
    { nome: "Muda", partes: [
      { id: "flor",  rotulo: "Flor",  x: 50, y: 22 },
      { id: "folha", rotulo: "Folha", x: 35, y: 45 },
      { id: "caule", rotulo: "Caule", x: 50, y: 62 },
      { id: "raiz",  rotulo: "Raiz",  x: 50, y: 85 }
    ]},
    { nome: "Planta", partes: [
      { id: "flor",  rotulo: "Flor",  x: 50, y: 22 },
      { id: "folha", rotulo: "Folha", x: 65, y: 45 },
      { id: "caule", rotulo: "Caule", x: 50, y: 62 },
      { id: "raiz",  rotulo: "Raiz",  x: 50, y: 85 }
    ]},
    { nome: "Flor", partes: [
      { id: "flor",  rotulo: "Flor",  x: 50, y: 22 },
      { id: "folha", rotulo: "Folha", x: 35, y: 45 },
      { id: "caule", rotulo: "Caule", x: 50, y: 62 },
      { id: "raiz",  rotulo: "Raiz",  x: 50, y: 85 }
    ]},
    { nome: "Árvore", partes: [
      { id: "flor",  rotulo: "Flor",  x: 50, y: 22 },
      { id: "folha", rotulo: "Folha", x: 65, y: 45 },
      { id: "caule", rotulo: "Caule", x: 50, y: 62 },
      { id: "raiz",  rotulo: "Raiz",  x: 50, y: 85 }
    ]},
    { nome: "Mata", partes: [
      { id: "flor",  rotulo: "Flor",  x: 50, y: 22 },
      { id: "folha", rotulo: "Folha", x: 35, y: 45 },
      { id: "caule", rotulo: "Caule", x: 50, y: 62 },
      { id: "raiz",  rotulo: "Raiz",  x: 50, y: 85 }
    ]},
    { nome: "Pomar", partes: [
      { id: "flor",  rotulo: "Flor",  x: 50, y: 22 },
      { id: "folha", rotulo: "Folha", x: 65, y: 45 },
      { id: "caule", rotulo: "Caule", x: 50, y: 62 },
      { id: "raiz",  rotulo: "Raiz",  x: 50, y: 85 }
    ]},
    { nome: "Grande", partes: [
      { id: "flor",  rotulo: "Flor",  x: 50, y: 22 },
      { id: "folha", rotulo: "Folha", x: 35, y: 45 },
      { id: "caule", rotulo: "Caule", x: 50, y: 62 },
      { id: "raiz",  rotulo: "Raiz",  x: 50, y: 85 }
    ]},
    { nome: "Floresta", partes: [
      { id: "flor",  rotulo: "Flor",  x: 50, y: 22 },
      { id: "folha", rotulo: "Folha", x: 65, y: 45 },
      { id: "caule", rotulo: "Caule", x: 50, y: 62 },
      { id: "raiz",  rotulo: "Raiz",  x: 50, y: 85 }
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
    tela.dicaInicio.hidden = true;
    tela.comecar.hidden = true;
    tela.pontuacao.textContent = String(estado.indicePlanta + 1);
    tela.erros.textContent = String(estado.erros);

    // Desenha o chão
    var fundo = document.createElement("div");
    fundo.className = "fundo-chao";
    tela.tabuleiro.appendChild(fundo);

    // Cria as zonas invisíveis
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
    // Embaralha (para não ficar na ordem certa)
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

  // ... (o resto do game.js continua igual, desde "var arrastoAtual = null;" até o fim)