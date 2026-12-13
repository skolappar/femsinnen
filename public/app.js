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

  /* ---------- bilder (public/bilder, ritade med Shipholms draw) ---------- */
  function bild(rit) {
    return '<img src="bilder/' + rit + '.svg" width="480" height="270" alt="" draggable="false">';
  }
  function ikon(id) {
    return '<img src="bilder/ikon-' + id + '.svg" width="64" height="64" alt="" draggable="false">';
  }
  /* load every picture once at start, so no scene is blank when it first shows */
  D.UPPGIFTER.map(function (u) { return u.scen; })
    .concat(D.SINNEN.map(function (s) { return "ikon-" + s.id; }))
    .forEach(function (n) { var i = new Image(); i.src = "bilder/" + n + ".svg"; });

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
    kortrad.style.setProperty("--n", u.val.length);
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
      var fick = S.stjarnor - S.nivaStart, av = items().length;
      $("niva-titel").textContent = "Nivå " + S.niva + " är klar!";
      $("niva-stjarnor").textContent = stjarnrad(fick, av);
      $("niva-rad").textContent = fick + " av " + av + " rätt på första försöket";
      $("nivaklar").hidden = false;
      prata(D.NIVA_KLAR);
    } else {
      $("slut-rad").textContent = D.SLUT_RAD;
      $("slut-stjarnor").textContent = stjarnrad(S.stjarnor, D.UPPGIFTER.length);
      $("slut-antal").textContent = S.stjarnor + " av " + D.UPPGIFTER.length + " rätt på första försöket";
      $("slutskarm").hidden = false;
      prata(D.ALLA_KLARA);
      prata(D.SLUT_RAD);
    }
  }

  /* ★ för varje uppgift rätt på första försöket, ☆ för resten */
  function stjarnrad(fick, av) {
    var t = "";
    for (var i = 0; i < av; i++) t += i < fick ? "★" : "☆";
    return t;
  }

  function tillStart() {
    tyst();
    $("spela").hidden = true; $("nivaklar").hidden = true; $("slutskarm").hidden = true;
    $("startskarm").hidden = false;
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
  /* högtalaren vid frågan: läser frågan igen – eller förklaringen när svaret är rätt */
  $("horigen").addEventListener("click", function () {
    var u = nu(); if (!u) return;
    tyst();
    prata(S.klar ? D.RATT + " " + u.forklaring : u.fraga);
  });
  /* röstraden på startskärmen öppnar rutan för vuxna vid hela attributionen */
  $("rostlank").addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector("details.vuxen").open = true;
    $("rosten").scrollIntoView({ block: "center" });
  });
  $("niva-igen").addEventListener("click", function () { S.stjarnor = S.nivaStart; starta(S.niva); });
  $("niva-tillbaka").addEventListener("click", tillStart);
  $("slut-tillbaka").addEventListener("click", tillStart);
  nasta.addEventListener("click", nastaUppgift);
  ljudknapp.addEventListener("click", function () {
    S.ljud = !S.ljud;
    ljudknapp.textContent = S.ljud ? "🔊" : "🔇";
    ljudknapp.setAttribute("aria-label", S.ljud ? "Stäng av ljud" : "Sätt på ljud");
    if (!S.ljud) { tyst(); skicka("sound_off"); }
  });

  window.__spel = { get S() { return S; }, starta: starta, visa: visa, tryck: tryck, nasta: nastaUppgift, items: items, nu: nu, SINNEN: D.SINNEN };
})();
