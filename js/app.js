const DATA_TOL = {
  "SURABAYA":     0,
  "SIDOARJO":     15500,
  "BANGKALAN":    0,
  "GRESIK":       0,
  "MOJOKERTO":    42000,
  "PASURUAN":     37000,
  "PROBOLINGGO":  62000,
  "MALANG":       75500,
  "JOMBANG":      55000,
  "KEDIRI":       65000,
  "NGANJUK":      70000,
  "LAMONGAN":     20000,
  "TUBAN":        35000,
  "BOJONEGORO":   45000,
  "MADIUN":       80000,
  "NGAWI":        90000,
  "MAGETAN":      95000,
  "PAMEKASAN":    10000,
  "SAMPANG":      10000,
  "SUMENEP":      10000,
  "TULUNG AGUNG": 70000,
  "TRENGGALEK":   75000,
  "BLITAR":       75000,
  "LUMAJANG":     80000,
  "JEMBER":       100000,
  "BONDOWOSO":    100000,
  "SITUBONDO":    110000,
  "BANYU WANGI":  130000,
  "PACITAN":      85000,
  "PONOROGO":     80000
};

// ----------------------------------------------------------------
// 1. INIT THEME
// ----------------------------------------------------------------
const themeToggleBtn = document.getElementById('themeToggleBtn');
const themeIcon = document.getElementById('themeIcon');
const rootEl = document.documentElement;

function updateThemeIcon() {
  const currentTheme = rootEl.getAttribute('data-theme');
  themeIcon.textContent = currentTheme === 'dark' ? '🌙' : '☀️';
}

updateThemeIcon(); // init at load

themeToggleBtn.addEventListener('click', () => {
  let activeTheme = rootEl.getAttribute('data-theme');
  let newTheme = activeTheme === 'dark' ? 'light' : 'dark';
  rootEl.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  updateThemeIcon();
});


// ----------------------------------------------------------------
// 2. DATA PROCESSING LOGIC
// ----------------------------------------------------------------
window.DATA_JENAZAH = window.DATA_JENAZAH || {};
const kotaList = Object.keys(DATA_JENAZAH).sort(); // ambil dan sorting alphabet

// Cek apakah kota punya data
function kotaPunyaData(kota) {
  return DATA_JENAZAH[kota] && DATA_JENAZAH[kota].length > 0;
}

// Ambil kecamatan dari kota
function getKecamatan(kota) {
  return DATA_JENAZAH[kota] || [];
}

// Ambil desa dari kecamatan
function getDesa(kota, namaKecamatan) {
  const kecs = DATA_JENAZAH[kota];
  const kec = kecs.find(k => k.kecamatan === namaKecamatan);
  return kec ? (kec.desa || []) : [];
}

// Hitung total biaya
function hitungBiaya(kota, namaKecamatan, namaDesa) {
  const tolKota = DATA_TOL[kota] || 0;

  if (kota === 'SURABAYA') {
    const kecs = DATA_JENAZAH[kota];
    const kec = kecs.find(k => k.kecamatan === namaKecamatan);
    if (!kec) return null;
    return {
      biaya: kec.biaya,
      tambahanDesa: 0,
      tol: tolKota,
      total: kec.total + tolKota,
      km: kec.km,
      waktu: null
    };
  }

  const kecs = DATA_JENAZAH[kota];
  const kec = kecs.find(k => k.kecamatan === namaKecamatan);
  if (!kec) return null;

  const biayaDasar = (kec.km || 0) * 20000;
  const tambahanDesa = namaDesa ? Math.round(biayaDasar * 0.15) : 0;
  const total = biayaDasar + tambahanDesa + tolKota;

  // Estimasi waktu: km dibagi 60 km/jam
  let waktuStr = null;
  if (kec.km) {
    const totalMenit = Math.round((kec.km / 60) * 60);
    const jam = Math.floor(totalMenit / 60);
    const menit = totalMenit % 60;
    if (jam > 0 && menit > 0) waktuStr = `± ${jam} jam ${menit} menit`;
    else if (jam > 0) waktuStr = `± ${jam} jam`;
    else waktuStr = `± ${menit} menit`;
  }

  return {
    km: kec.km,
    biaya: biayaDasar,
    tambahanDesa: tambahanDesa,
    tol: tolKota,
    total: total,
    waktu: waktuStr
  };
}

// Format Rupiah
function formatRupiah(angka) {
  if (angka === null || angka === undefined || isNaN(angka)) return 'Belum tersedia';
  return 'Rp ' + angka.toLocaleString('id-ID');
}


// ----------------------------------------------------------------
// 3. UI INTEGRATION (CHOICES.JS)
// ----------------------------------------------------------------
const kotaSelect = document.getElementById('kotaSelect');
const kecamatanGroup = document.getElementById('kecamatanGroup');
const kecamatanSelect = document.getElementById('kecamatanSelect');
const desaGroup = document.getElementById('desaGroup');
const desaSelect = document.getElementById('desaSelect');

