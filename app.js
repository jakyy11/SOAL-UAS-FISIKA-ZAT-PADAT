const LETTERS = ["A", "B", "C", "D", "E"];
const BABS = [
  { id: 1, title: "Bab 1 · Pita Energi dalam Padatan" },
  { id: 2, title: "Bab 2 · Semikonduktor" },
  { id: 3, title: "Bab 3 · Sifat Dielektrik dan Optik Padatan" },
  { id: 4, title: "Bab 4 · Magnetisme dan Resonansi Magnetik" }
];

let cur = 0;
let answers = Array(QUESTIONS.length).fill(null);
let ragu = Array(QUESTIONS.length).fill(false);
let keyOpen = Array(QUESTIONS.length).fill(false);
let autoKey = false;

const $ = (id) => document.getElementById(id);

function renderMath(el) {
  if (typeof renderMathInElement === "function") {
    renderMathInElement(el, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false }
      ],
      throwOnError: false
    });
  }
}

function buildGrid() {
  const grid = $("grid");
  grid.innerHTML = "";
  BABS.forEach((b) => {
    const grp = document.createElement("div");
    grp.className = "grp";
    const h3 = document.createElement("h3");
    h3.textContent = b.title;
    grp.appendChild(h3);

    const nums = document.createElement("div");
    nums.className = "nums";
    QUESTIONS.forEach((q, i) => {
      if (q.bab !== b.id) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "n";
      btn.textContent = i + 1;
      btn.dataset.idx = i;
      btn.addEventListener("click", () => {
        cur = i;
        renderQuestion();
      });
      nums.appendChild(btn);
    });
    grp.appendChild(nums);
    grid.appendChild(grp);
  });
}

function updateGrid() {
  const answeredCount = answers.filter((a) => a !== null).length;
  $("pbar").style.width = `${(answeredCount / QUESTIONS.length) * 100}%`;
  $("ptx").textContent = `${answeredCount} / ${QUESTIONS.length} dijawab`;

  document.querySelectorAll("#grid .n").forEach((btn) => {
    const i = Number(btn.dataset.idx);
    const q = QUESTIONS[i];
    const show = autoKey || keyOpen[i];
    btn.className = "n";
    if (i === cur) btn.classList.add("c");
    if (show && answers[i] !== null) {
      btn.classList.add(answers[i] === q.ans ? "ok" : "bad");
    } else if (answers[i] !== null) {
      btn.classList.add("a");
    }
    if (ragu[i]) btn.classList.add("r");
  });
}

function renderQuestion() {
  const q = QUESTIONS[cur];
  const showKey = autoKey || keyOpen[cur];

  $("tag").textContent = q.tag;
  $("cnt").textContent = `Soal ${cur + 1} dari ${QUESTIONS.length}`;
  $("qt").innerHTML = q.q;
  $("fig").innerHTML = q.fig ? FIGS[q.fig] : "";
  $("hint").innerHTML = q.hint
    ? `<details class="h"><summary>Bantuan rumus</summary><p>${q.hint}</p></details>`
    : "";

  const ops = $("ops");
  ops.innerHTML = "";
  q.ops.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "op";
    if (answers[cur] === idx) btn.classList.add("on");
    if (showKey) {
      if (idx === q.ans) btn.classList.add("correct");
      else if (answers[cur] === idx && idx !== q.ans) btn.classList.add("wrong");
    }
    btn.innerHTML = `<b>${LETTERS[idx]}</b><span>${optText}</span>`;
    btn.addEventListener("click", () => {
      answers[cur] = idx;
      renderQuestion();
    });
    ops.appendChild(btn);
  });

  const exp = $("exp");
  if (showKey) {
    exp.classList.add("on");
    const rightLetter = LETTERS[q.ans];
    $("exp-badge").textContent = `Kunci Jawaban: ${rightLetter}`;
    $("exp-right").innerHTML = `<strong>Mengapa ${rightLetter} benar:</strong> ${q.whyRight}`;

    const wrongList = $("exp-wrong");
    wrongList.innerHTML = "";
    LETTERS.forEach((ltr, idx) => {
      if (idx === q.ans) return;
      const li = document.createElement("li");
      li.innerHTML = `<b>${ltr} salah:</b> ${q.whyWrong[ltr]}`;
      wrongList.appendChild(li);
    });
  } else {
    exp.classList.remove("on");
  }

  $("prev").disabled = cur === 0;
  $("next").textContent = cur === QUESTIONS.length - 1 ? "Selesai →" : "Berikutnya →";
  $("ragu").classList.toggle("on", ragu[cur]);
  $("show-key").classList.toggle("on", showKey);
  $("show-key").textContent = showKey ? "Sembunyikan Pembahasan" : "Lihat Kunci & Pembahasan";

  updateGrid();
  renderMath(document.querySelector(".card.q"));
}

