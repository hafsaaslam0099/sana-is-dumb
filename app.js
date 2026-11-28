/* Sana.exe Has Stopped Working: app logic.
   Jokes, facts and questions live in content.js. You shouldn't need to edit this file. */
(() => {
  "use strict";
  const C = window.CONTENT;
  const NAME = C.name;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const rand = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const vibrate = (p) => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
  const appUrl = () => (location.protocol.startsWith("http") ? "\n" + location.href.split("#")[0] : "");
  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  $$("[data-name]").forEach((e) => (e.textContent = NAME));
  document.title = `${NAME}.exe Has Stopped Working`;

  /* ================= SOUND (generated, no files needed) ================= */
  const Sound = (() => {
    let ctx;
    let muted = false;
    try { muted = localStorage.getItem("sana-muted") === "1"; } catch (e) {}
    function ac() {
      const A = window.AudioContext || window.webkitAudioContext;
      if (!A) return null;
      if (!ctx) ctx = new A();
      if (ctx.state === "suspended") ctx.resume();
      return ctx;
    }
    function tone(freq, dur = 0.15, type = "sine", opt = {}) {
      if (muted) return;
      const a = ac();
      if (!a) return;
      const t = a.currentTime + (opt.delay || 0);
      const o = a.createOscillator();
      const g = a.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, t);
      if (opt.to) o.frequency.exponentialRampToValueAtTime(opt.to, t + dur);
      g.gain.setValueAtTime(opt.vol || 0.2, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g).connect(a.destination);
      o.start(t);
      o.stop(t + dur + 0.05);
    }
    return {
      tap: () => tone(660, 0.07, "square", { vol: 0.06 }),
      boing: () => tone(160, 0.35, "sine", { to: 760, vol: 0.3 }),
      ding: () => { tone(880, 0.2, "triangle"); tone(1320, 0.4, "triangle", { delay: 0.12 }); },
      buzz: () => tone(110, 0.45, "sawtooth", { vol: 0.12 }),
      scan: () => tone(300, 0.22, "square", { to: 1300, vol: 0.04 }),
      whoosh: () => tone(1000, 0.16, "sine", { to: 220, vol: 0.12 }),
      alarm: () => { for (let i = 0; i < 8; i++) tone(i % 2 ? 620 : 940, 0.14, "square", { vol: 0.07, delay: i * 0.15 }); },
      sad: () => [392, 370, 349, 330].forEach((f, i) =>
        tone(f, i === 3 ? 0.9 : 0.34, "sawtooth", { vol: 0.09, delay: i * 0.38, to: i === 3 ? 260 : undefined })),
      fanfare: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i === 3 ? 0.5 : 0.2, "triangle", { delay: i * 0.12, vol: 0.18 })),
      get muted() { return muted; },
      toggle() {
        muted = !muted;
        try { localStorage.setItem("sana-muted", muted ? "1" : "0"); } catch (e) {}
        return muted;
      },
    };
  })();
  const muteBtn = $("#muteBtn");
  const syncMute = () => (muteBtn.textContent = Sound.muted ? "🔇" : "🔊");
  syncMute();
  muteBtn.addEventListener("click", () => { Sound.toggle(); syncMute(); Sound.tap(); });

  /* ================= CONFETTI ================= */
  const Confetti = (() => {
    const cv = $("#confetti");
    const cx = cv.getContext("2d");
    let parts = [];
    let raf = null;
    const colors = ["#ff4d6d", "#ffd60a", "#06d6a0", "#4cc9f0", "#8b5cf6", "#ff9f1c"];
    function resize() {
      const d = window.devicePixelRatio || 1;
      cv.width = innerWidth * d;
      cv.height = innerHeight * d;
      cx.setTransform(d, 0, 0, d, 0, 0);
    }
    addEventListener("resize", resize);
    resize();
    function burst(n = 150, emojis) {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) n = 30;
      for (let i = 0; i < n; i++) {
        parts.push({
          x: innerWidth / 2 + (Math.random() - 0.5) * 100,
          y: innerHeight * 0.4,
          vx: (Math.random() - 0.5) * 16,
          vy: -Math.random() * 15 - 5,
          s: 7 + Math.random() * 8,
          r: Math.random() * 6,
          vr: (Math.random() - 0.5) * 0.3,
          c: rand(colors),
          e: emojis && Math.random() < 0.3 ? rand(emojis) : null,
        });
      }
      if (!raf) raf = requestAnimationFrame(tick);
    }
    function tick() {
      cx.clearRect(0, 0, innerWidth, innerHeight);
      for (const p of parts) {
        p.vy += 0.35; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        cx.save();
        cx.translate(p.x, p.y);
        cx.rotate(p.r);
        if (p.e) { cx.font = `${p.s * 2.4}px serif`; cx.fillText(p.e, 0, 0); }
        else { cx.fillStyle = p.c; cx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); }
        cx.restore();
      }
      parts = parts.filter((p) => p.y < innerHeight + 50);
      raf = parts.length ? requestAnimationFrame(tick) : null;
      if (!raf) cx.clearRect(0, 0, innerWidth, innerHeight);
    }
    return { burst };
  })();

  /* ================= TOAST ================= */
  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.add("hidden"), 2400);
  }

  /* ================= SHARING ================= */
  async function shareText(text) {
    if (navigator.share) {
      try { await navigator.share({ text }); return; }
      catch (e) { if (e.name === "AbortError") return; }
    }
    window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank");
  }

  /* ================= NAVIGATION ================= */
  const screens = {};
  $$(".screen").forEach((s) => (screens[s.id.replace("screen-", "")] = s));
  let current = "home";
  const onEnter = {};
  function show(id) {
    if (!screens[id]) id = "home";
    Object.values(screens).forEach((s) => s.classList.remove("active"));
    screens[id].classList.add("active");
    current = id;
    $("#backBtn").classList.toggle("hidden", id === "home");
    window.scrollTo(0, 0);
    if (onEnter[id]) onEnter[id]();
  }
  function go(id) {
    history.pushState({ screen: id }, "", "#" + id);
    show(id);
  }
  history.replaceState({ screen: "home" }, "", location.pathname + location.search);
  addEventListener("popstate", (e) => show((e.state && e.state.screen) || "home"));
  $("#backBtn").addEventListener("click", () => { Sound.tap(); history.back(); });
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-go]");
    if (b) { Sound.tap(); go(b.dataset.go); }
  });

  /* ================= HOME AVATAR + SECRET ================= */
  const avatar = $("#avatar");
  let taps = 0;
  let tapReset;
  avatar.addEventListener("click", () => {
    taps++;
    Sound.boing();
    vibrate(20);
    avatar.classList.remove("wobble");
    void avatar.offsetWidth;
    avatar.classList.add("wobble");
    $("#tapHint").textContent = C.avatarTapLines[Math.min(taps - 1, C.avatarTapLines.length - 1)];
    clearTimeout(tapReset);
    tapReset = setTimeout(() => {
      taps = 0;
      $("#tapHint").textContent = "Please wait... brain is loading";
    }, 5000);
    if (taps >= 10) {
      taps = 0;
      openSecret();
    }
  });
  function openSecret() {
    $("#secretTitle").textContent = C.secretTitle;
    $("#secretMsg").textContent = C.secretMessage;
    $("#secret").classList.remove("hidden");
    Sound.fanfare();
    vibrate([60, 40, 60]);
    Confetti.burst(180, ["💖", "💕", "✨", "🌸"]);
  }
  $("#secretClose").addEventListener("click", () => {
    $("#secret").classList.add("hidden");
    $("#tapHint").textContent = "Please wait... brain is loading";
    Sound.tap();
  });

  /* ================= DUMB-O-METER ================= */
  const norm = (s) => s.toLowerCase().replace(/[^a-zÀ-￿]/g, "");
  const meterInput = $("#meterInput");
  const scanBtn = $("#scanBtn");
  const meter = $("#meter");
  const fill = $("#meterFill");
  const num = $("#meterNum");
  function animate(dur, step) {
    return new Promise((res) => {
      const t0 = performance.now();
      function f(now) {
        const p = Math.min(1, (now - t0) / dur);
        step(p);
        if (p < 1) requestAnimationFrame(f); else res();
      }
      requestAnimationFrame(f);
    });
  }
  function resetMeter() {
    meter.classList.remove("broken");
    num.classList.remove("off");
    fill.style.width = "0%";
    num.textContent = "0%";
    $("#scanStatus").textContent = "Ready to scan.";
    $("#meterResult").classList.add("hidden");
  }
  onEnter.meter = () => { if (!scanBtn.disabled) resetMeter(); };
  async function runScan() {
    const raw = meterInput.value.trim();
    if (!raw) {
      meterInput.classList.remove("shake");
      void meterInput.offsetWidth;
      meterInput.classList.add("shake");
      Sound.buzz();
      meterInput.focus();
      return;
    }
    meterInput.blur();
    scanBtn.disabled = true;
    resetMeter();
    const stage = $("#meterStage");
    stage.classList.add("scanning");
    const msgs = [...C.scanMessages].sort(() => Math.random() - 0.5).slice(0, 4);
    for (const m of msgs) {
      $("#scanStatus").textContent = "> " + m;
      Sound.scan();
      await sleep(650);
    }
    stage.classList.remove("scanning");
    const isTarget = C.targetNames.some((n) => norm(raw).includes(norm(n)));
    const result = $("#meterResult");
    result.innerHTML = "";

    if (isTarget) {
      $("#scanStatus").textContent = "> WARNING: DUMBNESS LEVEL CRITICAL";
      await animate(1400, (p) => {
        const v = Math.round(p * p * 100);
        fill.style.width = v + "%";
        num.textContent = v + "%";
      });
      meter.classList.add("broken");
      num.classList.add("off");
      Sound.alarm();
      vibrate([120, 60, 120, 60, 300]);
      await animate(900, (p) => {
        fill.style.width = 100 + p * 12 + "%";
        num.textContent = Math.round(100 + p * p * 9899) + "%";
      });
      num.textContent = "OFF THE CHARTS";
      $("#scanStatus").textContent = "> ERROR: METER BROKEN 💥";
      Confetti.burst(120, ["🧠", "💥", "❌", "🤪"]);
      result.append(
        el("h3", null, "💥 Off the charts! 💥"),
        el("p", null, `Subject: ${raw}`),
        el("p", null, rand(C.meterSanaVerdicts)),
        el("div", "stamp", "Maximum dumb")
      );
    } else {
      const score = 3 + Math.floor(Math.random() * 10);
      await animate(1100, (p) => {
        const v = Math.round(p * score);
        fill.style.width = v + "%";
        num.textContent = v + "%";
      });
      $("#scanStatus").textContent = "> Scan complete. All normal.";
      Sound.ding();
      Confetti.burst(60, ["🎓", "✨"]);
      result.append(
        el("h3", null, "🎓 Certified genius"),
        el("p", null, `${raw} scored only ${score}% dumb.`),
        el("p", null, rand(C.meterGeniusVerdicts)),
        el("div", "stamp green", "Approved")
      );
    }
    result.classList.remove("hidden");
    result.scrollIntoView({ behavior: "smooth", block: "nearest" });
    scanBtn.disabled = false;
  }
  scanBtn.addEventListener("click", runScan);
  meterInput.addEventListener("keydown", (e) => { if (e.key === "Enter") runScan(); });

  /* ================= IQ TEST ================= */
  let qi = 0;
  let iqBusy = false;
  let quizToken = 0;
  onEnter.iq = startQuiz;
  function startQuiz() {
    quizToken++;
    qi = 0;
    iqBusy = false;
    $("#iqQuiz").classList.remove("hidden");
    $("#iqAnalyzing").classList.add("hidden");
    $("#iqResult").classList.add("hidden");
    renderQ();
  }
  function renderQ() {
    const q = C.questions[qi];
    const n = C.questions.length;
    $("#iqCount").textContent = `Question ${qi + 1}/${n}`;
    $("#iqProgress").style.width = (qi / n) * 100 + "%";
    $("#iqQuestion").textContent = q.q;
    $("#iqReaction").textContent = "";
    const box = $("#iqOptions");
    box.innerHTML = "";
    q.options.forEach((o, i) => {
      const b = el("button", "btn", `${"ABCD"[i] || "•"}) ${o}`);
      b.addEventListener("click", () => answer(b));
      box.append(b);
    });
  }
  async function answer(btn) {
    if (iqBusy) return;
    iqBusy = true;
    Sound.tap();
    btn.classList.add("picked");
    $$("#iqOptions .btn").forEach((b) => (b.disabled = b !== btn));
    $("#iqReaction").textContent = rand(C.answerReactions);
    const token = quizToken;
    await sleep(1100);
    if (current !== "iq" || token !== quizToken) return;
    qi++;
    iqBusy = false;
    if (qi < C.questions.length) renderQ();
    else showIqResult();
  }
  async function showIqResult() {
    $("#iqProgress").style.width = "100%";
    $("#iqQuiz").classList.add("hidden");
    $("#iqAnalyzing").classList.remove("hidden");
    const token = quizToken;
    for (let i = 0; i < 4; i++) { Sound.scan(); await sleep(500); }
    if (current !== "iq" || token !== quizToken) return;
    $("#iqAnalyzing").classList.add("hidden");
    const r = $("#iqResult");
    r.innerHTML = "";
    const card = el("div", "result-card");
    card.append(el("div", "lab-badge", "📋 Lab report #" + Math.floor(1000 + Math.random() * 9000)));
    card.append(el("p", null, "Result:"));
    card.append(el("p", "iq-big", `${NAME}-level`));
    card.insertAdjacentHTML("beforeend", iqGraph());
    const table = el("table", "stats");
    C.iqStats.forEach(([k, v]) => {
      const tr = el("tr");
      tr.append(el("td", null, k), el("td", null, v));
      table.append(tr);
    });
    card.append(table);
    card.append(el("div", "stamp", "Officially " + NAME + "-level"));
    const again = el("button", "btn yellow full", "Retake test (it won't help) 🔁");
    again.addEventListener("click", () => { Sound.tap(); startQuiz(); });
    card.append(again);
    r.append(card);
    r.classList.remove("hidden");
    Sound.sad();
  }
  function iqGraph() {
    // Bell curve with Sana falling off the left edge
    let d = "";
    for (let x = 40; x <= 330; x += 5) {
      const y = 150 - 105 * Math.exp(-Math.pow((x - 200) / 55, 2));
      d += (x === 40 ? "M" : "L") + x + " " + y.toFixed(1);
    }
    return `
    <svg class="graph" viewBox="0 0 340 210" role="img" aria-label="IQ distribution graph with ${NAME} off the chart">
      <text x="170" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#1f1147">Global IQ distribution</text>
      <line x1="30" y1="150" x2="332" y2="150" stroke="#1f1147" stroke-width="2"/>
      <path class="curve" d="${d}" fill="none" stroke="#8b5cf6" stroke-width="4" stroke-linecap="round"/>
      <line x1="200" y1="44" x2="200" y2="150" stroke="#06d6a0" stroke-width="2" stroke-dasharray="4 4"/>
      <text x="200" y="168" text-anchor="middle" font-size="11" fill="#1f1147">Average human</text>
      <text x="310" y="168" text-anchor="middle" font-size="11" fill="#1f1147">Genius</text>
      <text x="110" y="168" text-anchor="middle" font-size="11" fill="#1f1147">Potato</text>
      <g class="marker">
        <text x="14" y="190" font-size="20">⬇️</text>
        <circle cx="24" cy="200" r="6" fill="#ff4d6d"/>
      </g>
      <text x="38" y="204" font-size="12" font-weight="800" fill="#ff4d6d">${NAME} (below the chart)</text>
    </svg>`;
  }

  /* ================= IS SANA SMART? ================= */
  const arena = $("#arena");
  const yesBtn = $("#yesBtn");
  const noBtn = $("#noBtn");
  let dodges = 0;
  onEnter.smart = () => {
    dodges = 0;
    yesBtn.style.left = "";
    yesBtn.style.top = "";
    $("#smartTaunt").textContent = "Answer honestly.";
    $("#smartResult").classList.add("hidden");
  };
  function overlaps(x, y, w, h, r, pad) {
    return x < r.right + pad && x + w > r.left - pad && y < r.bottom + pad && y + h > r.top - pad;
  }
  function moveYes(px, py) {
    const a = arena.getBoundingClientRect();
    const b = yesBtn.getBoundingClientRect();
    const n = noBtn.getBoundingClientRect();
    let x, y, tries = 0;
    do {
      x = Math.random() * (a.width - b.width);
      y = Math.random() * (a.height - b.height);
      tries++;
    } while (
      tries < 40 &&
      (Math.hypot(a.left + x + b.width / 2 - px, a.top + y + b.height / 2 - py) < 150 ||
        overlaps(a.left + x, a.top + y, b.width, b.height, n, 12))
    );
    yesBtn.style.left = x + "px";
    yesBtn.style.top = y + "px";
    dodges++;
    $("#smartTaunt").textContent = rand(C.yesTaunts);
    Sound.whoosh();
  }
  arena.addEventListener("pointermove", (e) => {
    const b = yesBtn.getBoundingClientRect();
    const d = Math.hypot(e.clientX - (b.left + b.width / 2), e.clientY - (b.top + b.height / 2));
    if (d < Math.max(b.width, b.height) * 0.85) moveYes(e.clientX, e.clientY);
  });
  yesBtn.addEventListener("pointerdown", (e) => { e.preventDefault(); moveYes(e.clientX, e.clientY); });
  yesBtn.addEventListener("click", (e) => {
    // Keyboard / accessibility clicks: it still runs away
    e.preventDefault();
    const b = yesBtn.getBoundingClientRect();
    moveYes(b.left + b.width / 2, b.top + b.height / 2);
  });
  noBtn.addEventListener("click", () => {
    Sound.fanfare();
    vibrate(40);
    Confetti.burst(140, ["✅", "🧪", "📊"]);
    const r = $("#smartResult");
    r.innerHTML = "";
    r.append(
      el("h3", null, rand(C.noResponses)),
      el("p", null, `${NAME} is not smart. This is now official.`),
      el("p", null, dodges ? `(The YES button escaped ${dodges} time${dodges === 1 ? "" : "s"}.)` : "(You didn't even try YES. Smart move.)"),
      el("div", "stamp", "Case closed")
    );
    r.classList.remove("hidden");
    r.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  /* ================= DAILY FACT ================= */
  let deck = [];
  let factCount = 0;
  let currentFact = "";
  function nextFact(withSound = true) {
    if (!deck.length) deck = C.facts.map((_, i) => i).sort(() => Math.random() - 0.5);
    const idx = deck.pop();
    currentFact = C.facts[idx];
    factCount++;
    const card = $("#factCard");
    card.classList.remove("flip");
    void card.offsetWidth;
    card.classList.add("flip");
    if (withSound) Sound.boing();
    setTimeout(() => {
      $("#factNum").textContent = `Fact #${idx + 1} of ${C.facts.length}`;
      $("#factText").textContent = currentFact;
    }, 220);
  }
  onEnter.fact = () => { if (!currentFact) nextFact(false); };
  $("#nextFact").addEventListener("click", () => nextFact());
  $("#shareFact").addEventListener("click", () => {
    Sound.tap();
    shareText(`🧪 Daily ${NAME} Fact: ${currentFact}\n\nFrom "${NAME}.exe Has Stopped Working" 🤪${appUrl()}`);
  });

  /* ================= FINGERPRINT ================= */
  const pad = $("#pad");
  const ring = $("#ring");
  const HOLD = 3200;
  let holdStart = null;
  let fpDone = false;
  let lastBeep = 0;
  function fpReset() {
    holdStart = null;
    fpDone = false;
    ring.style.setProperty("--p", 0);
    pad.classList.remove("scanning", "done");
    $("#fingerStatus").textContent = "Place your thumb on the scanner and HOLD.";
    $("#fingerResult").classList.add("hidden");
  }
  onEnter.finger = fpReset;
  pad.addEventListener("contextmenu", (e) => e.preventDefault());
  pad.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    if (fpDone) return;
    try { pad.setPointerCapture(e.pointerId); } catch (err) {}
    holdStart = performance.now();
    lastBeep = 0;
    pad.classList.add("scanning");
    vibrate(30);
    requestAnimationFrame(fpTick);
  });
  function fpCancel() {
    if (holdStart == null || fpDone) return;
    holdStart = null;
    pad.classList.remove("scanning");
    ring.style.setProperty("--p", 0);
    $("#fingerStatus").textContent = rand(C.fingerprintEarly);
    Sound.buzz();
  }
  ["pointerup", "pointercancel", "lostpointercapture"].forEach((ev) => pad.addEventListener(ev, fpCancel));
  function fpTick(now) {
    if (holdStart == null || fpDone) return;
    const p = Math.min(1, (now - holdStart) / HOLD);
    ring.style.setProperty("--p", p);
    const steps = C.fingerprintSteps;
    $("#fingerStatus").textContent = steps[Math.min(steps.length - 1, Math.floor(p * steps.length))];
    if (now - lastBeep > 450) { Sound.scan(); lastBeep = now; }
    if (p >= 1) fpComplete();
    else requestAnimationFrame(fpTick);
  }
  function fpComplete() {
    fpDone = true;
    holdStart = null;
    pad.classList.remove("scanning");
    pad.classList.add("done");
    $("#fingerStatus").textContent = "Scan complete!";
    Sound.alarm();
    vibrate([100, 50, 100, 50, 250]);
    Confetti.burst(90, ["🧠", "❌", "🔍"]);
    const r = $("#fingerResult");
    r.innerHTML = "";
    r.append(
      el("h3", null, `✅ Identity confirmed: ${NAME}.`),
      el("p", null, "🧠 Brain not detected."),
      el("p", null, "Searched: head, pockets, under the bed. Nothing."),
      el("div", "stamp", "No brain found")
    );
    const again = el("button", "btn yellow full", "Scan again (still nothing) 🔁");
    again.addEventListener("click", () => { Sound.tap(); fpReset(); });
    r.append(again);
    r.classList.remove("hidden");
    r.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  /* ================= LEADERBOARD ================= */
  (function buildBoard() {
    const board = $("#board");
    const champ = el("li", "champ");
    const emo = el("span", "emo", "🤪");
    emo.append(el("span", "crown", "👑"));
    const who = el("div", "who");
    const b = el("b", null, NAME);
    b.append(el("span", "lock", "🔒 PERMANENT"));
    who.append(b, el("small", null, "Undefeated champion since birth"));
    champ.append(el("span", "rank", "1"), emo, who, el("span", "score", C.sanaScore));
    board.append(champ);
    C.leaderboard.forEach((p, i) => {
      const li = el("li");
      li.style.animationDelay = (i + 1) * 0.06 + "s";
      const w = el("div", "who");
      w.append(el("b", null, p.name), el("small", null, p.note || ""));
      li.append(el("span", "rank", String(i + 2)), el("span", "emo", p.emoji || "❓"), w, el("span", "score", p.score || ""));
      board.append(li);
    });
  })();
  const denies = [
    "🔒 ACCESS DENIED. Rank #1 is permanent.",
    "❌ Error: Nobody else qualifies.",
    "🚫 The potato refused to take #1.",
    "📜 Rank locked by international law.",
  ];
  let denyI = 0;
  $("#removeBtn").addEventListener("click", () => {
    Sound.buzz();
    vibrate(200);
    const m = $("#removeMsg");
    m.textContent = denies[denyI++ % denies.length];
    const champ = $("#board .champ");
    champ.classList.remove("shake");
    void champ.offsetWidth;
    champ.classList.add("shake");
  });

  /* ================= CERTIFICATE ================= */
  const certCanvas = document.createElement("canvas");
  let certNo = "";
  function wrap(g, text, x, y, maxW, lh) {
    const words = text.split(" ");
    let line = "";
    for (const w of words) {
      const test = line ? line + " " + w : w;
      if (g.measureText(test).width > maxW && line) {
        g.fillText(line, x, y);
        line = w;
        y += lh;
      } else line = test;
    }
    g.fillText(line, x, y);
    return y;
  }
  function drawCert() {
    const W = 1200, H = 850;
    certCanvas.width = W;
    certCanvas.height = H;
    const g = certCanvas.getContext("2d");
    const serif = 'Georgia, "Times New Roman", serif';
    certNo = "DUMB-" + Math.floor(100000 + Math.random() * 900000);

    // background + borders
    g.fillStyle = "#fffaf0"; g.fillRect(0, 0, W, H);
    g.strokeStyle = "#1f1147"; g.lineWidth = 16; g.strokeRect(20, 20, W - 40, H - 40);
    g.strokeStyle = "#d4a017"; g.lineWidth = 5; g.strokeRect(46, 46, W - 92, H - 92);
    g.setLineDash([10, 8]); g.strokeStyle = "#ff4d6d"; g.lineWidth = 3; g.strokeRect(62, 62, W - 124, H - 124); g.setLineDash([]);
    // corner emojis
    g.font = "48px serif"; g.textAlign = "center"; g.textBaseline = "middle";
    [[110, 110], [W - 110, 110], [110, H - 110], [W - 110, H - 110]].forEach(([x, y], i) => g.fillText(["🧠", "🥔", "🧱", "🤪"][i], x, y));

    g.fillStyle = "#1f1147";
    g.font = `bold 22px ${serif}`;
    g.fillText("INSTITUTE OF OBVIOUS FACTS  ·  DEPARTMENT OF DUMBNESS", W / 2, 118);
    g.font = `bold 72px ${serif}`;
    g.fillStyle = "#7b2ff7";
    g.fillText("Official Certificate", W / 2, 200);
    g.font = `italic bold 54px ${serif}`;
    g.fillStyle = "#ff4d6d";
    g.fillText("of Dumbness", W / 2, 268);

    g.fillStyle = "#1f1147";
    g.font = `26px ${serif}`;
    g.fillText("This is to certify that", W / 2, 340);
    g.font = `bold 96px ${serif}`;
    g.fillText(NAME.toUpperCase(), W / 2, 425);
    g.strokeStyle = "#d4a017"; g.lineWidth = 3;
    g.beginPath(); g.moveTo(330, 478); g.lineTo(870, 478); g.stroke();
    g.font = `italic 26px ${serif}`;
    g.fillText("has been officially awarded this certificate", W / 2, 518);
    g.font = `24px ${serif}`;
    wrap(g, C.certificate.reason, W / 2, 560, 820, 34);

    // date + number (left)
    const date = new Date().toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" });
    g.textAlign = "center";
    g.font = `bold 24px ${serif}`;
    g.fillText(date, 270, 690);
    g.strokeStyle = "#1f1147"; g.lineWidth = 2;
    g.beginPath(); g.moveTo(150, 710); g.lineTo(390, 710); g.stroke();
    g.font = `18px ${serif}`;
    g.fillText("Date of Award", 270, 732);
    g.font = `14px ${serif}`;
    g.fillText("Certificate No. " + certNo, 270, 760);

    // signature (right)
    g.font = 'italic 46px "Brush Script MT", "Segoe Script", "Lucida Handwriting", cursive';
    g.fillStyle = "#1a3c8f";
    g.fillText(C.certificate.signer, 930, 675);
    g.strokeStyle = "#1a3c8f"; g.lineWidth = 2.5;
    g.beginPath(); g.moveTo(820, 700); g.bezierCurveTo(880, 680, 960, 720, 1050, 690); g.stroke();
    g.fillStyle = "#1f1147";
    g.strokeStyle = "#1f1147"; g.lineWidth = 2;
    g.beginPath(); g.moveTo(800, 710); g.lineTo(1060, 710); g.stroke();
    g.font = `18px ${serif}`;
    g.fillText(C.certificate.signer, 930, 732);
    g.font = `14px ${serif}`;
    g.fillText(C.certificate.signerTitle, 930, 756);

    // stamp (centre bottom)
    drawStamp(g, 600, 705, 88);
    return certCanvas;
  }
  function drawStamp(g, x, y, r) {
    g.save();
    g.translate(x, y);
    g.rotate(-0.22);
    g.globalAlpha = 0.85;
    g.strokeStyle = "#e0002a";
    g.fillStyle = "#e0002a";
    g.lineWidth = 6;
    g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.stroke();
    g.lineWidth = 2.5;
    g.beginPath(); g.arc(0, 0, r - 12, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.arc(0, 0, r - 42, 0, Math.PI * 2); g.stroke();
    // ring text
    const ring = "★ 100% GENUINE ★ LAB TESTED ";
    g.font = 'bold 15px Arial, sans-serif';
    g.textAlign = "center"; g.textBaseline = "middle";
    const step = (Math.PI * 2) / ring.length;
    for (let i = 0; i < ring.length; i++) {
      g.save();
      g.rotate(i * step);
      g.translate(0, -(r - 27));
      g.fillText(ring[i], 0, 0);
      g.restore();
    }
    const words = C.certificate.stampText.split(" ");
    g.font = "bold 17px Arial, sans-serif";
    words.forEach((w, i) => g.fillText(w, 0, (i - (words.length - 1) / 2) * 20));
    g.restore();
  }
  function renderCert() {
    drawCert();
    $("#certImg").src = certCanvas.toDataURL("image/png");
  }
  onEnter.cert = () => { if (!certNo) renderCert(); };
  const certFileName = () => `Certificate-of-Dumbness-${NAME}.png`;
  $("#certNew").addEventListener("click", () => {
    Sound.tap();
    renderCert();
    Sound.ding();
    toast("🖨️ Fresh certificate printed!");
  });
  $("#certDownload").addEventListener("click", () => {
    Sound.ding();
    const a = document.createElement("a");
    a.href = certCanvas.toDataURL("image/png");
    a.download = certFileName();
    document.body.append(a);
    a.click();
    a.remove();
    Confetti.burst(100, ["📜", "🏅"]);
    toast("📜 Certificate downloaded!");
  });
  $("#certShare").addEventListener("click", () => {
    Sound.tap();
    const text = `📜 BREAKING: ${NAME} has been awarded the Official Certificate of Dumbness (No. ${certNo}). Congratulations! 🎉🤪${appUrl()}`;
    certCanvas.toBlob(async (blob) => {
      try {
        const file = new File([blob], certFileName(), { type: "image/png" });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], text });
          return;
        }
      } catch (e) {
        if (e && e.name === "AbortError") return;
      }
      toast("Tip: download the image and attach it in WhatsApp 📎");
      window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank");
    }, "image/png");
  });

  /* ================= OFFLINE ================= */
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
})();
