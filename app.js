const $ = (s) => document.querySelector(s);
const modal = $("dialog"),
  body = $("article");
const arrow = '<svg aria-hidden="true"><use href="#arrow"/></svg>';
const button = (page, name, cl = "row") =>
  `<button class="${cl}" data-page="${page}">${name}${cl === "row" ? arrow : ""}</button>`;
const photo = (n, alt) =>
  `<img src="img/${n}.webp" width="900" height="450" alt="${alt}">`;
let slide = 0;
const slides = [$(".scene")];
for (const [n, alt] of [
  [3, "Tangan terangkat saat ibadah"],
  [5, "Alkitab di tangan jemaat"],
]) {
  const img = new Image(1150, 767);
  img.className = "scene";
  img.alt = alt;
  img.src = "img/" + n + ".webp";
  img.fetchPriority = "low";
  $("header").before(img);
  slides.push(img);
}
function change(d) {
  slide = (slide + d + 3) % 3;
  slides.forEach((el, i) => {
    el.classList.toggle("active", slide === i);
    el.setAttribute("aria-hidden", slide !== i);
  });
  $("#number").textContent = "0" + (slide + 1);
  $(".track").style.setProperty("--pos", slide * 100 + "%");
}
change(0);
$("#next").onclick = () => change(1);
$("#prev").onclick = () => change(-1);
let start;
$(".hero").ontouchstart = (e) => (start = e.touches[0]);
$(".hero").ontouchend = (e) => {
  let end = e.changedTouches[0],
    dx = end.clientX - start.clientX;
  if (
    Math.abs(dx) > 65 &&
    Math.abs(dx) > Math.abs(end.clientY - start.clientY) * 2
  )
    change(dx < 0 ? 1 : -1);
};

const agenda = [
  [
    0,
    9,
    "Ibadah pagi",
    "Ibadah",
    "Auditorium",
    "Pujian, doa dan khotbah selama 90 menit. Ada ruang keluarga di sisi kiri aula.",
    90,
  ],
  [
    0,
    17,
    "Ibadah sore",
    "Ibadah",
    "Auditorium",
    "Tema khotbah sama dengan pagi hari. Sesudah ibadah, mampir ke meja penyambutan di lobi.",
    90,
  ],
  [
    0,
    9,
    "ksyncode Kids",
    "Komunitas",
    "Ruang anak",
    "Untuk usia 4 sampai 11 tahun. Orang tua mendampingi saat check-in dan membawa kartu penjemputan.",
    90,
  ],
  [
    3,
    19,
    "Malam doa",
    "Ibadah",
    "Kapel",
    "Kita membaca satu mazmur dan berdoa dalam kelompok kecil. Kamu boleh duduk tenang dan mendengarkan.",
    60,
  ],
  [
    5,
    19,
    "Makan bersama",
    "Komunitas",
    "Ruang makan",
    "Terbuka untuk semua usia. Ada meja khusus keluarga dengan anak kecil. Beri tahu tuan rumah kalau kamu punya alergi.",
    90,
  ],
  [
    6,
    16,
    "Ruang muda",
    "Komunitas",
    "Studio",
    "Untuk usia 16 sampai 25 tahun. Minggu ini kita membahas pertemanan saat pindah sekolah atau mulai bekerja.",
    90,
  ],
  [
    6,
    8,
    "Dapur berbagi",
    "Pelayanan",
    "Dapur",
    "Bantu menyiapkan makan siang untuk tetangga. Kenakan sepatu tertutup. Tim dapur menyediakan celemek.",
    120,
  ],
  [
    2,
    19,
    "Kelas baptisan",
    "Pelayanan",
    "Ruang belajar",
    "Pertemuan pengantar bagi yang ingin memahami baptisan. Bawa Alkitab dan pertanyaanmu.",
    60,
  ],
  [
    4,
    19,
    "Latihan tim musik",
    "Pelayanan",
    "Studio",
    "Pengenalan untuk pemusik, vokalis dan operator suara. Alat musik tersedia di studio.",
    90,
  ],
  [
    1,
    19,
    "Pasangan muda",
    "Komunitas",
    "Ruang belajar",
    "Percakapan untuk pasangan yang baru menikah. Minggu ini kita belajar membagi waktu dan pekerjaan rumah.",
    60,
  ],
];
const fmt = (d, opts = { weekday: "short", day: "numeric", month: "short" }) =>
  d.toLocaleDateString("id-ID", { timeZone: "Asia/Makassar", ...opts });
