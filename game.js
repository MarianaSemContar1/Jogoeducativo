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
    totalPlantas: 8,   // quantas plantas o jogador monta
    pontosPorAcerto: 1 // cada acerto vale 1 ponto
  };

  // Cada planta tem as partes que o jogador precisa encaixar.
  // "x" e "y" são posições em porcentagem dentro do tabuleiro.
  // A dificuldade aumenta: as primeiras têm 3 partes, as últimas têm 5.
  var PLANTAS = [
    {
      nome: "Muda pequena",
      partes: [
        { id: "raiz",  rotulo: "Raiz",  x: 50, y: 82, dica: "Fixa a planta no solo e puxa água." },
        { id: "caule", rotulo: "Caule", x: 50, y: 60, dica: "Sustenta a planta e leva água até as folhas." },
        { id: "folha", rotulo: "Folha", x: 70, y: 42, dica: "Produz o alimento pela fotossíntese." }
      ]
    },
    {
      nome: "Planta do quintal",
      partes: [
        { id: "raiz",  rotulo: "Raiz",  x: 50, y: 84, dica: "Fixa a planta no solo e puxa água." },
        { id: "caule", rotulo: "Caule", x: 50, y: 62, dica: "Sustenta a planta e leva água até as folhas." },
        { id: "folha", rotulo: "Folha", x: 32, y: 45, dica: "Produz o alimento pela fotossíntese." },
        { id: "flor",  rotulo: "Flor",  x: 68, y: 30, dica: "Atrai polinizadores e forma o fruto." }
      ]
    },
    {
      nome: "Flor do jardim",
      partes: [
        { id: "raiz",  rotulo: "Raiz",  x: 50, y: 84, dica: "Fixa a planta no solo e puxa água." },
        { id: "caule", rotulo: "Caule", x: 50, y: 62, dica: "Sustenta a planta e leva água até as folhas." },
        { id: "folha", rotulo: "Folha", x: 30, y: 50, dica: "Produz o alimento pela fotossíntese." },
        { id: "flor",  rotulo: "Flor",  x: 50, y: 25, dica: "Atrai polinizadores e forma o fruto." },
        { id: "fruto", rotulo: "Fruto", x: 72, y: 45, dica: "Guarda as sementes da planta." }
      ]
    },
    // A partir daqui repetimos os cinco elementos, mas variando a posição.
    {
      nome: "Árvore do bosque",
      partes: [
        { id: "raiz",  rotulo: "Raiz",  x: 50, y: 86, dica: "Fixa a planta no solo e puxa água." },
        { id: "caule", rotulo: "Caule", x: 50, y: 64, dica: "Sustenta a planta e leva água até as folhas." },
        { id: "folha", rotulo: "Folha", x: 28, y: 40, dica: "Produz o alimento pela fotossíntese." },
        { id: "flor",  rotulo: "Flor",  x: 72, y: 32, dica: "Atrai polinizadores e forma o fruto." },
        { id: "fruto", rotulo: "Fruto", x: 72, y: 55, dica: "Guarda as sementes da planta." }
      ]
    },
    {
      nome: "Mata verde",
      partes: [
        { id: "raiz",  rotulo: "Raiz",  x: 50, y: 86, dica: "Fixa a planta no solo e puxa água." },
        { id: "caule", rotulo: "Caule", x: 50, y: 64, dica: "Sustenta a planta e leva água até as folhas." },
        { id: "folha", rotulo: "Folha", x: 30, y: 38, dica: "Produz o alimento pela fotossíntese." },
        { id: "flor",  rotulo: "Flor",  x: 68, y: 30, dica: "Atrai polinizadores e forma o fruto." },
        { id: "fruto", rotulo: "Fruto", x: 68, y: 52, dica: "Guarda as sementes da planta." }
      ]
    },
    {
      nome: "Pomar",
      partes: [
        { id: "raiz",  rotulo: "Raiz",  x: 50, y: 88, dica: "Fixa a planta no solo e puxa água." },
        { id: "caule", rotulo: "Caule", x: 50, y: 66, dica: "Sustenta a planta e leva água até as folhas." },
        { id: "folha", rotulo: "Folha", x: 28, y: 44, dica: "Produz o alimento pela fotossíntese." },
        { id: "flor",  rotulo: "Flor",  x: 70, y: 38, dica: "Atrai polinizadores e forma o fruto." },
        { id: "fruto", rotulo: "Fruto", x: 70, y: 60, dica: "Guarda as sementes da planta." }
      ]
    },
    {
      nome: "Grande árvore",
      partes: [
        { id: "raiz",  rotulo: "Raiz",  x: 50, y: 88, dica: "Fixa a planta no solo e puxa água." },
        { id: "caule", rotulo: "Caule", x: 50, y: 66, dica: "Sustenta a planta e leva água até as folhas." },
        { id: "folha", rotulo: "Folha", x: 26, y: 40, dica: "Produz o alimento pela fotossíntese." },
        { id: "flor",  rotulo: "Flor",  x: 74, y: 34, dica: "Atrai polinizadores e forma o fruto." },
        { id: "fruto", rotulo: "Fruto", x: 74, y: 58, dica: "Guarda as sementes da planta." }
      ]
    },
    {
      nome: "Floresta das Plantas",
      partes: [
        { id: "raiz",  rotulo: "Raiz",  x: 50, y: 88, dica: "Fixa a planta no solo e puxa água." },
        { id: "caule", rotulo: "Caule", x: 50, y: 66, dica: "Sustenta a planta e leva água até as folhas." },
        { id: "folha", rotulo: "Folha", x: 26, y: 40, dica: "Produz o alimento pela fotossíntese." },
        { id: "flor",  rotulo: "Flor",  x: 74, y: 34, dica: "Atrai polinizadores e forma o fruto." },
        { id: "fruto", rotulo: "Fruto", x: 74, y: 58, dica: "Guarda as sementes da planta." }
      ]
    }
  ];

  // ------------------ ESTADO DO JOGO ------------------
  var estado = {
    pontuacao: 0,
    erros: 0,
    indicePlanta: 0,      // qual planta está jogando (0 a 7)
    partesFaltando: 0,    // quantas partes ainda faltam na planta atual
    comecou: false,
    terminou: false,
    iniciadoEm: null,
    timerId: null
  };

  // Elementos da tela que vamos usar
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

  var maxPontos = PLANTAS.length * 5; // 8 plantas * 5 partes = 40 (teto de pontos)

  // ------------------ AVISA O PORTAL QUE CARREGOU ------------------
  window.parent.postMessage({ type: "vrgame:ready" }, "*");

  // ------------------ UTILITÁRIOS ------------------
  function formatarTempo(ms) {
    return (ms / 1000).toFixed(1).replace(".", ",") + "s";
  }

  function iniciarTimer() {
    if (estado.iniciadoEm) return;
    estado.iniciadoEm = Date.now();
    estado.timerId = window.setInterval(function () {
      // Só atualiza o título para não competir com o HUD
      document.title = CONFIG.title + " · " + formatarTempo(Date.now() - estado.iniciadoEm);
    }, 500);
  }

  function pararTimer() {
    if (estado.timerId) {
      window.clearInterval(estado.timerId);
      estado.timerId = null;
    }
  }

  // ------------------ INICIAR A PLANTA ATUAL ------------------
  function comecarPlanta() {
    var planta = PLANTAS[estado.indicePlanta];
    estado.partesFaltando = planta.partes.length;
    estado.comecou = true;

    tela.tabuleiro.innerHTML = ""; // limpa tabuleiro
    tela.dicaInicio.hidden = true;
    tela.comecar.hidden = true;

    // Atualiza HUD
    tela.pontuacao.textContent = String(estado.indicePlanta + 1);
    tela.erros.textContent = String(estado.erros);

    // Desenha uma "planta" simples com formas geométricas (sem imagem)
    var basePlanta = document.createElement("div");
    basePlanta.className = "planta-base";
    basePlanta.innerHTML =
      '<div class="solo"></div>' +
      '<div class="haste"></div>' +
      '<div class="copa"></div>';
    tela.tabuleiro.appendChild(basePlanta);

    // Cria as zonas onde se solta o nome (uma por parte)
    planta.partes.forEach(function (parte) {
      var zona = document.createElement("div");
      zona.className = "zone";
      zona.dataset.id = parte.id;
      zona.style.left = parte.x + "%";
      zona.style.top = parte.y + "%";
      zona.style.transform = "translate(-50%, -50%)";
      zona.textContent = "?";
      tela.tabuleiro.appendChild(zona);
    });

    // Embaralha os nomes e cria as etiquetas arrastáveis no rodapé do tabuleiro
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

  // Embaralha um array (Fisher-Yates)
  function embaralhar(lista) {
    for (var i = lista.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var temp = lista[i];
      lista[i] = lista[j];
      lista[j] = temp;
    }
  }

  // ------------------ ARRASTAR E SOLTAR (mouse + toque) ------------------
  var arrastoAtual = null; // { etiqueta, offsetX, offsetY }
  var zonaSobMouse = null;

  function ativarArrasto(etiqueta) {
    // Mouse
    etiqueta.addEventListener("mousedown", function (evento) {
      iniciarArrasto(etiqueta, evento.clientX, evento.clientY);
      evento.preventDefault();
    });

    // Toque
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
    // Deixa a etiqueta "flutuando" para seguir o cursor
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

    // Detecta qual zona está sob o dedo/cursor
    var zona = zonaNaPosicao(xCliente, yCliente);

    if (zonaSobMouse && zonaSobMouse !== zona) {
      zonaSobMouse.classList.remove("hover");
    }
    if (zona) {
      zona.classList.add("hover");
    }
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

    // Devolve ao tabuleiro (se saiu dele)
    var faixa = tela.tabuleiro.querySelector(".faixa-nomes");
    if (faixa && etiqueta.parentNode !== faixa) {
      faixa.appendChild(etiqueta);
    }

    if (zona && !zona.classList.contains("filled")) {
      tentarEncaixar(etiqueta, zona);
    } else if (zona) {
      // Já está preenchida: trata como erro
      tentarEncaixar(etiqueta, zona);
    }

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
      if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) {
        return z;
      }
    }
    return null;
  }

  // ------------------ LÓGICA DE ACERTO/ERRO ------------------
  function tentarEncaixar(etiqueta, zona) {
    var planta = PLANTAS[estado.indicePlanta];
    var parte = planta.partes.filter(function (p) {
      return p.id === zona.dataset.id;
    })[0];

    var acertou = parte && etiqueta.dataset.rotulo === parte.rotulo;

    if (acertou) {
      // Acertou: marca a zona como preenchida
      zona.classList.add("filled");
      zona.textContent = etiqueta.dataset.rotulo;
      etiqueta.classList.add("placed");
      estado.pontuacao += CONFIG.pontosPorAcerto;
      estado.partesFaltando -= 1;

      // Explica rapidamente (usando o título da zona) por que está certo
      tela.pontuacao.textContent = String(estado.indicePlanta + 1);

      if (estado.partesFaltando === 0) {
        proximaPlanta();
      }
    } else {
      // Errou: conta erro, faz o "tremor" e volta a etiqueta
      estado.erros += 1;
      tela.erros.textContent = String(estado.erros);

      etiqueta.classList.add("wrong");
      window.setTimeout(function () {
        etiqueta.classList.remove("wrong");
      }, 320);

      // Mensagem curta de dica (usa o aria-label para acessibilidade)
      if (parte) {
        etiqueta.setAttribute("aria-label", "Tente outra vez. Dica: " + parte.dica);
      }
    }
  }

  // ------------------ PRÓXIMA PLANTA / FIM ------------------
  function proximaPlanta() {
    estado.indicePlanta += 1;

    if (estado.indicePlanta >= PLANTAS.length) {
      finalizar();
      return;
    }

    // Pequena pausa para o jogador ver a planta completa
    window.setTimeout(function () {
      comecarPlanta();
    }, 600);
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

    // Avisa o portal que terminou
    window.parent.postMessage(
      {
        type: "vrgame:finish",
        score: estado.pontuacao,
        maxScore: maxPontos,
        timeMs: tempoMs,
        detail: { jogo: "floresta-das-plantas" }
      },
      "*"
    );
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
    tela.tabuleiro.appendChild(criarDica());
    tela.dicaInicio = document.getElementById("start-hint");
    tela.resultado.hidden = true;
    tela.comecar.hidden = false;
    tela.pontuacao.textContent = "1";
    tela.erros.textContent = "0";
    tela.total.textContent = String(PLANTAS.length);
  }

  function criarDica() {
    var p = document.createElement("p");
    p.id = "start-hint";
    p.className = "start-hint";
    p.textContent = 'Toque em "Começar" para iniciar';
    return p;
  }

  // ------------------ TEMA / TELA CHEIA / ALTURA ------------------
  function aplicarTema(tema) {
    if (tema === "dark" || tema === "light") {
      document.documentElement.dataset.theme = tema;
    }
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
  // Mouse: move e solta em qualquer lugar da página
  document.addEventListener("mousemove", function (e) { moverArrasto(e.clientX, e.clientY); });
  document.addEventListener("mouseup", soltarArrasto);

  // Toque: move e solta
  document.addEventListener("touchmove", function (e) {
    if (!arrastoAtual) return;
    var t = e.touches[0];
    moverArrasto(t.clientX, t.clientY);
    e.preventDefault();
  }, { passive: false });

  document.addEventListener("touchend", function () { soltarArrasto(); });
  document.addEventListener("touchcancel", function () { soltarArrasto(); });

  tela.reiniciar.addEventListener("click", reiniciar);
  tela.jogarDeNovo.addEventListener("click", reiniciar);
  tela.comecar.addEventListener("click", comecarPlanta);

  // Inicialização
  aplicarTema(temaPreferido());
  if (window.self === window.top) document.documentElement.classList.add("is-standalone");
  window.addEventListener("storage", function (e) { if (e.key === "theme") aplicarTema(e.newValue); });
  window.addEventListener("resize", avisarAltura);
  if ("ResizeObserver" in window) new ResizeObserver(avisarAltura).observe(document.body);
  window.requestAnimationFrame(avisarAltura);

  tela.titulo.textContent = CONFIG.title;
  tela.total.textContent = String(PLANTAS.length);
})();