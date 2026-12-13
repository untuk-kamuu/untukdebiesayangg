/* =========================================================
   ✏️  EDIT BAGIAN INI SAJA (CONFIG) — sisanya tidak perlu diubah
   ========================================================= */
const CONFIG = {
  // Tanggal jadian, format TAHUN-BULAN-TANGGAL (YYYY-MM-DD)
  anniversary: "2026-12-03",

  // Pesan kalau tanggal salah (dipilih acak)
  wrongMessages: [
    "Wah parah lupa?! Coba inget-inget lagi!",
    "Hmm... kayaknya bukan deh 🤨",
    "Salah! Jangan-jangan kamu lupa ya?",
    "Masa lupa sih... coba lagi!"
  ],

  // Pesan kalau benar
  correctMessage: "Ciee inget... 😏",

  // Halaman utama
  heroTitle: "Selamat, ingatanmu masih aman!",
  heroText:
    "Kamu sudah lolos semua ujian. Sebagai hadiah, ini kumpulan momen kita. " +
    "Ketuk foto untuk membaca cerita di baliknya. Aku sayang kamu. ",

  // Pesan acak untuk tombol peluk
  loveNotes: [
    "Makasih sudah sabar sama aku ❤️",
    "Kamu alasan aku senyum hari ini 😊",
    "Pelukan virtual, tapi sayangnya beneran 🤗",
    "Semoga kita terus begini ya 💕",
    "Aku beruntung punya kamu ✨"
  ],

  // Daftar lagu
  songs: [
    { src: "assect/lagu/lagu1.m4a", title: "Kita Lewati Berdua", artist: "Overnight" },
    { src: "assect/lagu/lagu2.m4a", title: "Semua lagu cinta terdengar sama", artist: "Hindia" }
  ],

  // Foto
  photos: [
    { src: "assect/foto/foto1.jpeg", date: "16 november 2026", story: "Hari pertama kita main bersama." },
    { src: "assect/foto/foto2.jpeg", date: "16 november 2026", story: "Pertama kali foto." },
    { src: "assect/foto/foto 3.jpeg", date: "27 november 2026", story: "Pertama kali vidcall." },
    { src: "assect/foto/foto4.jpeg", date: "29 november 2026", story: "Kamu pap mau kerja." },
    { src: "assect/foto/foto5.jpeg", date: "02 desember 2026", story: "Kita main ke dua kalinya." },
    { src: "assect/foto/foto6.jpeg", date: "02 desember 2026", story: "Foto mirror ke dua kalinya." },
    { src: "assect/foto/foto7.jpeg", date: "02 desember 2026", story: "Aku cosplay jadi seto." },
    { src: "assect/foto/foto8.jpeg", date: "02 desember 2026", story: "Di fotoin rakha." },
    { src: "assect/foto/foto9.jpeg", date: "02 desember 2026", story: "Ini juga di fotoin rakha." },
    { src: "assect/foto/foto10.jpeg", date: "04 desember 2026", story: "Kuku baru pacarkuu." },
    { src: "assect/foto/11.jpeg", date: "06 desember 2026", story: "Dia habis main kunci kamar ketinggalan di kak gc." },
    { src: "assect/foto/12.jpeg", date: "06 desember 2026", story: "sayangku habis catokan." },
    { src: "assect/foto/14.jpeg", date: "09 desember 2026", story: "Makan lontong sayur sehabis pulang kerjaa." },
    { src: "assect/foto/16.jpeg", date: "10 desember 2026", story: "Di pap sayang shift pagi bangt." },
    { src: "assect/foto/17.jpeg", date: "12 desember 2026", story: "nyamperin ke kerjaan pacarkuu." },
    { src: "assect/foto/24.jpeg", date: "12 desember 2026", story: "Beli bungaa." },
    { src: "assect/foto/25.jpeg", date: "12 desember 2026", story: "Bunga pink." },
    { src: "assect/foto/21.jpeg", date: "12 desember 2026", story: "Main ke kov." },
    { src: "assect/foto/22.jpeg", date: "12 desember 2026", story: "Ini juga ." },
    { src: "assect/foto/18.jpeg", date: "12 desember 2026", story: "Fotobooth pertama kaliii." },
    { src: "assect/foto/26.jpeg", date: "12 desember 2026", story: "Hasil fotobooth." },
    { src: "assect/foto/19.jpeg", date: "12 desember 2026", story: "QR hasil fotobooth." },
    { src: "assect/foto/20.jpeg", date: "12 desember 2026", story: "Nonton boxing di the park." }
  ]
};

