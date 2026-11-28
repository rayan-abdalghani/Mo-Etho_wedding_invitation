(function () {
  const $ = (id) => document.getElementById(id);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const toAr = (n) => String(n).padStart(2, "0").replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);

  // ملء النصوص من config.js
  document.title = WEDDING.pageTitle;
  $("card-names").textContent = WEDDING.groom + " & " + WEDDING.bride;
  $("couple").textContent = WEDDING.groom + " & " + WEDDING.bride;
  $("env-msg").textContent = WEDDING.envelopeMessage;
  $("open-btn").textContent = WEDDING.openLabel;
  $("name-title").textContent = WEDDING.nameStep.title;
  $("guest-name").placeholder = WEDDING.nameStep.placeholder;
  $("guest-name").setAttribute("aria-label", WEDDING.nameStep.placeholder);
  $("name-next").textContent = WEDDING.nameStep.next;
  $("name-skip").textContent = WEDDING.nameStep.skip;
  if (WEDDING.mapUrl) { const a = $("map-link"); a.href = WEDDING.mapUrl; a.textContent = WEDDING.mapLabel; a.hidden = false; }
  $("count-done").textContent = WEDDING.countdownDone;
  ["d", "h", "m", "s"].forEach((k) => ($("l-" + k).textContent = WEDDING.labels[k]));

  function show(hideId, showId, delay) {
    const from = $(hideId);
    from.classList.add("fade");
    setTimeout(() => { from.hidden = true; $(showId).hidden = false; window.scrollTo(0, 0); }, delay);
  }

  // 1) المغلف
  let opened = false;
  function openEnvelope() {
    if (opened) return;
    opened = true;
    $("env").classList.add("open");
    setTimeout(() => $("stage-envelope").classList.add("fade"), reduce ? 50 : 2300);
    setTimeout(() => { $("stage-envelope").hidden = true; $("stage-name").hidden = false; $("guest-name").focus({ preventScroll: true }); }, reduce ? 100 : 3200);
  }
  $("open-btn").addEventListener("click", openEnvelope);
  $("seal").addEventListener("click", openEnvelope);

  // 2) اسم الضيف (لا يُحفظ في أي مكان)
  function enterMain(name) {
    if (name) {
      $("greet-hello").textContent = WEDDING.greeting.hello;
      $("greet-name").textContent = name; // textContent يمنع حقن HTML
      $("greet-line").textContent = WEDDING.greeting.line;
      $("greeting").hidden = false;
    }
    show("stage-name", "stage-main", reduce ? 50 : 700);
    startCountdown();
  }
  $("name-next").addEventListener("click", () => enterMain($("guest-name").value.trim()));
  $("name-skip").addEventListener("click", () => enterMain(""));
  $("guest-name").addEventListener("keydown", (e) => { if (e.key === "Enter") enterMain($("guest-name").value.trim()); });

  // 3) العدّاد التنازلي (الوقت المستهدف مكتوب بإزاحة +02:00 فيعمل صحيحًا في أي منطقة)
  function startCountdown() {
    const target = new Date(WEDDING.dateISO).getTime();
    function tick() {
      const diff = target - Date.now();
      if (diff <= 0) {
        $("count").hidden = true;
        $("count-done").hidden = false;
        clearInterval(timer);
        return;
      }
      const s = Math.floor(diff / 1000);
      $("c-d").textContent = toAr(Math.floor(s / 86400));
      $("c-h").textContent = toAr(Math.floor((s % 86400) / 3600));
      $("c-m").textContent = toAr(Math.floor((s % 3600) / 60));
      $("c-s").textContent = toAr(s % 60);
    }
    const timer = setInterval(tick, 1000);
    tick();
  }
})();
