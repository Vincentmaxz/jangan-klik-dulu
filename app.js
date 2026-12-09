(function () {
  "use strict";
  const scenarios = window.JKD_SCENARIOS || [];
  const sources = window.JKD_SOURCES || {};
  const $ = (id) => document.getElementById(id);
  const els = {
    startScreen: $("startScreen"), gameScreen: $("gameScreen"), endScreen: $("endScreen"),
    startButton: $("startButton"), againButton: $("againButton"), progressText: $("progressText"),
    progressBar: $("progressBar"), progressFill: $("progressFill"), scoreValue: $("scoreValue"),
    channelBadge: $("channelBadge"), messageTime: $("messageTime"), roundHeading: $("roundHeading"),
    senderText: $("senderText"), mediaCard: $("mediaCard"), mediaIcon: $("mediaIcon"),
    mediaTitle: $("mediaTitle"), mediaNote: $("mediaNote"), listenButton: $("listenButton"),
    messageText: $("messageText"), messageGloss: $("messageGloss"), chipGrid: $("chipGrid"),
    scamButton: $("scamButton"), safeButton: $("safeButton"), responsePanel: $("responsePanel"),
    responseGrid: $("responseGrid"), feedbackPanel: $("feedbackPanel"), feedbackHeading: $("feedbackHeading"),
    roundScore: $("roundScore"), feedbackBody: $("feedbackBody"), stopText: $("stopText"),
    sourceLink: $("sourceLink"), nextButton: $("nextButton"), liveStatus: $("liveStatus"),
    endHeading: $("endHeading"), finalScore: $("finalScore"), gradeText: $("gradeText"),
    breakdownGrid: $("breakdownGrid"), whatsappShare: $("whatsappShare"), nativeShare: $("nativeShare"),
    copyShare: $("copyShare"), shareStatus: $("shareStatus"), textSizeButton: $("textSizeButton")
  };

  const STRINGS = {
    skip:{id:"Lewati ke permainan",en:"Skip to game",both:"Lewati ke permainan · Skip to game"},
    eyebrow:{id:"Latihan anti-penipuan keluarga",en:"Family anti-scam practice",both:"Latihan anti-penipuan keluarga · Family anti-scam practice"},
    lead:{id:"HP Ibu berdering terus hari ini. Bantu Ibu mengenali tanda bahaya, memutuskan aman atau penipuan, lalu memilih langkah paling aman.",en:"Mom's phone keeps buzzing today. Help her spot warning signs, decide scam or safe, and choose the safest next step.",both:"HP Ibu berdering terus hari ini. Bantu Ibu mengenali tanda bahaya, memutuskan aman atau penipuan, lalu memilih langkah paling aman."},
    leadEn:{id:"",en:"",both:"Mom's phone keeps buzzing today. Help her spot warning signs, decide scam or safe, and choose the safest next step."},
    how1:{id:"Ketuk tanda yang mencurigakan",en:"Tap the warning signs",both:"Ketuk tanda yang mencurigakan · Tap warning signs"},
    how2:{id:"Pilih Penipuan atau Aman",en:"Choose Scam or Safe",both:"Pilih Penipuan atau Aman · Scam or Safe"},
    how3:{id:"Pilih langkah paling aman",en:"Choose the safest next step",both:"Pilih langkah paling aman · Safest next step"},
    start:{id:"Mulai membantu Ibu",en:"Start helping Mom",both:"Mulai membantu Ibu · Start"},
    startNote:{id:"10 pesan · tanpa timer · tanpa akun · semua nama dan merek fiktif",en:"10 messages · no timer · no account · all names and brands fictional",both:"10 pesan · tanpa timer · tanpa akun · 10 messages · no timer · fictional names"},
    score:{id:"Skor",en:"Score",both:"Skor · Score"},
    simulation:{id:"Simulasi aman: tautan dan nomor di pesan tidak aktif.",en:"Safe simulation: links and numbers in the message are inactive.",both:"Simulasi aman: tautan dan nomor tidak aktif. · Safe simulation: links and numbers are inactive."},
    signsHeading:{id:"1. Ketuk tanda yang mencurigakan",en:"1. Tap the warning signs",both:"1. Ketuk tanda yang mencurigakan · Tap the warning signs"},
    signsInstruction:{id:"Pilih semua yang menurutmu tanda bahaya. Boleh tidak memilih apa pun.",en:"Choose everything you think is a warning sign. Choosing none is allowed.",both:"Pilih semua tanda bahaya. Boleh tidak memilih apa pun. · Choose all warning signs; none is allowed."},
    verdictHeading:{id:"2. Pesan ini penipuan atau aman?",en:"2. Is this message a scam or safe?",both:"2. Pesan ini penipuan atau aman? · Scam or safe?"},
    scam:{id:"Penipuan",en:"Scam",both:"Penipuan"},
    safe:{id:"Aman",en:"Safe",both:"Aman"},
    responseHeading:{id:"3. Apa langkah paling aman?",en:"3. What is the safest next step?",both:"3. Apa langkah paling aman? · Safest next step?"},
    source:{id:"Sumber resmi",en:"Official source",both:"Sumber resmi · Official source"},
    endEyebrow:{id:"Satu hari selesai",en:"One day complete",both:"Satu hari selesai · One day complete"},
    codeHeading:{id:"Buat kata sandi keluarga",en:"Create a family code word",both:"Buat kata sandi keluarga · Family code word"},
    codeText:{id:"Sepakati satu kata yang hanya keluarga tahu. Minta kata itu sebelum transfer darurat.",en:"Agree on one word only family knows. Ask for it before any emergency transfer.",both:"Sepakati satu kata yang hanya keluarga tahu. Minta kata itu sebelum transfer darurat. · Agree on a family-only word and ask for it before emergency transfers."},
    codeLabel:{id:"Contoh kata sandi keluarga (tidak disimpan/dibagikan)",en:"Example family code word (not stored or shared)",both:"Contoh kata sandi keluarga (tidak disimpan/dibagikan) · Example code word (not stored/shared)"},
    cheatHeading:{id:"Kartu S.T.O.P. untuk Ibu",en:"S.T.O.P. card for Mom",both:"Kartu S.T.O.P. untuk Ibu · S.T.O.P. card for Mom"},
    stopS:{id:"Sadari kejanggalan: urgensi, rahasia, janji terlalu bagus.",en:"Spot oddities: urgency, secrecy, too-good promises.",both:"Sadari kejanggalan: urgensi, rahasia, janji terlalu bagus. · Spot urgency, secrecy, too-good promises."},
    stopT:{id:"Tahan diri: jangan transfer atau klik saat panik.",en:"Take a pause: do not transfer or tap while panicked.",both:"Tahan diri: jangan transfer atau klik saat panik. · Pause before transferring or tapping."},
    stopO:{id:"Observasi: cek nomor lama, aplikasi, dan kanal resmi.",en:"Observe: check the old number, app, and official channels.",both:"Observasi: cek nomor lama, aplikasi, dan kanal resmi. · Check old numbers, apps, and official channels."},
    stopP:{id:"Proteksi data: OTP, PIN, kata sandi, dan seed phrase jangan dibagikan.",en:"Protect data: never share OTP, PIN, passwords, or seed phrases.",both:"Proteksi data: OTP, PIN, kata sandi, dan seed phrase jangan dibagikan. · Never share OTP, PIN, passwords, or seed phrases."},
    shareWa:{id:"Bagikan ke WhatsApp",en:"Share to WhatsApp",both:"Bagikan ke WhatsApp · Share"},
    shareNative:{id:"Bagikan skor",en:"Share score",both:"Bagikan skor · Share score"},
    copyShare:{id:"Salin tautan skor",en:"Copy score link",both:"Salin tautan skor · Copy link"},
    again:{id:"Main lagi dengan pesan baru",en:"Play again with new messages",both:"Main lagi dengan pesan baru · Play again"},
    footerSafety:{id:"Simulasi edukasi. Semua tokoh, merek, nomor, dan domain fiktif; tidak ada data yang dikumpulkan.",en:"Educational simulation. All people, brands, numbers, and domains are fictional; no data is collected.",both:"Simulasi edukasi. Semua tokoh, merek, nomor, dan domain fiktif; tidak ada data yang dikumpulkan. · Educational simulation; fictional details; no data collected."},
    footerMit:{id:"Kode sumber berlisensi MIT",en:"Source code under MIT license",both:"Kode sumber berlisensi MIT · MIT-licensed source"}
  };

  const CHANNELS = {
    whatsapp:["WhatsApp","WhatsApp"], voice:["Panggilan suara","Voice call"], video:["Video","Video"],
    sms:["SMS","SMS"], telegram:["Telegram","Telegram"], social:["Media sosial","Social media"],
    group:["Grup chat","Group chat"], call:["Telepon","Phone call"], web:["Halaman web","Web page"],
    qr:["Pembayaran QR","QR payment"], email:["Email","Email"], app:["Notifikasi aplikasi","App notification"]
  };

  function storageGet(key, fallback) {
    try { return window.localStorage.getItem(key) || fallback; } catch (_) { return fallback; }
  }
  function storageSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (_) {}
  }

  let language = storageGet("jkd-language", "both");
  if (!["both","id","en"].includes(language)) language = "both";
  let largeText = storageGet("jkd-large-text", "0") === "1";

  let deck = [], roundIndex = 0, totalScore = 0, selectedChips = new Set(), verdict = null;
  let currentResponses = [], answered = false, chipOrder = [], selectedResponse = null, lastResult = null;
  let stats = null;

  function t(key) { return (STRINGS[key] && STRINGS[key][language]) || key; }
  function bilingual(id, en) {
    if (language === "id") return id;
    if (language === "en") return en;
    return id === en ? id : id + " · " + en;
  }
  function primary(obj) { return language === "en" ? obj.en : obj.id; }
  function gloss(obj) { return language === "both" ? obj.en : ""; }

  function shuffle(items, rng) {
    const a = items.slice();
    const random = rng || Math.random;
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function sample(items, count, rng) { return shuffle(items, rng).slice(0, count); }

  function drawDeck(rng) {
    const random = rng || Math.random;
    const scamCount = 5 + Math.floor(random() * 3); // 5, 6, or 7
    const safeCount = 10 - scamCount;
    const scams = scenarios.filter(s => s.type === "scam");
    const safes = scenarios.filter(s => s.type === "safe");
    const aiIds = ["voice-clone-anak", "deepfake-bantuan", "deepfake-seleb-giveaway"];
    const aiPick = sample(scams.filter(s => aiIds.includes(s.id)), 1, random)[0];
    const scamPick = [aiPick].concat(sample(scams.filter(s => s.id !== aiPick.id), scamCount - 1, random));
    const safePick = sample(safes, safeCount, random);
    return shuffle(scamPick.concat(safePick), random);
  }

  function scoreRound(scenario, selected, chosenVerdict, responsePoints) {
    const selectedSet = selected instanceof Set ? selected : new Set(selected || []);
    const signs = scenario.chips.filter(c => c.sign);
    let hits = 0, falseAlarms = 0;
    scenario.chips.forEach((c, i) => {
      if (!selectedSet.has(i)) return;
      if (c.sign) hits++; else falseAlarms++;
    });
    let signPoints;
    if (scenario.type === "scam") {
      signPoints = 4 * Math.max(0, (hits - falseAlarms) / Math.max(1, signs.length));
    } else {
      signPoints = 4 * Math.max(0, 1 - falseAlarms / 3);
    }
    const verdictPoints = chosenVerdict === scenario.type ? 3 : 0;
    const safeResponsePoints = [0,1,3].includes(responsePoints) ? responsePoints : 0;
    const total = Math.max(0, Math.min(10, Math.round(signPoints + verdictPoints + safeResponsePoints)));
    return { total, signPoints, verdictPoints, responsePoints: safeResponsePoints, hits, falseAlarms, totalSigns: signs.length };
  }

  function scoreBand(score) {
    if (score >= 95) return "95-100";
    if (score >= 85) return "85-94";
    if (score >= 70) return "70-84";
    if (score >= 50) return "50-69";
    return "0-49";
  }
  function grade(score) {
    if (score >= 90) return ["Penjaga Keluarga", "Family Guardian"];
    if (score >= 75) return ["Mata Elang", "Sharp Eye"];
    if (score >= 55) return ["Belajar Cepat", "Learning Fast"];
    return ["Latihan Bareng Yuk", "Keep Practising Together"];
  }

  function applyLanguage() {
    document.documentElement.lang = language === "en" ? "en" : "id";
    document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-lang]").forEach(btn => btn.setAttribute("aria-pressed", String(btn.dataset.lang === language)));
    const leadEn = document.querySelector(".lead.gloss");
    if (leadEn) leadEn.hidden = language !== "both";
    if (!els.gameScreen.hidden && deck.length) renderRound(false, true);
    if (!els.endScreen.hidden) renderEnd(false);
  }
  function applyTextSize() {
    document.body.classList.toggle("large-text", largeText);
    els.textSizeButton.setAttribute("aria-pressed", String(largeText));
  }

  function show(screen) {
    [els.startScreen, els.gameScreen, els.endScreen].forEach(s => { s.hidden = s !== screen; });
  }
  function resetStats() {
    stats = { scamsCaught:0, scamTotal:0, safeKept:0, safeTotal:0, signsFound:0, signsTotal:0, falseAlarms:0, safest:0 };
  }
  function startGame() {
    deck = drawDeck();
    roundIndex = 0; totalScore = 0; resetStats();
    show(els.gameScreen);
    renderRound(true);
  }
  function current() { return deck[roundIndex]; }

  function mediaInfo(s) {
    if (s.channel === "voice" || s.channel === "call") return { icon:"☎", title:["Pesan suara / panggilan","Voice message / call"], note:["Transkrip tersedia di bawah. Suara dapat ditiru AI.","Transcript is below. Voices can be AI-cloned."], listen:true };
    if (s.channel === "video" || s.channel === "social") return { icon:"▶", title:["Video simulasi","Simulated video"], note:["Transkrip tersedia di bawah. Wajah dapat dipalsukan AI.","Transcript is below. Faces can be AI-faked."], listen:true };
    if (s.channel === "qr") return { icon:"▦", title:["Kode QR simulasi","Simulated QR code"], note:["Periksa nama penerima dan nominal sebelum bayar.","Check recipient name and amount before paying."], listen:false };
    if (s.channel === "web") return { icon:"◎", title:["Halaman web simulasi","Simulated web page"], note:["Jangan salin atau jalankan perintah dari situs asing.","Do not copy or run commands from unfamiliar sites."], listen:false };
    return null;
  }

  function renderRound(focusHeading, preserveState) {
    const s = current();
    if (!s) return;
    if (!preserveState) {
      selectedChips = new Set(); verdict = null; answered = false; currentResponses = [];
      chipOrder = shuffle(s.chips.map((chip, index) => ({ chip, index })));
      selectedResponse = null; lastResult = null;
    }
    els.progressText.textContent = bilingual("Pesan " + (roundIndex + 1) + " dari 10", "Message " + (roundIndex + 1) + " of 10");
    els.progressBar.setAttribute("aria-valuenow", String(roundIndex + (answered ? 1 : 0)));
    els.progressFill.style.width = ((roundIndex + (answered ? 1 : 0)) * 10) + "%";
    els.scoreValue.textContent = String(totalScore);
    const channel = CHANNELS[s.channel] || [s.channel, s.channel];
    els.channelBadge.textContent = bilingual(channel[0], channel[1]);
    els.messageTime.textContent = s.time;
    els.roundHeading.textContent = bilingual("Pesan masuk untuk Ibu", "A message arrives for Mom");
    els.senderText.textContent = bilingual(s.sender[0], s.sender[1]);
    const media = mediaInfo(s);
    els.mediaCard.hidden = !media;
    if (media) {
      els.mediaIcon.textContent = media.icon;
      els.mediaTitle.textContent = bilingual(media.title[0], media.title[1]);
      els.mediaNote.textContent = bilingual(media.note[0], media.note[1]);
      els.listenButton.hidden = !media.listen || !("speechSynthesis" in window);
      els.listenButton.textContent = bilingual("Dengarkan transkrip", "Listen to transcript");
    }
    els.messageText.textContent = primary(s.message);
    els.messageText.lang = language === "en" ? "en" : "id";
    els.messageGloss.textContent = gloss(s.message);
    els.messageGloss.lang = "en";
    els.messageGloss.hidden = language !== "both";

    els.chipGrid.innerHTML = "";
    chipOrder.forEach(({chip, index}) => {
      const btn = document.createElement("button");
      btn.type = "button"; btn.className = "chip"; btn.dataset.index = String(index);
      btn.setAttribute("aria-pressed", String(selectedChips.has(index)));
      btn.disabled = Boolean(verdict);
      btn.innerHTML = "";
      const main = document.createElement("span"); main.textContent = primary(chip); btn.appendChild(main);
      if (language === "both") { const small = document.createElement("small"); small.textContent = chip.en; small.lang = "en"; btn.appendChild(small); }
      btn.addEventListener("click", () => {
        if (answered || verdict) return;
        if (selectedChips.has(index)) selectedChips.delete(index); else selectedChips.add(index);
        btn.setAttribute("aria-pressed", String(selectedChips.has(index)));
      });
      els.chipGrid.appendChild(btn);
    });

    els.scamButton.disabled = Boolean(verdict);
    els.safeButton.disabled = Boolean(verdict);
    els.scamButton.setAttribute("aria-pressed", String(verdict === "scam"));
    els.safeButton.setAttribute("aria-pressed", String(verdict === "safe"));
    if (verdict) renderResponses(false); else { els.responsePanel.hidden = true; els.responseGrid.innerHTML = ""; }
    if (answered && selectedResponse && lastResult) showFeedback();
    else { els.feedbackPanel.hidden = true; els.feedbackBody.innerHTML = ""; }
    els.liveStatus.textContent = els.progressText.textContent;
    if (focusHeading) els.roundHeading.focus({ preventScroll:false });
  }

  function renderResponses(focusFirst) {
    els.responseGrid.innerHTML = "";
    currentResponses.forEach(resp => {
      const btn = document.createElement("button");
      btn.type = "button"; btn.className = "response-button";
      if (answered && resp === selectedResponse) btn.classList.add("selected");
      btn.disabled = answered;
      const main = document.createElement("span"); main.textContent = primary(resp); btn.appendChild(main);
      if (language === "both") { const small = document.createElement("small"); small.textContent = resp.en; small.lang = "en"; btn.appendChild(small); }
      btn.addEventListener("click", () => answer(resp, btn));
      els.responseGrid.appendChild(btn);
    });
    els.responsePanel.hidden = false;
    if (focusFirst) {
      const first = els.responseGrid.querySelector("button");
      if (first) first.focus();
    }
  }

  function chooseVerdict(choice) {
    if (answered || verdict) return;
    verdict = choice;
    els.scamButton.setAttribute("aria-pressed", String(choice === "scam"));
    els.safeButton.setAttribute("aria-pressed", String(choice === "safe"));
    els.chipGrid.querySelectorAll("button").forEach(btn => { btn.disabled = true; });
    [els.scamButton, els.safeButton].forEach(btn => { btn.disabled = true; });
    currentResponses = shuffle(current().responses);
    renderResponses(true);
    els.liveStatus.textContent = bilingual("Pilih langkah paling aman", "Choose the safest next step");
  }

  function listText(items) {
    if (!items.length) return bilingual("tidak ada", "none");
    return items.map(c => primary(c)).join("; ");
  }

  function answer(resp, button) {
    if (answered) return;
    answered = true;
    button.classList.add("selected");
    els.responseGrid.querySelectorAll("button").forEach(btn => { btn.disabled = true; });
    const s = current();
    const result = scoreRound(s, selectedChips, verdict, resp.points);
    totalScore += result.total;
    els.scoreValue.textContent = String(totalScore);
    els.progressBar.setAttribute("aria-valuenow", String(roundIndex + 1));
    els.progressFill.style.width = ((roundIndex + 1) * 10) + "%";

    if (s.type === "scam") { stats.scamTotal++; if (verdict === "scam") stats.scamsCaught++; }
    else { stats.safeTotal++; if (verdict === "safe") stats.safeKept++; }
    stats.signsFound += result.hits; stats.signsTotal += result.totalSigns;
    stats.falseAlarms += result.falseAlarms;
    if (resp.points === 3) stats.safest++;
    selectedResponse = resp; lastResult = result;
    showFeedback();
    els.feedbackHeading.focus();
  }

  function showFeedback() {
    const s = current();
    const result = lastResult;
    const found = [], missed = [], falseAlarms = [];
    s.chips.forEach((chip, i) => {
      if (chip.sign && selectedChips.has(i)) found.push(chip);
      else if (chip.sign) missed.push(chip);
      else if (selectedChips.has(i)) falseAlarms.push(chip);
    });
    const correct = verdict === s.type;
    els.feedbackHeading.textContent = correct
      ? bilingual(s.type === "scam" ? "Betul, ini penipuan." : "Betul, ini aman.", s.type === "scam" ? "Correct, this is a scam." : "Correct, this is safe.")
      : bilingual(s.type === "scam" ? "Ini penipuan." : "Ini aman.", s.type === "scam" ? "This is a scam." : "This is safe.");
    els.roundScore.textContent = "+" + result.total + " / 10";
    els.feedbackBody.innerHTML = "";
    const explain = document.createElement("p"); explain.textContent = primary(s.explain); els.feedbackBody.appendChild(explain);
    if (language === "both") { const g = document.createElement("p"); g.textContent = s.explain.en; g.lang = "en"; els.feedbackBody.appendChild(g); }
    const ul = document.createElement("ul");
    [
      [bilingual("Tanda ditemukan", "Signs found"), listText(found)],
      [bilingual("Tanda terlewat", "Signs missed"), listText(missed)],
      [bilingual("Alarm palsu", "False alarms"), listText(falseAlarms)],
      [bilingual("Skor tanda / keputusan / respons", "Sign / verdict / response score"),
        result.signPoints.toFixed(1) + " / " + result.verdictPoints + " / " + result.responsePoints]
    ].forEach(([label, value]) => {
      const li = document.createElement("li");
      const strong = document.createElement("span"); strong.className = "feedback-label"; strong.textContent = label + ": ";
      li.appendChild(strong); li.appendChild(document.createTextNode(value)); ul.appendChild(li);
    });
    els.feedbackBody.appendChild(ul);
    els.stopText.textContent = bilingual(s.stop.id, s.stop.en);
    const source = sources[s.source];
    if (source) { els.sourceLink.href = source.url; els.sourceLink.textContent = source.name; }
    els.nextButton.textContent = roundIndex === deck.length - 1
      ? bilingual("Lihat hasil akhir", "See final result")
      : bilingual("Pesan berikutnya", "Next message");
    els.feedbackPanel.hidden = false;
    els.liveStatus.textContent = els.feedbackHeading.textContent + " +" + result.total;
  }

  function shareUrl() {
    const band = scoreBand(totalScore);
    try { return new URL("s/" + band + "/", window.location.href).href; }
    catch (_) { return "s/" + band + "/"; }
  }
  function shareText() {
    return "Jangan Klik Dulu! Skor saya " + totalScore + "/100. Bantu Ibu mengenali penipuan AI: " + shareUrl();
  }

  function renderEnd(focusHeading) {
    const g = grade(totalScore);
    els.endHeading.textContent = bilingual("Ibu lebih aman hari ini", "Mom is safer today");
    els.finalScore.textContent = String(totalScore);
    els.gradeText.textContent = bilingual(g[0], g[1]);
    const items = [
      [stats.scamsCaught + "/" + stats.scamTotal, bilingual("Penipuan dikenali", "Scams caught")],
      [stats.safeKept + "/" + stats.safeTotal, bilingual("Pesan aman dijaga", "Safe messages kept")],
      [stats.signsFound + "/" + stats.signsTotal, bilingual("Tanda bahaya ditemukan", "Warning signs found")],
      [stats.safest + "/10", bilingual("Respons paling aman", "Safest responses")]
    ];
    els.breakdownGrid.innerHTML = "";
    items.forEach(([value, label]) => {
      const div = document.createElement("div");
      const strong = document.createElement("strong"); strong.textContent = value;
      const span = document.createElement("span"); span.textContent = label;
      div.append(strong, span); els.breakdownGrid.appendChild(div);
    });
    els.whatsappShare.href = "https://wa.me/?text=" + encodeURIComponent(shareText());
    els.shareStatus.textContent = "";
    if (focusHeading) els.endHeading.focus();
  }

  function finish() {
    show(els.endScreen);
    renderEnd(true);
    const best = Number(storageGet("jkd-best-score", "0")) || 0;
    if (totalScore > best) storageSet("jkd-best-score", String(totalScore));
  }

  document.querySelectorAll("[data-lang]").forEach(btn => {
    btn.addEventListener("click", () => {
      language = btn.dataset.lang;
      storageSet("jkd-language", language);
      applyLanguage();
    });
  });
  els.textSizeButton.addEventListener("click", () => {
    largeText = !largeText;
    storageSet("jkd-large-text", largeText ? "1" : "0");
    applyTextSize();
  });
  els.startButton.addEventListener("click", startGame);
  els.againButton.addEventListener("click", startGame);
  els.scamButton.addEventListener("click", () => chooseVerdict("scam"));
  els.safeButton.addEventListener("click", () => chooseVerdict("safe"));
  els.nextButton.addEventListener("click", () => {
    if (roundIndex >= deck.length - 1) finish();
    else { roundIndex++; renderRound(true); }
  });
  els.listenButton.addEventListener("click", () => {
    const s = current();
    if (!s || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(s.message.id.replace(/^Transkrip:\s*/, ""));
    utter.lang = "id-ID"; utter.rate = 0.92;
    const voices = window.speechSynthesis.getVoices();
    const idVoice = voices.find(v => /^id/i.test(v.lang));
    if (idVoice) utter.voice = idVoice;
    window.speechSynthesis.speak(utter);
  });
  els.nativeShare.addEventListener("click", async () => {
    const data = { title: "Jangan Klik Dulu!", text: shareText(), url: shareUrl() };
    try {
      if (navigator.share) await navigator.share(data);
      else if (navigator.clipboard) { await navigator.clipboard.writeText(shareText()); els.shareStatus.textContent = bilingual("Teks skor disalin.", "Score text copied."); }
    } catch (_) {}
  });
  els.copyShare.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(shareUrl());
      els.shareStatus.textContent = bilingual("Tautan skor disalin.", "Score link copied.");
    } catch (_) {
      els.shareStatus.textContent = shareUrl();
    }
  });

  applyTextSize();
  applyLanguage();
  window.JKDGame = { drawDeck, scoreRound, scoreBand, grade, scenarios, sources };
})();
