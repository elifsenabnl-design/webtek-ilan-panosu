// app.js: ilanlar.json dosyasını okur ve ilanları kart olarak sayfaya basar.
// Sayfayı Live Server ile açın. file:// ile açılan sayfada fetch çalışmaz.

const ADRES = "ilanlar.json";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];

const ANAHTAR = "basvuracaklarim";

// localStorage'dan listeyi okur. Kayıt yoksa ya da bozuksa boş liste döner.
function listeyiOku() {
  try {
    const kayit = JSON.parse(localStorage.getItem(ANAHTAR));
    return Array.isArray(kayit) ? kayit : [];
  } catch {
    return [];
  }
}

let basvuracaklarim = listeyiOku();

function listeyiKaydet() {
  try {
    localStorage.setItem(ANAHTAR, JSON.stringify(basvuracaklarim));
  } catch {
    // Depolama kapalıysa sayfa yine çalışsın.
  }
}

function sayaciGuncelle() {
  $("#liste-sayisi").textContent = `Başvuracaklarım: ${basvuracaklarim.length}`;
}

function dugmeMetni(id) {
  return basvuracaklarim.includes(id) ? "Listemden çıkar" : "Listeme ekle";
}

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  dugme.textContent = dugmeMetni(ilan.id);

  li.append(baslik, firma, bilgi, aciklama, dugme);
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

// Seçili alana ve arama metnine uyan ilanları döndürür.
function suz() {
  const alan = $("#alan").value;
  const metin = $("#arama").value.trim().toLocaleLowerCase("tr");

  return ilanlar.filter((ilan) =>
    (alan === "" || ilan.alan === alan) &&
    `${ilan.pozisyon} ${ilan.firma}`.toLocaleLowerCase("tr").includes(metin)
  );
}

function guncelle() {
  ciz(suz());
}

async function baslat() {
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    const yanit = await fetch(ADRES);

    if (!yanit.ok) throw new Error("Sunucu yanıtı: " + yanit.status);

    ilanlar = await yanit.json();

    guncelle();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

$("#alan").addEventListener("change", guncelle);
$("#arama").addEventListener("input", guncelle);

$("#ilanlar").addEventListener("click", (olay) => {
  const dugme = olay.target.closest(".basvur");
  if (!dugme) return;

  const id = Number(dugme.closest(".kart").dataset.id);

  if (basvuracaklarim.includes(id)) {
    basvuracaklarim = basvuracaklarim.filter((x) => x !== id);
  } else {
    basvuracaklarim.push(id);
  }

  listeyiKaydet();
  dugme.textContent = dugmeMetni(id);
  sayaciGuncelle();
});

sayaciGuncelle();
baslat();