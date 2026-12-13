/* Fem sinnen – spel. Biologi åk 1–3. */
(function () {
  "use strict";
  var D = window.SINNEN;
  var S = { niva: 1, idx: 0, stjarnor: 0, nivaStart: 0, fel: 0, klar: false, ljud: true };

  var $ = function (id) { return document.getElementById(id); };
  var hudniva = $("hudniva"), hudupg = $("hudupg"), hudstjarnor = $("hudstjarnor");
  var scen = $("scen"), fragrad = $("fragrad"), kortrad = $("kortrad");
  var forklaring = $("forklaring"), ljudknapp = $("ljudknapp"), nasta = $("nasta");

  function prata(t) { if (S.ljud && typeof window.__rost === "function") window.__rost(t); }
  function tyst() { if (typeof window.__rostStopp === "function") window.__rostStopp(); }
  function skicka(n, v) { if (window.skolappar && window.skolappar.event) window.skolappar.event(n, v); }

  function items() { return D.UPPGIFTER.filter(function (u) { return u.niva === S.niva; }); }
  function nu() { return items()[S.idx]; }

  /* ---------- ritverktyg ---------- */
  var P = "#f7f2e6", K = "#2f2a24", TRA = "#c49a62", BL = "#4a7fa5", ROD = "#b5533f",
      GRON = "#6f9a5f", GUL = "#e8b53a", MET = "#9aa3a8", MET2 = "#c3cbd0", HUD = "#e8b48c", VIT = "#fffdf7";
  function R(x, y, w, h, f, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (rx ? ' rx="' + rx + '"' : '') + '/>'; }
  function C(cx, cy, r, f) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + f + '"/>'; }
  function L(x1, y1, x2, y2, c, w, dash) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + c + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }

  var SCEN = {
    regnbage: function () {
      var b = "";
      ["#c0392b", "#e07b39", "#e8b53a", "#6f9a5f", "#4a7fa5", "#5b4b8a"].forEach(function (c, i) {
        b += '<path d="M40 150 A120 120 0 0 1 280 150" fill="none" stroke="' + c + '" stroke-width="11" transform="translate(' + (i * 3) + ' ' + (-i * 3) + ')"/>';
      });
      return b + C(268, 40, 20, GUL) + C(70, 150, 26, "#dbe6ec") + C(100, 146, 32, "#e8eef2") + C(134, 152, 24, "#dbe6ec");
    },
    klocka: function () {
      return C(160, 90, 52, ROD) + C(160, 90, 44, "#d9694f") + C(160, 90, 9, K) +
        L(160, 90, 160, 58, K, 5) + L(160, 90, 184, 96, K, 5) +
        '<path d="M108 44 q-16 -14 -26 4 q-8 16 8 22" fill="none" stroke="' + ROD + '" stroke-width="7"/>' +
        '<path d="M212 44 q16 -14 26 4 q8 16 -8 22" fill="none" stroke="' + ROD + '" stroke-width="7"/>' +
        L(126, 138, 112, 158, MET, 5) + L(194, 138, 208, 158, MET, 5) +
        '<path d="M236 60 q14 -6 20 6" stroke="' + GUL + '" stroke-width="4" fill="none"/>' +
        '<path d="M84 60 q-14 -6 -20 6" stroke="' + GUL + '" stroke-width="4" fill="none"/>';
    },
    citron: function () {
      return '<ellipse cx="160" cy="96" rx="72" ry="50" fill="#e8c93a"/>' +
        '<ellipse cx="160" cy="96" rx="60" ry="40" fill="#f2dc63"/>' +
        L(160, 56, 160, 136, "#e6cd52", 3) + L(120, 72, 120, 120, "#e6cd52", 3) + L(200, 72, 200, 120, "#e6cd52", 3) +
        L(104, 96, 216, 96, "#e6cd52", 3) +
        '<path d="M160 46 q10 -14 24 -10" stroke="' + GRON + '" stroke-width="5" fill="none"/>' +
        '<ellipse cx="190" cy="40" rx="14" ry="8" fill="' + GRON + '"/>';
    },
    blomma: function () {
      var p = "";
      for (var i = 0; i < 6; i++) {
        var a = i * Math.PI / 3;
        p += '<ellipse cx="' + (160 + Math.cos(a) * 34).toFixed(1) + '" cy="' + (78 + Math.sin(a) * 34).toFixed(1) + '" rx="22" ry="14" fill="#e29bb5" transform="rotate(' + (i * 60) + ' 160 78)"/>';
      }
      return L(160, 110, 160, 162, GRON, 7) +
        '<path d="M160 132 q-30 -6 -38 -26 q30 0 38 26z" fill="' + GRON + '"/>' + p + C(160, 78, 18, GUL);
    },
    brod: function () {
      return R(40, 96, 240, 62, "#8d6136", 8) + R(52, 74, 216, 34, "#a97b45", 10) +
        R(70, 78, 30, 10, "#c9a97a", 5) + R(112, 76, 30, 10, "#c9a97a", 5) + R(154, 78, 30, 10, "#c9a97a", 5) + R(196, 78, 30, 10, "#c9a97a", 5) +
        '<path d="M120 46 q8 -14 0 -26" stroke="' + MET2 + '" stroke-width="4" fill="none"/>' +
        '<path d="M160 42 q8 -14 0 -26" stroke="' + MET2 + '" stroke-width="4" fill="none"/>' +
        '<path d="M200 46 q8 -14 0 -26" stroke="' + MET2 + '" stroke-width="4" fill="none"/>';
    },
    isbit: function () {
      return '<path d="M120 40 h80 v60 h-80 z" fill="#cfe8f3" stroke="#9fc9dd" stroke-width="3"/>' +
        '<path d="M132 46 l56 48 M188 46 l-56 48" stroke="#eaf6fb" stroke-width="4"/>' +
        '<path d="M64 116 q30 -26 60 0 q26 22 60 4 q30 -18 56 6 l0 34 h-176 z" fill="' + HUD + '"/>' +
        '<path d="M64 116 q30 -26 60 0 q26 22 60 4 q30 -18 56 6" fill="none" stroke="#cf9a72" stroke-width="3"/>' +
        '<path d="M96 84 q-10 -18 4 -30" stroke="#8fc3da" stroke-width="3" fill="none"/>';
    },
    katt: function () {
      return '<path d="M120 132 q-6 -60 40 -60 q46 0 40 60 z" fill="' + MET + '"/>' +
        '<path d="M126 78 l-6 -30 l26 16z" fill="' + MET + '"/><path d="M194 78 l6 -30 l-26 16z" fill="' + MET + '"/>' +
        C(146, 92, 5, K) + C(174, 92, 5, K) + '<path d="M154 104 q6 6 12 0" stroke="' + K + '" stroke-width="3" fill="none"/>' +
        L(120, 110, 88, 104, MET, 3) + L(120, 118, 86, 120, MET, 3) + L(200, 110, 232, 104, MET, 3) + L(200, 118, 234, 120, MET, 3) +
        '<path d="M96 60 q-8 -18 8 -22" stroke="' + BL + '" stroke-width="3" fill="none"/>' +
        '<path d="M224 60 q8 -18 -8 -22" stroke="' + BL + '" stroke-width="3" fill="none"/>';
    },
    morker: function () {
      return R(0, 0, 320, 180, "#2b2f3a") +
        '<path d="M150 120 l-16 -22 h32 z" fill="' + MET2 + '"/>' + R(120, 118, 60, 16, MET, 4) +
        '<path d="M150 120 L70 40 L240 30 Z" fill="#f7e9b8" opacity=".55"/>' +
        C(150, 124, 12, GUL) + '<path d="M150 136 v34" stroke="' + MET + '" stroke-width="6"/>' +
        R(126, 166, 48, 8, MET, 3);
    },
    strumpa: function () {
      return '<path d="M120 30 h52 v70 q0 22 -22 34 q-26 12 -44 -6 q-16 -18 0 -34 q14 -14 14 -30 z" fill="' + BL + '"/>' +
        '<path d="M120 30 h52 v18 h-52 z" fill="#3d6b8c"/>' +
        '<path d="M104 128 q22 -10 40 4 q-10 20 -32 16 q-14 -4 -8 -20z" fill="#6f9ec0"/>' +
        C(176, 120, 5, "#8fc3da") + C(188, 136, 4, "#8fc3da") + C(172, 146, 3, "#8fc3da") +
        '<path d="M84 60 q-24 30 -8 60" stroke="' + HUD + '" stroke-width="10" fill="none" stroke-linecap="round"/>';
    },
    rok: function () {
      return R(0, 132, 320, 48, "#cfc6b4") +
        '<path d="M60 132 q-14 -46 16 -60 q28 -12 26 -40 q22 18 8 44 q-12 22 10 34 q18 10 10 22z" fill="' + MET2 + '"/>' +
        '<path d="M150 132 q-16 -56 18 -72 q30 -14 26 -46 q26 22 10 52 q-14 26 8 42 q16 10 8 24z" fill="#d9d2c2"/>' +
        '<path d="M240 132 q-14 -40 14 -54 q24 -12 22 -36 q20 16 8 40 q-10 20 8 32 q12 8 6 18z" fill="' + MET2 + '"/>' +
        R(0, 168, 320, 12, "#b8ae9a");
    },
    kaffe: function () {
      return '<path d="M112 60 h96 l-12 76 h-72 z" fill="' + VIT + '" stroke="' + MET + '" stroke-width="3"/>' +
        '<path d="M112 60 h96 l-4 20 h-88 z" fill="#6b4a2f"/>' +
        '<path d="M208 78 q30 0 26 26 q-4 22 -32 20" fill="none" stroke="' + MET + '" stroke-width="5"/>' +
        R(120, 136, 80, 12, MET2, 4) +
        '<path d="M136 44 q8 -14 0 -24" stroke="' + MET2 + '" stroke-width="4" fill="none"/>' +
        '<path d="M164 40 q8 -14 0 -24" stroke="' + MET2 + '" stroke-width="4" fill="none"/>' +
        R(196, 96, 14, 10, VIT, 2) + R(196, 112, 14, 10, VIT, 2);
    },
    viskning: function () {
      return '<path d="M60 150 q-10 -70 44 -76 q56 -6 52 56 q-2 40 -50 40 q-30 0 -46 -20z" fill="' + HUD + '"/>' +
        C(96, 88, 6, K) + C(130, 84, 6, K) + '<path d="M100 116 q14 8 26 0" stroke="' + K + '" stroke-width="4" fill="none"/>' +
        '<path d="M120 60 q20 -24 44 -18" stroke="' + K + '" stroke-width="8" fill="none"/>' +
        '<path d="M186 100 q18 -10 30 2" stroke="' + BL + '" stroke-width="4" fill="none"/>' +
        '<path d="M196 118 q22 -12 36 2" stroke="' + BL + '" stroke-width="4" fill="none"/>' +
        '<path d="M192 82 q20 -12 34 -2" stroke="' + BL + '" stroke-width="4" fill="none"/>';
    }
  };

  var IKON = {
    oga: '<ellipse cx="32" cy="32" rx="24" ry="15" fill="#fffdf7" stroke="' + K + '" stroke-width="3"/><circle cx="32" cy="32" r="9" fill="' + BL + '"/><circle cx="32" cy="32" r="4" fill="' + K + '"/><circle cx="36" cy="28" r="2.5" fill="#fff"/>',
    ora: '<path d="M40 14 q-20 -2 -22 18 q-1 12 8 16 q6 3 6 10 q0 8 8 8 q8 0 8 -10" fill="none" stroke="' + K + '" stroke-width="4" stroke-linecap="round"/><path d="M36 24 q-10 0 -10 10 q0 6 6 8" fill="none" stroke="' + K + '" stroke-width="3" stroke-linecap="round"/>',
    nasa: '<path d="M32 12 v26 q0 8 -8 14 q-4 4 2 6 h18 q6 0 4 -6 q-4 -6 -4 -14 v-26" fill="' + HUD + '" stroke="' + K + '" stroke-width="3" stroke-linejoin="round"/><circle cx="24" cy="54" r="2.5" fill="' + K + '"/><circle cx="40" cy="54" r="2.5" fill="' + K + '"/>',
    tunga: '<path d="M20 16 h24 q6 0 6 8 v10 q0 22 -18 24 q-18 -2 -18 -24 v-10 q0 -8 6 -8z" fill="#e88f9a" stroke="' + K + '" stroke-width="3"/><path d="M32 26 v22" stroke="#c96f7c" stroke-width="3"/>',
    hand: '<path d="M22 54 v-18 q0 -4 4 -4 q4 0 4 4 v-6 q0 -4 4 -4 q4 0 4 4 v-2 q0 -4 4 -4 q4 0 4 4 v4 q0 -4 4 -4 q4 0 4 4 v16 q0 14 -16 14 q-12 0 -16 -12z" fill="' + HUD + '" stroke="' + K + '" stroke-width="3" stroke-linejoin="round"/>'
  };

  function bild(rit) {
    var f = SCEN[rit];
    return '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">' +
      (f ? f() : "") + '</svg>';
  }
  function ikon(id) {
    return '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">' + (IKON[id] || "") + '</svg>';
  }

  /* ---------- spel ---------- */
  /* behall: the level's intro was just queued – let it finish before the question */
  function visa(behall) {
    var u = nu(); if (!u) return;
    S.fel = 0; S.klar = false;
    if (!behall) tyst();
    scen.innerHTML = bild(u.scen);
    fragrad.textContent = u.fraga;
    forklaring.hidden = true; forklaring.textContent = "";
    nasta.hidden = true;
    kortrad.innerHTML = "";
    var ordning = u.val.slice();
    for (var i = ordning.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = ordning[i]; ordning[i] = ordning[j]; ordning[j] = t; }
    ordning.forEach(function (id) {
      var s = D.SINNEN.filter(function (x) { return x.id === id; })[0];
      var b = document.createElement("button");
      b.className = "kort";
      b.dataset.sinne = id;
      b.setAttribute("aria-label", s.namn + " – att " + s.verb);
      b.innerHTML = ikon(id) + '<span class="kort-namn">' + s.namn + '</span>';
      b.addEventListener("click", function () { tryck(id, b); });
      kortrad.appendChild(b);
    });
    hudniva.textContent = "Nivå " + S.niva;
    hudupg.textContent = (S.idx + 1) + "/" + items().length;
    hudstjarnor.textContent = S.stjarnor + " ★";
    prata(u.fraga);
  }

  function tryck(id, b) {
    if (S.klar) return;
    var u = nu();
    if (id === u.ratt) {
      S.klar = true;
      b.classList.add("ratt");
      if (S.fel === 0) S.stjarnor++;
      hudstjarnor.textContent = S.stjarnor + " ★";
      forklaring.textContent = u.forklaring;
      forklaring.hidden = false;
      nasta.hidden = false;
      prata(D.RATT + " " + u.forklaring);
      nasta.focus();
    } else {
      S.fel++;
      b.classList.add("fel");
      setTimeout(function () { b.classList.remove("fel"); }, 600);
      if (S.fel === 1) prata(D.FEL1);
      else {
        prata(D.FEL2);
        var r = kortrad.querySelector('[data-sinne="' + u.ratt + '"]');
        if (r) r.classList.add("puls");
        skicka("hint");
      }
    }
  }

  function nastaUppgift() {
    S.idx++;
    if (S.idx >= items().length) { nivaKlar(); return; }
    visa();
  }

  function nivaKlar() {
    tyst();
    /* a round is a level: the share of its tasks solved on the first try */
    skicka("round_done", Math.round(100 * (S.stjarnor - S.nivaStart) / Math.max(1, items().length)));
    $("spela").hidden = true;
    if (S.niva < D.NIVAER.length) {
      $("niva-titel").textContent = "Nivån är klar!";
      $("niva-stjarnor").textContent = items().length + " uppgifter gjorda · " + S.stjarnor + " stjärnor";
      $("niva-vidare").textContent = "Nästa nivå";
      $("nivaklar").hidden = false;
      prata(D.NIVA_KLAR);
    } else {
      $("slut-rad").textContent = D.SLUT_RAD;
      $("slut-stjarnor").textContent = "★ " + S.stjarnor + " av " + D.UPPGIFTER.length;
      $("slutskarm").hidden = false;
      prata(D.ALLA_KLARA);
      prata(D.SLUT_RAD);
    }
  }

  function starta(niva) {
    S.niva = niva || 1; S.idx = 0; S.fel = 0;
    if (S.niva === 1) S.stjarnor = 0;
    S.nivaStart = S.stjarnor;
    $("startskarm").hidden = true; $("nivaklar").hidden = true; $("slutskarm").hidden = true;
    $("spela").hidden = false;
    var intro = D.NIVAER.filter(function (n) { return n.niva === S.niva; })[0];
    tyst();
    if (intro) prata(intro.intro);
    skicka("level", S.niva);
    skicka("round_start");
    visa(true);
  }

  $("startskarm").querySelector(".play").addEventListener("click", function () { starta(1); });
  $("niva-vidare").addEventListener("click", function () { starta(S.niva + 1); });
  $("spela-igen").addEventListener("click", function () { starta(1); });
  nasta.addEventListener("click", nastaUppgift);
  ljudknapp.addEventListener("click", function () {
    S.ljud = !S.ljud;
    ljudknapp.textContent = S.ljud ? "🔊" : "🔇";
    ljudknapp.setAttribute("aria-label", S.ljud ? "Stäng av ljud" : "Sätt på ljud");
    if (!S.ljud) { tyst(); skicka("sound_off"); }
  });

  window.__spel = { get S() { return S; }, starta: starta, visa: visa, tryck: tryck, nasta: nastaUppgift, items: items, nu: nu, SINNEN: D.SINNEN, SCEN: SCEN };
})();
