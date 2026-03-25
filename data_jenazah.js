// DATA ESTIMASI BIAYA PENGANTARAN JENAZAH
// RSPAL dr. Ramelan Surabaya
// Generated from Excel source | 20 kota/kab terisi, 10 kota belum ada data
// Struktur: { KOTA: [ { kecamatan, km, desa[], biaya?, tol?, total? } ] }

const DATA_JENAZAH = {
  "SURABAYA": [
    {
      "kecamatan": "Asemrowo",
      "desa": [],
      "km": null,
      "biaya": 400000,
      "tol": null,
      "total": 400000
    },
    {
      "kecamatan": "Benowo",
      "desa": [],
      "km": null,
      "biaya": 400000,
      "tol": null,
      "total": 400000
    },
    {
      "kecamatan": "Bubutan",
      "desa": [],
      "km": null,
      "biaya": 350000,
      "tol": null,
      "total": 350000
    },
    {
      "kecamatan": "Bulak",
      "desa": [],
      "km": null,
      "biaya": 350000,
      "tol": null,
      "total": 350000
    },
    {
      "kecamatan": "Dukuh Pakis",
      "desa": [],
      "km": null,
      "biaya": 350000,
      "tol": null,
      "total": 350000
    },
    {
      "kecamatan": "Gayungan",
      "desa": [],
      "km": null,
      "biaya": 350000,
      "tol": null,
      "total": 350000
    },
    {
      "kecamatan": "Genteng",
      "desa": [],
      "km": null,
      "biaya": 350000,
      "tol": null,
      "total": 350000
    },
    {
      "kecamatan": "Gubeng",
      "desa": [],
      "km": null,
      "biaya": 350000,
      "tol": null,
      "total": 350000
    },
    {
      "kecamatan": "Gunung Anyar",
      "desa": [],
      "km": null,
      "biaya": 350000,
      "tol": null,
      "total": 350000
    },
    {
      "kecamatan": "Jambangan",
      "desa": [],
      "km": null,
      "biaya": 350000,
      "tol": null,
      "total": 350000
    },
    {
      "kecamatan": "Karang Pilang",
      "desa": [],
      "km": null,
      "biaya": 350000,
      "tol": null,
      "total": 350000
    },
    {
      "kecamatan": "Kenjeran",
      "desa": [],
      "km": null,
      "biaya": 400000,
      "tol": null,
      "total": 400000
    },
    {
      "kecamatan": "Krembangan",
      "desa": [],
      "km": null,
      "biaya": 400000,
      "tol": null,
      "total": 400000
    },
    {
      "kecamatan": "Lakarsantri",
      "desa": [],
      "km": null,
      "biaya": 400000,
      "tol": null,
      "total": 400000
    },
    {
      "kecamatan": "Mulyorejo",
      "desa": [],
      "km": null,
      "biaya": 400000,
      "tol": null,
      "total": 400000
    },
    {
      "kecamatan": "Pabean Cantian",
      "desa": [],
      "km": null,
      "biaya": 400000,
      "tol": null,
      "total": 400000
    },
    {
      "kecamatan": "Pakal",
      "desa": [],
      "km": null,
      "biaya": 400000,
      "tol": null,
      "total": 400000
    },
    {
      "kecamatan": "Rungkut",
      "desa": [],
      "km": null,
      "biaya": 350000,
      "tol": null,
      "total": 350000
    },
    {
      "kecamatan": "Sambikerep",
      "desa": [],
      "km": null,
      "biaya": 350000,
      "tol": null,
      "total": 350000
    },
    {
      "kecamatan": "Sawahan",
      "desa": [],
      "km": null,
      "biaya": 350000,
      "tol": null,
      "total": 350000
    },
    {
      "kecamatan": "Semampir",
      "desa": [],
      "km": null,
      "biaya": 350000,
      "tol": null,
      "total": 350000
    },
    {
      "kecamatan": "Simokerto",
      "desa": [],
      "km": null,
      "biaya": 350000,
      "tol": null,
      "total": 350000
    },
    {
      "kecamatan": "Sukolilo",
      "desa": [],
      "km": null,
      "biaya": 350000,
      "tol": null,
      "total": 350000
    },
    {
      "kecamatan": "Sukomanunggal",
      "desa": [],
      "km": null,
      "biaya": 350000,
      "tol": null,
      "total": 350000
    },
    {
      "kecamatan": "Tambaksari",
      "desa": [],
      "km": null,
      "biaya": 350000,
      "tol": null,
      "total": 350000
    },
    {
      "kecamatan": "Tandes",
      "desa": [],
      "km": null,
      "biaya": 400000,
      "tol": null,
      "total": 400000
    },
    {
      "kecamatan": "Tegalsari",
      "desa": [],
      "km": null,
      "biaya": 350000,
      "tol": null,
      "total": 350000
    },
    {
      "kecamatan": "Tenggilis Mejoyo",
      "desa": [],
      "km": null,
      "biaya": 350000,
      "tol": null,
      "total": 350000
    },
    {
      "kecamatan": "Wiyung",
      "desa": [],
      "km": null,
      "biaya": 350000,
      "tol": null,
      "total": 350000
    },
    {
      "kecamatan": "Wonocolo",
      "desa": [],
      "km": null,
      "biaya": 350000,
      "tol": null,
      "total": 350000
    },
    {
      "kecamatan": "Wonokromo",
      "desa": [],
      "km": null,
      "biaya": 350000,
      "tol": null,
      "total": 350000
    }
  ],
  "SIDOARJO": [
    {
      "kecamatan": "BALONGBENDO",
      "km": 30,
      "desa": [
        "Balongbendo",
        "Bakalan",
        "Wringinpitu",
        "Bakungpringgodani",
        "Bakungtemenggungan",
        "Bogempinggir",
        "Gadung kepuh sari",
        "Jabaran",
        "Jeruklegi",
        "Kedungsukodani",
        "Kemangsen",
        "Penambangan",
        "Seduri",
        "Seketi",
        "Singkalan",
        "Sumokebangsri",
        "Suwaluh",
        "Waruberon",
        "Watesari",
        "Wonokarang",
        "Wonokupang"
      ]
    },
    {
      "kecamatan": "BUDURAN",
      "km": 24,
      "desa": [
        "Balongdowo",
        "Balonggabus",
        "Bligo",
        "Candi",
        "Durungbanjar",
        "Durungbedug",
        "Gelam",
        "Jambangan",
        "Kalipecabean",
        "Karangtanjung",
        "Kebonsari",
        "Kedungkendo",
        "Kedungpeluk",
        "Kendalpecabean",
        "Klurak",
        "Larangan",
        "Ngampelsari",
        "Sepande",
        "Sidodadi",
        "Sugihwaras",
        "Sumokali",
        "Sumorame",
        "Tenggulunan",
        "Wedoroklurak"
      ]
    },
    {
      "kecamatan": "GEDANGAN",
      "km": 9,
      "desa": [
        "Bangah",
        "Ganting",
        "Gedangan",
        "Gemurung",
        "Karangbong",
        "Keboansikep",
        "Keboan Anom",
        "Ketajen",
        "Kragan",
        "Punggul",
        "Sawotratap",
        "Semambung",
        "Seruni",
        "Tebel",
        "Wedi"
      ]
    },
    {
      "kecamatan": "JABON",
      "km": 35,
      "desa": [
        "Balongtani",
        "Dukuhsari",
        "Jemirahan",
        "Keboguyang",
        "Kedungcangkring",
        "Kedungpandan",
        "Kedungrejo",
        "Kupang",
        "Panggreh",
        "Permisan",
        "Semambung",
        "Tambakkalisogo",
        "Trompoasri"
      ]
    },
    {
      "kecamatan": "KREMBUNG",
      "km": 38,
      "desa": [
        "Balanggarut",
        "Cankring",
        "Gading",
        "Jenggot",
        "Kandangan",
        "Kedungrawan",
        "Kedungsumur",
        "Keper",
        "Keret",
        "Krembung",
        "Lemujut",
        "Mojoruntut",
        "Ploso",
        "Rejeni",
        "Tambakrejo",
        "Tanjegwagir",
        "Wangkal",
        "Wonomlati",
        "Waung"
      ]
    },
    {
      "kecamatan": "KRIAN",
      "km": 23,
      "desa": [
        "Barengkrajan",
        "Gamping",
        "Jatikalang",
        "Jerukgamping",
        "Junwangi",
        "Keterungan",
        "Keboharan",
        "Kraton",
        "Ponokawan",
        "Sedenganmijen",
        "Sidomojo",
        "Sidomulyo",
        "Sidorejo",
        "Tempel",
        "Terik",
        "Terungkulon",
        "Terungwetan",
        "Tropodo",
        "Watugolong",
        "Kemasan Kel.",
        "Krian Kel.",
        "Tambak kemerakan"
      ]
    },
    {
      "kecamatan": "PRAMBON",
      "km": 32,
      "desa": [
        "Bendotretek",
        "Bulang",
        "Cangkringturi",
        "Gampang",
        "Gedangrowo",
        "Jati alun alun",
        "Jatikalang",
        "Jedongcangkring",
        "Kajartrengguli",
        "Kedung kembar",
        "Kedung sugo",
        "Kedung wonokerto",
        "Pejangkungan",
        "Prambon",
        "Simogirang",
        "Simpang",
        "Temu",
        "Watu tulis",
        "Wiro biting",
        "Wono plintahan"
      ]
    },
    {
      "kecamatan": "PORONG",
      "km": 32,
      "desa": [
        "Candi pari",
        "Glagah arum",
        "Kebakalan",
        "Kebon agung",
        "Kedung boto",
        "Kedung solo",
        "Kesambi",
        "Lajuk",
        "Pamotan",
        "Pesawahan",
        "Plumbon",
        "Wunut",
        "Gedang Kel.",
        "Juwet kenongo Kel.",
        "Porong Kel."
      ]
    },
    {
      "kecamatan": "SEDATI",
      "km": 15,
      "desa": [
        "Banjarkemuningtamba",
        "Betro",
        "Buncitan",
        "Cemandi",
        "Gisik cemandi",
        "Kalang anyar",
        "Kwangsan",
        "Pabean",
        "Pepe",
        "Pranti",
        "Pulungan",
        "Sedati agung",
        "Sedati gede",
        "Segoro tambak",
        "Semampir",
        "Tambak Cemandi"
      ]
    },
    {
      "kecamatan": "SIDOARJO",
      "km": 20,
      "desa": [
        "Banjar bendo",
        "Bluru kidul",
        "Cemengbakalan",
        "Jati",
        "Kemiri",
        "Lebo",
        "Rangka kidul",
        "Sarirogo",
        "Suko",
        "Sumput",
        "Bulusidokare",
        "Celep",
        "Cemengkalang",
        "Gebang",
        "Lemah putro",
        "Magersari",
        "Pekauman",
        "Pucang",
        "Pucang anom",
        "Sekardangan",
        "Sidokare",
        "Sidoklumpuk",
        "Sidokumpul",
        "Urang agung"
      ]
    },
    {
      "kecamatan": "SUKODONO",
      "km": 15,
      "desa": [
        "Anggaswangi",
        "Panjunan",
        "Bangsri",
        "Cangkringsari",
        "Jogosatru",
        "Jumputrejo",
        "Kebonagung",
        "Keloposepuluh",
        "Masangan kulon",
        "Masangan wetan",
        "Ngaresrejo",
        "Pademonegoro",
        "Pekarungan",
        "Plumbungan",
        "Sambungrejo",
        "Suko",
        "Sukodono",
        "Suruh",
        "Wilayut"
      ]
    },
    {
      "kecamatan": "TAMAN",
      "km": 11,
      "desa": [
        "Bohar",
        "Bringinbendo",
        "Gilang",
        "Jemundo",
        "Kedungturi",
        "Tanjungsari",
        "Kletek",
        "Kramatjegu",
        "Krembangan",
        "Pertapan maduretno",
        "Sadang",
        "Sambibulu",
        "Sidodadi",
        "Tawangsari",
        "Trosobo",
        "Wage",
        "Bebekan",
        "Geluran",
        "Kalijaten",
        "Ketegan",
        "Ngelom",
        "Sepanjang",
        "Taman",
        "Wonocolo"
      ]
    },
    {
      "kecamatan": "TANGGULANGIN",
      "km": 30,
      "desa": [
        "Kalitengah",
        "Kludan",
        "Boro",
        "Ngaban",
        "Putat",
        "Kedungbanteng",
        "Banjarpanji",
        "Banjarsari",
        "Penatarsewu",
        "Sentul",
        "Kalidawir",
        "Gempolsari",
        "Ketapang",
        "Kalisampurno",
        "Kedensari",
        "Ketegan",
        "Ganggangpanjang",
        "Randegan"
      ]
    },
    {
      "kecamatan": "TARIK",
      "km": 35,
      "desa": [
        "Banjarwungu",
        "Balongmacekan",
        "Gampingrowo",
        "Gedangklutuk",
        "Janti",
        "Kalimati",
        "Kedungbocok",
        "Kedinding",
        "Kemuning",
        "Kendalsewu",
        "Klantingsari",
        "Kramattemanggung",
        "Mergobener",
        "Mergosari",
        "Mindugading",
        "Miriprowo",
        "Sebani",
        "Segodobancang",
        "Singgogalih",
        "Tarik"
      ]
    },
    {
      "kecamatan": "WARU",
      "km": 10,
      "desa": [
        "Berbek",
        "Bungurasih",
        "Janti",
        "Kedungrejo",
        "Kepuhkiriman",
        "Kureksari",
        "Medaeng",
        "Ngingas",
        "Pepelegi",
        "Tambakoso",
        "Tambarejo",
        "Tambaksawah",
        "Tambaksumur",
        "Tropodo",
        "Wadungasri",
        "Waru",
        "Wedoro"
      ]
    },
    {
      "kecamatan": "WONOAYU",
      "km": 26,
      "desa": [
        "Becirongengor",
        "Candinegoro",
        "Jimbarankulon",
        "Jimbaranwetan",
        "Karangpuri",
        "Ketimang",
        "Lambangan",
        "Mojorangagung",
        "Mulyodadi",
        "Pagerngumbuk",
        "Pilang",
        "PlaosanPloso",
        "Popoh",
        "Sawocangkring",
        "Semambung",
        "Simoanginangin",
        "Simoketawang",
        "Sumberejo",
        "Tanggul",
        "Wonoayu",
        "Wonokalang",
        "Wonokasihan"
      ]
    }
  ],
  "BANGKALAN": [
    {
      "kecamatan": "AROSBAYA",
      "km": 54,
      "desa": [
        "Arosbaya",
        "Balung",
        "Batonaong",
        "Berbeluk",
        "Buduran",
        "Cendagah",
        "Dlemer",
        "Glagga",
        "Karang duwak",
        "Karang pao",
        "Lajing",
        "Makam agung",
        "Mangkon",
        "Ombul",
        "Pandan",
        "Lanjang",
        "Plakaran",
        "Tambegan",
        "Tengket"
      ]
    },
    {
      "kecamatan": "BANGKALAN",
      "km": 41,
      "desa": [
        "Sembilangan",
        "Ujung piring",
        "Kramat",
        "Martajasah",
        "Sabiyan",
        "Gebang",
        "Mlajah",
        "Kemayoran",
        "Pangeranan",
        "Demangan",
        "Kraton",
        "Pejagan",
        "Bancaran"
      ]
    },
    {
      "kecamatan": "BLEGA",
      "km": 66,
      "desa": [
        "Alas Rajah",
        "Bates",
        "Blega",
        "Blega Oloh",
        "Gigir",
        "Kajjan",
        "Kampao",
        "Karang Gayam",
        "Karang nangkah",
        "Karang Panasan",
        "Karpote",
        "Ko’olan",
        "Lomaer",
        "Lombang",
        "Laok",
        "Nyor manes",
        "Pangeran",
        "Gedungan",
        "Panjalinan",
        "Rosep"
      ]
    },
    {
      "kecamatan": "BURNEH",
      "km": 35,
      "desa": [
        "Alas kembang",
        "Arok",
        "Banangkah",
        "Binoh",
        "Burneh",
        "Jambuh",
        "Kapor",
        "Langkap",
        "Pangolangan",
        "Perreng",
        "Sobih",
        "Tunjung"
      ]
    },
    {
      "kecamatan": "GALIS",
      "km": 51,
      "desa": [
        "Bangpendah",
        "Banjar",
        "Banyu",
        "Bunih",
        "Blateran",
        "Daleman",
        "Galis",
        "Kajuanak",
        "Kelbung",
        "Kranggan timur",
        "Lantek barat",
        "Lantek Timur",
        "Longkek",
        "Paka’an",
        "Laok",
        "Paterongan",
        "Pekadan",
        "Sadah",
        "Separah",
        "Sorpa",
        "Tellok",
        "Tlagah"
      ]
    },
    {
      "kecamatan": "GEGER",
      "km": 59,
      "desa": [
        "Batobella",
        "Bayoneng Daja",
        "Bayoneng Laok",
        "Campor",
        "Dabung",
        "Geger",
        "Kampak",
        "Katol Barat",
        "Kombangan",
        "Kompol",
        "Lerpak",
        "Tegar Priyah",
        "Togubang"
      ]
    },
    {
      "kecamatan": "KAMAL",
      "km": 35,
      "desa": [
        "Banyuajuh",
        "Gili Anyar",
        "Gili Barat",
        "Gili Timur",
        "Kamal",
        "Kebun",
        "Pendabah",
        "Tajungan",
        "Tanjung Jati",
        "Telang"
      ]
    },
    {
      "kecamatan": "KLAMPIS",
      "km": 59,
      "desa": [
        "Banteyan",
        "Bator",
        "Bragang",
        "Bulukagung",
        "Bulung",
        "Karang Asem",
        "Klampis Barat",
        "Klampis Timur",
        "Ko’ol",
        "Larangan Glintong",
        "Larangan Sorjan",
        "Lergunong",
        "Manonggal",
        "Moarah",
        "Mrandung",
        "Panyaksagan",
        "Polongan",
        "Ra’as",
        "Tenggun Daja",
        "Tobaddung",
        "Tolbuk",
        "Trogan"
      ]
    },
    {
      "kecamatan": "KOKOP",
      "km": 71,
      "desa": [
        "Ampara’an",
        "Bandang Laok",
        "Banda Soleh",
        "Batokorogan",
        "Dupok",
        "Durjan",
        "Katol Timur",
        "Kokop",
        "Lembung",
        "Gunong",
        "Mandung",
        "Mano’an",
        "Tlokoh",
        "Tramok"
      ]
    },
    {
      "kecamatan": "KONANG",
      "km": 77,
      "desa": [
        "Bandung",
        "Batokaban",
        "Campor",
        "Cangkareman",
        "Durin Barat",
        "Galis Dajah",
        "Genteng",
        "Kanegara",
        "Konang",
        "Pakes",
        "Sambiyan",
        "Sen Asen"
      ]
    },
    {
      "kecamatan": "KWANYAR",
      "km": 32,
      "desa": [
        "Batah Barat",
        "Batah Timur",
        "Dlemer",
        "Duwek Buter",
        "Gunung Sereng",
        "Janteh",
        "Karang Anyar",
        "Karang Entang",
        "Ketetang",
        "Kwanyar Barat",
        "Morombuh",
        "Pandanan",
        "Paoran",
        "Pesanggrahan",
        "Somor Koneng",
        "Tebul"
      ]
    },
    {
      "kecamatan": "LABANG",
      "km": 25,
      "desa": [
        "Ba’engas",
        "Bringen",
        "Bunajih",
        "Jukong",
        "Kesek",
        "Labang",
        "Morkepek",
        "Pangpong",
        "Petapan",
        "Sendang Daja",
        "Sendang Laok",
        "Sukolilo Barat",
        "Sukolilo Timur"
      ]
    },
    {
      "kecamatan": "MODUNG",
      "km": 71,
      "desa": [
        "Alas Kokon",
        "Brakas Dajah",
        "Glisgis",
        "Karang Anyar",
        "Kolla",
        "Langpanggang",
        "Manggaan",
        "Modung",
        "Neroh",
        "Paeng",
        "Pakong",
        "Pangpajung",
        "Patengteng",
        "Patereman",
        "Srabi Barat",
        "Srabi Timur",
        "Suwa’an"
      ]
    },
    {
      "kecamatan": "SEPULU",
      "km": 71,
      "desa": [
        "Bangsereh",
        "Banyior",
        "Gangseyan",
        "Genelap",
        "Kelbung",
        "Klabetan",
        "Klapayan",
        "Labuhan",
        "Lembung Paseser",
        "Maneron",
        "Prancak",
        "Saplasah",
        "Sepulu",
        "Tanagura Barat",
        "Tanagura Timur"
      ]
    },
    {
      "kecamatan": "SOCAH",
      "km": 36,
      "desa": [
        "Bilaporah",
        "Buluh",
        "Dakiring",
        "Jaddih",
        "Junganyar",
        "Keleyan",
        "Parseh",
        "Pernajuh",
        "Petaonan",
        "Saggra Agung",
        "Socah"
      ]
    },
    {
      "kecamatan": "TANAH MERAH",
      "km": 45,
      "desa": [
        "Baipajung",
        "Basanah",
        "Batangan",
        "Buddan",
        "Dlambah Dajah",
        "Dlambah Laok",
        "Dumajah",
        "Jangkar",
        "Kendaban",
        "Kranggan Barat",
        "Landak",
        "Mrecah",
        "Pacentan",
        "Padurungan",
        "Pangeleyan",
        "Patemon",
        "Petrah",
        "Pettong",
        "Poter",
        "Rongdurin",
        "Tanah Merah Dajah",
        "Tanah Merah Laok",
        "Tlomar"
      ]
    },
    {
      "kecamatan": "TANJUNG BUMI",
      "km": 84,
      "desa": [
        "Aeng Tabar",
        "Bandang Dajah",
        "Banyusangka",
        "Bumi Anyar",
        "Bungkeng",
        "Larangan Timur",
        "Macajah",
        "Paseseh",
        "Planggiran",
        "Tagungguh",
        "Tambak Pocok",
        "Tanjung Bumi",
        "Telaga Biru",
        "Tlangoh"
      ]
    },
    {
      "kecamatan": "TRAGAH",
      "km": 33,
      "desa": [
        "Alang-Alang",
        "Bajeman",
        "Bancang",
        "Banyubeseh",
        "Dukotambin",
        "Ja’ah",
        "Jaddung",
        "Karang Leman",
        "Kemoning",
        "Keteleng",
        "Masaran",
        "Pacangan",
        "Pamorah",
        "Pocong",
        "Soket Dajah",
        "Soket Laok",
        "Tambin",
        "Tragah"
      ]
    }
  ],
  "PAMEKASAN": [
    {
      "kecamatan": "BATU MARMAR",
      "km": 133,
      "desa": [
        "Bangserreh",
        "Batu Bintang",
        "Blaban",
        "Bujur Barat",
        "Bujur Tengah",
        "Bujur Timur",
        "Kapong",
        "Lessong Daja",
        "Lessong Laok",
        "Pangerreman",
        "Ponjanan Barat",
        "Ponjanan Timur",
        "Tamberu"
      ]
    },
    {
      "kecamatan": "KADUR",
      "km": 137,
      "desa": [
        "Bangkes",
        "Bungbaruh",
        "Gagah",
        "Kadur",
        "Kertagena",
        "Dajah",
        "Kertagena Laok",
        "Kertagena Tengah",
        "Pamaroh",
        "Pamoroh",
        "Sokalelah"
      ]
    },
    {
      "kecamatan": "PADEMAWU",
      "km": 125,
      "desa": [
        "Baddurih",
        "Buddagan",
        "Buddih",
        "Bunder",
        "Dasok",
        "Durbuk",
        "Jarin",
        "Lemper",
        "Majungan",
        "Murtajih",
        "Padelegan",
        "Pademawu Barat",
        "Pademawu Timur",
        "Pagagan",
        "Prekbun",
        "Sentol",
        "Sopa’ah",
        "Sumedang",
        "Tambung",
        "Tanjung"
      ]
    },
    {
      "kecamatan": "PASEAN",
      "km": 149,
      "desa": [
        "Batokerbuy",
        "Bindang",
        "Dempo Barat",
        "Dempo Timur",
        "Sana Daja",
        "Sana Tengah",
        "Sotabar",
        "Tagangser Daja",
        "Tlontoraja"
      ]
    },
    {
      "kecamatan": "PAMEKASAN",
      "km": null,
      "desa": [
        "Panempan",
        "Laden",
        "Jalmak",
        "Teja Barat",
        "Teja Timur",
        "Bettet",
        "Nyalabu",
        "Laok",
        "Nyalabu Daya",
        "Toronan",
        "Kangenan",
        "Patemon",
        "Bugih",
        "Jungcang Cang",
        "Parteker",
        "Barurambat Kota",
        "Gladak Anyar",
        "Kolpajung",
        "Kowel"
      ]
    },
    {
      "kecamatan": "PROPPO",
      "km": null,
      "desa": [
        "Badung",
        "Banyubulu",
        "Batokalangan",
        "Billa’an",
        "Campor",
        "Candi Burung",
        "Gro’om",
        "Jambringin",
        "Karang Anyar",
        "Klampar",
        "Kodik",
        "Lenteng",
        "Mapper",
        "Panagguan",
        "Pangbatok",
        "Panglemah",
        "Pangorayan",
        "Pangtonggal",
        "Proppo",
        "Rangperang Daja",
        "Rangperang Laok",
        "Samatan",
        "Samiran",
        "Srambah",
        "Tattangoh",
        "Tlangoh",
        "Toket"
      ]
    },
    {
      "kecamatan": "WARU",
      "km": null,
      "desa": [
        "Bajur",
        "Ragang",
        "Sana Laok",
        "Sumber Waru",
        "Tagangser Laok",
        "Tampojung Guwa",
        "Tampojung Pregih",
        "Tampojung Tengah",
        "Tampojung Tenggina",
        "Tlonto Ares",
        "Waru Barat",
        "Waru Timur"
      ]
    }
  ],
  "SAMPANG": [
    {
      "kecamatan": "BANYUATES",
      "km": 91,
      "desa": [
        "Asem Jaran",
        "Banyuates",
        "Batioh",
        "Jatrah Timur",
        "Kembang Jeruk",
        "Lar-lar",
        "Masaran",
        "Montor",
        "Morbatoh",
        "Nagasareh",
        "Nepa",
        "Olor",
        "Planggaran Barat",
        "Planggaran Timur",
        "Tapa”an",
        "Tebanah",
        "Terosan",
        "Tlagah",
        "Tolang",
        "Trapang"
      ]
    },
    {
      "kecamatan": "JRENGIK",
      "km": 76,
      "desa": [
        "Asemnonggal",
        "Asemraja",
        "Bancelok",
        "Buker",
        "Jrengik",
        "Jungkarang",
        "Kalangan Prao",
        "Kotah",
        "Margantoko",
        "Majangan",
        "Mlakah",
        "Plakaran",
        "Penyepen",
        "Taman"
      ]
    },
    {
      "kecamatan": "KEDUNGDUNG",
      "km": 103,
      "desa": [
        "Bajrasoka",
        "Banjar",
        "Banyukapah",
        "Batoporo Barat",
        "Batoporo Timur",
        "Daleman",
        "Gunungeleh",
        "Kedungdung",
        "Komis",
        "Kramat",
        "Moktesareh",
        "Nyeloh",
        "Ombul",
        "Pajeruan",
        "Palenggian",
        "Pasarenan",
        "Rabasan Rohayu"
      ]
    },
    {
      "kecamatan": "OMBEN",
      "km": 103,
      "desa": [
        "Angsokah",
        "Astapah",
        "Gersempal",
        "Jranguan",
        "Kamondung",
        "Karanggayam",
        "Karangnangger",
        "Kebun Sareh",
        "Madulang",
        "Meteng",
        "Napo Daya",
        "Napo Laok",
        "Omben",
        "Pandan",
        "Rapa Daya",
        "Rapa Laok",
        "Rongdalam",
        "Sogian",
        "Tambak",
        "Temoran"
      ]
    },
    {
      "kecamatan": "ROBATAL",
      "km": 116,
      "desa": [
        "Bapelle",
        "Gunung Rancak",
        "Jelgung",
        "Lepelle",
        "Pandiyangan",
        "Robatal",
        "Sawah Tengah",
        "Torjunan",
        "Tragih"
      ]
    },
    {
      "kecamatan": "SOKOBANAH",
      "km": 129,
      "desa": [
        "Bira Tengah",
        "Bira Timur",
        "Sokobanah Daya",
        "Sokobanah Laok",
        "Sokobanah Tengah",
        "Tamberu Barat",
        "Tamberu Daya",
        "Tamberu Laok",
        "Tamberu Barat",
        "Tobai Barat",
        "Tobai Tengah",
        "Tobai Timur"
      ]
    },
    {
      "kecamatan": "TAMBELANGAN",
      "km": 84,
      "desa": [
        "Banjarbillah",
        "Barunggagah",
        "Baturasang",
        "Bringin",
        "Birem",
        "Karang Anyar",
        "Mambulu Barat",
        "Samaran",
        "Somber",
        "Tambelangan"
      ]
    }
  ],
  "SUMENEP": [
    {
      "kecamatan": "AMBUNTEN",
      "km": 159,
      "desa": [
        "Ambunten Barat",
        "Ambunten Tengah",
        "Ambunten Timur",
        "Belluk",
        "Ares",
        "Belluk Kenek",
        "Belluk Raja",
        "Bukabu",
        "Campor Barat",
        "Campor Timur",
        "Keles",
        "Sogian",
        "Tambaagung Ares",
        "Tambaagung Barat",
        "Tambaagung Tengah",
        "Tambaagung Timur"
      ]
    },
    {
      "kecamatan": "BATANG BATANG",
      "km": null,
      "desa": [
        "Banuaju Barat",
        "Banuaju timur",
        "Batang-batang Daya",
        "Batang-batang Laok",
        "Bilangan",
        "Dapenda",
        "Jangkong",
        "Jenangger",
        "Kolpo",
        "Legung Barat",
        "Legung Timur",
        "Lombang",
        "Nyabakan Barat",
        "Nyabakan Timur",
        "Tamidung",
        "Totosan"
      ]
    },
    {
      "kecamatan": "BATU PUTIH",
      "km": null,
      "desa": [
        "Aengmerah",
        "Badur",
        "Bantelan",
        "Batuputih Daya",
        "Batuputih Kenek",
        "Batuputih Laok",
        "Bulla’an",
        "Gedang-gedang",
        "Juruan Daya",
        "Juruan Laok",
        "Larangan Barma",
        "Larangan KertaSergang",
        "Tengedan"
      ]
    },
    {
      "kecamatan": "DASUK",
      "km": 169,
      "desa": [
        "Bates",
        "Batubellah Barat",
        "Batubellah Timur",
        "Bringin",
        "Dasuk Barat",
        "Dasuk Laok",
        "Dasuk Timur",
        "Jelbudan",
        "Kecer",
        "Kerta Barat",
        "Kerta Timur",
        "Nyapar",
        "Mantajun",
        "Semaan",
        "Slopeng"
      ]
    },
    {
      "kecamatan": "GANDING",
      "km": 154,
      "desa": [
        "Bataal Barat",
        "Bataal timur",
        "Billapora Barat",
        "Billapora Timur",
        "Ganding",
        "Gadu Barat",
        "Gadu Timur",
        "Ketawang",
        "Daleman",
        "Ketawang Karay",
        "Ketawang Larangan",
        "Ketawang Parebaan",
        "Rombiya Barat",
        "Rombiya Timur",
        "Talaga"
      ]
    },
    {
      "kecamatan": "GAYAM",
      "km": null,
      "desa": [
        "Gayam",
        "Gendang Barat",
        "Gendang Timur",
        "Jambuir",
        "Kalowang",
        "Karang Tengah",
        "Nyamplong",
        "Pancor",
        "Prambanan",
        "Tarebung"
      ]
    },
    {
      "kecamatan": "GULUK-GULUK",
      "km": 151,
      "desa": [
        "Bakeong",
        "Batuampar",
        "Bragung",
        "Guluk-guluk",
        "Ketawang Laok",
        "Pananggungan",
        "Payudan Daleman",
        "Payudan Dundang",
        "Payudan Karangsokon",
        "Payudan Nangger",
        "Pordapor",
        "Tambuko"
      ]
    },
    {
      "kecamatan": "KANGAYAN",
      "km": null,
      "desa": [
        "Batuputih",
        "Cangkramaan",
        "Daandung",
        "Jukong-jukong",
        "Kangayan",
        "Timur jangjang",
        "Torjek"
      ]
    },
    {
      "kecamatan": "LENTENG",
      "km": 166,
      "desa": [
        "Banaresep Barat",
        "Banaresep Timur",
        "Billapora Rebba",
        "Cangkreng",
        "Daramista",
        "Ellak Daya",
        "Ellak Laok",
        "Jambu",
        "Lembung Timur",
        "Kambingan Barat",
        "Lembung Barat",
        "Lenteng Barat",
        "Lenteng Timur",
        "Meddelan",
        "Moncek Barat",
        "Moncek Tengah",
        "Moncek Timur",
        "Poreh",
        "Sendir",
        "Tarogan"
      ]
    },
    {
      "kecamatan": "MASALEMBU",
      "km": null,
      "desa": [
        "Kramian",
        "Masakambing",
        "Masalima",
        "Sukajeruk"
      ]
    },
    {
      "kecamatan": "PASONGSONGAN",
      "km": 148,
      "desa": [
        "Cempaka",
        "Lebeng Barat",
        "Lebeng Timur",
        "Montorna",
        "Padangdangan",
        "Panaongan",
        "Pasongsongan",
        "Prancak",
        "Rajun",
        "Soddara"
      ]
    },
    {
      "kecamatan": "RAAS",
      "km": null,
      "desa": [
        "Alasmalang",
        "Brakas",
        "Gua-gua",
        "Jungkat",
        "Karangnangka",
        "Ketupat",
        "Kropak",
        "Poteran",
        "Tonduk"
      ]
    },
    {
      "kecamatan": "SAPEKEN",
      "km": null,
      "desa": [
        "Pagerungan Besar",
        "Pagerungan Kecil",
        "Paliat",
        "Sabunten",
        "Sadulang",
        "Sakala",
        "Sapeken",
        "Saseel",
        "Saur Saebus",
        "Sepanjang",
        "Tanjung Kiaok"
      ]
    },
    {
      "kecamatan": "TALANGO",
      "km": null,
      "desa": [
        "Cabbiya",
        "Essang",
        "Gapurana",
        "Kombang",
        "Padike",
        "Palasa",
        "Poteran",
        "Talango"
      ]
    }
  ],
  "PASURUAN": [
    {
      "kecamatan": "BANGIL",
      "km": 45,
      "desa": [
        "BENDOMUNGAL",
        "DERMO",
        "GEMPENG",
        "KALIANYAR",
        "KALIREJO",
        "KAUMAN",
        "KERSIKAN",
        "KIDULDALEM",
        "KOLURSARI",
        "LATEK",
        "MANARUWI",
        "MASANGAN",
        "POGAR",
        "RACI",
        "TAMBAKAN"
      ]
    },
    {
      "kecamatan": "GEMPOL",
      "km": 37,
      "desa": [
        "BULUSARI",
        "CARAT",
        "GEMPOL",
        "JERUK PURUT",
        "KARANGREJO",
        "KEJAPANAN",
        "KEPULUNGAN",
        "LEGOK",
        "NGERONG",
        "RANDUPITU",
        "SUMBERSUKO",
        "WATUKOSEK",
        "WINONG",
        "WONOSARI",
        "WONOSUNYO"
      ]
    },
    {
      "kecamatan": "GRATI",
      "km": 76,
      "desa": [
        "CUKURGULING",
        "GRATITUNON",
        "KALIPANG",
        "KAMBINGANREJO",
        "KARANGKLIWON",
        "KARANGLO",
        "KEBONREJO",
        "KEDAWUNGKULON",
        "KEDAWUNGWETAN",
        "PLOSOSARI",
        "RANUKLINDUNGAN",
        "REBALAS",
        "SUMBERAGUNG",
        "SUMBERDAWESARI",
        "TREWUNG"
      ]
    },
    {
      "kecamatan": "KRATON",
      "km": 62,
      "desa": [
        "ASEM KANDANG",
        "BENDUNGAN",
        "CURAHREJO",
        "DHOMPO",
        "GAMBIRKUNING",
        "GERONGAN",
        "JERUK",
        "KALIREJO",
        "KARANGANYAR",
        "KEBOTOHAN",
        "KLAMPISREJO",
        "KRATON",
        "MULYOREJO",
        "NGABAR",
        "NGEMPIT",
        "PLINGGISAN",
        "PUKUL",
        "PULOKERTO",
        "REJOSARI",
        "SELOTAMBAK",
        "SEMARE",
        "SIDOGIRI",
        "SLAMBRIT",
        "TAMBAK REJO",
        "TAMBAKSARI"
      ]
    },
    {
      "kecamatan": "LUMBANG",
      "km": 87,
      "desa": [
        "BANJARIMBO",
        "BULU KANDANG",
        "CUKUR GULING",
        "KARANG ASEM",
        "KARANG JATI",
        "KRONTO",
        "LUMBANG",
        "PANCUR",
        "PANDITAN",
        "WATU LUMBUNG",
        "WELULANG",
        "WONOREJO"
      ]
    },
    {
      "kecamatan": "PANDAAN",
      "km": 44,
      "desa": [
        "BANJARKEJEN",
        "BANJARSARI",
        "DURENSEWU",
        "JOGOSARI",
        "KARANGJATI",
        "KEBONWARIS",
        "KEMIRISEWU",
        "KUTOREJO",
        "NOGOSARI",
        "PANDAAN",
        "PETUNGASRI",
        "PLINTAHAN",
        "SEBANI",
        "SUMBERGEDANG",
        "SUMBERREJO",
        "TAWANGREJO",
        "TUNGGULWULUNG",
        "WEDORO"
      ]
    },
    {
      "kecamatan": "POHJENTREK",
      "km": 64,
      "desa": [
        "LOGOWOK",
        "PARASREJO",
        "PLERET",
        "SUKOREJO",
        "SUNGIKULON",
        "SUNGIWETAN",
        "SUSUKAN REJO",
        "TIDU",
        "WARUNGDOWO"
      ]
    },
    {
      "kecamatan": "PURWODADI",
      "km": 64,
      "desa": [
        "CAPANG",
        "COWEK",
        "DAWUHANSENGON",
        "GAJAHREJO",
        "GERBO",
        "JATIREJO",
        "LEBAK REJO",
        "PAREREJO",
        "PUCANG SARI",
        "PURWODADI",
        "SEMUT",
        "SENTUL",
        "TAMBAK SARI"
      ]
    },
    {
      "kecamatan": "PUSPO",
      "km": 85,
      "desa": [
        "ANJANGWULUNG",
        "JIMBARAN",
        "KEDUWUNG",
        "KEMIRI",
        "PALANGSARI",
        "PUSPO",
        "PUSUNG MALANG"
      ]
    },
    {
      "kecamatan": "REMBANG",
      "km": 57,
      "desa": [
        "GENENGWARU",
        "KALISAT",
        "KANIGORO",
        "KEDUNG BANTENG",
        "KRENGIH",
        "MOJOPARON",
        "ORO-ORO OMBOKULON",
        "ORO-ORO OMBOWETAN",
        "ORO-OROBULU",
        "PAJARAN",
        "PANDEAN",
        "PEJANGKUNGAN",
        "PEKOREN",
        "REMBANG",
        "SIYAR",
        "SUMBERGLAGAH",
        "TAMPUNG"
      ]
    },
    {
      "kecamatan": "TOSARI",
      "km": 99,
      "desa": [
        "BALEDONO",
        "KANDANGAN",
        "MOROREJO",
        "NGADIWONO",
        "PODOKOYO",
        "SEDAENG",
        "TOSARI",
        "WONOKITRI"
      ]
    },
    {
      "kecamatan": "WINONGAN",
      "km": 80,
      "desa": [
        "BANDARAN",
        "GADING",
        "JELADRI",
        "KANDUNG",
        "KARANG TENGAH",
        "KEDUNGREJO",
        "LEBAK",
        "MENDALAN",
        "MENYARIK",
        "MINGGIR",
        "PENATAAN",
        "PRODO",
        "SIDEPAN",
        "SRUWI",
        "SUMBERREJO",
        "UMBULAN",
        "WINONGAN KIDUL",
        "WINONGAN LOR"
      ]
    }
  ],
  "PROBOLINGGO": [
    {
      "kecamatan": "BANTARAN",
      "km": null,
      "desa": [
        "BANTARAN",
        "BESUK",
        "GUNUNGTUGEL",
        "KARANGANYAR",
        "KEDUNGREJO",
        "KRAMATAGUNG",
        "KROPAK",
        "LEGUNDI",
        "PATOKAN",
        "TEMPURAN"
      ]
    },
    {
      "kecamatan": "BESUK",
      "km": 139,
      "desa": [
        "ALASKANDANG",
        "ALASNYIUR",
        "ALASSUMURLOR",
        "ALASTENGAH",
        "BAGO",
        "BESUKAGUNG",
        "BESUKKIDUL",
        "JAMBANGAN",
        "KECIK",
        "KLAMPOKAN",
        "KRAMPILAN",
        "MATEKAN",
        "RANDUJALAK",
        "SINDETANYAR",
        "SINDETLAMI",
        "SUMBERAN",
        "SUMURDALAM"
      ]
    },
    {
      "kecamatan": "GADING",
      "km": 136,
      "desa": [
        "BATUR",
        "BETEK TAMAN",
        "BULUPADAK",
        "CONDONG",
        "DANDANG",
        "DUREN",
        "GADINGWETAN",
        "JURANGJERO",
        "KALIANCAR",
        "KEBEN",
        "KERTOSONO",
        "MOJOLEGI",
        "NOGOSAREN",
        "PRASI",
        "RANUWURUNG",
        "RENTENG",
        "SENTUL",
        "SUMBERSECANG",
        "WANGKAL"
      ]
    },
    {
      "kecamatan": "KOTAANYAR",
      "km": 146,
      "desa": [
        "CURAHTEMU",
        "KEDUNGREJOSO",
        "KOTAANYAR",
        "PASEMBON",
        "SAMBIRAMPAK KIDUL",
        "SAMBIRAMPAK LOR",
        "SIDOMULYO",
        "SIDOREJO",
        "SUKOREJO",
        "SUMBER CENTENG",
        "TALKANDANG",
        "TAMBAKUKIR",
        "TRIWUNGAN"
      ]
    },
    {
      "kecamatan": "KREJENGAN",
      "km": 133,
      "desa": [
        "DUWUHAN",
        "GEBANGAN",
        "JATIURIP",
        "KAMALKUNING",
        "KARANGREN",
        "KEDUNGCALUK",
        "KREJENGAN",
        "OPO OPO",
        "PATEMON",
        "RAWAN",
        "SEBORO",
        "SENTONG",
        "SOKAAN",
        "SUMBERKATIMOHO",
        "TANJUNGSARI",
        "TEMENGGUNGAN",
        "WIDORO"
      ]
    },
    {
      "kecamatan": "KURIPAN",
      "km": 115,
      "desa": [
        "JATISARI",
        "KARANGREJO",
        "KEDAWUNG",
        "MENYONO",
        "RESONGO",
        "WONOASRI",
        "WRINGINANOM"
      ]
    },
    {
      "kecamatan": "LUMBANG",
      "km": 96,
      "desa": [
        "BOTO",
        "BRANGGAH",
        "LAMBANGKUNING",
        "LUMBANG",
        "NEGOROREJO",
        "PALANGBESI",
        "PURUT",
        "SAPIH",
        "TANDONSENTUL",
        "WONOGORO"
      ]
    },
    {
      "kecamatan": "PAITON",
      "km": 140,
      "desa": [
        "ALASTENGAH",
        "BHINOR",
        "JABUNG WETAN",
        "JABUNGCANDI",
        "JABUNGSISIR",
        "KALIKAJAR KULON",
        "KALIKAJAR WETAN",
        "KARANGANYAR",
        "PAITON",
        "PANDEAN",
        "PETUNJUNGAN",
        "PLAMPANG",
        "PODOKKELOR",
        "RANDUMERAK",
        "RANDUTATAH",
        "SIDODADI",
        "SUKODADI",
        "SUMBERANYAR",
        "SUMBEREJO",
        "TAMAN"
      ]
    },
    {
      "kecamatan": "PEJARAKAN",
      "km": 126,
      "desa": [
        "GEJUGAN",
        "KARANGBONG",
        "KARANGGEGER",
        "KARANGPRANTI",
        "KETOMPEN",
        "PEJARAKAN KULON",
        "PENAMBANGAN",
        "SELOGUDIG KULON",
        "SELOGUDIG WETAN",
        "SUKOKERTO",
        "SUKOMULYO",
        "TANJUNG"
      ]
    },
    {
      "kecamatan": "SUMBER ANOM",
      "km": 122,
      "desa": [
        "CEPOKO",
        "GEMITO",
        "LEDOKOMBO",
        "PANDANSARI",
        "REMBA’AN",
        "SUMBER",
        "SUMBERANOM",
        "TUKUL",
        "WONOKERSO"
      ]
    },
    {
      "kecamatan": "TEGALSIWALAN",
      "km": 109,
      "desa": [
        "BANJARSAWAH",
        "BLADOKULON",
        "BULUJARANKIDUL",
        "BULUJARANLOR",
        "GUNUNGBEKEL",
        "MALESANWETAN",
        "PARAS",
        "SUMBERBULU",
        "SUMBERKLEDUNG",
        "TEGALMOJO",
        "TEGALSIWALAN",
        "TEGALSONO"
      ]
    },
    {
      "kecamatan": "TONGAS",
      "km": 89,
      "desa": [
        "BAYEMAN",
        "CURAHDRINGU",
        "CURAHTULIS",
        "DUNGUN",
        "KLAMPOK",
        "PAMATAN",
        "SUMBERKRAMAT",
        "SUMBERREJO",
        "SUMENDI",
        "TAMBAKREJO",
        "TANJUNGREJO",
        "TONGASKULON",
        "TONGASWETAN",
        "WRINGINANOM"
      ]
    }
  ],
  "GRESIK": [
    {
      "kecamatan": "BALONGPANGGANG",
      "km": 54,
      "desa": [
        "BABATAN",
        "BALONGPANGGANG",
        "BANDUNGSEKARAN",
        "BANJARAGUNG",
        "BRANGKAL",
        "DAPET",
        "DOHOAGUNG",
        "GANGGANG",
        "JOMBANGDELIK",
        "KARANGSEMANDING",
        "KEDUNGPRING",
        "KEDUNGSUMBER",
        "KLOTOK",
        "MOJOGEDE",
        "NGAMPEL",
        "NGASIN",
        "PACUH",
        "PINGGIR",
        "PUCUNG",
        "SEKARPUTIH",
        "TANAHLANDEAN",
        "TENGGOR",
        "WAHAS",
        "WONOREJO",
        "WOTANSARI"
      ]
    },
    {
      "kecamatan": "BUNGAH",
      "km": 47,
      "desa": [
        "ABAR- ABIR",
        "BEDANTEN",
        "BUNGAH",
        "GUMENG",
        "INDRODELIK",
        "KEMANGI",
        "KISIK",
        "KRAMAT",
        "MASANGAN",
        "MELIRANG",
        "MOJOPUROGEDE",
        "MOJOPUROWETAN",
        "PEGUNDAN",
        "RACIWETAN",
        "SIDOKUMPUL",
        "SIDOMUKTI",
        "SIDOREJO",
        "SUKOREJO",
        "SUKOWATI",
        "SUNGONLEGOWO",
        "TANJUNG WIDORO",
        "WATUAGUNG"
      ]
    },
    {
      "kecamatan": "DRIYOREJO",
      "km": 21,
      "desa": [
        "ANOM",
        "BAMBE",
        "BANJARAN",
        "CANGKIR",
        "DRIYOREJO",
        "GADUNG",
        "KARANGANDONG",
        "KESAMBEN WETAN",
        "KRIKILAN",
        "MOJOSARI REJO",
        "MULUNG",
        "PETIKEN",
        "RANDEGANSARI",
        "SUMPUT",
        "TANJUNGAN",
        "TENARU"
      ]
    },
    {
      "kecamatan": "DUKUN",
      "km": 60,
      "desa": [
        "BABAKBAWO",
        "BABAKSARI",
        "BANGERAN",
        "BARON",
        "BULANGAN",
        "DUKUH KEMBAR",
        "DUKUNANYAR",
        "GEDONGKEDO’AN",
        "IMAAN",
        "JREBENG",
        "KALIREJO",
        "KARANGCANGKRING",
        "LOWAYU",
        "MADUMULYOREJO",
        "MENTARAS",
        "MOJOPETUNG",
        "PADANG BANDUNG",
        "PETIYIN TUNGGAL",
        "SAMBOGUNUNG",
        "SAWO",
        "SEKARGADUNG",
        "SEMBUNGAN KIDUL",
        "SEMBUNGANYAR",
        "TEBUWUNG",
        "TIREM ENGGAL",
        "WONOKERTO"
      ]
    },
    {
      "kecamatan": "KEBOMAS",
      "km": 35,
      "desa": [
        "DAHANREJO",
        "GENDING",
        "GIRI",
        "GULOMANTUNG",
        "INDRO",
        "KARANGKIRING",
        "KAWIS ANYAR",
        "KEBOMAS",
        "KEDAYANG",
        "KEMBANGAN",
        "KLANGONAN",
        "NGARGOSARI",
        "PRAMBANGAN",
        "RANDUAGUNG",
        "SEGOROMADU",
        "SEKARKURUNG",
        "SIDOMORO",
        "SIDOMUKTI",
        "SINGOSARI",
        "SUKOREJO",
        "TENGGULUNAN"
      ]
    },
    {
      "kecamatan": "MANYAR",
      "km": 36,
      "desa": [
        "BANJARSARI",
        "BANYUWANGI",
        "BETOYOGUCI",
        "BETOYOKAUMAN",
        "GUMENO",
        "KARANGREJO",
        "LERAN",
        "MANYAR SIDOMUKTI",
        "MANYAR SIDORUKUN",
        "MANYAREJO",
        "MOROBAKUNG",
        "NGAMPEL",
        "PAGANDEN",
        "PEJANGGANAN",
        "PONGANGAN",
        "ROOMO",
        "SEMBAYAT",
        "SUCI",
        "SUKOMULYO",
        "SUMBEREJO",
        "TANGGULREJO",
        "TEBALO",
        "YOSOWILANGUN"
      ]
    },
    {
      "kecamatan": "PANCENG",
      "km": null,
      "desa": [
        "BANYUTENGAH",
        "CAMPUREJO",
        "DALEGAN",
        "DOUDO",
        "KETANEN",
        "PANTENAN",
        "PETUNG",
        "PRUPUH",
        "SERAH",
        "SIWALAN",
        "SUKODONO",
        "SUMURBER",
        "SUROWITI",
        "WOTAN"
      ]
    },
    {
      "kecamatan": "SIDAYU",
      "km": 49,
      "desa": [
        "ASEMPAPAK",
        "BUNDERAN",
        "GEDANGAN",
        "GOLOKAN",
        "KAUMAN",
        "KERTOSONO",
        "LASEM",
        "MOJOASEM",
        "MRIYUNAN",
        "NGAWEN",
        "PENGULU",
        "PURWODADI",
        "RACI KULON",
        "RACI TENGAH",
        "RANDUBOTO",
        "SAMBIPONDOK",
        "SEDAGARAN",
        "SIDOMULYO",
        "SROWO",
        "SUKOREJO",
        "WADENG"
      ]
    },
    {
      "kecamatan": "UJUNGPANGKAH",
      "km": 63,
      "desa": [
        "BANYUURIP",
        "BOLO",
        "CANGAAN",
        "GLATIK",
        "GOSARI",
        "KARANGREJO",
        "KEBONAGUNG",
        "KETAPANGLOR",
        "NGEMBOH",
        "PANGKAHKULON",
        "PANGKAHWETAN",
        "SEKAPUK",
        "TANJANGAWAN"
      ]
    }
  ],
  "MOJOKERTO": [
    {
      "kecamatan": "BANGSAL",
      "km": 51,
      "desa": [
        "BANGSAL",
        "GAYAM",
        "KEDUNGUNENG",
        "KUTOPORONG",
        "MEJOYO",
        "MOJOTAMPING",
        "NGASTEMI",
        "NGROWO",
        "PACING",
        "PEKUWON",
        "PETERONGAN",
        "PULONITI",
        "SALEN",
        "SIDOMULYO",
        "SUMBERTEBU",
        "SUMBERWONO",
        "TINGGARBUNTUT"
      ]
    },
    {
      "kecamatan": "DLANGGU",
      "km": 58,
      "desa": [
        "DLANGGU",
        "JRAMBE",
        "KALEN",
        "KEDUNGGEDE",
        "KEDUNGLENGKONG",
        "MOJOKARANG",
        "NGEMBEH",
        "POHKECIK",
        "PUNGGUL",
        "RANDUGENENGAN",
        "SAMBILAWANG",
        "SEGUNUNG",
        "SUMBERKARANG",
        "SUMBERSONO",
        "TALOK",
        "TUMAPEL"
      ]
    },
    {
      "kecamatan": "GONDANG",
      "km": 65,
      "desa": [
        "BAKALAN",
        "BEGAGANLIMO",
        "BENING",
        "CENTONG",
        "DILEM",
        "GONDANG",
        "GUMENG",
        "JATIDUKU",
        "KALIKATIR",
        "KARANGKUTEN",
        "KEBONTUNGGUL",
        "KEMASANTANI",
        "NGEMBAT",
        "PADI",
        "POHJEJER",
        "PUGERAN",
        "TAWAR",
        "WONOPLOSO"
      ]
    },
    {
      "kecamatan": "JETIS",
      "km": 49,
      "desa": [
        "BANJARSARI",
        "BENDUNG",
        "CANGGU",
        "JETIS",
        "JOLOTUNDO",
        "KUPANG",
        "LAKARDOWO",
        "MLIRIP",
        "MOJOLEBAK",
        "MOJOREJO",
        "NGABAR",
        "PARENGAN",
        "PENOMPO",
        "PERNING",
        "SAWO",
        "SIDOREJO"
      ]
    },
    {
      "kecamatan": "KUTOREJO",
      "km": null,
      "desa": [
        "GEDANGAN",
        "JIYU",
        "KALIGORO",
        "KARANGASEM",
        "KARANGDIYENG",
        "KEPUHARUM",
        "KEPUHPANDAK",
        "KERTOSARI",
        "KUTOREJO",
        "PAYUNGREJO",
        "PESANGGRAHAN",
        "SAMPANGAGUNG",
        "SAWO",
        "SIMBARINGIN",
        "SINGOWANGI",
        "WINDUREJO",
        "WONODADI"
      ]
    },
    {
      "kecamatan": "MOJOSARI",
      "km": null,
      "desa": [
        "AWANG-AWANG",
        "BELAHANTENGAH",
        "JOTANGAN",
        "KAUMAN",
        "KEBONDALEM",
        "KEDUNGGEMPOL",
        "LEMINGGIR",
        "MENANGGAL",
        "MODOPURO",
        "MOJOSARI",
        "MOJOSULUR",
        "NGIMBANGAN",
        "PEKUKUHAN",
        "RANDUBANGO",
        "SARIREJO",
        "SAWAHAN",
        "SEDURI",
        "SUMBERTANGGUL",
        "WONOKUSUMO"
      ]
    },
    {
      "kecamatan": "PACET",
      "km": null,
      "desa": [
        "BENDUNGANJATI",
        "CANDIWATU",
        "CEMBOR",
        "CEMPOKOLIMO",
        "CLAKET",
        "KEMBANGBELOR",
        "KEMIRI",
        "KESIMANTENGAH",
        "KURIPANSARI",
        "MOJOKEMBANG",
        "NOGOSARI",
        "PACET",
        "PADUSAN",
        "PANDANARUM",
        "PETAK",
        "SAJEN",
        "SUMBERKEMBAR",
        "TANJUNGKENONGO",
        "WARUGUNUNG",
        "WIYU"
      ]
    },
    {
      "kecamatan": "PURI",
      "km": null,
      "desa": [
        "BALONGMOJO",
        "BANJARAGUNG",
        "BRAYUNG",
        "GAYAMAN",
        "KEBONAGUNG",
        "KETEMASDUNGUS",
        "KINTELAN",
        "MEDALI",
        "MLATEN",
        "PLOSOSARI",
        "PURI",
        "SUMBERGIRANG",
        "SUMOLAWANG",
        "TAMBAKAGUNG",
        "TAMPUNGREJO",
        "TANGUNAN"
      ]
    },
    {
      "kecamatan": "TRAWAS",
      "km": null,
      "desa": [
        "BELIK",
        "DUYUNG",
        "JATIJEJER",
        "KEDUNGUDI",
        "KESIMAN",
        "KETAPANRAME",
        "PENANGGUNGAN",
        "SELOLIMAN",
        "SELOTAPAK",
        "SUGENG",
        "SUKOSARI",
        "TAMIAJENG",
        "TRAWAS"
      ]
    }
  ],
  "JOMBANG": [
    {
      "kecamatan": "BANDARKEDUNGMULYO",
      "km": 85,
      "desa": [
        "BANDARKEDUNGMULYO",
        "BANJARSARI",
        "BARONGSAWAHAN",
        "BRANGKAL",
        "BRODOT",
        "GONDANGMANIS",
        "KARANGDAGANGAN",
        "KAYEN",
        "MOJOKAMBANG",
        "PUCANGSIMO",
        "TINGGAR"
      ]
    },
    {
      "kecamatan": "DIWEK",
      "km": 80,
      "desa": [
        "BALONGBESUK",
        "BANDUNG",
        "BENDET",
        "BRAMBANG",
        "BULUREJO",
        "CEWENG",
        "CUKIR",
        "DIWEK",
        "GROGOL",
        "JATIPELEM",
        "JATIREJO",
        "KAYANGAN",
        "KEDAWONG",
        "KERAS",
        "KWARON",
        "NGUDIREJO",
        "PANDANWANGI",
        "PUNDONG",
        "PUTON",
        "WATUGALUH"
      ]
    },
    {
      "kecamatan": "JOGOROTO",
      "km": 73,
      "desa": [
        "ALANG-ALANG CARUBAN",
        "JANTI",
        "JARAKKULON",
        "JOGOROTO",
        "MAYANGAN",
        "NGUMPUL",
        "SAMBIREJO",
        "SAWIJI",
        "SUKOSARI",
        "SUMBERMULYO",
        "TAMBAR"
      ]
    },
    {
      "kecamatan": "KABUH",
      "km": 69,
      "desa": [
        "BANJARDOWO",
        "GENENGANJASEM",
        "KABUH",
        "KARANGPAKIS",
        "KAUMAN",
        "KEDUNGJATI",
        "MANDURO",
        "MANGUNAN",
        "MARMOYO",
        "MUNUNGKEREP",
        "PENGAMPON",
        "SUKODADI",
        "SUMBERAJI",
        "SUMBERGONDANG",
        "SUMBERINGIN",
        "TANJUNGWADUNG"
      ]
    },
    {
      "kecamatan": "KUDU",
      "km": 60,
      "desa": [
        "BAKALANRAYUNG",
        "BENDUNGAN",
        "KATEMAS",
        "KEPUHREJO",
        "KUDUBANJAR",
        "MADE",
        "MENTURUS",
        "RANDUWATANG",
        "SIDOKATON",
        "SUMBERTEGUH",
        "TAPEN"
      ]
    },
    {
      "kecamatan": "MOJOAGUNG",
      "km": 62,
      "desa": [
        "BETEK",
        "DUKUHDIMORO",
        "DUKUHMOJO",
        "GAMBIRAN",
        "JANTI",
        "JOHOWINONG",
        "KADEMANGAN",
        "KARANGWINONGAN",
        "KAROBELAH",
        "KAUMAN",
        "KEDUNGLUMPANG",
        "MANCILAN",
        "MIAGAN",
        "MOJOTRISNO",
        "MURUKAN",
        "SEKETI",
        "TANGGALREJO",
        "TEJO"
      ]
    },
    {
      "kecamatan": "NGORO",
      "km": 80,
      "desa": [
        "BADANG",
        "BANYUARANG",
        "GAJAH",
        "GENUKWATU",
        "JOMBOK",
        "KAUMAN",
        "KERTOREJO",
        "KESAMBEN",
        "NGORO",
        "PULOREJO",
        "REJOAGUNG",
        "SIDOWAREK",
        "SUGIHWARAS"
      ]
    },
    {
      "kecamatan": "PERAK",
      "km": 83,
      "desa": [
        "CANGKRINGRANDU",
        "GADINGMANGU",
        "GLAGAHAN",
        "JANTIGANGGONG",
        "KALANGSEMANDING",
        "KEPUHKAJANG",
        "PAGERWOJO",
        "PERAK",
        "PLOSOGENUK",
        "SEMBUNG",
        "SUKOREJO",
        "SUMBERAGUNG",
        "SUMBERAGUNG"
      ]
    },
    {
      "kecamatan": "PLANDAAN",
      "km": 75,
      "desa": [
        "BANGSRI",
        "DARUREJO",
        "GEBANGBUNDER",
        "JATIMLEREK",
        "JIPORAPAH",
        "KAMPUNGBARU",
        "KARANGMOJO",
        "KLITIH",
        "PLABUHAN",
        "PLANDAAN",
        "PURISEMANDING",
        "SUMBERJO",
        "TONDOWULAN"
      ]
    },
    {
      "kecamatan": "SUMOBITO",
      "km": 62,
      "desa": [
        "BADAS",
        "BAKALAN",
        "BRUDU",
        "BUDUGSIDOREJO",
        "CURAHMALANG",
        "GEDANGAN",
        "JOGOLOYO",
        "KEDUNG PAPAR",
        "KENDALSARI",
        "MADIOPURO",
        "MENTORO",
        "MLARAS",
        "NGLELE",
        "PALREJO",
        "PLEMAHAN",
        "PLOSOKEREP",
        "SEBANI",
        "SEGODOREJO",
        "SUMOBITO",
        "TALUNKIDUL",
        "TRAWASAN"
      ]
    },
    {
      "kecamatan": "WONOSALAM",
      "km": null,
      "desa": [
        "CARANGWULUNG",
        "GALENGDOWO",
        "JARAK",
        "PANGLUNGAN",
        "SAMBIREJO",
        "SUMBERJO",
        "WONOKERTO",
        "WONOMERTO",
        "WONOSALAM"
      ]
    }
  ],
  "KEDIRI": [
    {
      "kecamatan": "BADAS",
      "km": 106,
      "desa": [
        "BADAS",
        "BLARU",
        "BRINGIN",
        "CANGGU",
        "KRECEK",
        "LAMONG",
        "SEKOTO",
        "TUNGLUR"
      ]
    },
    {
      "kecamatan": "GAMPENGREJO",
      "km": 106,
      "desa": [
        "GAMPENG",
        "JONGBIRU",
        "KALIBELO",
        "KEPUHREJO",
        "NGEBRAK",
        "PLOSOREJO",
        "PUTIH",
        "SAMBIREJO",
        "SAMBIRESIK",
        "TURUS",
        "WANENGPATEN"
      ]
    },
    {
      "kecamatan": "GURAH",
      "km": 112,
      "desa": [
        "ADAN-ADAN",
        "BANGKOK",
        "BANYUANYAR",
        "BESUK",
        "BLIMBING",
        "BOGEM",
        "GABRU",
        "GAYAM",
        "GEMPOLAN",
        "GURAH",
        "KERKEP",
        "KRANGGAN",
        "NGASEM",
        "NGLUMBANG",
        "SUKOREJO",
        "SUMBERCANGKRING",
        "TAMBAKREJO",
        "TIRU KIDUL",
        "TIRU LOR",
        "TURUS",
        "WONOJOYO"
      ]
    },
    {
      "kecamatan": "KANDAT",
      "km": 127,
      "desa": [
        "BLABAK",
        "CENDONO",
        "KANDAT",
        "KARANGREJO",
        "NGLETIH",
        "NGRECO",
        "PULE",
        "PURWOREJO",
        "RINGINSARI",
        "SELOSARI",
        "SUMBEREJO",
        "TEGALAN"
      ]
    },
    {
      "kecamatan": "KEPUNG",
      "km": 97,
      "desa": [
        "BESOWO",
        "BRUMBUNG",
        "DAMARWULAN",
        "KAMPUNGBARU",
        "KEBONREJO",
        "KELING",
        "KENCONG",
        "KEPUNG",
        "KRENCENG",
        "SIMAN"
      ]
    },
    {
      "kecamatan": "KUNJANG",
      "km": 95,
      "desa": [
        "BALONGJERUK",
        "DUNGUS",
        "JUWET",
        "KAPAS",
        "KAPI",
        "KLEPEK",
        "KUNJANG",
        "KUWIK",
        "PAKIS",
        "PARELOR",
        "TENGGER LOR",
        "WONOREJO"
      ]
    },
    {
      "kecamatan": "NGADILUWIH",
      "km": 122,
      "desa": [
        "BADAL",
        "BADAL PANDEAN",
        "BANGGLE",
        "BANJAREJO",
        "BEDUG",
        "BRANGGAHAN",
        "DUKUH",
        "MANGUNREJO",
        "NGADILUWIH",
        "PURWOKERTO",
        "REMBANG",
        "REMBANGKEPUH",
        "SEKETI",
        "SLUMBUNG",
        "TALES",
        "WONOREJO"
      ]
    },
    {
      "kecamatan": "NGASEM",
      "km": 109,
      "desa": [
        "DOKO",
        "GOGORANTE",
        "KARANGREJO",
        "KWADUNGAN",
        "NAMBAAN",
        "NGASEM",
        "PARON",
        "SUKOREJO",
        "SUMBEREJO",
        "TOYORESMI",
        "TUGUREJO",
        "WONOCATUR"
      ]
    },
    {
      "kecamatan": "PAPAR",
      "km": 96,
      "desa": [
        "DAWUHAN KIDUL",
        "JAMBANGAN",
        "JANTI",
        "KEDUNGMALANG",
        "KEPUH",
        "KWARON",
        "MADURETNO",
        "MINGGIRAN",
        "NGAMPEL",
        "PAPAR",
        "PEHKULON",
        "PEHWETAN",
        "PUHJAJAR",
        "PURWOTENGAH",
        "SRIKATON",
        "SUKOMORO",
        "TANON"
      ]
    },
    {
      "kecamatan": "PLEMAHAN",
      "km": 98,
      "desa": [
        "BANJAREJO",
        "BOGOKIDUL",
        "KAYEN LOR",
        "LANGENHARJO",
        "MEJONO",
        "MOJOAYU",
        "MOJOKEREP",
        "NGINO",
        "PAYAMAN",
        "PLEMAHAN",
        "PUHJARAK",
        "RINGINPITU",
        "SEBET",
        "SIDOWAREK",
        "SUKOHARJO",
        "TEGOWANGI",
        "WONOKERTO"
      ]
    },
    {
      "kecamatan": "PUNCU",
      "km": 99,
      "desa": [
        "ASMOROBANGUN",
        "GADUNGAN",
        "MANGGIS",
        "PUNCU",
        "SATAK",
        "SIDOMULYO",
        "WATUGEDE",
        "WONOREJO"
      ]
    },
    {
      "kecamatan": "RINGINREJO",
      "km": 134,
      "desa": [
        "BATUAJI",
        "DAWUNG",
        "DEYENG",
        "JEMEKAN",
        "NAMBAKAN",
        "PURWODADI",
        "RINGINREJO",
        "SAMBI",
        "SELODONO",
        "SRIKATON",
        "SUSUHBANGO"
      ]
    },
    {
      "kecamatan": "TAROKAN",
      "km": 119,
      "desa": [
        "BLIMBING",
        "BULUSARI",
        "CENGKOK",
        "JATI",
        "KALIBOTO",
        "KALIRONG",
        "KEDUNGSARI",
        "KEREP",
        "SUMBERDUREN",
        "TAROKAN"
      ]
    }
  ],
  "LAMONGAN": [
    {
      "kecamatan": "BABAT",
      "km": 79,
      "desa": [
        "BABAT",
        "BANARAN",
        "BEDAHAN",
        "BULUMARGI",
        "DATINAWONG",
        "GEMBONG",
        "GENDONGKULON",
        "KARANGKEMBANG",
        "KEBALANDONO",
        "KEBALANPELANG",
        "KEBONAGUNG",
        "KEYONGAN",
        "KURIPAN",
        "MOROPELANG",
        "PATIHAN",
        "PLAOSAN",
        "PUCAKWANGI",
        "SAMBANGAN",
        "SOGO",
        "SUMURGENUK",
        "TREPAN",
        "TRITUNGGAL",
        "TRUNI"
      ]
    },
    {
      "kecamatan": "BRONDONG",
      "km": 89,
      "desa": [
        "BRENGKOK",
        "BRONDONG",
        "LABUHAN",
        "LEMBOR",
        "LOHGUNG",
        "SEDAYULAWAS",
        "SENDANGHARJO",
        "SIDOMUKTI",
        "SUMBERAGUNG",
        "TLOGORETNO"
      ]
    },
    {
      "kecamatan": "GLAGAH",
      "km": 46,
      "desa": [
        "BANGKOK",
        "BAPUHBANDUNG",
        "BAPUHBARU",
        "BEGAN",
        "DUDUKLOR",
        "DUKUHTUNGGAL",
        "GEMPOLPENDOWO",
        "GLAGAH",
        "JATIRENGGO",
        "KARANGAGUNG",
        "KARANGTURI",
        "KENTONG",
        "KONANG",
        "MARGOANYAR",
        "MEDANG",
        "MELUNTUR",
        "MELUWUR",
        "MENDOGO",
        "MENGANTI",
        "MOROCALAN",
        "PANGGANG",
        "PASI",
        "RAYUNGGUMUK",
        "SOKO",
        "SUDANGAN",
        "TANGGUNGPRIGEL",
        "WANGEN",
        "WEDORO",
        "WONOREJO"
      ]
    },
    {
      "kecamatan": "KARANGBINANGUN",
      "km": 61,
      "desa": [
        "BANJAREJO",
        "BANYUURIP",
        "BARANGGAYAM",
        "BLAWI",
        "BOGOBABADAN",
        "GAWEREJO",
        "KARANGANOM",
        "KARANGBINANGUN",
        "KETAPANGTELU",
        "KURO",
        "MAYONG",
        "PALANGAN",
        "PENDOWOLIMO",
        "PRIYOSO",
        "PUTATBANGAH",
        "SAMBOPINGGIR",
        "SOMOWINANGUN",
        "SUKOREJO",
        "WARUK",
        "WATANGPANJANG",
        "WINDU"
      ]
    },
    {
      "kecamatan": "KEDUNGPRING",
      "km": 83,
      "desa": [
        "BANJAREJO",
        "BLAWIREJO",
        "DRADAHBLUMBANG",
        "GUNUNGREJO",
        "JATIDROJOG",
        "KALEN",
        "KANDANGREJO",
        "KARANGCANGKRING",
        "KEDUNGPRING",
        "KRADENANREJO",
        "MAINDU",
        "MAJENANG",
        "MEKANDEREJO",
        "MLATI",
        "MOJODADI",
        "NGLEBUR",
        "SIDOBANGUN",
        "SIDOMLANGEAN",
        "SUKOMALO",
        "SUMENGKO",
        "TENGGEREJO",
        "TLANAK",
        "WARUNGRING"
      ]
    },
    {
      "kecamatan": "LAMONGAN",
      "km": 56,
      "desa": [
        "BANJARMENDALAN",
        "JETIS",
        "KARANGLANGIT",
        "KEBET",
        "KRAMAT",
        "MADE",
        "PANGKATREJO",
        "PLOSOWAHYU",
        "RANCANGKENCONO",
        "SENDANGREJO",
        "SIDOHARJO",
        "SIDOKUMPUL",
        "SIDOMUKTI",
        "SUKOMULYO",
        "SUKOREJO",
        "SUMBERJO",
        "TANJUNG",
        "TLOGOANYAR",
        "TUMENGGUNGAN",
        "WAJIK"
      ]
    },
    {
      "kecamatan": "MADURAN",
      "km": 81,
      "desa": [
        "BLUMBANG",
        "BRUMBUN",
        "DURIWETAN",
        "GEDANGAN",
        "GUMANTUK",
        "JANGKUNGSOMO",
        "KANUGRAHAN",
        "KLAGENSRAMPAT",
        "MADURAN",
        "NGAYUNG",
        "PANGEAN",
        "PANGKATREJO",
        "PARENGAN",
        "PRINGGOBOYO",
        "SIWURAN",
        "TAJI",
        "TURI"
      ]
    },
    {
      "kecamatan": "MODO",
      "km": 96,
      "desa": [
        "JATIPAYAK",
        "JEGREG",
        "KACANGAN",
        "KEDUNGLEREP",
        "KEDUNGPENGARON",
        "KEDUNGREJO",
        "KEDUNGWARAS",
        "MEDALEM",
        "MOJOREJO",
        "NGUWOK",
        "PULE",
        "SAMBANGREJO",
        "SAMBUNGREJO",
        "SIDODOWO",
        "SIDOMULYO",
        "SUMBERAGUNG",
        "YUNGYANG"
      ]
    },
    {
      "kecamatan": "PACIRAN",
      "km": 78,
      "desa": [
        "BANJARWATI",
        "BLIMBING",
        "DRAJAT",
        "KANDANGSEMANGKON",
        "KEMANTREN",
        "KRANJI",
        "PACIRAN",
        "PALOH",
        "SENDANGAGUNG",
        "SENDANGDUWUR",
        "SIDOKELAR",
        "SIDOKUMPUL",
        "SUMURGAYAM",
        "TLOGOSADANG",
        "TUNGGUL",
        "WARULOR",
        "WERU"
      ]
    },
    {
      "kecamatan": "SAMBENG",
      "km": 73,
      "desa": [
        "ARDIREJO",
        "BARUREJO",
        "CANDISARI",
        "GARUNG",
        "GEMPOLMANIS",
        "JATIPANDAK",
        "KEDUNGBANJAR",
        "KEDUNGWANGI",
        "KRETERANGGON",
        "NOGOJATISARI",
        "PAMOTAN",
        "PASARLEGI",
        "PATAAN",
        "SEKIDANG",
        "SELOREJO",
        "SEMAMPIREJO",
        "SIDOKUMPUL",
        "SUMBERSARI",
        "TENGGIRING",
        "WATESWINANGUN",
        "WONOREJO",
        "WUDI"
      ]
    },
    {
      "kecamatan": "SEKARAN",
      "km": 75,
      "desa": [
        "BESUR",
        "BUGEL",
        "BULUTENGGER",
        "JUGO",
        "KARANG",
        "KEBALANKULON",
        "KEMBANGAN",
        "KENDAL",
        "KETING",
        "KUDIKAN",
        "LATEK",
        "MANYAR",
        "MIRU",
        "MORO",
        "NGARUM",
        "PORODESO",
        "SEKARAN",
        "SIMAN",
        "SUNGEGENENG",
        "TITIK",
        "TROSONO"
      ]
    },
    {
      "kecamatan": "SUGIO",
      "km": 77,
      "desa": [
        "BAKALREJO",
        "BEDINGIN",
        "DALIWANGUN",
        "DEKETAGUNG",
        "GERMAN",
        "GONDANGLOR",
        "JUBELKIDUL",
        "JUBELLOR",
        "KALIPANG",
        "KALITENGAH",
        "KARANGSAMBIGALIH",
        "KEDUNGBANJAR",
        "KEDUNGDADI",
        "LAWANGANAGUNG",
        "LEBAKADI",
        "PANGKATREJO",
        "SEKARBAGUS",
        "SIDOBOGEM",
        "SIDOREJO",
        "SUGIO",
        "SUPENUH"
      ]
    },
    {
      "kecamatan": "SUKORAME",
      "km": 85,
      "desa": [
        "BANGGLE",
        "KEDUNGKUMPUL",
        "KEDUNGREJO",
        "MRAGEL",
        "PENDOWOKUMPUL",
        "SEMBUNG",
        "SEWOR",
        "SUKORAME",
        "WEDORO"
      ]
    },
    {
      "kecamatan": "TURI",
      "km": 63,
      "desa": [
        "BADURAME",
        "BALUN",
        "BAMBANG",
        "GEDUNGBOYOUNTUNG",
        "GEGER",
        "KARANGWEDORO",
        "KEBEN",
        "KEMLAGIGEDE",
        "KEMLAGILOR",
        "KEPUDIBENER",
        "NGUJUNGREJO",
        "POMAHANJANGGAN",
        "PUTATKUMPUL",
        "SUKOANYAR",
        "SUKOREJO",
        "TAMBAKPLOSO",
        "TAWANGREJO",
        "TURI",
        "WANGUNREJO"
      ]
    }
  ],
  "NGANJUK": [
    {
      "kecamatan": "BAGOR",
      "km": null,
      "desa": [
        "BAGOR KULON",
        "BALONGREJO",
        "BANARAN KULON",
        "BANARAN WETAN",
        "BUDURAN",
        "GANDU",
        "GEMENGGENG",
        "GIRIREJO",
        "GUYANGAN",
        "KARANG TENGAH",
        "KEDONDONG",
        "KENDALREJO",
        "KEREPKIDUL",
        "KUTOREJO",
        "NGUMPUL",
        "PARON",
        "PESUDUKUH",
        "PETAK",
        "SEKARPUTIH",
        "SELOREJO",
        "SUGIHWARAS"
      ]
    },
    {
      "kecamatan": "BERBEK",
      "km": null,
      "desa": [
        "BALONGREJO",
        "BENDUNGREJO",
        "BERBEK",
        "BULU",
        "CEPOKO",
        "GROJOGAN",
        "KACANGAN",
        "MAGUAN",
        "MLILIR",
        "NGRAWAN",
        "PATRANREJO",
        "SALAMROJO",
        "SEMARE",
        "SENDANGBUMEN",
        "SENGKUT",
        "SONOPATIK",
        "SUMBERURIP",
        "SUMBERWINDU",
        "TIRIPAN"
      ]
    },
    {
      "kecamatan": "JATIKALEN",
      "km": null,
      "desa": [
        "BEGENDENG",
        "DAWUHAN",
        "DLURUREJO",
        "GONDANG WETAN",
        "JATIKALEN",
        "LUMPANGKUWIK",
        "MUNUNG",
        "NGASEM",
        "PERNING",
        "PULE",
        "PULOWETAN"
      ]
    },
    {
      "kecamatan": "LENGKONG",
      "km": null,
      "desa": [
        "BALONGASEM",
        "BANGLE",
        "BANJARDOWO",
        "JATIPUNGGUR",
        "JEGREG",
        "KEDUNGMLATEN",
        "KETANDAN",
        "LENGKONG",
        "NGEPUNG",
        "NGRINGIN",
        "PINGGIR",
        "PRAYUNGAN",
        "SAWAHAN",
        "SUMBERKEPUH",
        "SUMBERMIRI",
        "SUMBERSONO"
      ]
    },
    {
      "kecamatan": "NGANJUK",
      "km": null,
      "desa": [
        "BALONGPACUL",
        "BEGADUNG",
        "BOGO",
        "CANGKRIMAN",
        "GANUNG KIDUL",
        "JATIREJO",
        "KARTOHARJO",
        "KAUMAN",
        "KEDUNGDOWO",
        "KRAMAT",
        "MANGUNDIKARAN",
        "PAYAMAN",
        "PLOSO",
        "RINGINANOM",
        "WERUNGOTOK"
      ]
    },
    {
      "kecamatan": "NGLUYU",
      "km": null,
      "desa": [
        "BAJANG",
        "GAMPENG",
        "LENGKONG LOR",
        "NGLUYU",
        "SUGIHWARAS",
        "TEMPURAN"
      ]
    },
    {
      "kecamatan": "PACE",
      "km": null,
      "desa": [
        "BABADAN",
        "BANARAN",
        "BATEMBAT",
        "BODOR",
        "CERME",
        "GEMENGGENG",
        "GONDANG",
        "JAMPES",
        "JATIGREGES",
        "JETIS",
        "JOHO",
        "KECUBUNG",
        "KEPANJEN",
        "MLANDANGAN",
        "PACE WETAN",
        "PACEKULON",
        "PLOSOHARJO",
        "SANAN"
      ]
    },
    {
      "kecamatan": "PRAMBON",
      "km": null,
      "desa": [
        "BALETURI",
        "BANDUNG",
        "GONDANGLEGI",
        "KURUNGREJO",
        "MOJOAGUNG",
        "NGLAWAK",
        "ROWOHARJO",
        "SANGGRAHAN",
        "SINGKALANYAR",
        "SONO AGENG",
        "SUGIHWARAS",
        "TANJUNGTANI",
        "TEGARON",
        "WATUDANDANG"
      ]
    },
    {
      "kecamatan": "SAWAHAN",
      "km": null,
      "desa": [
        "BARENG",
        "BENDOLO",
        "DUREN",
        "KEBONAGUNG",
        "MARGOPATUT",
        "NGLIMAN",
        "SAWAHAN",
        "SIDOREJO",
        "SIWALAN"
      ]
    },
    {
      "kecamatan": "TANJUNGANOM",
      "km": null,
      "desa": [
        "BANJARANYAR",
        "DEMANGAN",
        "GETAS",
        "JOGOMERTO",
        "KAMPUNGBARU",
        "KEDUNGOMBO",
        "KEDUNGREJO",
        "MALANGSARI",
        "NGADIREJO",
        "SAMBIREJO",
        "SIDOHARJO",
        "SONOBEKEL",
        "SUMBERKEPUH",
        "TANJUNGANOM",
        "WARUJAYENG",
        "WATES"
      ]
    }
  ],
  "MADIUN": [
    {
      "kecamatan": "BALEREJO",
      "km": null,
      "desa": [
        "BABADAN LOR",
        "BALEREJO",
        "BANARAN",
        "BULAKREJO",
        "GADING",
        "GARON",
        "GLONGGONG",
        "JERUKGULUNG",
        "KEBONAGUNG",
        "KEDUNGJATI",
        "KEDUNGREJO",
        "KUWU",
        "PACINAN",
        "SIMO",
        "SOGO",
        "SUMBERBENING",
        "TAPELAN",
        "WARUREJO"
      ]
    },
    {
      "kecamatan": "DOLOPO",
      "km": null,
      "desa": [
        "BADER",
        "BANGUNSARI",
        "BLIMBING",
        "CANDIMULYO",
        "DOHO",
        "DOLOPO",
        "GLONGGONG",
        "KETAWANG",
        "KRADINAN",
        "LEMBAH",
        "MLILIR",
        "SULUK"
      ]
    },
    {
      "kecamatan": "GEMARANG",
      "km": null,
      "desa": [
        "BATOK",
        "DURENAN",
        "GEMARANG",
        "NAMPU",
        "SEBAYI",
        "TAWANGREJO",
        "WINONG"
      ]
    },
    {
      "kecamatan": "KARE",
      "km": null,
      "desa": [
        "BODAG",
        "BOLO",
        "CERMO",
        "KARE",
        "KEPEL",
        "KUWIRAN",
        "MORANG",
        "RANDUALAS"
      ]
    },
    {
      "kecamatan": "MADIUN",
      "km": null,
      "desa": [
        "BAGI",
        "BANJARSARI",
        "BETEK",
        "DEMPELAN",
        "DIMONG",
        "GUNUNGSARI",
        "NGLAMES",
        "SENDANGREJO",
        "SIRAPAN",
        "SUMBEREJO",
        "TANJUNGREJO",
        "TIRON",
        "TULUNGREJO"
      ]
    },
    {
      "kecamatan": "PILANGKENCENG",
      "km": null,
      "desa": [
        "BULU",
        "DAWUHAN",
        "DUREN",
        "GANDUL",
        "KEDUNGBANTENG",
        "KEDUNGMARON",
        "KEDUNGREJO",
        "KENONGOREJO",
        "KREBET",
        "LUWORO",
        "MUNENG",
        "NGALE",
        "NGENGOR",
        "PILANGKENCENG",
        "PULEREJO",
        "PURWOREJO",
        "SUMBERGANDU",
        "WONOAYU"
      ]
    },
    {
      "kecamatan": "SAWAHAN",
      "km": null,
      "desa": [
        "BAKUR",
        "CABEAN",
        "GOLAN",
        "KAJANG",
        "KANUNG",
        "KLUMPIT",
        "KROKEH",
        "LEBAKAYU",
        "PUCANGREJO",
        "PULE",
        "REJOSARI",
        "SAWAHAN",
        "SIDOMULYO"
      ]
    },
    {
      "kecamatan": "WUNGU",
      "km": null,
      "desa": [
        "BANTENGAN",
        "BRUMBUN",
        "KARANGREJO",
        "KRESEK",
        "MOJOPURNO",
        "MOJORAYUNG",
        "MUNGGUT",
        "NGLAMBANGAN",
        "NGLANDUK",
        "PILANGREJO",
        "SIDOREJO",
        "SOBRAH",
        "TEMPURSARI",
        "WUNGU"
      ]
    }
  ],
  "NGAWI": [
    {
      "kecamatan": "BRINGIN",
      "km": null,
      "desa": [
        "BRINGIN",
        "DAMPIT",
        "DERO",
        "GANDONG",
        "KENONGOREJO",
        "KROMPOL",
        "LEGOWETAN",
        "MOJO",
        "SUMBERBENING",
        "SURUH"
      ]
    },
    {
      "kecamatan": "GERIH",
      "km": null,
      "desa": [
        "GERIH",
        "GUYUNG",
        "KERASKULON",
        "RANDUSONGO",
        "WIDODAREN"
      ]
    },
    {
      "kecamatan": "KARANGANYAR",
      "km": null,
      "desa": [
        "BANGUNREJO",
        "GEMBOL",
        "KARANGANYAR",
        "MENGGER",
        "PANDEAN",
        "SEKARJATI",
        "SRIWEDARI"
      ]
    },
    {
      "kecamatan": "KASREMAN",
      "km": null,
      "desa": [
        "CANGAKAN",
        "GUNUNGSARI",
        "JATIREJO",
        "KARANGMALANG",
        "KASREMAN",
        "KYONTEN",
        "LEGOKULON",
        "TAWUN"
      ]
    },
    {
      "kecamatan": "KENDAL",
      "km": null,
      "desa": [
        "DADAPAN",
        "GAYAM",
        "KARANGGUPITO",
        "KARANGREJO",
        "KENDAL",
        "MAJASEM",
        "PATALAN",
        "PLOSO",
        "SIDOREJO",
        "SIMO"
      ]
    },
    {
      "kecamatan": "MANTINGAN",
      "km": null,
      "desa": [
        "JATIMULYO",
        "KEDUNGHARJO",
        "MANTINGAN",
        "PAKAH",
        "PENGKOL",
        "SAMBIREJO",
        "TAMBAKBOYO"
      ]
    },
    {
      "kecamatan": "NGRAMBE",
      "km": null,
      "desa": [
        "BABADAN",
        "CEPOKO",
        "GIRIHARJO",
        "HARGOMULYO",
        "KRANDEGAN",
        "MANISHARJO",
        "MENDIRO",
        "NGRAMBE",
        "PUCANGAN",
        "SAMBIREJO",
        "SETONO",
        "SIDOMULYO",
        "TAWANGREJO",
        "WAKAH"
      ]
    },
    {
      "kecamatan": "PANGKUR",
      "km": null,
      "desa": [
        "BABADAN",
        "GANDRI",
        "NGOMPRO",
        "PANGKUR",
        "PARAS",
        "PLESET",
        "POHKONYAL",
        "SUMBER",
        "WARUTENGAH"
      ]
    },
    {
      "kecamatan": "PITU",
      "km": null,
      "desa": [
        "BANGUNREJO LOR",
        "BANJARBANGGI",
        "CANTEL",
        "DUMPLENGAN",
        "KALANG",
        "KARANGGENENG",
        "NGANCAR",
        "PAPUNGAN",
        "PITU",
        "SELOPURO"
      ]
    },
    {
      "kecamatan": "WIDODAREN",
      "km": null,
      "desa": [
        "BANYUBIRU",
        "GENDINGAN",
        "KARANGBANYU",
        "KAUMAN",
        "KAYUTREJO",
        "KEDUNGGUDEL",
        "SEKARALAS",
        "SEKARPUTIH",
        "SIDOLAJU",
        "SIDOMAKMUR",
        "WALIKUKUN",
        "WIDODAREN"
      ]
    }
  ],
  "TUBAN": [
    {
      "kecamatan": "BANCAR",
      "km": null,
      "desa": [
        "BANCAR",
        "BANJARJO",
        "BOGOREJO",
        "BONCONG",
        "BULUJOWO",
        "BULUMEDURO",
        "CINGKLUNG",
        "JATISARI",
        "KARANGREJO",
        "KAYEN",
        "LATSARI",
        "MARGOSUKO",
        "NGAMPELREJO",
        "NGUJURAN",
        "PUGOH",
        "SEMBUNGIN",
        "SIDING",
        "SIDOMULYO",
        "SUKOHARJO",
        "SUKOLILO",
        "SUMBERAN",
        "TENGGERKULON",
        "TERGAMBANG",
        "TLOGOAGUNG"
      ]
    },
    {
      "kecamatan": "GRABAGAN",
      "km": null,
      "desa": [
        "BANYUBANG",
        "DAHOR",
        "DERMAWUHARJO",
        "GESIKAN",
        "GRABAGAN",
        "MENYUNYUR",
        "NGANDONG",
        "NGARUM",
        "NGREJENG",
        "PAKIS",
        "WALERAN"
      ]
    },
    {
      "kecamatan": "JENU",
      "km": null,
      "desa": [
        "BEJI",
        "JENGGOLO",
        "JENU",
        "KALIUNTU",
        "KARANGASEM",
        "MENTOSO",
        "PURWOREJO",
        "RAWASAN",
        "REMEN",
        "SEKARDADI",
        "SOCOREJO",
        "SUGIHWARAS",
        "SUMURGENENG",
        "SUWALAN",
        "TASIKHARJO",
        "TEMAJI",
        "WADUNG"
      ]
    },
    {
      "kecamatan": "KEREK",
      "km": null,
      "desa": [
        "GAJI",
        "GEMULUNG",
        "HARGORETNO",
        "JAROREJO",
        "KARANGLO",
        "KASIMAN",
        "KEDUNGREJO",
        "MARGOMULYO",
        "MARGOREJO",
        "MLIWANG",
        "PADASAN",
        "SIDONGANTI",
        "SUMBERARUM",
        "TEMAYANG",
        "TENGGERWETAN",
        "TRANTANG",
        "WOLUTENGAH"
      ]
    },
    {
      "kecamatan": "MONTONG",
      "km": null,
      "desa": [
        "BRINGIN",
        "GUWOTERUS",
        "JETAK",
        "MAINDU",
        "MANJUNG",
        "MONTONGSEKAR",
        "NGULUHAN",
        "PAKEL",
        "PUCANGAN",
        "SUMURGUNG",
        "TALANGKEMBAR",
        "TALUN",
        "TANGGULANGIN"
      ]
    },
    {
      "kecamatan": "PARENGAN",
      "km": null,
      "desa": [
        "BRANGKAL",
        "CENGKONG",
        "DAGANGAN",
        "KEMLATEN",
        "KUMPULREJO",
        "MARGOREJO",
        "MERGOASRI",
        "MOJOMALANG",
        "NGAWUN",
        "PACING",
        "PARANGBATU",
        "SELOGABUS",
        "SEMBUNG",
        "SENDANGREJO",
        "SUCIHARJO",
        "SUGIHWARAS",
        "SUKOREJO",
        "WUKIRHARJO"
      ]
    },
    {
      "kecamatan": "RENGEL",
      "km": null,
      "desa": [
        "BANJARAGUNG",
        "BANJARARUM",
        "BULUREJO",
        "CAMPUREJO",
        "KANOREJO",
        "KARANGTINOTO",
        "KEBONAGUNG",
        "MAIBIT",
        "NGADIREJO",
        "PEKUWON",
        "PRAMBONWETAN",
        "PUNGGULREJO",
        "RENGEL",
        "SAWAHAN",
        "SUMBEREJO",
        "TAMBAKREJO"
      ]
    },
    {
      "kecamatan": "SENORI",
      "km": null,
      "desa": [
        "BANYUURIP",
        "JATISARI",
        "KALIGEDE",
        "KATERBAN",
        "LERAN",
        "MEDALEM",
        "RAYUNG",
        "SENDANG",
        "SIDOHARJO",
        "WANGLUKULON",
        "WANGLUWETAN",
        "WONOSARI"
      ]
    },
    {
      "kecamatan": "SOKO",
      "km": null,
      "desa": [
        "BANGUNREJO",
        "CEKALANG",
        "GLAGAHSARI",
        "GUNUNGANYAR",
        "JATI",
        "JEGULO",
        "KENDALREJO",
        "KENONGOSARI",
        "KLUMPIT",
        "MENILO",
        "MENTORO",
        "MOJOAGUNG",
        "NGURUAN",
        "PANDANAGUNG",
        "PANDANWANGI",
        "PRAMBONTERGAYANG",
        "RAHAYU",
        "SANDINGROWO",
        "SIMO",
        "SOKOSARI",
        "SUMURCINDE",
        "TLUWE",
        "WADUNG"
      ]
    },
    {
      "kecamatan": "TUBAN",
      "km": null,
      "desa": [
        "BATURETNO",
        "DOROMUKTI",
        "KARANGSARI",
        "KEBONSARI",
        "KEMBANGBILO",
        "KINGKING",
        "KUTOREJO",
        "LATSARI",
        "MONDOKAN",
        "PERBON",
        "RONGGOMULYO",
        "SENDANGHARJO",
        "SIDOMULYO",
        "SIDOREJO",
        "SUGIHARJO",
        "SUKOLILO",
        "SUMURGUNG"
      ]
    }
  ],
  "BOJONEGORO": [
    {
      "kecamatan": "BALEN",
      "km": 109,
      "desa": [
        "BALENREJO",
        "BULAKLO",
        "BULU",
        "KABUNAN",
        "KEDUNGBENDO",
        "KEDUNGDOWO",
        "KEMAMANG",
        "KENEP",
        "LENGKONG",
        "MARGOMULYO",
        "MAYANGKAWIS",
        "MULYOAGUNG",
        "MULYOREJO",
        "NGADILUHUR",
        "PENGANTEN",
        "PILANGGEDE",
        "POHBOGO",
        "PRAMBATAN",
        "SARIREJO",
        "SEKARAN",
        "SIDOBANDUNG",
        "SOBONTORO",
        "SUWALOH"
      ]
    },
    {
      "kecamatan": "BOJONEGORO",
      "km": 119,
      "desa": [
        "BANJARREJO",
        "CAMPUREJO",
        "JETAK",
        "KADIPATEN",
        "KALIREJO",
        "KARANG PACAR",
        "KAUMAN",
        "KEPATIHAN",
        "KLANGON",
        "LEDOK KULON",
        "LEDOK WETAN",
        "MOJOKAMPUNG",
        "MULYOAGUNG",
        "NGROWO",
        "PACUL",
        "SEMANDING",
        "SUKOREJO",
        "SUMBANG"
      ]
    },
    {
      "kecamatan": "DANDER",
      "km": 133,
      "desa": [
        "DANDER",
        "GROWOK",
        "JATIBLIMBING",
        "KARANGSONO",
        "KUNCI",
        "MOJORANU",
        "NGABLAK",
        "NGRASEH",
        "NGULANAN",
        "NGUMPAKDALEM",
        "NGUNUT",
        "SENDANGREJO",
        "SOMODIKARAN",
        "SUMBERAGUNG",
        "SUMBERARUM",
        "SUMBERTLASEH"
      ]
    },
    {
      "kecamatan": "GONDANG",
      "km": 137,
      "desa": [
        "GONDANG",
        "JARI",
        "KRONDONAN",
        "PAJENG",
        "PRAGELAN",
        "SAMBONGREJO",
        "SENGANTEN"
      ]
    },
    {
      "kecamatan": "KANOR",
      "km": 96,
      "desa": [
        "BAKUNG",
        "BUNGUR",
        "CANGAAN",
        "CARUBAN",
        "GEDONGARUM",
        "KABALAN",
        "KANOR",
        "KEDUNGPRIMPEN",
        "NGLARANGAN",
        "PALEMBON",
        "PESEN",
        "PILANG",
        "PIYAK",
        "PRIGI",
        "SAMBERAN",
        "SARANGAN",
        "SEDENG",
        "SEMAMBUNG",
        "SIMBATAN",
        "SIMOREJO",
        "SROYO",
        "SUMBERWANGI",
        "TAMBAHREJO",
        "TEJO",
        "TEMU"
      ]
    },
    {
      "kecamatan": "KASIMAN",
      "km": 220,
      "desa": [
        "BASAH",
        "BATOKAN",
        "BETET",
        "KASIMAN",
        "NGAGLIK",
        "SAMBENG",
        "SEKARAN",
        "SIDOMUKTI",
        "TAMBAKMERAK",
        "TEMBELING"
      ]
    },
    {
      "kecamatan": "KEDUNGADEM",
      "km": 95,
      "desa": [
        "BABAD",
        "BALONGCABE",
        "DAYUKIDUL",
        "DROKILO",
        "DUWEL",
        "GEGER",
        "JAMBEREJO",
        "KEDUNGADEM",
        "KEDUNGREJO",
        "KENDUNG",
        "KEPOHKIDUL",
        "KESONGO",
        "MEGALE",
        "MLIDEG",
        "MOJOREJO",
        "NGRANDU",
        "PANJANG",
        "PEJOK",
        "SIDOMULYO",
        "SIDOREJO",
        "TLOGOAGUNG",
        "TONDOMULO",
        "TUMBRASANOM"
      ]
    },
    {
      "kecamatan": "MALO",
      "km": 142,
      "desa": [
        "BANARAN",
        "DUKOHLOR",
        "KACANGAN",
        "KEDUNGREJO",
        "KEMIRI",
        "KETILENG",
        "KLITEH",
        "MALO",
        "NGUJUNG",
        "PETAK",
        "RENDENG",
        "SEMLARAN",
        "SUDAH",
        "SUKOREJO",
        "SUMBEREJO",
        "TAMBAKROMO",
        "TANGGIR",
        "TINAWUN",
        "TREMBES",
        "TULUNGAGUNG"
      ]
    },
    {
      "kecamatan": "NGAMBON",
      "km": 172,
      "desa": [
        "BONDOL",
        "KARANGMANGU",
        "NGAMBON",
        "NGLAMPING",
        "SENGON"
      ]
    },
    {
      "kecamatan": "NGRAHO",
      "km": 186,
      "desa": [
        "BANCER",
        "BLIMBINGGEDE",
        "JUMOK",
        "KALIREJO",
        "KLEMPUN",
        "LUWIHAJI",
        "MOJOREJO",
        "NGANTI",
        "NGRAHO",
        "PANDAN",
        "PAYAMAN",
        "SUGIHWARAS",
        "SUMBERAGUNG",
        "SUMBERARUM",
        "TANGGUNGAN",
        "TAPELAN"
      ]
    },
    {
      "kecamatan": "PURWOSARI",
      "km": 185,
      "desa": [
        "DONAN",
        "GAPLUK",
        "KALIOMBO",
        "KUNIRAN",
        "NGREJENG",
        "PELEM",
        "POJOK",
        "PUNGGUR",
        "PURWOSARI",
        "SEDAHKIDUL",
        "TINUMPUK",
        "TLATAH"
      ]
    },
    {
      "kecamatan": "SUGIHWARAS",
      "km": 107,
      "desa": [
        "ALASGUNG",
        "BALONGREJO",
        "BARENG",
        "BULU",
        "DRENGES",
        "GENJOR",
        "GLAGAHAN",
        "GLAGAHWANGI",
        "JATITENGAH",
        "KEDUNGDOWO",
        "NGLAJANG",
        "PANEMON",
        "PANUNGGALAN",
        "SIWALAN",
        "SUGIHWARAS",
        "TRATE",
        "WEDORO"
      ]
    },
    {
      "kecamatan": "SUMBEREJO",
      "km": 104,
      "desa": [
        "BANJAREJO",
        "BOGANGIN",
        "BUTOH",
        "DERU",
        "JATIGEDE",
        "KARANGDINOYO",
        "KARANGDOWO",
        "KAYULEMAH",
        "KEDUNGREJO",
        "MARGOAGUNG",
        "MEJUWET",
        "MLINJENG",
        "NGAMPAL",
        "PEJAMBON",
        "PEKUWON",
        "PRAYUNGAN",
        "SAMBONGREJO",
        "SENDANGAGUNG",
        "SUMBERHARJO",
        "SUMBERREJO",
        "SUMURAGUNG",
        "TALUN",
        "TELENG",
        "TLOGOHAJI",
        "TULUNGREJO",
        "WOTAN"
      ]
    },
    {
      "kecamatan": "TEMAYANG",
      "km": 122,
      "desa": [
        "BAKULAN",
        "BELUN",
        "BUNTALAN",
        "JONO",
        "KEDUNGSARI",
        "KEDUNGSUMBER",
        "NGUJUNG",
        "PANCUR",
        "PANDANTOYO",
        "PAPRINGAN",
        "SOKO",
        "TEMAYANG"
      ]
    }
  ],
  "TULUNG AGUNG": [],
  "TRENGGALEK": [],
  "PACITAN": [],
  "PONOROGO": [],
  "MAGETAN": [
    {
      "kecamatan": "BARAT",
      "km": null,
      "desa": [
        "BANGUNASRI",
        "BANJAREJO",
        "BLARAN",
        "BOGOREJO",
        "JONGGRANG",
        "KARANGSONO",
        "KLAGEN",
        "MANGGE",
        "MANJUNG",
        "NGUMPUL",
        "PANGGUNG",
        "PURWODADI",
        "REJOMULYO",
        "TEBON"
      ]
    },
    {
      "kecamatan": "KARANGREJO",
      "km": null,
      "desa": [
        "BALUK",
        "GEBYOG",
        "GONDANG",
        "GRABAHAN",
        "KARANGREJO",
        "KAUMAN",
        "MANISREJO",
        "MANTREN",
        "MARON",
        "PATIHAN",
        "PELEM",
        "PRAMPELAN",
        "SAMBIREMBE"
      ]
    },
    {
      "kecamatan": "KARTOHARJO",
      "km": null,
      "desa": [
        "BAYEMTAMAN",
        "BAYEMWETAN",
        "GUNUNGAN[61]",
        "JAJAR",
        "JERUK",
        "KARANGMOJO",
        "KARTOHARJO",
        "KLURAHAN",
        "MRAHU",
        "NGELANG",
        "PENCOL",
        "SUKOWIDI"
      ]
    },
    {
      "kecamatan": "LEMBEYAN",
      "km": null,
      "desa": [
        "DUKUH",
        "KEDIREN",
        "KEDUNGPANJI",
        "KROWE",
        "LEMBEYAN KULON",
        "LEMBEYAN WETAN",
        "NGURI",
        "PUPUS",
        "TAPEN",
        "TUNGGUR"
      ]
    },
    {
      "kecamatan": "MAOSPATI",
      "km": null,
      "desa": [
        "GULUN",
        "KLAGEN GAMBIRAN",
        "KRATON",
        "MALANG",
        "MAOSPATI",
        "MRANGGEN",
        "NGUJUNG",
        "PANDEYAN",
        "PESU",
        "RONOWIJAYAN",
        "SEMPOL",
        "SUGIHWARAS",
        "SUMBEREJO",
        "SURATMAJAN",
        "TANJUNGSEPREH"
      ]
    },
    {
      "kecamatan": "NGUNTORONADI",
      "km": null,
      "desa": [
        "DRIYOREJO",
        "GORANGGARENG",
        "KENONGOMULYO",
        "NGUNTORONADI",
        "PETUNGREJO",
        "PURWOREJO",
        "SEMEN",
        "SIMBATAN",
        "SUKOWIDI"
      ]
    },
    {
      "kecamatan": "PARANG",
      "km": null,
      "desa": [
        "BUNGKUK",
        "JOKERTO",
        "KRAJAN",
        "MATEGAL",
        "NGAGLIK",
        "NGLOPANG",
        "NGUNUT",
        "PARANG",
        "PRAGAK",
        "SAYUTAN",
        "SUNDUL",
        "TAMANARUM",
        "TROSONO"
      ]
    },
    {
      "kecamatan": "PONCOL",
      "km": null,
      "desa": [
        "ALASTUWO",
        "CILENG",
        "GENILANGIT",
        "GONGGANG",
        "JANGGAN",
        "PLANGKRONGAN",
        "PONCOL",
        "SOMBO"
      ]
    },
    {
      "kecamatan": "SUKOMORO",
      "km": null,
      "desa": [
        "BANDAR",
        "BIBIS",
        "BOGEM",
        "BULU",
        "KALANGKETI",
        "KEDUNGGUWO",
        "KEMBANGAN",
        "KENTANGAN",
        "POJOKSARI",
        "SUKOMORO",
        "TAMANAN",
        "TAMBAKMAS",
        "TINAP",
        "TRUNENG"
      ]
    }
  ],
  "BLITAR": [],
  "MALANG": [
    {
      "kecamatan": "AMPELGADING",
      "km": null,
      "desa": [
        "ARGOYUWONO",
        "LEBAKHARJO",
        "MULYOASRI",
        "PURWOHARJO",
        "SIDORENGGO",
        "SIMOJAYAN",
        "SONOWANGI",
        "TAMANASRI",
        "TAMANSARI",
        "TAWANGAGUNG",
        "TIRTOMARTO",
        "TIRTOMOYO",
        "WIROTAMAN"
      ]
    },
    {
      "kecamatan": "BULULAWANG",
      "km": null,
      "desa": [
        "BAKALAN",
        "BULULAWANG",
        "GADING",
        "KASEMBON",
        "KASRI",
        "KREBET",
        "KREBET SENGGRONG",
        "KUWOLU",
        "LUMBANGSARI",
        "PRINGU",
        "SEMPALWADAK",
        "SUDIMORO",
        "SUKONOLO",
        "WANDANPURO"
      ]
    },
    {
      "kecamatan": "DAU",
      "km": null,
      "desa": [
        "GADINGKULON",
        "KALISONGO",
        "KARANGWIDORO[61]",
        "KUCUR",
        "LANDUNGSARI",
        "MULYOAGUNG",
        "PETUNGSEWU",
        "SELOREJO",
        "SUMBERSEKAR",
        "TEGALWERU"
      ]
    },
    {
      "kecamatan": "GEDANGAN",
      "km": null,
      "desa": [
        "GAJAHREJO",
        "GEDANGAN",
        "GIRIMULYO",
        "SEGARAN",
        "SIDODADI",
        "SINDUREJO",
        "SUMBEREJO",
        "TUMPAKREJO"
      ]
    },
    {
      "kecamatan": "JABUNG",
      "km": null,
      "desa": [
        "ARGOSARI",
        "GADINGKEMBAR",
        "GUNUNGJATI",
        "JABUNG",
        "KEMANTREN",
        "KEMIRI",
        "KENONGO",
        "NGADIREJO",
        "PANDANSARI LOR",
        "SIDOMULYO",
        "SIDOREJO",
        "SLAMPAREJO",
        "SUKOLILO",
        "SUKOPURO",
        "TAJI"
      ]
    },
    {
      "kecamatan": "KARANG PLOSO",
      "km": null,
      "desa": [
        "AMPELDENTO",
        "BOCEK",
        "DONOWARIH",
        "GIRIMOYO",
        "KEPUHARJO",
        "NGENEP",
        "NGIJO",
        "TAWANGARGO",
        "TEGALGONDO"
      ]
    },
    {
      "kecamatan": "KEPANJEN",
      "km": null,
      "desa": [
        "ARDIREJO",
        "CEPOKOMULYO",
        "CURUNGREJO",
        "DILEM",
        "JATIREJOYOSO",
        "JENGGOLO",
        "KEDUNGPEDARINGAN",
        "KEMIRI",
        "KEPANJEN",
        "MANGUNREJO",
        "MOJOSARI",
        "NGADILANGKUNG",
        "PANARUKAN",
        "PANGGUNGREJO",
        "SENGGURUH",
        "SUKOHARJO",
        "TALANGAGUNG",
        "TEGALSARI"
      ]
    },
    {
      "kecamatan": "LAWANG",
      "km": null,
      "desa": [
        "BEDALI",
        "KALIREJO",
        "KETINDAN",
        "LAWANG",
        "MULYOARJO",
        "SIDODADI",
        "SIDOLUHUR",
        "SRIGADING",
        "SUMBERNGEPOH",
        "SUMBERPORONG",
        "TURIREJO",
        "WONOREJO"
      ]
    },
    {
      "kecamatan": "NGANTANG",
      "km": null,
      "desa": [
        "BANJAREJO",
        "BANTUREJO",
        "JOMBOK",
        "KAUMREJO",
        "MULYOREJO",
        "NGANTRU",
        "PAGERSARI",
        "PANDANSARI",
        "PURWOREJO",
        "SIDODADI",
        "SUMBERAGUNG",
        "TULUNGREJO",
        "WATUREJO"
      ]
    },
    {
      "kecamatan": "PAGELARAN",
      "km": null,
      "desa": [
        "BALEARJO",
        "BANJAREJO",
        "BRONGKAL",
        "CLUMPRIT",
        "KADEMANGAN",
        "KANIGORO",
        "KARANGSUKO",
        "PAGELARAN",
        "SIDOREJO",
        "SUWARU"
      ]
    },
    {
      "kecamatan": "PAKISAJI",
      "km": null,
      "desa": [
        "GELANGGANG",
        "GENENGAN",
        "JATISARI",
        "KARANGDUREN",
        "KARANGPANDAN",
        "KEBONAGUNG",
        "KENDALPAYAK",
        "PAKISAJI",
        "PERMANU",
        "SUTOJAYAN",
        "WADUNG",
        "WONOKERSO"
      ]
    },
    {
      "kecamatan": "PUJON",
      "km": null,
      "desa": [
        "BENDOSARI",
        "MADIREDO",
        "NGABAB",
        "NGROTO",
        "PANDESARI",
        "PUJON KIDUL",
        "PUJON LOR",
        "SUKOMULYO",
        "TAWANGSARI",
        "WIYUREJO"
      ]
    },
    {
      "kecamatan": "SUMBERMANJING WETAN",
      "km": null,
      "desa": [
        "ARGOTIRTO",
        "DRUJU",
        "HARJOKUNCARAN",
        "KEDUNGBANTENG",
        "KLEPU",
        "RINGINKEMBAR",
        "RINGINSARI",
        "SEKARBANYU",
        "SIDOASRI",
        "SITIARJO",
        "SUMBERAGUNG",
        "SUMBERMANJING WETAN",
        "TAMBAKREJO",
        "TAMBAKSARI",
        "TEGALREJO"
      ]
    },
    {
      "kecamatan": "TAJINAN",
      "km": null,
      "desa": [
        "GUNUNGRONGGO",
        "GUNUNGSARI",
        "JAMBEARJO",
        "JATISARI",
        "NGAWONGGO",
        "PANDANMULYO",
        "PURWOSEKAR",
        "RANDUGADING",
        "SUMBERSUKO",
        "TAJINAN",
        "TAMBAKSARI",
        "TANGKILSARI"
      ]
    },
    {
      "kecamatan": "TUMPANG",
      "km": null,
      "desa": [
        "BENJOR",
        "BOKOR",
        "DUWET",
        "DUWET KERAJAN",
        "JERU",
        "KAMBINGAN",
        "KIDAL",
        "MALANGSUKO",
        "NGINGIT",
        "PANDANAJENG",
        "PULUNGDOWO",
        "SLAMET",
        "TULUSBESAR",
        "TUMPANG",
        "WRINGINSONGO"
      ]
    },
    {
      "kecamatan": "WAGIR",
      "km": null,
      "desa": [
        "DALISODO",
        "GONDOWANGI",
        "JEDONG",
        "MENDALANWANGI",
        "PANDANLANDUNG",
        "PANDANREJO",
        "PARANGARGO",
        "PETUNGSEWU",
        "SIDORAHAYU",
        "SITIREJO",
        "SUKODADI",
        "SUMBERSUKO"
      ]
    },
    {
      "kecamatan": "WONOSARI",
      "km": null,
      "desa": [
        "BANGELAN",
        "KEBOBANG",
        "KLUWUT",
        "PLANDI",
        "PLAOSAN",
        "SUMBERDEM",
        "SUMBERTEMPUR",
        "WONOSARI"
      ]
    },
    {
      "kecamatan": "BATU",
      "km": null,
      "desa": [
        "NGAGLIK",
        "ORO-ORO OMBO",
        "PESANGGRAHAN",
        "SIDOMULYO",
        "SISIR",
        "SONGGOKERTO",
        "SUMBEREJO",
        "TEMAS"
      ]
    },
    {
      "kecamatan": "JUNREJO",
      "km": null,
      "desa": [
        "BEJI",
        "DADAPREJO",
        "JUNREJO",
        "MOJOREJO",
        "PENDEM",
        "TLEKUNG",
        "TORONGREJO"
      ]
    }
  ],
  "LUMAJANG": [],
  "JEMBER": [],
  "BONDOWOSO": [],
  "SITUBONDO": [],
  "BANYU WANGI": []
};


// CATATAN PERHITUNGAN BIAYA:
// - Surabaya: biaya flat per kecamatan (sudah tercantum di data)
// - Kota lain: TOTAL = KM × tarif_per_km + tol
// - Tarif per KM bervariasi (rata2 Rp 20.000/km untuk jarak normal)
// - Biaya tambahan desa 15% dari tarif kecamatan (berdasarkan pola Excel)
// - TOL menyesuaikan rute

const KOTA_LIST = Object.keys(DATA_JENAZAH);
const TARIF_PER_KM = 20000; // default fallback