function showRekap() {
  $("kuis").style.display = "none";
  $("rekap").style.display = "block";

  const nm = $("nm").value.trim() || "Peserta";
  const nim = $("nim").value.trim() || "-";
  const kls = $("kls").value.trim() || "-";
  $("r-id").textContent = `${nm} · NIM ${nim} · ${kls}`;

  let benar = 0;
  let salah = 0;
  let kosong = 0;
  QUESTIONS.forEach((q, i) => {
    if (answers[i] === null) kosong++;
    else if (answers[i] === q.ans) benar++;
    else salah++;
  });
  const skor = Math.round((benar / QUESTIONS.length) * 100);

  $("r-stats").innerHTML = `
    <div class="st"><b>${skor}</b><span>Nilai (skala 100)</span></div>
    <div class="st"><b style="color:var(--ok)">${benar}</b><span>Jawaban benar</span></div>
    <div class="st"><b style="color:var(--bad)">${salah}</b><span>Jawaban salah</span></div>
    <div class="st"><b>${kosong}</b><span>Belum dijawab</span></div>
  `;

  const rBab = $("r-bab");
  rBab.innerHTML = "";
  BABS.forEach((b) => {
    const qs = QUESTIONS.map((q, i) => ({ q, i })).filter((x) => x.q.bab === b.id);
    const okCount = qs.filter((x) => answers[x.i] === x.q.ans).length;
    const pct = Math.round((okCount / qs.length) * 100);
    const row = document.createElement("div");
    row.className = "bab";
    row.innerHTML = `
      <span>${b.title}</span>
      <div class="bar"><i style="width:${pct}%"></i></div>
      <em>${okCount} / ${qs.length}</em>
    `;
    rBab.appendChild(row);
  });

  const tbl = $("r-tbl");
  tbl.innerHTML = "";
  QUESTIONS.forEach((q, i) => {
    const tr = document.createElement("tr");
    const ansLtr = answers[i] !== null ? LETTERS[answers[i]] : "—";
    const keyLtr = LETTERS[q.ans];
    let statusHtml = `<span class="s2">Kosong</span>`;
    if (answers[i] !== null) {
      statusHtml = answers[i] === q.ans
        ? `<span class="s1">Benar</span>`
        : `<span class="s0">Salah</span>`;
    }
    tr.innerHTML = `
      <td class="c"><button class="btn" style="min-height:32px;padding:4px 10px" type="button">${i + 1}</button></td>
      <td>${q.tag}</td>
      <td class="c">${ansLtr}</td>
      <td class="c" style="color:var(--ok)">${keyLtr}</td>
      <td>${statusHtml}</td>
      <td class="hide-s">${q.whyRight}</td>
    `;
    tr.querySelector("button").addEventListener("click", () => {
      keyOpen[i] = true;
      cur = i;
      $("rekap").style.display = "none";
      $("kuis").style.display = "grid";
      renderQuestion();
    });
    tbl.appendChild(tr);
  });

  renderMath($("rekap"));
}

$("prev").addEventListener("click", () => {
  if (cur > 0) {
    cur--;
    renderQuestion();
  }
});

$("next").addEventListener("click", () => {
  if (cur < QUESTIONS.length - 1) {
    cur++;
    renderQuestion();
  } else {
    showRekap();
  }
});

$("ragu").addEventListener("click", () => {
  ragu[cur] = !ragu[cur];
  renderQuestion();
});

$("show-key").addEventListener("click", () => {
  if (autoKey) {
    autoKey = false;
    $("auto-key").checked = false;
    keyOpen[cur] = false;
  } else {
    keyOpen[cur] = !keyOpen[cur];
  }
  renderQuestion();
});

$("auto-key").addEventListener("change", (e) => {
  autoKey = e.target.checked;
  renderQuestion();
});

$("done").addEventListener("click", showRekap);

$("back").addEventListener("click", () => {
  $("rekap").style.display = "none";
  $("kuis").style.display = "grid";
  renderQuestion();
});

$("show-all-keys").addEventListener("click", () => {
  autoKey = true;
  $("auto-key").checked = true;
  $("rekap").style.display = "none";
  $("kuis").style.display = "grid";
  renderQuestion();
});

$("reset").addEventListener("click", () => {
  answers = Array(QUESTIONS.length).fill(null);
  ragu = Array(QUESTIONS.length).fill(false);
  keyOpen = Array(QUESTIONS.length).fill(false);
  cur = 0;
  $("rekap").style.display = "none";
  $("kuis").style.display = "grid";
  renderQuestion();
});

document.addEventListener("keydown", (e) => {
  const tag = document.activeElement?.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || document.activeElement?.isContentEditable) return;
  if ($("rekap").style.display === "block") return;
  if (e.key === "ArrowLeft" && cur > 0) {
    e.preventDefault();
    cur--;
    renderQuestion();
  } else if (e.key === "ArrowRight" && cur < QUESTIONS.length - 1) {
    e.preventDefault();
    cur++;
    renderQuestion();
  }
});

function applyTheme(dark) {
  document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  const btn = $("theme-toggle");
  if (btn) btn.textContent = dark ? "☀️ Light Mode" : "🌙 Dark Mode";
  localStorage.setItem("ssp_theme", dark ? "dark" : "light");
}

$("theme-toggle").addEventListener("click", () => {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  applyTheme(!isDark);
});

document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("ssp_theme");
  applyTheme(savedTheme === "dark");
  buildGrid();
  renderQuestion();
});