const resultContainer = document.getElementById('resultContainer');
const alertBox = document.getElementById('emptyAlert');
const mainCard = document.getElementById('mainCard');

// Result Text Elements
const resTujuan = document.getElementById('resTujuan');
const resJarak = document.getElementById('resJarak');
const resWaktu = document.getElementById('resWaktu');
const resBiayaDasar = document.getElementById('resBiayaDasar');
const rowTambahanDesa = document.getElementById('rowTambahanDesa');
const resTambahanDesa = document.getElementById('resTambahanDesa');
const resTol = document.getElementById('resTol');
const resTotal = document.getElementById('resTotal');

// INISIALISASI CHOICES.JS
const choicesKota = new Choices('#kotaSelect', {
  searchEnabled: true,
  searchPlaceholderValue: 'Ketik nama kota...',
  itemSelectText: '',
  noResultsText: 'Kota tidak ditemukan',
  noChoicesText: 'Tidak ada pilihan',
  placeholder: true,
  placeholderValue: '-- Pilih atau ketik nama Kota/Kabupaten --',
  shouldSort: true,
  fuseOptions: { threshold: 0.3 }
});

const choicesKecamatan = new Choices('#kecamatanSelect', {
  searchEnabled: true,
  searchPlaceholderValue: 'Ketik nama kecamatan...',
  itemSelectText: '',
  noResultsText: 'Kecamatan tidak ditemukan',
  noChoicesText: 'Pilih kota dahulu',
  placeholder: true,
  placeholderValue: '-- Pilih atau ketik nama Kecamatan --',
  shouldSort: true,
  fuseOptions: { threshold: 0.3 }
});

const choicesDesa = new Choices('#desaSelect', {
  searchEnabled: true,
  searchPlaceholderValue: 'Ketik nama desa...',
  itemSelectText: '',
  noResultsText: 'Desa tidak ditemukan',
  noChoicesText: 'Pilih kecamatan dahulu',
  placeholder: true,
  placeholderValue: '-- Pilih atau ketik nama Desa/Kelurahan --',
  shouldSort: true,
  fuseOptions: { threshold: 0.3 }
});

// Nonaktifkan dropdown pertama kali
choicesKecamatan.disable();
choicesDesa.disable();

// Populate Kota
if (kotaList.length > 0) {
  choicesKota.setChoices(
    kotaList.map(k => ({ value: k, label: k.toUpperCase() })),
    'value', 'label', false
  );
}


// ----------------------------------------------------------------
// 4. RECENT SEARCHES
// ----------------------------------------------------------------
const STORAGE_KEY = 'recentSearches';

function simpanPencarian(kota, kecamatan, desa) {
  let recent = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  const entry = { kota, kecamatan, desa, waktu: new Date().toISOString() };
  
  // Hapus duplikat
  recent = recent.filter(r => 
    !(r.kota === kota && r.kecamatan === kecamatan && r.desa === desa)
  );
  recent.unshift(entry); // taruh di depan
  recent = recent.slice(0, 3); // simpan max 3
  localStorage.setItem(STORAGE_KEY, JSON.stringify(recent));
  tampilkanRecentSearches();
}

function tampilkanRecentSearches() {
  const recent = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  const container = document.getElementById('recentSearches');
  if (!container || recent.length === 0) return;
  
  container.innerHTML = '<p class="recent-label">🕐 Pencarian Terakhir:</p>';
  recent.forEach(r => {
    const btn = document.createElement('button');
    btn.className = 'recent-chip';
    // Menampilkan riwayat dengan huruf kapital (.toUpperCase())
    btn.textContent = r.desa 
      ? `${r.kota.toUpperCase()} → ${r.kecamatan.toUpperCase()} → ${r.desa.toUpperCase()}`
      : `${r.kota.toUpperCase()} → ${r.kecamatan.toUpperCase()}`;
      
    btn.addEventListener('click', () => {
      // Set ulang pilihan saat chip diklik
      choicesKota.setChoiceByValue(r.kota);
      kotaSelect.dispatchEvent(new Event('change'));
      setTimeout(() => {
        choicesKecamatan.setChoiceByValue(r.kecamatan);
        kecamatanSelect.dispatchEvent(new Event('change'));
        if (r.desa) {
          setTimeout(() => {
            choicesDesa.setChoiceByValue(r.desa);
            desaSelect.dispatchEvent(new Event('change'));
          }, 100);
        }
      }, 100);
    });
    container.appendChild(btn);
  });
  container.style.display = 'block';
}

document.addEventListener('DOMContentLoaded', () => {
  tampilkanRecentSearches();
});