const key = (d) => d.toISOString().slice(0, 16);
function upcoming(i) {
  const [day, h, name, type, place, desc, duration] = agenda[i];
  const now = new Date(Date.now() + 28800000);
  const date = new Date(now);
  date.setUTCHours(h - 8, 0, 0, 0);
  date.setUTCDate(now.getUTCDate() + ((day - now.getUTCDay() + 7) % 7));
  if (+date < Date.now()) date.setUTCDate(date.getUTCDate() + 7);
  return {
    date,
    h: String(h).padStart(2, "0") + ".00",
    name,
    type,
    place,
    desc,
    duration,
    i,
    id: i + "-" + key(date),
  };
}
const events = agenda
  .map((_, i) => upcoming(i))
  .sort((a, b) => a.date - b.date);
const eventRow = (e) =>
  button(
    "e" + e.i,
    `<small>${fmt(e.date)}</small><span>${e.name}</span><small>${e.h} WITA</small>`,
  );
$("#date").textContent = fmt(events.find((e) => e.i < 2).date, {
  day: "numeric",
  month: "long",
  year: "numeric",
});
function list() {
  const f = $("#filter").value;
  const groups = new Map();
  for (const e of events) {
    if (f !== "Semua kegiatan" && f !== e.type) continue;
    const day = fmt(e.date, { weekday: "long" });
    if (!groups.has(day)) groups.set(day, []);
    groups.get(day).push(e);
  }
  $("#events").innerHTML = Array.from(
    groups,
    ([day, items]) =>
      `<section class="day"><h3>${day}<small>${fmt(items[0].date, { day: "numeric", month: "long" })}</small></h3><div>${items.map((e) => button("e" + e.i, `<span>${e.name}</span><time>${e.h}</time>`)).join("")}</div></section>`,
  ).join("");
}
$("#filter").onchange = list;
list();
const notes = [
  [
    "Saat ingin pulang",
    "Lukas 15:11–24",
    "Pengampunan",
    "Anak itu sudah menyiapkan kalimat permintaan maaf di sepanjang perjalanan. Dari jauh ayahnya melihat dia, lalu berlari menyambutnya. Bayangkan betapa kagetnya ia ketika pelukan datang lebih dulu.",
    "Siapa yang bisa kamu sambut dengan hangat minggu ini?",
  ],
  [
    "Capek juga boleh",
    "1 Raja-raja 19:1–8",
    "Istirahat",
    "Di bawah pohon, Elia merasa tenaganya habis. Ia tertidur. Ketika bangun, ada roti dan air di dekat kepalanya. Kadang cara paling konkret untuk menolong teman yang kewalahan adalah mengantarkan makan malam.",
    "Apa satu kebutuhan tubuhmu yang selama ini kamu abaikan?",
  ],
  [
    "Siapa tetanggaku?",
    "Lukas 10:25–37",
    "Kasih",
    "Orang Samaria itu berhenti di tengah perjalanan. Ia membalut luka, mencari penginapan, lalu menyediakan biaya perawatan. Perhatikan waktu yang ia luangkan untuk seseorang yang baru ia jumpai.",
    "Adakah orang di dekatmu yang perlu ditemani hari ini?",
  ],
  [
    "Ketika besok terasa berat",
    "Matius 6:25–34",
    "Kekhawatiran",
    "Yesus mengajak pendengarnya memperhatikan burung dan bunga. Coba berhenti sebentar di luar rumah dan perhatikan apa yang tumbuh di sekitarmu. Bawa kekhawatiranmu dalam doa, satu per satu.",
    "Hal kecil apa yang bisa kamu kerjakan hari ini?",
  ],
];
function search() {
  const term = $("#search").value.toLowerCase().trim();
  $("#results").innerHTML =
    notes
      .map(([title, verse, topic], i) =>
        [title, verse, topic].join(" ").toLowerCase().includes(term)
          ? button(
              "n" + i,
              `<span class="chapter">0${i + 1}</span><span>${title}<small>${verse} · ${topic}</small></span>`,
            )
          : "",
      )
      .join("") || "<p>Belum ada hasil. Coba “kasih” atau “Lukas”.</p>";
}
$("#search").oninput = search;
search();
const services = [
  ["pray", "Dukungan doa"],
  ["pastor", "Konseling pastoral"],
  ["e7", "Persiapan baptisan"],
  ["serve", "Jadi relawan"],
  ["give", "Persembahan"],
];
const links = (items) => items.map(([k, v]) => button(k, v)).join("");
$("#care").innerHTML = links(services.slice(1));
const saved = new Set(
  events
    .filter((e) => {
      try {
        return localStorage.getItem(e.id) === "yes";
      } catch {
        return false;
      }
    })
    .map((e) => e.id),
);
const event = (i) => events.find((e) => e.i === i);
const detail = (i) => {
  const e = event(i);
  show(
    e.name,
    `<small>${fmt(e.date)} · ${e.h} WITA · ${e.duration} menit</small><h3>${e.place}, ksyncode Hall</h3><p>${e.desc}</p><p>Ini jadwal contoh. Pilihan tersimpan di perangkat ini dan tidak memesan kursi.</p><button id="save" class="primary">${saved.has(e.id) ? "Hapus dari jadwal saya" : "Simpan ke jadwal saya"}</button><button id="ics" class="border">Unduh kalender (.ics)</button><p id="status" role="status"></p>${button("saved", "Jadwal saya", "line")}`,
  );
  $("#save").onclick = () => {
    try {
      if (saved.has(e.id)) {
        localStorage.removeItem(e.id);
        saved.delete(e.id);
      } else {
        localStorage.setItem(e.id, "yes");
        saved.add(e.id);
      }
      $("#save").textContent = saved.has(e.id)
        ? "Hapus dari jadwal saya"
        : "Simpan ke jadwal saya";
      $("#status").textContent = saved.has(e.id)
        ? "Tersimpan di browser ini."
        : "Dihapus dari jadwal saya.";
    } catch {
      $("#status").textContent =
        "Penyimpanan diblokir. Gunakan unduhan kalender.";
    }
  };
  $("#ics").onclick = () => {
    const iso = (d) => d.toISOString().replace(/[-:]/g, "").replace(".000", "");
    download(
      "ksyncode.ics",
      [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//ksyncode//Church//ID",
        "BEGIN:VEVENT",
        "UID:" + i + iso(e.date) + "@ksyncode.example",
        "DTSTAMP:" + iso(new Date()),
        "DTSTART:" + iso(e.date),
        "DTEND:" + iso(new Date(+e.date + e.duration * 60000)),
        "SUMMARY:[Demo] " + e.name,
        "LOCATION:ksyncode Hall - " + e.place,
        "END:VEVENT",
        "END:VCALENDAR",
        "",
      ].join("\r\n"),
      "text/calendar",
    );
  };
};
function download(name, text, type = "text/plain") {
  const a = document.createElement("a");
  a.download = name;
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
function show(title, html) {
  body.innerHTML = '<h2 id="title" tabindex="-1">' + title + "</h2>" + html;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  $("#title").focus({ preventScroll: true });
}
function pages(k) {
  if (/^e\d+$/.test(k)) return detail(+k.slice(1));
  if (/^n\d+$/.test(k)) {
    const [title, v, t, p, q] = notes[+k.slice(1)];
    show(
      title,
      `<small>${v} · ${t}</small><p>${p}</p><h3>${q}</h3><label>Catatan pribadi<textarea rows="4" maxlength="3000" placeholder="Hanya untuk kamu. Unduh sebelum menutup."></textarea></label><button class="primary" id="note">Unduh renungan & catatan</button>`,
    );
    $("#note").onclick = () =>
      download(
        "renungan.txt",
        [title, v, p, q, $("textarea").value].join("\n\n"),
      );
    return;
  }
  switch (k) {
    case "menu":
      show(
        "Menu",
        links([
          ["visit", "Kunjungan pertama"],
          ["about", "Tentang kami"],
          ["saved", "Jadwal saya"],
          ["video", "Ibadah online"],
        ]) +
          ["agenda", "komunitas", "firman"]
            .map(
              (s, i) =>
                `<a class="row" href="#${s}">${["Agenda", "Komunitas", "Catatan khotbah"][i]}${arrow}</a>`,
            )
            .join("") +
          links(services),
      );
      break;
    case "saved":
      show(
        "Jadwal saya",
        events
          .filter((e) => saved.has(e.id))
          .map(eventRow)
          .join("") ||
          '<p>Belum ada kegiatan tersimpan untuk tujuh hari ke depan.</p><a href="#agenda" class="primary">Pilih kegiatan</a>',
      );
      break;
    case "visit":
      show(
        "Minggu pertama di sini",
        photo(4, "Ilustrasi ruang ibadah") +
          "<p>Datang 15 menit lebih awal. Tim di pintu utama bisa menemani kamu mencari kursi. Kamu bebas memakai pakaian yang nyaman.</p><h3>Pilih jam ibadah</h3>" +
          [0, 1, 2]
            .map((i) => button("e" + i, event(i).name + " · " + event(i).h))
            .join("") +
          "<details><summary>Kalau bawa anak?</summary>Ruang anak buka pukul 08.45 untuk usia 4 sampai 11 tahun. Ruang keluarga tersedia di kedua ibadah.</details><details><summary>Parkir dan akses kursi roda</summary>Dalam denah contoh, pintu timur sejajar dengan area parkir. Toilet aksesibel ada di samping lobi.</details><details><summary>Di mana lokasinya?</summary>ksyncode Hall adalah lokasi fiktif di Balikpapan untuk demo ini. Belum ada alamat kunjungan fisik.</details>",
      );
      break;
    case "about":
      show(
        "Tentang kami",
        photo(1, "Sekelompok teman di luar ruangan") +
          "<p>ksyncode adalah konsep gereja Kristen di Balikpapan. Kami ingin orang yang datang sendirian punya teman untuk duduk bersama, sejak Minggu pertama.</p><p>Kami belajar mengikuti Yesus lewat pembacaan Alkitab, doa bersama dan pelayanan bagi tetangga. Setiap Sabtu, relawan memasak di dapur bersama.</p>" +
          links([
            ["visit", "Panduan kunjungan"],
            ["serve", "Pelayanan"],
          ]),
      );
      break;
    case "groups":
      show(
        "Cari komunitas",
        '<label>Siapa yang ingin bergabung?<select id="age"><option>Semua</option><option>Anak</option><option>Remaja dan pemuda</option><option>Pasangan muda</option><option>Lintas usia</option></select></label><div id="matches"></div>',
      );
      $("#age").onchange = () => {
        const ids = [2, 5, 9, 4],
          j = $("#age").selectedIndex;
        $("#matches").innerHTML = (j ? [ids[j - 1]] : ids)
          .map((i) =>
            button(
              "e" + i,
              `<span><small>${fmt(event(i).date)} · ${event(i).h}</small>${event(i).name}</span>`,
            ),
          )
          .join("");
      };
      $("#age").onchange();
      break;
    case "serve":
      show(
        "Ikut melayani",
        "<p>Pilih pertemuan pengenalan. Kamu boleh ikut mengamati dulu sebelum memilih peran.</p>" +
          links([
            ["e6", "Dapur berbagi"],
            ["e8", "Musik dan tata suara"],
          ]),
      );
      break;
    case "video":
      show(
        "Ibadah online",
        photo(3, "Jemaat beribadah") +
          '<p>Belum ada siaran langsung ksyncode. Untuk demo ini, kamu bisa menonton rekaman pujian Sunday Service dari JPCC Worship di YouTube.</p><a class="primary" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=b7lMSj2j1Qc">Tonton JPCC Worship ↗</a><a class="row" href="#firman">Baca catatan khotbah</a>',
      );
      break;
    case "pray":
    case "pastor": {
      const prayer = k === "pray";
      show(
        prayer ? "Dukungan doa" : "Konseling pastoral",
        `<p>Demo ini hanya membuat draf pribadi. Teks tidak dikirim ke gereja dan akan hilang saat panel ditutup.</p><form><label>${prayer ? "Apa yang ingin kamu doakan?" : "Apa yang ingin kamu bicarakan?"}<textarea rows="5" maxlength="1500" required></textarea></label>${prayer ? "" : "<label>Pilihan pertemuan<select><option>Tatap muka</option><option>Telepon</option></select></label>"}<button class="primary">Unduh draf pribadi</button></form>${button("e3", "Jadwal malam doa")}`,
      );
      $("form").onsubmit = (e) => {
        e.preventDefault();
        download(
          "draf.txt",
          $("#title").textContent +
            "\n" +
            (prayer ? "" : $("article select").value + "\n") +
            $("textarea").value,
        );
      };
      break;
    }
    case "give":
      show(
        "Simulasi persembahan",
        '<p>Tidak ada transfer uang. Pilih tujuan dan masukkan nominal untuk melihat ringkasan.</p><form><label>Tujuan<select><option>Diakonia</option><option>Operasional gereja</option><option>Dapur berbagi</option></select></label><label>Nominal (Rp)<input type="number" min="1" max="999999999" required></label><button class="primary">Lihat ringkasan</button></form><p role="status" id="receipt"></p>',
      );
      $("form").oninput = () => ($("#receipt").textContent = "");
      $("form").onsubmit = (e) => {
        e.preventDefault();
        $("#receipt").textContent =
          "Simulasi · " +
          $("article select").value +
          " · Rp" +
          Number($("article input").value).toLocaleString("id-ID") +
          ". Tidak ada transaksi.";
      };
      break;
    case "credits":
      show(
        "Tentang demo",
        '<p>Proyek portofolio ksyncode. Gereja, lokasi, kegiatan dan catatan khotbah adalah contoh. Foto ilustrasi dari Unsplash menampilkan komunitas lain. Tipografi Newsreader dan DM Sans.</p><p>Jadwal pilihan tersimpan di browser. Draf doa, konseling dan catatan hanya diunduh saat kamu memilihnya. Tidak ada pembayaran atau pendaftaran resmi.</p><a class="line" href="https://github.com/zvenians/ksyncode-church">Sumber foto dan kode di GitHub</a>',
      );
  }
}
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-page]");
  if (el) pages(el.dataset.page);
  else if (e.target === modal || e.target.closest('#close,dialog a[href^="#"]'))
    modal.close();
});
modal.onclose = () => body.replaceChildren();