/* Pertanyaan nyebelin. type: "runaway" | "swap" | "confirm" */
const QUESTIONS = [
  {
    type: "runaway",
    text: "Kamu sayang aku nggak?",
    yes: "Iya 💖",
    no: "Nggak",
    taunt: "Eh, kok mau pencet itu? 😤"
  },
  {
    type: "swap",
    text: "Siapa yang paling sering ngambek?",
    wrong: "Aku dong",
    swapped: "Aku sendiri hehe",
    other: "Kamu sendiri"
  },
  {
    type: "confirm",
    text: "Yakin mau lanjut? Nanti baper lho...",
    labels: ["Yakin", "Beneran yakin?", "Cius?", "Oke deh masuk!"]
  }
];

/* =========================================================
   KODE UTAMA
   ========================================================= */
const $ = (id) => document.getElementById(id);
const audio = $("audio");

/* Lagu pertama bergantian setiap web dibuka */
let songIndex = 0;
if (CONFIG.songs.length > 1) {
  try {
    const last = parseInt(localStorage.getItem("lastSong"), 10);
    songIndex = isNaN(last)
      ? Math.floor(Math.random() * CONFIG.songs.length)
      : (last + 1) % CONFIG.songs.length;
    localStorage.setItem("lastSong", songIndex);
  } catch (e) {
    songIndex = Math.floor(Math.random() * CONFIG.songs.length);
  }
}

function showScreen(id) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  $(id).classList.add("active");
  window.scrollTo(0, 0);
}

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

/* ---------- Tahap 1: cek tanggal ---------- */
function checkDate() {
  const value = $("dateInput").value;
  const msg = $("gateMsg");
  if (!value) {
    msg.textContent = "Isi dulu tanggalnya ya!";
    return;
  }
  if (value === CONFIG.anniversary) {
    msg.style.color = "#2a9d78";
    msg.textContent = CONFIG.correctMessage;
    startMusic(); // dipanggil dari klik, jadi lolos blokir autoplay
    setTimeout(() => { showScreen("quiz"); startQuiz(); }, 1100);
  } else {
    msg.style.color = "";
    msg.textContent = pick(CONFIG.wrongMessages);
    const card = $("gateCard");
    card.classList.remove("shake");
    void card.offsetWidth;
    card.classList.add("shake");
  }
}
$("dateBtn").addEventListener("click", checkDate);
$("dateInput").addEventListener("keydown", (e) => { if (e.key === "Enter") checkDate(); });

/* ---------- Tahap 2: kuis nyebelin ---------- */
let qIndex = 0;

function startQuiz() { qIndex = 0; renderQuestion(); }

function nextQuestion() {
  qIndex++;
  if (qIndex >= QUESTIONS.length) {
    showScreen("main");
    buildMain();
  } else {
    renderQuestion();
  }
}

function makeBtn(label, cls) {
  const b = document.createElement("button");
  b.className = "btn " + (cls || "");
  b.textContent = label;
  return b;
}

function renderQuestion() {
  const q = QUESTIONS[qIndex];
  const box = $("quizAnswers");
  box.innerHTML = "";
  $("quizMsg").textContent = "";
  $("quizStep").textContent = `Pertanyaan ${qIndex + 1} dari ${QUESTIONS.length}`;
  $("quizQuestion").textContent = q.text;

  if (q.type === "runaway") {
    const yes = makeBtn(q.yes, "yes");
    const no = makeBtn(q.no, "runaway");
    yes.addEventListener("click", nextQuestion);

    const flee = (e) => {
      e.preventDefault();
      $("quizMsg").textContent = q.taunt;
      no.style.position = "fixed";
      const pad = 12;
      const w = no.offsetWidth, h = no.offsetHeight;
      const maxX = window.innerWidth - w - pad;
      const maxY = window.innerHeight - h - pad;
      no.style.left = pad + Math.random() * Math.max(0, maxX - pad) + "px";
      no.style.top = pad + Math.random() * Math.max(0, maxY - pad) + "px";
    };
    no.addEventListener("pointerenter", flee);
    no.addEventListener("touchstart", flee, { passive: false });
    no.addEventListener("click", flee);
    box.append(yes, no);
  }

  if (q.type === "swap") {
    const wrong = makeBtn(q.wrong);
    const other = makeBtn(q.other, "primary");
    let swapped = false;
    wrong.addEventListener("click", () => {
      if (!swapped) {
        swapped = true;
        wrong.textContent = q.swapped;
        wrong.classList.add("yes");
        $("quizMsg").textContent = "Eh, jawabannya berubah sendiri 😳";
      } else {
        nextQuestion();
      }
    });
    other.addEventListener("click", () => {
      $("quizMsg").textContent = "Hmm, yakin? Coba lagi 😏";
      const card = document.querySelector(".quiz-card");
      card.classList.remove("shake");
      void card.offsetWidth;
      card.classList.add("shake");
    });
    box.append(wrong, other);
  }

  if (q.type === "confirm") {
    let step = 0;
    const btn = makeBtn(q.labels[0], "primary");
    btn.addEventListener("click", () => {
      step++;
      if (step >= q.labels.length - 1) {
        btn.textContent = q.labels[q.labels.length - 1];
        btn.addEventListener("click", nextQuestion, { once: true });
        return;
      }
      btn.textContent = q.labels[step];
      btn.style.transform = `scale(${Math.max(0.6, 1 - step * 0.15)})`;
    });
    box.append(btn);
  }
}