// ----------------------------------------------------------------
// 5. EVENT LISTENERS
// ----------------------------------------------------------------
document.getElementById('kotaSelect').addEventListener('change', function() {
  const kota = this.value;
  resetForm(1);
  
  if (!kota) return;

  if (!kotaPunyaData(kota)) {
    // Data Kosong
    alertBox.style.display = 'block';
    kecamatanGroup.style.display = 'none';
    desaGroup.style.display = 'none';
  } else {
    // Data Ada
    alertBox.style.display = 'none';
    
    // Populate Kecamatan
    const kecs = getKecamatan(kota);
    choicesKecamatan.clearChoices();
    // Gunakan .toUpperCase() pada label agar tampilan dropdown selalu huruf kapital
    choicesKecamatan.setChoices(
      kecs.map(k => ({ value: k.kecamatan, label: k.kecamatan.toUpperCase() })),
      'value', 'label', true
    );
    choicesKecamatan.enable();
    
    kecamatanGroup.style.display = 'block';
    
    // Cek jika SURABAYA
    if (kota === 'SURABAYA') {
      desaGroup.style.display = 'none';
    }
  }
});

document.getElementById('kecamatanSelect').addEventListener('change', function() {
  const kota = kotaSelect.value;
  const kec = this.value;
  resetForm(2);

  if (!kec) return;

  if (kota === 'SURABAYA') {
    tampilkanHasil();
  } else {
    // Kota Lain, cek Desa
    const desaArr = getDesa(kota, kec);
    if (desaArr && desaArr.length > 0) {
      choicesDesa.clearChoices();
      // Gunakan .toUpperCase() pada label agar tampilan dropdown selalu huruf kapital
      choicesDesa.setChoices(
        desaArr.map(d => ({ value: d, label: d.toUpperCase() })),
        'value', 'label', true
      );
      choicesDesa.enable();
      desaGroup.style.display = 'block';
    } else {
      desaGroup.style.display = 'none';
      tampilkanHasil();
    }
  }
});

document.getElementById('desaSelect').addEventListener('change', function() {
  if (this.value) {
    tampilkanHasil();
  } else {
    sembunyikanHasil();
  }
});

function tampilkanHasil() {
  const kota = kotaSelect.value;
  const kec = kecamatanSelect.value;
  const desa = desaSelect.value;

  const hasil = hitungBiaya(kota, kec, desa);
  if (!hasil) return;

  // Render Timestamp
  const now = new Date();
  const opsi = {
    weekday: 'long', year: 'numeric', month: 'long',
    day: 'numeric', hour: '2-digit', minute: '2-digit'
  };
  document.getElementById('printTimestamp').textContent =
    'Dicetak pada: ' + now.toLocaleDateString('id-ID', opsi);

  // Menampilkan tujuan dengan huruf kapital (.toUpperCase())
  let strTujuan = `${kota.toUpperCase()} &rarr; ${kec.toUpperCase()}`;
  if (desa) strTujuan += ` &rarr; ${desa.toUpperCase()}`;
  resTujuan.innerHTML = strTujuan;

  resJarak.textContent = (hasil.km !== null && hasil.km !== undefined) ? `${hasil.km} km` : '—';
  resWaktu.textContent = hasil.waktu || '—';
  resBiayaDasar.textContent = formatRupiah(hasil.biaya);
  resTol.textContent = hasil.tol > 0 ? formatRupiah(hasil.tol) : 'Tidak lewat tol';
  resTotal.textContent = formatRupiah(hasil.total);

  if (hasil.tambahanDesa > 0) {
    rowTambahanDesa.style.display = 'flex';
    resTambahanDesa.textContent = formatRupiah(hasil.tambahanDesa);
  } else {
    rowTambahanDesa.style.display = 'none';
  }

  resultContainer.style.display = 'block';
  mainCard.classList.add('active-glow');

  // Load Recent Searches
  simpanPencarian(kota, kec, desa);
}

function sembunyikanHasil() {
  resultContainer.style.display = 'none';
  mainCard.classList.remove('active-glow');
}

function resetForm(level) {
  if (level <= 1) {
    choicesKecamatan.clearChoices();
    choicesKecamatan.disable();
    kecamatanSelect.value = "";
    kecamatanGroup.style.display = 'none';
    alertBox.style.display = 'none';
  }
  if (level <= 2) {
    choicesDesa.clearChoices();
    choicesDesa.disable();
    desaSelect.value = "";
    desaGroup.style.display = 'none';
  }
  sembunyikanHasil();
}

document.getElementById('btnMaps').addEventListener('click', () => {
  const kota = kotaSelect.value;
  const kec = kecamatanSelect.value;
  const desa = desaSelect.value;
  
  let tujuan = `${kec} ${kota} Jawa Timur`;
  if (desa) tujuan = `${desa} ${kec} ${kota} Jawa Timur`;
  
  const asal = 'RSPAL+dr+Ramelan+Surabaya';
  const dest = encodeURIComponent(tujuan);
  const url = `https://www.google.com/maps/dir/${asal}/${dest}`;
  window.open(url, '_blank');
});

document.getElementById('btnReset').addEventListener('click', () => {
  choicesKota.removeActiveItems();
  kotaSelect.value = "";
  resetForm(1);
});

document.getElementById('btnCetak').addEventListener('click', () => {
  window.print();
});