/* ---------- Musik ---------- */
function loadSong(i) {
  const s = CONFIG.songs[i];
  if (!s) return;
  audio.src = s.src;
  $("songTitle").textContent = s.title;
  $("songArtist").textContent = s.artist;
}

function startMusic() {
  if (!CONFIG.songs.length) return;
  loadSong(songIndex);
  audio.play().catch(() => {});
}

function updatePlayUI() {
  $("playBtn").textContent = audio.paused ? "▶" : "⏸";
  $("disc").classList.toggle("spin", !audio.paused);
}
audio.addEventListener("play", updatePlayUI);
audio.addEventListener("pause", updatePlayUI);
audio.addEventListener("ended", nextSong);
audio.addEventListener("error", () => {
  $("songArtist").textContent = "⚠ lagu gagal dimuat";
});

function nextSong() {
  if (!CONFIG.songs.length) return;
  songIndex = (songIndex + 1) % CONFIG.songs.length;
  loadSong(songIndex);
  audio.play().catch(() => {});
}

$("playBtn").addEventListener("click", () => {
  if (!audio.src) loadSong(songIndex);
  audio.paused ? audio.play().catch(() => {}) : audio.pause();
});
$("nextBtn").addEventListener("click", nextSong);

/* ---------- Tahap 3: halaman utama ---------- */
let built = false;
function buildMain() {
  if (built) return;
  built = true;
  $("heroTitle").textContent = CONFIG.heroTitle;
  $("heroText").textContent = CONFIG.heroText;
  updatePlayUI();

  const gallery = $("gallery");
  CONFIG.photos.forEach((p, i) => {
    const card = document.createElement("button");
    card.className = "polaroid";
    card.style.setProperty("--tilt", ((i % 2 ? 1 : -1) * (1 + (i % 3))) + "deg");

    const img = document.createElement("img");
    img.className = "thumb";
    img.src = p.src;
    img.alt = p.date;
    img.loading = "lazy";
    img.addEventListener("error", () => {
      const ph = document.createElement("div");
      ph.className = "ph";
      ph.textContent = "📷";
      img.replaceWith(ph);
    });

    const cap = document.createElement("div");
    cap.className = "cap";
    cap.textContent = p.date;

    card.append(img, cap);
    card.addEventListener("click", () => openBox(p));
    gallery.append(card);
  });
}

/* ---------- Lightbox ---------- */
const box = $("lightbox");
function openBox(p) {
  $("lbImg").src = p.src;
  $("lbImg").alt = p.date;
  $("lbDate").textContent = p.date;
  $("lbStory").textContent = p.story;
  box.classList.add("open");
  box.setAttribute("aria-hidden", "false");
  $("closeBox").focus();
}
function closeBox() {
  box.classList.remove("open");
  box.setAttribute("aria-hidden", "true");
}
$("closeBox").addEventListener("click", closeBox);
box.addEventListener("click", (e) => { if (e.target === box) closeBox(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeBox(); });

/* ---------- Hati melayang ---------- */
function burstHearts(count = 24) {
  const layer = $("hearts");
  const icons = ["💖", "💕", "❤️", "💗", "🤍"];
  for (let i = 0; i < count; i++) {
    const h = document.createElement("span");
    h.className = "heart";
    h.textContent = pick(icons);
    h.style.left = Math.random() * 100 + "vw";
    h.style.fontSize = 18 + Math.random() * 26 + "px";
    h.style.setProperty("--dur", 3 + Math.random() * 3 + "s");
    h.style.setProperty("--drift", (Math.random() - 0.5) * 120 + "px");
    h.style.setProperty("--rot", (Math.random() - 0.5) * 60 + "deg");
    h.style.animationDelay = Math.random() * 0.8 + "s";
    layer.append(h);
    setTimeout(() => h.remove(), 7000);
  }
}

$("hugBtn").addEventListener("click", () => {
  $("loveNote").textContent = pick(CONFIG.loveNotes);
  burstHearts();
});
