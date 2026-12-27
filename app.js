/* =====================================================================
   SawitTrace ID — Portal & Dashboard Monitoring ICS Sawit Rakyat
   Organic Multi-Vertex GIS Polygons + Interactive Draw + Full CRUD
   Platform Pemetaan Poligon & ICS • Kalimantan Timur
   ===================================================================== */

const STORAGE_KEY_CLUSTERS = "sawittrace_clusters_v6";
const STORAGE_KEY_QUEUE = "sawittrace_offline_queue_v6";

const DEFAULT_CLUSTERS = [
  {
    id: "kukar",
    code: "ID-KUK-014",
    name: "Klaster KUD Rimba Lestari",
    district: "Muara Kaman, Kutai Kartanegara",
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Perkebunan_kelapa_sawit_milik_rakyat_%281%29.JPG/960px-Perkebunan_kelapa_sawit_milik_rakyat_%281%29.JPG",
    photoFallback: "assets/cluster_kukar.jpg",
    targetHa: 300,
    center: [-0.278, 116.772],
    forestZone: [[-0.2724, 116.776], [-0.272, 116.7808], [-0.2732, 116.7852], [-0.2768, 116.7864], [-0.2808, 116.7856], [-0.2834, 116.7828], [-0.2828, 116.7782], [-0.28, 116.7766], [-0.277, 116.7754], [-0.2744, 116.7762]],
    desc: "Klaster sawit rakyat Kecamatan Muara Kaman yang memetakan batas kebun bersama dan menata arsip digital anggota siap e-STDB.",
    parcels: [
      {"id": "ST-KUK-001", "farmer": "H. Supriadi", "village": "Benua Puhun", "areaHa": 2.53, "legalType": "SKT Desa", "plantYear": 2014, "forestOverlap": false, "docs": {"polygon": true, "ktp": true, "landDoc": true, "noForest": true}, "coords": [[-0.27544, 116.76625], [-0.27504, 116.76588], [-0.27538, 116.76527], [-0.27585, 116.76492], [-0.27644, 116.76467], [-0.27677, 116.76509], [-0.27685, 116.76566], [-0.2764, 116.76615], [-0.27586, 116.76656]]},
      {"id": "ST-KUK-002", "farmer": "Siti Rahmawati", "village": "Benua Puhun", "areaHa": 1.93, "legalType": "SHM", "plantYear": 2016, "forestOverlap": false, "docs": {"polygon": true, "ktp": true, "landDoc": true, "noForest": true}, "coords": [[-0.27526, 116.76883], [-0.27555, 116.7684], [-0.276, 116.76817], [-0.27657, 116.76803], [-0.27694, 116.76838], [-0.27706, 116.76882], [-0.27665, 116.76915], [-0.27614, 116.76942], [-0.27568, 116.76915]]},
      {"id": "ST-KUK-003", "farmer": "M. Ridwan", "village": "Rantau Hempang", "areaHa": 2.89, "legalType": "SKT Desa", "plantYear": 2013, "forestOverlap": false, "docs": {"polygon": true, "ktp": true, "landDoc": false, "noForest": true}, "coords": [[-0.2782, 116.76528], [-0.27867, 116.76506], [-0.2793, 116.76498], [-0.27979, 116.76551], [-0.28002, 116.76612], [-0.2796, 116.76649], [-0.27906, 116.76675], [-0.27849, 116.7663], [-0.27793, 116.7658]]},
      {"id": "ST-KUK-004", "farmer": "Ardiansyah", "village": "Rantau Hempang", "areaHa": 2.19, "legalType": "SHM", "plantYear": 2017, "forestOverlap": false, "docs": {"polygon": true, "ktp": true, "landDoc": true, "noForest": true}, "coords": [[-0.27899, 116.76825], [-0.27946, 116.76814], [-0.2798, 116.76867], [-0.27994, 116.76928], [-0.27962, 116.76968], [-0.27921, 116.76996], [-0.2788, 116.76953], [-0.27841, 116.76904], [-0.27863, 116.7685]]},
      {"id": "ST-KUK-005", "farmer": "Nurhayati", "village": "Panca Jaya", "areaHa": 3.17, "legalType": "SKT Desa", "plantYear": 2012, "forestOverlap": false, "docs": {"polygon": true, "ktp": false, "landDoc": false, "noForest": true}, "coords": [[-0.2755, 116.77287], [-0.27518, 116.77231], [-0.27513, 116.77161], [-0.27561, 116.77108], [-0.27619, 116.77066], [-0.27661, 116.77109], [-0.277, 116.77159], [-0.27662, 116.77228], [-0.27612, 116.77264]]},
      {"id": "ST-KUK-006", "farmer": "Bambang Sutrisno", "village": "Panca Jaya", "areaHa": 2.37, "legalType": "SHM", "plantYear": 2015, "forestOverlap": false, "docs": {"polygon": true, "ktp": true, "landDoc": true, "noForest": true}, "coords": [[-0.27837, 116.77257], [-0.27831, 116.77206], [-0.2788, 116.77167], [-0.27939, 116.77136], [-0.27982, 116.77168], [-0.28022, 116.77205], [-0.27983, 116.77255], [-0.27932, 116.77282], [-0.27869, 116.77298]]},
      {"id": "ST-KUK-007", "farmer": "Junaidi", "village": "Muara Siran", "areaHa": 2.98, "legalType": "SKT Desa", "plantYear": 2018, "forestOverlap": true, "docs": {"polygon": true, "ktp": true, "landDoc": true, "noForest": false}, "coords": [[-0.27474, 116.77588], [-0.27524, 116.77554], [-0.27586, 116.7753], [-0.27643, 116.77574], [-0.27696, 116.77623], [-0.2766, 116.77671], [-0.27606, 116.77691], [-0.27536, 116.77697], [-0.2749, 116.77646]]},
      {"id": "ST-KUK-008", "farmer": "Hendra Kusuma", "village": "Benua Puhun", "areaHa": 2.01, "legalType": "SHM", "plantYear": 2019, "forestOverlap": false, "docs": {"polygon": true, "ktp": true, "landDoc": true, "noForest": true}, "coords": [[-0.28119, 116.76754], [-0.28161, 116.76733], [-0.28202, 116.76778], [-0.28241, 116.76827], [-0.28218, 116.76872], [-0.2818, 116.7689], [-0.28132, 116.76893], [-0.28098, 116.76842], [-0.28085, 116.76785]]}
    ]
  },
  {
    id: "paser",
    code: "ID-PSR-009",
    name: "Klaster Koperasi Bumi Sejahtera",
    district: "Long Kali, Kabupaten Paser",
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Panen_Sawit.jpg/960px-Panen_Sawit.jpg",
    photoFallback: "assets/cluster_paser.jpg",
    targetHa: 260,
    center: [-1.452, 116.385],
    forestZone: [[-1.4464, 116.389], [-1.446, 116.3938], [-1.4472, 116.3982], [-1.4508, 116.3994], [-1.4548, 116.3986], [-1.4574, 116.3958], [-1.4568, 116.3912], [-1.454, 116.3896], [-1.451, 116.3884], [-1.4484, 116.3892]],
    desc: "Sentra pekebun sawit rakyat koridor Long Kali–Long Ikis dengan kelengkapan dokumen SHM/SKT tinggi siap sertifikasi berkelanjutan.",
    parcels: [
      {"id": "ST-PSR-001", "farmer": "Slamet Riyadi", "village": "Mendik", "areaHa": 2.71, "legalType": "SHM", "plantYear": 2014, "forestOverlap": false, "docs": {"polygon": true, "ktp": true, "landDoc": true, "noForest": true}, "coords": [[-1.44907, 116.37878], [-1.4495, 116.37833], [-1.45006, 116.37814], [-1.45076, 116.37808], [-1.45112, 116.37856], [-1.45119, 116.3791], [-1.45064, 116.37941], [-1.44999, 116.37963], [-1.44951, 116.37923]]},
      {"id": "ST-PSR-002", "farmer": "Dewi Sartika", "village": "Mendik", "areaHa": 2.19, "legalType": "SHM", "plantYear": 2015, "forestOverlap": false, "docs": {"polygon": true, "ktp": true, "landDoc": true, "noForest": true}, "coords": [[-1.44978, 116.38144], [-1.45022, 116.38131], [-1.45077, 116.38133], [-1.45112, 116.38186], [-1.45123, 116.38241], [-1.45082, 116.38267], [-1.45033, 116.38282], [-1.44989, 116.38236], [-1.44948, 116.38185]]},
      {"id": "ST-PSR-003", "farmer": "Darmawan", "village": "Makmur Jaya", "areaHa": 3.07, "legalType": "SHM", "plantYear": 2013, "forestOverlap": false, "docs": {"polygon": true, "ktp": true, "landDoc": true, "noForest": true}, "coords": [[-1.45309, 116.37809], [-1.45366, 116.37805], [-1.45396, 116.37872], [-1.45402, 116.37947], [-1.45356, 116.37987], [-1.45303, 116.38013], [-1.45263, 116.37954], [-1.45227, 116.3789], [-1.45262, 116.37831]]},
      {"id": "ST-PSR-004", "farmer": "Syahruddin", "village": "Makmur Jaya", "areaHa": 2.37, "legalType": "SKT Desa", "plantYear": 2017, "forestOverlap": false, "docs": {"polygon": true, "ktp": true, "landDoc": true, "noForest": true}, "coords": [[-1.45283, 116.38304], [-1.45263, 116.38253], [-1.45268, 116.38192], [-1.45317, 116.38153], [-1.45371, 116.38125], [-1.45402, 116.38168], [-1.45428, 116.38216], [-1.45386, 116.38269], [-1.45339, 116.38294]]},
      {"id": "ST-PSR-005", "farmer": "Kartini", "village": "Muara Lambakan", "areaHa": 2.1, "legalType": "SKT Desa", "plantYear": 2018, "forestOverlap": false, "docs": {"polygon": true, "ktp": true, "landDoc": false, "noForest": true}, "coords": [[-1.44957, 116.38562], [-1.44959, 116.38514], [-1.45011, 116.38485], [-1.4507, 116.38465], [-1.45105, 116.38501], [-1.45137, 116.38541], [-1.45094, 116.38582], [-1.45042, 116.38599], [-1.44981, 116.38605]]}
    ]
  },
  {
    id: "kutim",
    code: "ID-KTM-021",
    name: "Klaster Gapoktan Wahau Lestari",
    district: "Muara Wahau, Kutai Timur",
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Palm_oil_plantations_ESA19484729.jpeg/960px-Palm_oil_plantations_ESA19484729.jpeg",
    photoFallback: "assets/cluster_kutim.jpg",
    targetHa: 320,
    center: [1.142, 116.868],
    forestZone: [[1.1476, 116.872], [1.148, 116.8768], [1.1468, 116.8812], [1.1432, 116.8824], [1.1392, 116.8816], [1.1366, 116.8788], [1.1372, 116.8742], [1.14, 116.8726], [1.143, 116.8714], [1.1456, 116.8722]],
    desc: "Pemetaan kebun sawit rakyat wilayah Muara Wahau–Kongbeng untuk memisahkan lahan APL dan kawasan hutan sebelum pendaftaran e-STDB.",
    parcels: [
      {"id": "ST-KTM-001", "farmer": "Yusuf Effendi", "village": "Miau Baru", "areaHa": 3.17, "legalType": "SHM", "plantYear": 2015, "forestOverlap": false, "docs": {"polygon": true, "ktp": true, "landDoc": true, "noForest": true}, "coords": [[1.14443, 116.86082], [1.14389, 116.86075], [1.14323, 116.86088], [1.14292, 116.86157], [1.14289, 116.86224], [1.14342, 116.86248], [1.14404, 116.86256], [1.14447, 116.86193], [1.14486, 116.86125]]},
      {"id": "ST-KTM-002", "farmer": "Rusliansyah", "village": "Miau Baru", "areaHa": 2.54, "legalType": "SKT Desa", "plantYear": 2016, "forestOverlap": false, "docs": {"polygon": true, "ktp": true, "landDoc": false, "noForest": true}, "coords": [[1.14363, 116.86574], [1.14415, 116.86569], [1.14432, 116.86504], [1.14427, 116.86436], [1.1438, 116.86407], [1.14328, 116.86391], [1.14301, 116.86449], [1.14278, 116.86512], [1.14318, 116.8656]]},
      {"id": "ST-KTM-003", "farmer": "Mariani", "village": "Kongbeng Indah", "areaHa": 2.27, "legalType": "SKT Desa", "plantYear": 2018, "forestOverlap": false, "docs": {"polygon": true, "ktp": true, "landDoc": true, "noForest": true}, "coords": [[1.14148, 116.86253], [1.14159, 116.862], [1.14145, 116.86142], [1.14092, 116.86112], [1.14035, 116.86093], [1.14012, 116.86139], [1.13994, 116.86189], [1.14043, 116.86235], [1.14093, 116.86251]]},
      {"id": "ST-KTM-004", "farmer": "Faisal Rahman", "village": "Sri Pantun", "areaHa": 2.89, "legalType": "Belum Lengkap", "plantYear": 2017, "forestOverlap": true, "docs": {"polygon": true, "ktp": true, "landDoc": false, "noForest": false}, "coords": [[1.1448, 116.87231], [1.14469, 116.87175], [1.14404, 116.87151], [1.14331, 116.87139], [1.14297, 116.87187], [1.14268, 116.87239], [1.14326, 116.87279], [1.14388, 116.87289], [1.1446, 116.87285]]},
      {"id": "ST-KTM-005", "farmer": "Surya Ningsih", "village": "Wahau Baru", "areaHa": 2.47, "legalType": "Belum Lengkap", "plantYear": 2019, "forestOverlap": false, "docs": {"polygon": true, "ktp": false, "landDoc": false, "noForest": true}, "coords": [[1.14143, 116.86462], [1.1409, 116.86447], [1.14029, 116.86444], [1.13993, 116.86498], [1.13961, 116.86555], [1.14005, 116.86587], [1.14058, 116.86589], [1.1412, 116.86574], [1.14145, 116.86517]]}
    ]
  }
];

const VIEW_TITLES = {
  overview: "Ringkasan Dashboard",
  peta: "Peta Poligon GIS & Cek Hutan",
  ics: "Arsip ICS & Kelengkapan Berkas",
  import: "Import Survei QField Offline",
  kartu: "Kartu QR ID Kebun Petani",
  simulasi: "Simulasi Biaya Kolektif Koperasi"
};

let clusters = loadClusters();
let offlineQueue = loadQueue();
let activeClusterId = clusters[0].id;
let selectedParcelId = clusters[0].parcels[0] ? clusters[0].parcels[0].id : null;
let activeView = "overview";
let isOfflineMode = false;
let useOfflineVectorMap = false;
let leafletMap = null;
let polygonLayers = {};
let forestLayer = null;
let cofundPct = 0;

// Interactive Polygon Drawing State
let isDrawing = false;
let drawPoints = [];
let drawTargetParcelId = null; // null = create new, string = redraw existing parcel
let drawLayerGroup = null;
let lastOfflineBounds = null;

const REGION_PRESETS = {
  kukar: {
    district: "Kutai Kartanegara, Kaltim",
    prefix: "ST-KUK-",
    codePrefix: "ID-KUK-",
    center: [-0.212, 116.762],
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Perkebunan_kelapa_sawit_milik_rakyat_%281%29.JPG/960px-Perkebunan_kelapa_sawit_milik_rakyat_%281%29.JPG",
    photoFallback: "assets/cluster_kukar.jpg"
  },
  paser: {
    district: "Kabupaten Paser, Kaltim",
    prefix: "ST-PSR-",
    codePrefix: "ID-PSR-",
    center: [-1.428, 116.408],
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Panen_Sawit.jpg/960px-Panen_Sawit.jpg",
    photoFallback: "assets/cluster_paser.jpg"
  },
  kutim: {
    district: "Kutai Timur, Kaltim",
    prefix: "ST-KTM-",
    codePrefix: "ID-KTM-",
    center: [1.248, 116.868],
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Palm_oil_plantations_ESA19484729.jpeg/960px-Palm_oil_plantations_ESA19484729.jpeg",
    photoFallback: "assets/cluster_kutim.jpg"
  },
  berau: {
    district: "Kabupaten Berau, Kaltim",
    prefix: "ST-BRU-",
    codePrefix: "ID-BRU-",
    center: [2.201, 117.178],
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Palm_oil_plantations_ESA19484729.jpeg/960px-Palm_oil_plantations_ESA19484729.jpeg",
    photoFallback: "assets/cluster_kutim.jpg"
  },
  ppu: {
    district: "Penajam Paser Utara (PPU), Kaltim",
    prefix: "ST-PPU-",
    codePrefix: "ID-PPU-",
    center: [-1.342, 116.532],
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Panen_Sawit.jpg/960px-Panen_Sawit.jpg",
    photoFallback: "assets/cluster_paser.jpg"
  }
};

function makeOrganicForestZone(clat, clng) {
  return [
    [Number((clat + 0.0055).toFixed(5)), Number((clng + 0.0040).toFixed(5))],
    [Number((clat + 0.0058).toFixed(5)), Number((clng + 0.0086).toFixed(5))],
    [Number((clat + 0.0044).toFixed(5)), Number((clng + 0.0132).toFixed(5))],
    [Number((clat + 0.0006).toFixed(5)), Number((clng + 0.0140).toFixed(5))],
    [Number((clat - 0.0036).toFixed(5)), Number((clng + 0.0124).toFixed(5))],
    [Number((clat - 0.0042).toFixed(5)), Number((clng + 0.0066).toFixed(5))],
    [Number((clat - 0.0014).toFixed(5)), Number((clng + 0.0044).toFixed(5))],
    [Number((clat + 0.0016).toFixed(5)), Number((clng + 0.0034).toFixed(5))],
    [Number((clat + 0.0038).toFixed(5)), Number((clng + 0.0046).toFixed(5))]
  ];
}

// CRUD & Confirm Modal State
let modalMode = "create"; // "create" | "edit"
let modalEditingId = null;
let modalDraftCoords = null;
let clusterModalMode = "create";
let confirmActionCallback = null;

// =====================================================================
// REAL WGS84 GIS GEOMETRY ENGINE (AREA HA + POLYGON INTERSECTION)
// =====================================================================
function calcAreaHa(coords) {
  if (!Array.isArray(coords) || coords.length < 3) return 0;
  const R = 6378137;
  let total = 0;
  const toRad = d => (d * Math.PI) / 180;
  for (let i = 0; i < coords.length; i++) {
    const p1 = coords[i];
    const p2 = coords[(i + 1) % coords.length];
    const lat1 = toRad(p1[0]), lon1 = toRad(p1[1]);
    const lat2 = toRad(p2[0]), lon2 = toRad(p2[1]);
    total += (lon2 - lon1) * (2 + Math.sin(lat1) + Math.sin(lat2));
  }
  return Math.abs((total * R * R) / 2) / 10000;
}

function pointInPolygon(pt, poly) {
  const x = pt[1], y = pt[0];
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][1], yi = poly[i][0];
    const xj = poly[j][1], yj = poly[j][0];
    const intersect = ((yi > y) !== (yj > y)) && (x < ((xj - xi) * (y - yi)) / (yj - yi + 1e-15) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

function ccw(A, B, C) {
  return (C[0] - A[0]) * (B[1] - A[1]) > (B[0] - A[0]) * (C[1] - A[1]);
}

function segmentsIntersect(A, B, C, D) {
  return ccw(A, C, D) !== ccw(B, C, D) && ccw(A, B, C) !== ccw(A, B, D);
}

function checkForestOverlap(coords, forestZone) {
  if (!coords || coords.length < 3 || !forestZone || forestZone.length < 3) return false;
  if (coords.some(pt => pointInPolygon(pt, forestZone))) return true;
  if (forestZone.some(pt => pointInPolygon(pt, coords))) return true;
  for (let i = 0; i < coords.length; i++) {
    const a = coords[i], b = coords[(i + 1) % coords.length];
    for (let j = 0; j < forestZone.length; j++) {
      const c = forestZone[j], d = forestZone[(j + 1) % forestZone.length];
      if (segmentsIntersect(a, b, c, d)) return true;
    }
  }
  return false;
}

function makeOrganicPolygon(clat, clng, targetHa = 2.4, seed = 1) {
  // Radius in degrees matching approx targetHa (1 deg ~ 111.1 km)
  const rMeters = Math.sqrt((Math.max(0.25, targetHa) * 10000) / Math.PI);
  const rDeg = rMeters / 111100;
  const wobbles = [1.08, 0.86, 1.12, 0.90, 0.84, 1.09, 0.95, 1.03, 0.88];
  const rot = ((seed * 37) % 180) * (Math.PI / 180);
  const pts = [];
  for (let i = 0; i < wobbles.length; i++) {
    const ang = (2 * Math.PI * i) / wobbles.length;
    const w = wobbles[(i + seed) % wobbles.length];
    const dx = Math.cos(ang) * rDeg * 1.12 * w;
    const dy = Math.sin(ang) * rDeg * 0.90 * w;
    const rx = dx * Math.cos(rot) - dy * Math.sin(rot);
    const ry = dx * Math.sin(rot) + dy * Math.cos(rot);
    pts.push([Number((clat + ry).toFixed(5)), Number((clng + rx).toFixed(5))]);
  }
  return pts;
}

// =====================================================================
// STORAGE & CORE STATE HELPERS
// =====================================================================
function loadClusters() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_CLUSTERS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length >= 1) return parsed;
    }
  } catch (e) {}
  return JSON.parse(JSON.stringify(DEFAULT_CLUSTERS));
}

function saveClusters() {
  try { localStorage.setItem(STORAGE_KEY_CLUSTERS, JSON.stringify(clusters)); } catch (e) {}
}

function loadQueue() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_QUEUE);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return [];
}

function saveQueue() {
  try { localStorage.setItem(STORAGE_KEY_QUEUE, JSON.stringify(offlineQueue)); } catch (e) {}
}

function getCluster() {
  return clusters.find(c => c.id === activeClusterId) || clusters[0];
}

function getParcels() {
  return getCluster().parcels;
}

function getParcelStatus(p) {
  if (p.forestOverlap || !p.docs.noForest) return "flag";
  if (p.docs.polygon && p.docs.ktp && p.docs.landDoc && p.docs.noForest) return "ready";
  return "pending";
}

function getStatusMeta(status) {
  if (status === "ready") return { label: "Siap e-STDB", color: "#1E7A4E", fill: "#289C65" };
  if (status === "flag") return { label: "Flag Verifikasi Dinas", color: "#B83227", fill: "#D8473C" };
  return { label: "Berkas Kurang", color: "#C68416", fill: "#E0A02B" };
}

function getCentroid(coords) {
  let lat = 0, lng = 0;
  coords.forEach(c => { lat += c[0]; lng += c[1]; });
  return [lat / coords.length, lng / coords.length];
}

function formatIDR(num) {
  return "Rp" + Math.round(num).toLocaleString("id-ID");
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => { t.hidden = true; }, 3400);
}

// =====================================================================
// MODE SWITCHING: PORTAL TRANSPARANSI <-> FULL SIDEBAR DASHBOARD
// =====================================================================
function openPortal() {
  cancelDrawing(false);
  document.getElementById("portalShell").hidden = false;
  document.getElementById("dashboardShell").hidden = true;
  renderPortalClusterCards();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openDashboard(viewName = "overview", clusterId = null) {
  if (clusterId && clusters.some(c => c.id === clusterId)) {
    activeClusterId = clusterId;
    selectedParcelId = getParcels()[0] ? getParcels()[0].id : null;
  }
  document.getElementById("portalShell").hidden = true;
  document.getElementById("dashboardShell").hidden = false;
  document.getElementById("clusterSelect").value = activeClusterId;

  if (!leafletMap) initMap();
  switchView(viewName);
  refreshDashboardAll();
  closeMobileSidebar();
  window.scrollTo({ top: 0 });
}

function switchView(viewName) {
  if (viewName !== "peta" && isDrawing) cancelDrawing(false);
  activeView = viewName;
  document.querySelectorAll(".view-panel").forEach(v => v.classList.remove("active"));
  document.querySelectorAll(".side-btn").forEach(b => b.classList.remove("active"));
  const panel = document.getElementById("view-" + viewName);
  const btn = document.querySelector(`.side-btn[data-view="${viewName}"]`);
  if (panel) panel.classList.add("active");
  if (btn) btn.classList.add("active");
  document.getElementById("dashPageTitle").textContent = VIEW_TITLES[viewName] || "Dashboard";

  if (viewName === "peta" && leafletMap) {
    setTimeout(() => {
      leafletMap.invalidateSize();
      leafletMap.setView(getCluster().center, 15);
    }, 90);
  }
  if (viewName === "kartu") renderPassportView();
  closeMobileSidebar();
}

function openMobileSidebar() {
  document.getElementById("dashSidebar").classList.add("open");
  document.getElementById("sidebarBackdrop").hidden = false;
}

function closeMobileSidebar() {
  document.getElementById("dashSidebar").classList.remove("open");
  document.getElementById("sidebarBackdrop").hidden = true;
}

// =====================================================================
// PORTAL CLUSTER CARDS
// =====================================================================
function renderPortalClusterCards() {
  const grid = document.getElementById("portalClusterGrid");
  if (!grid) return;

  grid.innerHTML = clusters.map(c => {
    const total = c.parcels.length;
    const ready = c.parcels.filter(p => getParcelStatus(p) === "ready").length;
    const flags = c.parcels.filter(p => getParcelStatus(p) === "flag").length;
    const area = c.parcels.reduce((s, p) => s + Number(p.areaHa || 0), 0);
    const pct = total ? Math.round((ready / total) * 100) : 0;

    return `
      <article class="cluster-card">
        <div class="cc-media">
          <img src="${c.photo}" onerror="this.onerror=null;this.src='${c.photoFallback || "assets/cluster_kukar.jpg"}';" alt="${c.name}" loading="lazy" />
          <span class="cc-loc-badge">${c.district}</span>
        </div>
        <div class="cc-body">
          <h3 class="cc-title">${c.name}</h3>
          <p class="cc-meta">${c.desc}</p>
          <div>
            <div class="cc-prog-row">
              <span>Kesiapan e-STDB (${ready}/${total} persil)</span>
              <span class="num">${pct}%</span>
            </div>
            <div class="progress-track sm"><div class="progress-fill" style="width:${pct}%"></div></div>
          </div>
          <div class="cc-stats">
            <div><span>Luas Terpetakan</span><strong class="num">${area.toFixed(2).replace(".", ",")} Ha</strong></div>
            <div><span>Flag Verifikasi Hutan</span><strong style="color:${flags > 0 ? "#B83227" : "#1E7A4E"}">${flags > 0 ? flags + " Persil Flag" : "0 (Aman APL)"}</strong></div>
          </div>
        </div>
        <div class="cc-footer">
          <button type="button" class="btn btn-primary btn-sm" data-open-cluster="${c.id}">Pantau di Dashboard</button>
        </div>
      </article>
    `;
  }).join("");

  grid.querySelectorAll("[data-open-cluster]").forEach(btn => {
    btn.addEventListener("click", () => openDashboard("overview", btn.dataset.openCluster));
  });
}

// =====================================================================
// DASHBOARD REFRESH (OVERVIEW CHARTS + METRICS + TABLE + MAP)
// =====================================================================
function populateClusterSelect() {
  const sel = document.getElementById("clusterSelect");
  sel.innerHTML = clusters.map(c => `<option value="${c.id}">${c.name} (${c.code})</option>`).join("");
  sel.value = activeClusterId;
  const delBtn = document.getElementById("btnDeleteCluster");
  if (delBtn) delBtn.disabled = clusters.length <= 1;
}

function refreshDashboardAll() {
  const c = getCluster();
  const parcels = c.parcels;
  const total = parcels.length;
  const ready = parcels.filter(p => getParcelStatus(p) === "ready").length;
  const flagged = parcels.filter(p => getParcelStatus(p) === "flag").length;
  const pending = total - ready - flagged;
  const area = parcels.reduce((s, p) => s + Number(p.areaHa || 0), 0);
  const pct = total ? Math.round((ready / total) * 100) : 0;

  if (!parcels.some(p => p.id === selectedParcelId)) {
    selectedParcelId = parcels[0] ? parcels[0].id : null;
  }

  document.getElementById("dashClusterSubtitle").textContent = `${c.name} • ${c.district}`;
  const coordEl = document.getElementById("mapCoordReadout");
  if (coordEl && Array.isArray(c.center)) coordEl.textContent = `${c.center[0].toFixed(4)}, ${c.center[1].toFixed(4)}`;
  document.getElementById("kpiReadiness").textContent = pct + "%";
  document.getElementById("kpiReadyCount").textContent = `${ready} / ${total} persil siap e-STDB`;
  document.getElementById("kpiArea").textContent = area.toFixed(2).replace(".", ",") + " Ha";
  document.getElementById("ovTargetArea").textContent = `Target klaster ${c.targetHa} Ha`;
  document.getElementById("kpiFlags").textContent = String(flagged);
  document.getElementById("kpiQueue").textContent = String(offlineQueue.length);

  const qBadge = document.getElementById("sideQueueBadge");
  const qBtn = document.getElementById("btnQuickSync");
  qBadge.textContent = String(offlineQueue.length);
  qBadge.hidden = offlineQueue.length === 0;
  document.getElementById("quickSyncCount").textContent = String(offlineQueue.length);
  qBtn.hidden = !(offlineQueue.length > 0 && !isOfflineMode);
  document.getElementById("kpiQueueHint").textContent = offlineQueue.length > 0
    ? (isOfflineMode ? "Menunggu sinyal online" : "Siap disinkronkan")
    : "Semua data tersinkron";

  // Overview Cluster Banner
  const ovImg = document.getElementById("ovClusterPhoto");
  ovImg.onerror = () => { ovImg.onerror = null; ovImg.src = c.photoFallback || "assets/cluster_kukar.jpg"; };
  ovImg.src = c.photo;
  document.getElementById("ovDistrictPill").textContent = c.district;
  document.getElementById("ovClusterName").textContent = c.name;
  document.getElementById("ovClusterDesc").textContent = c.desc;

  renderOverviewCharts(ready, pending, flagged, total, parcels);
  renderActivityLog(c, ready, pending, flagged);

  // ICS Banner & Table
  document.getElementById("icsBarPct").textContent = pct + "%";
  document.getElementById("icsBarFill").style.width = pct + "%";
  document.getElementById("icsBreakdownText").textContent =
    `${ready} persil siap e-STDB • ${pending} persil perlu melengkapi KTP/alas hak • ${flagged} persil Flag Verifikasi Dinas.`;

  renderIcsTable();
  renderQueuePanel();
  populatePassportSelect();
  selectParcel(selectedParcelId);
  renderMapPolygons();
  if (activeView === "kartu") renderPassportView();
}

function renderOverviewCharts(ready, pending, flagged, total, parcels) {
  const r = 64, circ = 2 * Math.PI * r;
  const pReady = total ? ready / total : 0;
  const pPend = total ? pending / total : 0;
  const pFlag = total ? flagged / total : 0;

  const lReady = pReady * circ;
  const lPend = pPend * circ;
  const lFlag = pFlag * circ;

  document.getElementById("overviewDonut").innerHTML = `
    <circle cx="90" cy="90" r="${r}" fill="none" stroke="#E8EFEA" stroke-width="22"/>
    <circle cx="90" cy="90" r="${r}" fill="none" stroke="#1E7A4E" stroke-width="22"
      stroke-dasharray="${lReady} ${circ}" transform="rotate(-90 90 90)"/>
    <circle cx="90" cy="90" r="${r}" fill="none" stroke="#D4901A" stroke-width="22"
      stroke-dasharray="${lPend} ${circ}" stroke-dashoffset="${-lReady}" transform="rotate(-90 90 90)"/>
    <circle cx="90" cy="90" r="${r}" fill="none" stroke="#B83227" stroke-width="22"
      stroke-dasharray="${lFlag} ${circ}" stroke-dashoffset="${-(lReady + lPend)}" transform="rotate(-90 90 90)"/>
    <text x="90" y="86" text-anchor="middle" font-family="Libre Franklin, Source Sans 3, sans-serif" font-size="25" font-weight="800" fill="#123C28">${Math.round(pReady * 100)}%</text>
    <text x="90" y="106" text-anchor="middle" font-family="Source Sans 3, sans-serif" font-size="11.5" fill="#5F7267">${total} Persil</text>
  `;

  document.getElementById("overviewDonutLegend").innerHTML = `
    <div class="dl-row"><span class="dl-left"><i class="dot dot-ok"></i> Siap e-STDB</span><strong class="num">${ready} persil</strong></div>
    <div class="dl-row"><span class="dl-left"><i class="dot dot-warn"></i> Berkas Kurang</span><strong class="num">${pending} persil</strong></div>
    <div class="dl-row"><span class="dl-left"><i class="dot dot-err"></i> Flag Kawasan Hutan</span><strong class="num">${flagged} persil</strong></div>
  `;

  const byVillage = {};
  parcels.forEach(p => {
    if (!byVillage[p.village]) byVillage[p.village] = { total: 0, ready: 0, ha: 0 };
    byVillage[p.village].total++;
    byVillage[p.village].ha += Number(p.areaHa || 0);
    if (getParcelStatus(p) === "ready") byVillage[p.village].ready++;
  });

  const entries = Object.entries(byVillage);
  document.getElementById("overviewVillageBars").innerHTML = entries.length ? entries.map(([v, st]) => {
    const pct = Math.round((st.ready / st.total) * 100);
    return `
      <div class="vb-item">
        <div class="vb-head">
          <span>Desa ${v} <small style="color:#607368;font-weight:500;">(${st.ha.toFixed(1).replace(".", ",")} Ha)</small></span>
          <span class="num">${st.ready}/${st.total} siap (${pct}%)</span>
        </div>
        <div class="progress-track sm"><div class="progress-fill" style="width:${pct}%"></div></div>
      </div>
    `;
  }).join("") : `<p style="color:#607368;font-size:13px;margin:0;">Belum ada persil di klaster ini. Tambah atau gambar poligon baru di Peta GIS.</p>`;
}

function renderActivityLog(c, ready, pending, flagged) {
  const items = [
    { dot: "", text: `${ready} persil di ${c.name} lulus cek spasial multi-titik & kelengkapan dasar e-STDB.`, time: "Pembaruan Klaster • Des 2026" },
    { dot: "warn", text: `${pending} persil menunggu foto salinan SKT/SHM atau KTP dari pengurus ICS.`, time: "Tindak Lanjut KUD" },
    { dot: flagged > 0 ? "err" : "", text: flagged > 0 ? `${flagged} persil terdeteksi menyentuh zona kawasan hutan — diteruskan ke Dinas/BPN.` : "0 persil overlap kawasan hutan pada klaster ini.", time: "Cek Overlay GIS" },
    { dot: "", text: "Paket ekspor GeoJSON WGS84 siap diunduh untuk unggah ke portal e-STDB Kementan.", time: "Format Standar Terbuka" }
  ];
  document.getElementById("overviewActivityList").innerHTML = items.map(it => `
    <div class="act-item">
      <span class="act-dot ${it.dot}"></span>
      <div>
        <span>${it.text}</span>
        <span class="act-time">${it.time}</span>
      </div>
    </div>
  `).join("");
}

// =====================================================================
// ICS TABLE (WITH FULL CRUD ROW ACTIONS)
// =====================================================================
function renderIcsTable() {
  const q = (document.getElementById("icsSearch").value || "").toLowerCase();
  const filter = document.getElementById("icsFilter").value;
  const tbody = document.getElementById("icsTableBody");

  const filtered = getParcels().filter(p => {
    const st = getParcelStatus(p);
    if (filter !== "all" && st !== filter) return false;
    if (q && !`${p.id} ${p.farmer} ${p.village}`.toLowerCase().includes(q)) return false;
    return true;
  });

  tbody.innerHTML = filtered.map(p => {
    const st = getParcelStatus(p);
    const meta = getStatusMeta(st);
    const ktpOk = p.docs.ktp && p.docs.landDoc;
    return `
      <tr>
        <td class="mono"><strong>${p.id}</strong></td>
        <td><strong>${p.farmer}</strong><span class="tbl-sub">Desa ${p.village} • Tanam ${p.plantYear || "-"}</span></td>
        <td class="mono">${Number(p.areaHa).toFixed(2).replace(".", ",")}</td>
        <td>${p.docs.polygon ? `Valid (${p.coords.length} titik)` : "Belum"}</td>
        <td>${ktpOk ? `Lengkap (${p.legalType})` : "Perlu Lengkapi"}</td>
        <td>${p.forestOverlap ? '<strong style="color:#B83227">Overlap Hutan</strong>' : "Aman (APL)"}</td>
        <td><span class="status-badge ${st}">${meta.label}</span></td>
        <td>
          <div class="table-actions-cell">
            <button class="table-action-btn" data-inspect="${p.id}" type="button">Peta</button>
            <button class="table-action-btn" data-edit="${p.id}" type="button">Edit</button>
            <button class="table-action-btn" data-card="${p.id}" type="button">QR</button>
            <button class="table-action-btn danger" data-del="${p.id}" type="button">Hapus</button>
          </div>
        </td>
      </tr>
    `;
  }).join("") || `<tr><td colspan="8" style="text-align:center;color:#607368;padding:24px;">Tidak ada persil sesuai filter. Klik <strong>+ Tambah Persil</strong> untuk menambahkan data baru.</td></tr>`;

  tbody.querySelectorAll("[data-inspect]").forEach(btn => {
    btn.addEventListener("click", () => { selectParcel(btn.dataset.inspect); switchView("peta"); });
  });
  tbody.querySelectorAll("[data-edit]").forEach(btn => {
    btn.addEventListener("click", () => openParcelModal("edit", btn.dataset.edit));
  });
  tbody.querySelectorAll("[data-card]").forEach(btn => {
    btn.addEventListener("click", () => { selectedParcelId = btn.dataset.card; switchView("kartu"); });
  });
  tbody.querySelectorAll("[data-del]").forEach(btn => {
    btn.addEventListener("click", () => promptDeleteParcel(btn.dataset.del));
  });
}

// =====================================================================
// LEAFLET SATELLITE MAP + OFFLINE VECTOR SVG + FREEFORM POLYGON DRAWING
// =====================================================================
function initMap() {
  if (typeof L !== "undefined") {
    try {
      leafletMap = L.map("leafletMap", { center: getCluster().center, zoom: 15, zoomControl: true });
      const sat = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
        attribution: "Citra Satelit Esri",
        maxZoom: 18
      });
      let errCount = 0;
      sat.on("tileerror", () => {
        errCount++;
        if (errCount >= 3 && !useOfflineVectorMap) setMapLayerMode(true, false);
      });
      sat.addTo(leafletMap);
      drawLayerGroup = L.layerGroup().addTo(leafletMap);

      leafletMap.on("mousemove", (e) => {
        const el = document.getElementById("mapCoordReadout");
        if (el) el.textContent = `${e.latlng.lat.toFixed(4)}, ${e.latlng.lng.toFixed(4)}`;
      });

      leafletMap.on("click", (e) => {
        if (!isDrawing) return;
        addDrawPoint(e.latlng.lat, e.latlng.lng);
      });
    } catch (e) {
      useOfflineVectorMap = true;
    }
  } else {
    useOfflineVectorMap = true;
  }
  setMapLayerMode(useOfflineVectorMap, false);
}

function startDrawing(targetParcelId = null) {
  switchView("peta");
  isDrawing = true;
  drawPoints = [];
  drawTargetParcelId = targetParcelId;
  document.getElementById("drawBanner").hidden = false;
  document.querySelector(".map-stage").classList.add("drawing-active");
  document.getElementById("btnStartDraw").disabled = true;

  if (targetParcelId) {
    const p = getParcels().find(i => i.id === targetParcelId);
    document.getElementById("drawTitle").textContent = `Ubah Bentuk Poligon: ${targetParcelId}`;
    document.getElementById("drawHint").textContent = `Klik minimal 3 titik bebas di peta untuk mengganti batas kebun ${p ? p.farmer : ""}.`;
  } else {
    document.getElementById("drawTitle").textContent = "Mode Gambar Batas Kebun Bebas";
    document.getElementById("drawHint").textContent = "Klik titik-titik sudut mengikuti bentuk lahan asli (minimal 3 titik).";
  }

  updateDrawPreview();
  showToast("Klik langsung di peta untuk menggambar batas poligon kebun.");
}

function addDrawPoint(lat, lng) {
  drawPoints.push([Number(lat.toFixed(5)), Number(lng.toFixed(5))]);
  updateDrawPreview();
}

function undoDrawPoint() {
  if (!isDrawing || drawPoints.length === 0) return;
  drawPoints.pop();
  updateDrawPreview();
}

function cancelDrawing(notify = true) {
  isDrawing = false;
  drawPoints = [];
  drawTargetParcelId = null;
  const banner = document.getElementById("drawBanner");
  if (banner) banner.hidden = true;
  const stage = document.querySelector(".map-stage");
  if (stage) stage.classList.remove("drawing-active");
  const btn = document.getElementById("btnStartDraw");
  if (btn) btn.disabled = false;
  if (drawLayerGroup) drawLayerGroup.clearLayers();
  renderOfflineSvgMap();
  if (notify) showToast("Mode gambar poligon dibatalkan.");
}

function updateDrawPreview() {
  const count = drawPoints.length;
  const ha = count >= 3 ? calcAreaHa(drawPoints) : 0;
  const overlap = count >= 3 ? checkForestOverlap(drawPoints, getCluster().forestZone) : false;

  document.getElementById("drawPointCount").textContent = String(count);
  document.getElementById("drawLiveArea").textContent = `${ha.toFixed(2).replace(".", ",")} Ha`;
  document.getElementById("btnDrawFinish").disabled = count < 3;

  const tag = document.getElementById("drawForestTag");
  if (count < 3) {
    tag.textContent = "Klik minimal 3 titik";
    tag.className = "draw-forest-tag";
  } else if (overlap) {
    tag.textContent = "Terdeteksi Overlap Hutan!";
    tag.className = "draw-forest-tag overlap";
  } else {
    tag.textContent = "Aman di Area APL";
    tag.className = "draw-forest-tag safe";
  }

  // Render on Leaflet
  if (leafletMap && drawLayerGroup) {
    drawLayerGroup.clearLayers();
    if (count >= 3) {
      L.polygon(drawPoints, {
        color: overlap ? "#B83227" : "#123C28",
        weight: 2.8,
        dashArray: "6 4",
        fillColor: overlap ? "#D8473C" : "#289C65",
        fillOpacity: 0.42
      }).addTo(drawLayerGroup);
    } else if (count === 2) {
      L.polyline(drawPoints, { color: "#123C28", weight: 2.5, dashArray: "5 4" }).addTo(drawLayerGroup);
    }
    drawPoints.forEach((pt, idx) => {
      L.circleMarker(pt, {
        radius: 6,
        color: "#FFFFFF",
        weight: 2,
        fillColor: overlap ? "#B83227" : "#C88A1E",
        fillOpacity: 1
      }).bindTooltip(`Titik #${idx + 1}`, { direction: "top" }).addTo(drawLayerGroup);
    });
  }

  renderOfflineSvgMap();
}

function finishDrawing() {
  if (drawPoints.length < 3) return;
  const finalCoords = drawPoints.map(pt => [...pt]);
  const measuredHa = Number(calcAreaHa(finalCoords).toFixed(2));
  const overlap = checkForestOverlap(finalCoords, getCluster().forestZone);
  const targetId = drawTargetParcelId;

  cancelDrawing(false);

  if (targetId) {
    const p = getParcels().find(i => i.id === targetId);
    if (p) {
      p.coords = finalCoords;
      p.areaHa = Math.max(0.1, measuredHa);
      p.forestOverlap = overlap;
      p.docs.polygon = true;
      p.docs.noForest = !overlap;
      saveClusters();
      selectedParcelId = p.id;
      refreshDashboardAll();
      showToast(`Poligon ${p.id} diperbarui (${finalCoords.length} titik • ${p.areaHa.toFixed(2).replace(".", ",")} Ha).`);
    }
  } else {
    openParcelModal("create", null, finalCoords);
  }
}

function renderMapPolygons() {
  const c = getCluster();
  if (leafletMap) {
    Object.values(polygonLayers).forEach(l => leafletMap.removeLayer(l));
    polygonLayers = {};
    if (forestLayer) leafletMap.removeLayer(forestLayer);

    forestLayer = L.polygon(c.forestZone, {
      color: "#0E4A29", weight: 2, dashArray: "6 5", fillColor: "#145A32", fillOpacity: 0.28
    }).addTo(leafletMap).bindTooltip("Batas Zona Kawasan Hutan", { sticky: true });
    forestLayer.on("click", (e) => {
      if (isDrawing) {
        L.DomEvent.stopPropagation(e);
        addDrawPoint(e.latlng.lat, e.latlng.lng);
      }
    });

    c.parcels.forEach(p => {
      const st = getParcelStatus(p);
      const meta = getStatusMeta(st);
      const isSel = p.id === selectedParcelId;
      const poly = L.polygon(p.coords, {
        color: isSel ? "#FFFFFF" : meta.color,
        weight: isSel ? 3.5 : 2,
        fillColor: meta.fill,
        fillOpacity: isSel ? 0.64 : 0.44
      }).addTo(leafletMap);
      poly.bindTooltip(`<strong>${p.id}</strong> • ${p.farmer} (${Number(p.areaHa).toFixed(2).replace(".", ",")} Ha)`, { sticky: true });
      poly.on("click", (e) => {
        if (isDrawing) {
          L.DomEvent.stopPropagation(e);
          addDrawPoint(e.latlng.lat, e.latlng.lng);
        } else {
          selectParcel(p.id);
        }
      });
      polygonLayers[p.id] = poly;
    });
  }
  renderOfflineSvgMap();
}

function renderOfflineSvgMap() {
  const svg = document.getElementById("offlineSvgMap");
  if (!svg) return;
  const c = getCluster();
  const allPts = [...c.forestZone, ...c.parcels.flatMap(p => p.coords), ...drawPoints];
  const lats = allPts.map(pt => pt[0]);
  const lngs = allPts.map(pt => pt[1]);
  const padLa = 0.0022, padLo = 0.003;
  const minLa = Math.min(...lats) - padLa, maxLa = Math.max(...lats) + padLa;
  const minLo = Math.min(...lngs) - padLo, maxLo = Math.max(...lngs) + padLo;
  lastOfflineBounds = { minLa, maxLa, minLo, maxLo };

  const proj = (la, lo) => [
    ((lo - minLo) / (maxLo - minLo)) * 740 + 30,
    ((maxLa - la) / (maxLa - minLa)) * 420 + 30
  ];

  let html = `
    <defs>
      <pattern id="gridPat" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#C5D5CA" stroke-width="0.8"/>
      </pattern>
      <pattern id="forestH" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="10" stroke="#185C37" stroke-width="2" stroke-opacity="0.35"/>
      </pattern>
    </defs>
    <rect width="800" height="480" fill="url(#gridPat)"/>
    <path d="M 0 398 Q 240 356 440 412 T 800 378" fill="none" stroke="#8FBAD1" stroke-width="10" stroke-opacity="0.42"/>
  `;

  const fPts = c.forestZone.map(([la, lo]) => proj(la, lo));
  const fStr = fPts.map(pt => pt.join(",")).join(" ");
  const fCx = fPts.reduce((s, p) => s + p[0], 0) / fPts.length;
  const fCy = fPts.reduce((s, p) => s + p[1], 0) / fPts.length;
  html += `
    <polygon points="${fStr}" fill="url(#forestH)" stroke="#124A2B" stroke-width="2" stroke-dasharray="7 5"/>
    <text x="${fCx}" y="${fCy - 4}" text-anchor="middle" fill="#124A2B" font-size="11.5" font-weight="700" font-family="Libre Franklin, Source Sans 3, sans-serif">ZONA KAWASAN HUTAN</text>
    <text x="${fCx}" y="${fCy + 12}" text-anchor="middle" fill="#2E6346" font-size="10.5" font-family="Source Sans 3, sans-serif">Batas Overlay</text>
  `;

  c.parcels.forEach(p => {
    const st = getParcelStatus(p);
    const meta = getStatusMeta(st);
    const isSel = p.id === selectedParcelId;
    const pts = p.coords.map(([la, lo]) => proj(la, lo));
    const ptStr = pts.map(pt => pt.join(",")).join(" ");
    const cx = pts.reduce((s, pt) => s + pt[0], 0) / pts.length;
    const cy = pts.reduce((s, pt) => s + pt[1], 0) / pts.length;

    html += `
      <g class="svg-parcel" data-pid="${p.id}" style="cursor:${isDrawing ? "crosshair" : "pointer"};">
        <polygon points="${ptStr}" fill="${meta.fill}" fill-opacity="${isSel ? 0.72 : 0.48}"
          stroke="${isSel ? "#123C28" : meta.color}" stroke-width="${isSel ? 3.5 : 2}" />
        <rect x="${cx - 38}" y="${cy - 11}" width="76" height="22" rx="5" fill="#FFFFFF" fill-opacity="0.93"/>
        <text x="${cx}" y="${cy + 3}" text-anchor="middle" fill="#14221A" font-size="10.5" font-weight="700" font-family="Source Sans 3, sans-serif">${p.id}</text>
      </g>
    `;
  });

  // Live drawing preview on Offline SVG Map
  if (isDrawing && drawPoints.length > 0) {
    const dPts = drawPoints.map(([la, lo]) => proj(la, lo));
    const ov = drawPoints.length >= 3 && checkForestOverlap(drawPoints, c.forestZone);
    const strokeCol = ov ? "#B83227" : "#123C28";
    if (dPts.length >= 3) {
      html += `<polygon points="${dPts.map(pt => pt.join(",")).join(" ")}" fill="${ov ? "#D8473C" : "#289C65"}" fill-opacity="0.42" stroke="${strokeCol}" stroke-width="2.6" stroke-dasharray="6 4"/>`;
    } else if (dPts.length === 2) {
      html += `<line x1="${dPts[0][0]}" y1="${dPts[0][1]}" x2="${dPts[1][0]}" y2="${dPts[1][1]}" stroke="${strokeCol}" stroke-width="2.4" stroke-dasharray="5 4"/>`;
    }
    dPts.forEach(([x, y]) => {
      html += `<circle cx="${x}" cy="${y}" r="5.5" fill="${ov ? "#B83227" : "#C88A1E"}" stroke="#FFFFFF" stroke-width="2"/>`;
    });
  }

  svg.innerHTML = html;
  svg.querySelectorAll(".svg-parcel").forEach(el => {
    el.addEventListener("click", (e) => {
      if (isDrawing) return; // bubble to svg click handler
      e.stopPropagation();
      selectParcel(el.dataset.pid);
    });
  });
}

function setMapLayerMode(offlineVector, notify = true) {
  useOfflineVectorMap = offlineVector;
  document.getElementById("offlineMapStage").hidden = !offlineVector;
  document.getElementById("btnLayerSat").classList.toggle("active", !offlineVector);
  document.getElementById("btnLayerOffline").classList.toggle("active", offlineVector);
  if (!offlineVector && leafletMap) setTimeout(() => leafletMap.invalidateSize(), 60);
  if (notify) showToast(offlineVector ? "Beralih ke Peta Vektor Offline (tanpa sinyal)." : "Beralih ke Citra Satelit Esri.");
}

// =====================================================================
// PARCEL INSPECTOR
// =====================================================================
function selectParcel(id) {
  const list = getParcels();
  const p = list.find(i => i.id === id) || list[0];
  const hasParcel = Boolean(p);

  ["btnEditParcel", "btnRedrawParcel", "btnDeleteParcel", "btnOpenFarmerCard", "btnDownloadSingleGeo"].forEach(bid => {
    const el = document.getElementById(bid);
    if (el) el.disabled = !hasParcel;
  });

  if (!p) {
    selectedParcelId = null;
    document.getElementById("insId").textContent = "KOSONG";
    document.getElementById("insFarmer").textContent = "Belum ada persil";
    document.getElementById("insVillage").textContent = "Klik + Gambar Poligon untuk mulai";
    document.getElementById("insArea").textContent = "0,00 Ha";
    document.getElementById("insLegal").textContent = "-";
    document.getElementById("insCentroid").textContent = "-";
    document.getElementById("insStatusBadge").textContent = "Kosong";
    document.getElementById("insStatusBadge").className = "status-badge pending";
    document.getElementById("insForestAlert").hidden = true;
    document.getElementById("insDocProgress").textContent = "0/4";
    document.getElementById("insChecklist").innerHTML = "";
    renderMapPolygons();
    return;
  }

  selectedParcelId = p.id;
  const st = getParcelStatus(p);
  const meta = getStatusMeta(st);
  const [clat, clng] = getCentroid(p.coords);

  document.getElementById("insId").textContent = p.id;
  document.getElementById("insFarmer").textContent = p.farmer;
  document.getElementById("insVillage").textContent = `Desa ${p.village} • ${getCluster().district}`;
  document.getElementById("insArea").textContent = `${Number(p.areaHa).toFixed(2).replace(".", ",")} Ha`;
  document.getElementById("insLegal").textContent = p.legalType;
  document.getElementById("insCentroid").textContent = `${clat.toFixed(3)}, ${clng.toFixed(3)}`;

  const badge = document.getElementById("insStatusBadge");
  badge.textContent = meta.label;
  badge.className = "status-badge " + st;

  document.getElementById("insForestAlert").hidden = !p.forestOverlap;

  const docLabels = [
    { key: "polygon", label: `Poligon GPS Valid (${p.coords.length} titik, <25 Ha)` },
    { key: "ktp", label: "Identitas Pekebun (KTP/KK Terarsip)" },
    { key: "landDoc", label: `Alas Hak Lahan (${p.legalType})` },
    { key: "noForest", label: "Verifikasi Bebas Kawasan Hutan (APL)" }
  ];

  const doneCount = docLabels.filter(d => p.docs[d.key]).length;
  document.getElementById("insDocProgress").textContent = `${doneCount}/${docLabels.length}`;

  const listEl = document.getElementById("insChecklist");
  listEl.innerHTML = docLabels.map(d => {
    const disabled = d.key === "noForest" && p.forestOverlap;
    return `
      <label class="check-row">
        <span class="check-left">
          <input type="checkbox" data-dockey="${d.key}" ${p.docs[d.key] ? "checked" : ""} ${disabled ? "disabled" : ""} />
          <span>${d.label}</span>
        </span>
        <span class="mono" style="font-size:11px;color:${p.docs[d.key] ? "#1E7A4E" : "#B83227"}">${p.docs[d.key] ? "OK" : "KURANG"}</span>
      </label>
    `;
  }).join("");

  listEl.querySelectorAll("input[type='checkbox']").forEach(chk => {
    chk.addEventListener("change", () => {
      p.docs[chk.dataset.dockey] = chk.checked;
      saveClusters();
      refreshDashboardAll();
      showToast(`Checklist ${p.id} diperbarui — grafik kesiapan otomatis diperbarui.`);
    });
  });

  renderMapPolygons();
}

// =====================================================================
// FULL CRUD MODALS (CREATE • EDIT • DELETE • RESET DEMO)
// =====================================================================
function openParcelModal(mode = "create", parcelId = null, drawnCoords = null) {
  modalMode = mode;
  modalEditingId = parcelId;
  modalDraftCoords = drawnCoords;

  const modal = document.getElementById("parcelModal");
  const badge = document.getElementById("parcelModalBadge");
  const title = document.getElementById("parcelModalTitle");
  const summary = document.getElementById("modalGeoSummary");
  const drawBtn = document.getElementById("btnModalDrawOnMap");
  const saveBtn = document.getElementById("btnSaveParcelModal");

  if (mode === "edit") {
    const p = getParcels().find(i => i.id === parcelId);
    if (!p) return;
    badge.textContent = `Edit Persil • ${p.id}`;
    title.textContent = `Perbarui Data ${p.farmer}`;
    saveBtn.textContent = "Simpan Perubahan";
    drawBtn.textContent = "Ubah Bentuk Poligon di Peta";
    drawBtn.hidden = false;

    document.getElementById("mFarmer").value = p.farmer;
    document.getElementById("mVillage").value = p.village;
    document.getElementById("mArea").value = Number(p.areaHa).toFixed(2);
    document.getElementById("mYear").value = p.plantYear || 2016;
    document.getElementById("mLegal").value = p.legalType;
    document.getElementById("mPolyMeta").value = `${p.coords.length} titik koordinat WGS84`;
    document.getElementById("mDocPoly").checked = Boolean(p.docs.polygon);
    document.getElementById("mDocKtp").checked = Boolean(p.docs.ktp);
    document.getElementById("mDocLand").checked = Boolean(p.docs.landDoc);
    document.getElementById("mDocForest").checked = Boolean(p.docs.noForest);
    document.getElementById("mDocForest").disabled = Boolean(p.forestOverlap);

    summary.className = p.forestOverlap ? "modal-geo-summary warn" : "modal-geo-summary";
    summary.innerHTML = p.forestOverlap
      ? `<strong>Flag Kawasan Hutan:</strong> Poligon (${p.coords.length} titik) menyentuh batas kawasan hutan. Gunakan <em>Ubah Bentuk Poligon di Peta</em> jika batas keliru.`
      : `<strong>Poligon Aman (APL):</strong> Terbentuk dari ${p.coords.length} titik koordinat WGS84 di ${getCluster().name}.`;
  } else {
    const newId = nextParcelId();
    const hasDrawn = Array.isArray(drawnCoords) && drawnCoords.length >= 3;
    const estHa = hasDrawn ? Math.max(0.1, Number(calcAreaHa(drawnCoords).toFixed(2))) : 2.35;
    const ov = hasDrawn ? checkForestOverlap(drawnCoords, getCluster().forestZone) : false;

    badge.textContent = `Tambah Persil Baru • ${newId}`;
    title.textContent = hasDrawn ? "Simpan Poligon Hasil Gambar Peta" : "Tambah Data Persil Kebun Baru";
    saveBtn.textContent = "Simpan Persil";
    drawBtn.textContent = "Gambar Poligon di Peta";
    drawBtn.hidden = hasDrawn;

    document.getElementById("mFarmer").value = "";
    document.getElementById("mVillage").value = getParcels()[0] ? getParcels()[0].village : "Benua Puhun";
    document.getElementById("mArea").value = estHa.toFixed(2);
    document.getElementById("mYear").value = "2016";
    document.getElementById("mLegal").value = "SKT Desa";
    document.getElementById("mPolyMeta").value = hasDrawn ? `${drawnCoords.length} titik hasil gambar langsung` : "9 titik organik otomatis (APL)";
    document.getElementById("mDocPoly").checked = true;
    document.getElementById("mDocKtp").checked = true;
    document.getElementById("mDocLand").checked = true;
    document.getElementById("mDocForest").checked = !ov;
    document.getElementById("mDocForest").disabled = ov;

    summary.className = ov ? "modal-geo-summary warn" : "modal-geo-summary";
    summary.innerHTML = hasDrawn
      ? (ov
          ? `<strong>Terdeteksi Overlap Hutan (${drawnCoords.length} titik • ${estHa.toFixed(2).replace(".", ",")} Ha):</strong> Persil akan ditandai <em>Flag Verifikasi Dinas</em> secara otomatis.`
          : `<strong>Poligon Valid (${drawnCoords.length} titik • ${estHa.toFixed(2).replace(".", ",")} Ha):</strong> Luas dihitung otomatis dari koordinat WGS84 & bebas kawasan hutan (APL).`)
      : `<strong>Tips:</strong> Anda bisa mengisi form cepat ini (poligon organik 9 titik dibuatkan otomatis), atau klik <em>Gambar Poligon di Peta</em> untuk menggambar batas kebun sendiri.`;
  }

  modal.hidden = false;
  document.getElementById("mFarmer").focus();
}

function closeParcelModal() {
  document.getElementById("parcelModal").hidden = true;
  modalDraftCoords = null;
  modalEditingId = null;
}

function openConfirmModal(title, desc, btnLabel, onConfirm) {
  document.getElementById("confirmTitle").textContent = title;
  document.getElementById("confirmDesc").textContent = desc;
  document.getElementById("btnOkConfirm").textContent = btnLabel;
  confirmActionCallback = onConfirm;
  document.getElementById("confirmModal").hidden = false;
}

function closeConfirmModal() {
  document.getElementById("confirmModal").hidden = true;
  confirmActionCallback = null;
}

function promptDeleteParcel(id) {
  const p = getParcels().find(i => i.id === id);
  if (!p) return;
  openConfirmModal(
    `Hapus Persil ${p.id}?`,
    `Data kebun milik ${p.farmer} (Desa ${p.village}, ${Number(p.areaHa).toFixed(2).replace(".", ",")} Ha) akan dihapus dari klaster ${getCluster().name}. Anda dapat mengembalikan data awal kapan saja melalui Reset Data Awal.`,
    "Ya, Hapus Persil",
    () => {
      const c = getCluster();
      c.parcels = c.parcels.filter(i => i.id !== id);
      saveClusters();
      if (selectedParcelId === id) {
        selectedParcelId = c.parcels[0] ? c.parcels[0].id : null;
      }
      refreshDashboardAll();
      showToast(`Persil ${id} berhasil dihapus.`);
    }
  );
}

function promptResetDemo() {
  openConfirmModal(
    "Reset Data ke Kondisi Awal?",
    "Semua perubahan data persil, klaster baru, dan antrean offline akan dikembalikan ke data awal 3 klaster Kalimantan Timur.",
    "Ya, Reset Data",
    () => {
      localStorage.removeItem(STORAGE_KEY_CLUSTERS);
      localStorage.removeItem(STORAGE_KEY_QUEUE);
      clusters = JSON.parse(JSON.stringify(DEFAULT_CLUSTERS));
      offlineQueue = [];
      activeClusterId = clusters[0].id;
      selectedParcelId = clusters[0].parcels[0].id;
      populateClusterSelect();
      renderPortalClusterCards();
      refreshDashboardAll();
      if (leafletMap) leafletMap.setView(getCluster().center, 15);
      showToast("Data SawitTrace ID berhasil dikembalikan ke kondisi awal.");
    }
  );
}

// =====================================================================
// GEOJSON EXPORT, IMPORT & OFFLINE QUEUE
// =====================================================================
function parcelsToGeoJSON(list) {
  const c = getCluster();
  return {
    type: "FeatureCollection",
    name: `SawitTrace_ID_${c.code}_eSTDB`,
    crs: { type: "name", properties: { name: "urn:ogc:def:crs:OGC:1.3:CRS84" } },
    features: list.map(p => ({
      type: "Feature",
      properties: {
        parcel_id: p.id, cluster: c.name, farmer_name: p.farmer, village: p.village,
        area_ha: p.areaHa, legal_doc: p.legalType, plant_year: p.plantYear,
        vertex_count: p.coords.length,
        forest_flag: p.forestOverlap, estdb_status: getStatusMeta(getParcelStatus(p)).label
      },
      geometry: {
        type: "Polygon",
        coordinates: [[...p.coords.map(([la, lo]) => [lo, la]), [p.coords[0][1], p.coords[0][0]]]]
      }
    }))
  };
}

function downloadFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function nextParcelId() {
  const c = getCluster();
  const region = REGION_PRESETS[c.region || c.id];
  const prefix = region ? region.prefix : `ST-${(c.code || "KLT").replace(/[^A-Z0-9]/gi, "").slice(-3).toUpperCase()}-`;
  let maxNum = 0;
  getParcels().forEach(p => {
    const m = p.id.match(/(\d+)$/);
    if (m) maxNum = Math.max(maxNum, Number(m[1]));
  });
  offlineQueue.forEach(q => {
    const m = q.parcel.id.match(/(\d+)$/);
    if (m) maxNum = Math.max(maxNum, Number(m[1]));
  });
  return prefix + String(maxNum + 1).padStart(3, "0");
}

function openClusterModal(mode = "create") {
  clusterModalMode = mode;
  const modal = document.getElementById("clusterModal");
  const badge = document.getElementById("clusterModalBadge");
  const title = document.getElementById("clusterModalTitle");
  const saveBtn = document.getElementById("btnSaveClusterModal");
  const seedWrap = document.getElementById("cSeedWrap");
  const regionSel = document.getElementById("cRegion");

  if (mode === "edit") {
    const c = getCluster();
    badge.textContent = `Edit Klaster • ${c.code}`;
    title.textContent = `Perbarui ${c.name}`;
    saveBtn.textContent = "Simpan Perubahan";
    seedWrap.hidden = true;
    regionSel.disabled = true;
    document.getElementById("cName").value = c.name;
    document.getElementById("cCode").value = c.code;
    regionSel.value = c.region || (REGION_PRESETS[c.id] ? c.id : "kukar");
    document.getElementById("cTargetHa").value = c.targetHa || 300;
    document.getElementById("cDesc").value = c.desc || "";
  } else {
    badge.textContent = "Tambah Klaster Koperasi";
    title.textContent = "Buat Klaster Koperasi Baru";
    saveBtn.textContent = "Buat Klaster";
    seedWrap.hidden = false;
    regionSel.disabled = false;
    regionSel.value = "ppu";
    const num = String(clusters.length + 1).padStart(3, "0");
    document.getElementById("cName").value = "";
    document.getElementById("cCode").value = `ID-PPU-${num}`;
    document.getElementById("cTargetHa").value = "250";
    document.getElementById("cDesc").value = "Koperasi sawit rakyat dalam pendampingan pemetaan kebun bersama dan penataan arsip digital siap e-STDB.";
    const emptyRadio = document.querySelector('input[name="cSeedMode"][value="empty"]');
    if (emptyRadio) emptyRadio.checked = true;
  }

  modal.hidden = false;
  document.getElementById("cName").focus();
}

function closeClusterModal() {
  document.getElementById("clusterModal").hidden = true;
}

function promptDeleteCluster() {
  if (clusters.length <= 1) {
    showToast("Minimal harus ada 1 klaster aktif.");
    return;
  }
  const c = getCluster();
  openConfirmModal(
    `Hapus Klaster "${c.name}"?`,
    `Klaster ${c.name} (${c.parcels.length} persil) akan dihapus dari daftar. Anda dapat mengembalikan data bawaan kapan saja melalui Reset Data Awal.`,
    "Ya, Hapus Klaster",
    () => {
      clusters = clusters.filter(item => item.id !== c.id);
      offlineQueue = offlineQueue.filter(q => q.clusterId !== c.id);
      activeClusterId = clusters[0].id;
      selectedParcelId = clusters[0].parcels[0] ? clusters[0].parcels[0].id : null;
      saveClusters();
      saveQueue();
      populateClusterSelect();
      renderPortalClusterCards();
      refreshDashboardAll();
      if (leafletMap) leafletMap.setView(getCluster().center, 15);
      showToast(`Klaster ${c.name} berhasil dihapus.`);
    }
  );
}

function handleImportedParcel(newParcel) {
  const c = getCluster();
  const overlap = checkForestOverlap(newParcel.coords, c.forestZone);
  newParcel.forestOverlap = overlap;
  newParcel.docs.noForest = !overlap;

  const resEl = document.getElementById("importResult");
  if (resEl && activeView === "import") resEl.hidden = false;

  if (isOfflineMode) {
    offlineQueue.push({ clusterId: c.id, parcel: newParcel });
    saveQueue();
    refreshDashboardAll();
    if (resEl && activeView === "import") {
      resEl.className = "import-result";
      resEl.innerHTML = `<strong>Masuk Antrean Offline (${newParcel.id}):</strong> Tersimpan di <code>localStorage</code> perangkat sampai sinyal kembali.`;
    }
    showToast(`Mode Offline: ${newParcel.id} disimpan di antrean lokal.`);
    return;
  }

  c.parcels.push(newParcel);
  saveClusters();
  selectedParcelId = newParcel.id;
  refreshDashboardAll();

  if (resEl && activeView === "import") {
    if (overlap) {
      resEl.className = "import-result warn";
      resEl.innerHTML = `<strong>${newParcel.id} Flag Kawasan Hutan:</strong> Poligon (${newParcel.coords.length} titik) menyentuh batas kawasan hutan — otomatis ditandai <em>Perlu Verifikasi Dinas</em>.`;
    } else {
      resEl.className = "import-result";
      resEl.innerHTML = `<strong>${newParcel.id} Berhasil Divalidasi (${Number(newParcel.areaHa).toFixed(2).replace(".", ",")} Ha • ${newParcel.coords.length} titik):</strong> Bebas kawasan hutan (APL) dan masuk ke Peta &amp; Dashboard.`;
    }
  }
  showToast(`Persil ${newParcel.id} ditambahkan ke ${c.name}.`);
}

function renderQueuePanel() {
  document.getElementById("queueCountText").textContent = String(offlineQueue.length);
  const list = document.getElementById("queueList");
  if (offlineQueue.length === 0) {
    list.innerHTML = `<p style="margin:0;">Tidak ada data tertahan. Aktifkan <em>Mode Offline Kebun</em> di sidebar kiri bawah untuk menguji antrean lokal.</p>`;
    return;
  }
  list.innerHTML = offlineQueue.map(q => `
    <div class="queue-item">
      <span><strong>${q.parcel.id}</strong> — ${q.parcel.farmer} (${Number(q.parcel.areaHa).toFixed(2).replace(".", ",")} Ha)</span>
      <span class="mono">OFFLINE QUEUE</span>
    </div>
  `).join("");
}

function syncOfflineQueue() {
  if (isOfflineMode) {
    showToast("Matikan Mode Offline Kebun terlebih dahulu untuk menyinkronkan.");
    return;
  }
  if (offlineQueue.length === 0) {
    showToast("Semua data sudah tersinkron.");
    return;
  }
  const count = offlineQueue.length;
  offlineQueue.forEach(item => {
    const target = clusters.find(cl => cl.id === item.clusterId) || getCluster();
    target.parcels.push(item.parcel);
  });
  offlineQueue = [];
  saveClusters();
  saveQueue();
  const parcels = getParcels();
  selectedParcelId = parcels.length ? parcels[parcels.length - 1].id : null;
  refreshDashboardAll();
  showToast(`${count} persil berhasil disinkronkan dari antrean offline.`);
}

// =====================================================================
// FARMER QR PASSPORT (REAL ISO SCANNABLE QR + ORGANIC MINI POLYGON)
// =====================================================================
function populatePassportSelect() {
  const sel = document.getElementById("passportParcelSelect");
  const list = getParcels();
  sel.innerHTML = list.length
    ? list.map(p => `<option value="${p.id}">${p.id} — ${p.farmer} (${Number(p.areaHa).toFixed(2).replace(".", ",")} Ha)</option>`).join("")
    : `<option value="">Belum ada persil di klaster ini</option>`;
  if (selectedParcelId) sel.value = selectedParcelId;
}

function generateQrSvg(text) {
  if (typeof window.qrcode === "function") {
    try {
      const qr = window.qrcode(0, "M");
      qr.addData(text);
      qr.make();
      const n = qr.getModuleCount();
      const cell = 4, dim = n * cell;
      let rects = "";
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          if (qr.isDark(r, c)) rects += `<rect x="${c * cell}" y="${r * cell}" width="${cell}" height="${cell}" fill="#123C28"/>`;
        }
      }
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim} ${dim}" width="92" height="92" shape-rendering="crispEdges">${rects}</svg>`;
    } catch (e) {}
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 84 84" width="92" height="92"><rect width="84" height="84" fill="#F2F7F3"/><rect x="8" y="8" width="22" height="22" fill="none" stroke="#123C28" stroke-width="5"/><rect x="54" y="8" width="22" height="22" fill="none" stroke="#123C28" stroke-width="5"/><rect x="8" y="54" width="22" height="22" fill="none" stroke="#123C28" stroke-width="5"/><rect x="38" y="38" width="12" height="12" fill="#123C28"/></svg>`;
}

function renderPassportView() {
  const list = getParcels();
  const p = list.find(i => i.id === selectedParcelId) || list[0];
  const c = getCluster();
  if (!p) {
    document.getElementById("passportShareUrl").value = `${window.location.origin}${window.location.pathname}`;
    document.getElementById("pcId").textContent = "BELUM ADA PERSIL";
    document.getElementById("pcFarmer").textContent = c.name;
    document.getElementById("pcLoc").textContent = c.district;
    document.getElementById("pcArea").textContent = "0,00 Ha";
    document.getElementById("pcGps").textContent = `${c.center[0].toFixed(4)}, ${c.center[1].toFixed(4)}`;
    document.getElementById("pcLegal").textContent = "-";
    document.getElementById("pcForest").textContent = "-";
    document.getElementById("pcCoopFoot").textContent = `${c.name} • Paspor Digital SawitTrace`;
    document.getElementById("pcBadge").textContent = "KOSONG";
    document.getElementById("pcBadge").className = "pc-badge pending";
    document.getElementById("pcPct").textContent = "0%";
    document.getElementById("pcProgFill").style.width = "0%";
    document.getElementById("pcNote").textContent = "Tambahkan atau gambar poligon persil pada klaster ini untuk menerbitkan Kartu QR.";
    document.getElementById("pcQrSvg").innerHTML = generateQrSvg(`${window.location.origin}${window.location.pathname}`);
    document.getElementById("pcMiniPoly").innerHTML = `<text x="90" y="42" text-anchor="middle" fill="#607368" font-size="10" font-family="Source Sans 3, sans-serif">Belum ada poligon</text>`;
    return;
  }
  const st = getParcelStatus(p);
  const meta = getStatusMeta(st);
  const [clat, clng] = getCentroid(p.coords);
  const docsDone = Object.values(p.docs).filter(Boolean).length;
  const pct = Math.round((docsDone / 4) * 100);

  document.getElementById("passportParcelSelect").value = p.id;
  const shareUrl = `${window.location.origin}${window.location.pathname}?kartu=${encodeURIComponent(p.id)}`;
  document.getElementById("passportShareUrl").value = shareUrl;

  document.getElementById("pcId").textContent = p.id;
  document.getElementById("pcFarmer").textContent = p.farmer;
  document.getElementById("pcLoc").textContent = `Desa ${p.village} • ${c.district}`;
  document.getElementById("pcArea").textContent = `${Number(p.areaHa).toFixed(2).replace(".", ",")} Ha`;
  document.getElementById("pcGps").textContent = `${clat.toFixed(4)}, ${clng.toFixed(4)}`;
  document.getElementById("pcLegal").textContent = p.legalType;
  document.getElementById("pcForest").textContent = p.forestOverlap ? "Perlu Verifikasi Dinas" : "Bebas Hutan (APL)";
  document.getElementById("pcForest").style.color = p.forestOverlap ? "#B83227" : "#1E7A4E";
  document.getElementById("pcCoopFoot").textContent = `${c.name} • Paspor Digital SawitTrace`;

  const badge = document.getElementById("pcBadge");
  badge.textContent = meta.label.toUpperCase();
  badge.className = "pc-badge " + st;

  document.getElementById("pcPct").textContent = pct + "%";
  document.getElementById("pcProgFill").style.width = pct + "%";
  document.getElementById("pcNote").textContent =
    st === "ready" ? "Poligon & berkas lengkap — siap diunggah pengurus ke portal e-STDB."
    : st === "flag" ? "Berbatasan zona kawasan hutan — menunggu verifikasi Dinas/BPN."
    : "Poligon terpetakan — masih perlu melengkapi salinan KTP atau alas hak lahan.";

  document.getElementById("pcQrSvg").innerHTML = generateQrSvg(shareUrl);

  const lats = p.coords.map(pt => pt[0]), lngs = p.coords.map(pt => pt[1]);
  const minLa = Math.min(...lats), maxLa = Math.max(...lats);
  const minLo = Math.min(...lngs), maxLo = Math.max(...lngs);
  const spanLa = Math.max(0.0005, maxLa - minLa), spanLo = Math.max(0.0005, maxLo - minLo);
  const pts = p.coords.map(([la, lo]) => `${(24 + ((lo - minLo) / spanLo) * 132).toFixed(1)},${(58 - ((la - minLa) / spanLa) * 44).toFixed(1)}`).join(" ");
  document.getElementById("pcMiniPoly").innerHTML = `
    <polygon points="${pts}" fill="${meta.fill}" fill-opacity="0.45" stroke="${meta.color}" stroke-width="2.2"/>
    <text x="90" y="70" text-anchor="middle" fill="#466052" font-size="8.5" font-weight="600" font-family="Source Sans 3, sans-serif">WGS84 • ${p.coords.length} TITIK</text>
  `;
}

// =====================================================================
// COST CALCULATOR (0-CAPABLE + DIRECT TYPING + SLIDER 2-WAY SYNC)
// =====================================================================
function updateCalculator() {
  const ha = Math.max(0, Number(document.getElementById("inputHa").value) || 0);
  const farmers = Math.max(0, Number(document.getElementById("inputFarmers").value) || 0);
  cofundPct = Math.min(100, Math.max(0, Number(document.getElementById("inputCofund").value) || 0));

  document.getElementById("rangeHa").value = String(Math.min(1000, ha));
  document.getElementById("rangeFarmers").value = String(Math.min(500, farmers));
  document.querySelectorAll("[data-cofund]").forEach(btn => {
    btn.classList.toggle("active", Number(btn.dataset.cofund) === cofundPct);
  });

  const onboard = ha * 120000;
  const saas = ha * 50000;
  const audit = ha > 0 ? 9000000 : 0;
  const totalY1 = onboard + saas + audit;
  const recurY2 = saas + audit;

  document.getElementById("outOnboard").textContent = formatIDR(onboard);
  document.getElementById("outSaas").textContent = formatIDR(saas);
  document.getElementById("outAudit").textContent = formatIDR(audit);
  document.getElementById("outTotalY1").textContent = formatIDR(totalY1);
  document.getElementById("outRecur").textContent = formatIDR(recurY2) + " / thn";

  if (ha === 0 || farmers === 0) {
    document.getElementById("outPerFarmer").textContent = "Rp0";
    document.getElementById("outPerFarmerSub").innerHTML = ha === 0
      ? "Masukkan luas kebun > 0 Ha untuk menghitung biaya"
      : "Masukkan jumlah petani > 0 untuk hitung patungan/petani";
    document.getElementById("outSavingsPct").textContent = "0%";
    document.getElementById("outSavingsSub").textContent = "Belum ada simulasi aktif (nilai 0)";
  } else {
    const farmerY1 = (totalY1 * (1 - cofundPct / 100)) / farmers;
    const farmerY2 = (recurY2 * (1 - cofundPct / 100)) / farmers;
    const savingPct = Math.max(0, Math.min(100, Math.round((1 - farmerY1 / 5000000) * 100)));
    document.getElementById("outPerFarmer").textContent = formatIDR(farmerY1);
    document.getElementById("outPerFarmerSub").innerHTML = `per petani di Y1 (<span id="outRecurFarmer">${formatIDR(farmerY2)}</span>/thn di Y2+)`;
    document.getElementById("outSavingsPct").textContent = `~${savingPct}%`;
    document.getElementById("outSavingsSub").textContent = "Dibanding beban mandiri Rp4–6 jt/petani";
  }
}

function updateCountdown() {
  const target = new Date("2029-03-19T00:00:00+08:00");
  const months = Math.max(0, Math.floor((target - new Date()) / (1000 * 60 * 60 * 24 * 30)));
  const el = document.getElementById("ispoCountdown");
  if (el) el.textContent = "Aktif • Siap e-STDB";
  const pEl = document.getElementById("portalCountdown");
  if (pEl) pEl.textContent = `Mar 2029 (~${months} bln)`;
}

// =====================================================================
// INIT & EVENT LISTENERS
// =====================================================================
document.addEventListener("DOMContentLoaded", () => {
  updateCountdown();
  populateClusterSelect();
  renderPortalClusterCards();
  updateCalculator();

  // Portal -> Dashboard CTAs
  document.querySelectorAll("[data-open-dash]").forEach(btn => {
    btn.addEventListener("click", () => openDashboard(btn.dataset.openDash));
  });
  const portalAddBtn = document.getElementById("btnPortalAddCluster");
  if (portalAddBtn) {
    portalAddBtn.addEventListener("click", () => {
      openDashboard("overview");
      openClusterModal("create");
    });
  }

  // Back to Portal & Reset Demo
  document.getElementById("btnReturnPortal").addEventListener("click", openPortal);
  document.getElementById("btnBackPortal").addEventListener("click", (e) => { e.preventDefault(); openPortal(); });
  document.getElementById("btnResetDemo").addEventListener("click", promptResetDemo);

  // Sidebar Navigation & Quick Goto
  document.querySelectorAll(".side-btn").forEach(btn => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });
  document.querySelectorAll("[data-goto]").forEach(btn => {
    btn.addEventListener("click", () => switchView(btn.dataset.goto));
  });

  // Mobile Drawer
  document.getElementById("btnOpenSidebar").addEventListener("click", openMobileSidebar);
  document.getElementById("btnCloseSidebar").addEventListener("click", closeMobileSidebar);
  document.getElementById("sidebarBackdrop").addEventListener("click", closeMobileSidebar);

  // Cluster Switcher & Cluster CRUD
  document.getElementById("clusterSelect").addEventListener("change", (e) => {
    if (isDrawing) cancelDrawing(false);
    activeClusterId = e.target.value;
    selectedParcelId = getParcels()[0] ? getParcels()[0].id : null;
    refreshDashboardAll();
    if (leafletMap) leafletMap.setView(getCluster().center, 15);
    showToast(`Beralih ke ${getCluster().name}.`);
  });

  document.getElementById("btnAddCluster").addEventListener("click", () => openClusterModal("create"));
  document.getElementById("btnEditCluster").addEventListener("click", () => openClusterModal("edit"));
  document.getElementById("btnDeleteCluster").addEventListener("click", promptDeleteCluster);
  document.getElementById("btnCloseClusterModal").addEventListener("click", closeClusterModal);
  document.getElementById("btnCancelClusterModal").addEventListener("click", closeClusterModal);
  document.getElementById("clusterModal").addEventListener("click", (e) => {
    if (e.target.id === "clusterModal") closeClusterModal();
  });
  document.getElementById("cRegion").addEventListener("change", (e) => {
    if (clusterModalMode !== "create") return;
    const reg = REGION_PRESETS[e.target.value];
    if (reg) {
      document.getElementById("cCode").value = reg.codePrefix + String(clusters.length + 1).padStart(3, "0");
    }
  });
  document.getElementById("clusterCrudForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cName").value.trim();
    const code = document.getElementById("cCode").value.trim().toUpperCase();
    const regionKey = document.getElementById("cRegion").value;
    const targetHa = Math.max(1, Number(document.getElementById("cTargetHa").value) || 300);
    const desc = document.getElementById("cDesc").value.trim();

    if (clusterModalMode === "edit") {
      const c = getCluster();
      c.name = name;
      c.code = code;
      c.targetHa = targetHa;
      c.desc = desc;
      saveClusters();
      populateClusterSelect();
      renderPortalClusterCards();
      closeClusterModal();
      refreshDashboardAll();
      showToast(`Klaster ${name} berhasil diperbarui.`);
      return;
    }

    const reg = REGION_PRESETS[regionKey] || REGION_PRESETS.kukar;
    const jitter = ((clusters.length % 5) - 2) * 0.008;
    const center = [Number((reg.center[0] + jitter).toFixed(4)), Number((reg.center[1] + jitter * 0.7).toFixed(4))];
    const forestZone = makeOrganicForestZone(center[0], center[1]);
    const seedMode = document.querySelector('input[name="cSeedMode"]:checked')?.value || "empty";
    const newId = "cl_" + Date.now().toString(36);

    const initialParcels = [];
    if (seedMode === "sample") {
      const c1 = makeOrganicPolygon(center[0] + 0.0012, center[1] - 0.0045, 2.4, 3);
      const c2 = makeOrganicPolygon(center[0] - 0.0016, center[1] - 0.0018, 2.8, 7);
      initialParcels.push(
        { id: `${reg.prefix}001`, farmer: "H. Ahmad Fauzi", village: "Desa Utama", areaHa: Number(calcAreaHa(c1).toFixed(2)), legalType: "SHM", plantYear: 2016, forestOverlap: checkForestOverlap(c1, forestZone), docs: { polygon: true, ktp: true, landDoc: true, noForest: !checkForestOverlap(c1, forestZone) }, coords: c1 },
        { id: `${reg.prefix}002`, farmer: "Mulyono", village: "Desa Utama", areaHa: Number(calcAreaHa(c2).toFixed(2)), legalType: "SKT Desa", plantYear: 2018, forestOverlap: checkForestOverlap(c2, forestZone), docs: { polygon: true, ktp: true, landDoc: false, noForest: !checkForestOverlap(c2, forestZone) }, coords: c2 }
      );
    }

    clusters.push({
      id: newId,
      region: regionKey,
      code,
      name,
      district: reg.district,
      photo: reg.photo,
      photoFallback: reg.photoFallback,
      targetHa,
      center,
      forestZone,
      desc,
      parcels: initialParcels
    });
    activeClusterId = newId;
    selectedParcelId = initialParcels[0] ? initialParcels[0].id : null;
    saveClusters();
    populateClusterSelect();
    renderPortalClusterCards();
    closeClusterModal();
    refreshDashboardAll();
    if (leafletMap) leafletMap.setView(center, 15);
    showToast(`Klaster baru "${name}" berhasil dibuat — siap dipetakan!`);
  });

  // Offline Toggle
  document.getElementById("offlineToggle").addEventListener("change", (e) => {
    isOfflineMode = e.target.checked;
    document.getElementById("networkDot").classList.toggle("offline", isOfflineMode);
    document.getElementById("networkLabel").textContent = isOfflineMode ? "Offline • Antrean Lokal" : "Online • Cloud GIS";
    if (isOfflineMode) setMapLayerMode(true, false);
    refreshDashboardAll();
    showToast(isOfflineMode ? "Mode Offline aktif: peta beralih ke vektor offline & input masuk antrean." : "Mode Online aktif kembali.");
  });

  // Map Layers & Interactive Drawing Controls
  document.getElementById("btnLayerSat").addEventListener("click", () => setMapLayerMode(false));
  document.getElementById("btnLayerOffline").addEventListener("click", () => setMapLayerMode(true));
  document.getElementById("btnStartDraw").addEventListener("click", () => startDrawing(null));
  document.getElementById("btnDrawUndo").addEventListener("click", undoDrawPoint);
  document.getElementById("btnDrawFinish").addEventListener("click", finishDrawing);
  document.getElementById("btnDrawCancel").addEventListener("click", () => cancelDrawing(true));

  // Click-to-draw on Offline SVG Vector Map too!
  document.getElementById("offlineSvgMap").addEventListener("click", (e) => {
    if (!isDrawing || !lastOfflineBounds) return;
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const scaleX = 800 / rect.width;
    const scaleY = 480 / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    const { minLa, maxLa, minLo, maxLo } = lastOfflineBounds;
    const lng = minLo + ((x - 30) / 740) * (maxLo - minLo);
    const lat = maxLa - ((y - 30) / 420) * (maxLa - minLa);
    addDrawPoint(lat, lng);
  });

  // Inspector CRUD & Export Buttons
  document.getElementById("btnEditParcel").addEventListener("click", () => {
    if (selectedParcelId) openParcelModal("edit", selectedParcelId);
  });
  document.getElementById("btnRedrawParcel").addEventListener("click", () => {
    if (selectedParcelId) startDrawing(selectedParcelId);
  });
  document.getElementById("btnDeleteParcel").addEventListener("click", () => {
    if (selectedParcelId) promptDeleteParcel(selectedParcelId);
  });
  document.getElementById("btnOpenFarmerCard").addEventListener("click", () => switchView("kartu"));
  document.getElementById("btnDownloadSingleGeo").addEventListener("click", () => {
    const p = getParcels().find(i => i.id === selectedParcelId);
    if (!p) return;
    downloadFile(`${p.id}_eSTDB.geojson`, JSON.stringify(parcelsToGeoJSON([p]), null, 2), "application/geo+json");
    showToast(`GeoJSON ${p.id} berhasil diunduh.`);
  });
  document.getElementById("btnExportGeoJSON").addEventListener("click", () => {
    downloadFile(`SawitTrace_${getCluster().code}_eSTDB.geojson`, JSON.stringify(parcelsToGeoJSON(getParcels()), null, 2), "application/geo+json");
    showToast(`Ekspor ${getParcels().length} poligon GeoJSON siap e-STDB selesai.`);
  });
  document.getElementById("btnExportCSV").addEventListener("click", () => {
    const header = "ID_Persil,Nama_Pekebun,Desa,Luas_Ha,Titik_Poligon,Alas_Hak,Tahun_Tanam,Overlap_Hutan,Status_eSTDB";
    const rows = getParcels().map(p => [p.id, `"${p.farmer}"`, `"${p.village}"`, p.areaHa, p.coords.length, `"${p.legalType}"`, p.plantYear || "", p.forestOverlap ? "YA_VERIFIKASI_DINAS" : "AMAN_APL", `"${getStatusMeta(getParcelStatus(p)).label}"`].join(","));
    downloadFile(`SawitTrace_${getCluster().code}_ICS.csv`, [header, ...rows].join("\n"), "text/csv;charset=utf-8");
    showToast("Rekap arsip ICS (.csv) diunduh.");
  });

  // ICS Add Parcel + Search/Filter
  document.getElementById("btnAddParcelIcs").addEventListener("click", () => openParcelModal("create"));
  document.getElementById("icsSearch").addEventListener("input", renderIcsTable);
  document.getElementById("icsFilter").addEventListener("change", renderIcsTable);

  // Parcel Create / Edit Modal Listeners
  document.getElementById("btnCloseParcelModal").addEventListener("click", closeParcelModal);
  document.getElementById("btnCancelParcelModal").addEventListener("click", closeParcelModal);
  document.getElementById("parcelModal").addEventListener("click", (e) => {
    if (e.target.id === "parcelModal") closeParcelModal();
  });
  document.getElementById("btnModalDrawOnMap").addEventListener("click", () => {
    const targetId = modalMode === "edit" ? modalEditingId : null;
    closeParcelModal();
    startDrawing(targetId);
  });

  document.getElementById("parcelCrudForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const farmer = document.getElementById("mFarmer").value.trim();
    const village = document.getElementById("mVillage").value.trim();
    const areaHa = Math.max(0.1, Number(document.getElementById("mArea").value));
    const plantYear = Number(document.getElementById("mYear").value);
    const legalType = document.getElementById("mLegal").value;
    const docPoly = document.getElementById("mDocPoly").checked;
    const docKtp = document.getElementById("mDocKtp").checked;
    const docLand = document.getElementById("mDocLand").checked;
    const docForest = document.getElementById("mDocForest").checked;

    if (modalMode === "edit" && modalEditingId) {
      const p = getParcels().find(i => i.id === modalEditingId);
      if (p) {
        p.farmer = farmer;
        p.village = village;
        p.areaHa = areaHa;
        p.plantYear = plantYear;
        p.legalType = legalType;
        p.docs.polygon = docPoly;
        p.docs.ktp = docKtp;
        p.docs.landDoc = docLand;
        p.docs.noForest = p.forestOverlap ? false : docForest;
        saveClusters();
        closeParcelModal();
        refreshDashboardAll();
        showToast(`Data persil ${p.id} berhasil diperbarui.`);
      }
      return;
    }

    // Create new parcel
    const c = getCluster();
    const seed = c.parcels.length + offlineQueue.length + 3;
    let coords = modalDraftCoords;
    if (!coords || coords.length < 3) {
      const [clat, clng] = c.center;
      const offsetLng = -0.0062 + ((seed % 4) * 0.0022);
      const offsetLat = -0.0036 + ((Math.floor(seed / 4) % 3) * 0.0021);
      coords = makeOrganicPolygon(clat + offsetLat, clng + offsetLng, areaHa, seed);
    }
    const ov = checkForestOverlap(coords, c.forestZone);
    const newParcel = {
      id: nextParcelId(),
      farmer,
      village,
      areaHa,
      legalType,
      plantYear,
      forestOverlap: ov,
      docs: { polygon: docPoly, ktp: docKtp, landDoc: docLand, noForest: ov ? false : docForest },
      coords
    };

    closeParcelModal();
    handleImportedParcel(newParcel);
  });

  // Confirm Modal Listeners
  document.getElementById("btnCloseConfirm").addEventListener("click", closeConfirmModal);
  document.getElementById("btnCancelConfirm").addEventListener("click", closeConfirmModal);
  document.getElementById("confirmModal").addEventListener("click", (e) => {
    if (e.target.id === "confirmModal") closeConfirmModal();
  });
  document.getElementById("btnOkConfirm").addEventListener("click", () => {
    const fn = confirmActionCallback;
    closeConfirmModal();
    if (typeof fn === "function") fn();
  });

  // Import & Organic Sample Generators
  const dz = document.getElementById("geoDropzone");
  const fi = document.getElementById("geoFileInput");
  dz.addEventListener("click", () => fi.click());
  dz.addEventListener("dragover", e => { e.preventDefault(); dz.classList.add("dragover"); });
  dz.addEventListener("dragleave", () => dz.classList.remove("dragover"));
  dz.addEventListener("drop", e => { e.preventDefault(); dz.classList.remove("dragover"); if (e.dataTransfer.files[0]) readGeoFile(e.dataTransfer.files[0]); });
  fi.addEventListener("change", () => { if (fi.files[0]) readGeoFile(fi.files[0]); });

  function readGeoFile(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const json = JSON.parse(reader.result);
        const feat = json.type === "FeatureCollection" ? json.features[0] : json;
        const ring = feat?.geometry?.coordinates?.[0];
        if (!ring || ring.length < 3) throw new Error("Invalid");
        const coords = ring.slice(0, ring.length > 3 && ring[0][0] === ring[ring.length - 1][0] && ring[0][1] === ring[ring.length - 1][1] ? -1 : undefined).map(([lo, la]) => [la, lo]);
        const computedHa = Number(calcAreaHa(coords).toFixed(2));
        handleImportedParcel({
          id: feat.properties?.parcel_id || nextParcelId(),
          farmer: feat.properties?.farmer || feat.properties?.nama || "Pekebun QField (Impor)",
          village: feat.properties?.village || "Desa Klaster",
          areaHa: Number(feat.properties?.area_ha || computedHa || 2.15),
          legalType: feat.properties?.legal_doc || "SKT Desa",
          plantYear: Number(feat.properties?.plant_year || 2016),
          forestOverlap: false,
          docs: { polygon: true, ktp: true, landDoc: true, noForest: true },
          coords
        });
      } catch (err) {
        const resEl = document.getElementById("importResult");
        resEl.hidden = false;
        resEl.className = "import-result warn";
        resEl.textContent = "File GeoJSON tidak valid. Pastikan memuat Polygon WGS84.";
      }
    };
    reader.readAsText(file);
  }

  document.getElementById("btnLoadValidGeo").addEventListener("click", () => {
    const [clat, clng] = getCluster().center;
    const seed = getParcels().length + offlineQueue.length + 1;
    const j = (seed % 4) * 0.0014;
    const coords = makeOrganicPolygon(clat - 0.0036, clng - 0.0022 + j, 2.55, seed);
    handleImportedParcel({
      id: nextParcelId(), farmer: "Samsul Bahri", village: "Benua Puhun",
      areaHa: Number(calcAreaHa(coords).toFixed(2)),
      legalType: "SHM", plantYear: 2016, forestOverlap: false,
      docs: { polygon: true, ktp: true, landDoc: true, noForest: true },
      coords
    });
  });

  document.getElementById("btnLoadFlagGeo").addEventListener("click", () => {
    const fz = getCluster().forestZone;
    const [la, lo] = fz[8] || fz[0];
    const seed = getParcels().length + offlineQueue.length + 5;
    const coords = makeOrganicPolygon(la - 0.0004, lo + 0.0008, 2.85, seed);
    handleImportedParcel({
      id: nextParcelId(), farmer: "Rahmat Hidayat", village: "Muara Siran",
      areaHa: Number(calcAreaHa(coords).toFixed(2)),
      legalType: "SKT Desa", plantYear: 2019, forestOverlap: true,
      docs: { polygon: true, ktp: true, landDoc: true, noForest: false },
      coords
    });
  });

  document.getElementById("offlineParcelForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const isForest = document.getElementById("fZone").value === "forest";
    const legal = document.getElementById("fLegal").value;
    const areaReq = Math.max(0.2, Number(document.getElementById("fArea").value));
    const [clat, clng] = getCluster().center;
    const fz = getCluster().forestZone;
    const [fla, flo] = fz[7] || fz[0];
    const seed = getParcels().length + offlineQueue.length + 2;
    const j = (seed % 5) * 0.0011;
    const coords = isForest
      ? makeOrganicPolygon(fla - 0.0002, flo + 0.0007, areaReq, seed)
      : makeOrganicPolygon(clat - 0.0040, clng - 0.0058 + j, areaReq, seed);

    handleImportedParcel({
      id: nextParcelId(),
      farmer: document.getElementById("fFarmer").value.trim(),
      village: document.getElementById("fVillage").value.trim(),
      areaHa: Number(calcAreaHa(coords).toFixed(2)),
      legalType: legal,
      plantYear: Number(document.getElementById("fYear").value),
      forestOverlap: isForest,
      docs: { polygon: true, ktp: true, landDoc: legal !== "Belum Lengkap", noForest: !isForest },
      coords
    });
    e.target.reset();
    document.getElementById("fArea").value = "2.0";
    document.getElementById("fYear").value = "2016";
  });

  document.getElementById("btnQuickSync").addEventListener("click", syncOfflineQueue);
  document.getElementById("btnSyncAllPanel").addEventListener("click", syncOfflineQueue);

  // Farmer Passport Controls
  document.getElementById("passportParcelSelect").addEventListener("change", (e) => {
    selectedParcelId = e.target.value;
    renderPassportView();
  });
  document.getElementById("btnCopyShare").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(document.getElementById("passportShareUrl").value); } catch (e) {}
    showToast("Link Kartu QR Petani disalin — siap dikirim via WhatsApp.");
  });
  document.getElementById("btnPrintPassport").addEventListener("click", () => window.print());
  document.getElementById("btnBackToMap").addEventListener("click", () => { selectParcel(selectedParcelId); switchView("peta"); });

  // Calculator (2-way sync slider <-> manual numeric input + 0 reset)
  document.getElementById("rangeHa").addEventListener("input", (e) => {
    document.getElementById("inputHa").value = e.target.value;
    updateCalculator();
  });
  document.getElementById("inputHa").addEventListener("input", updateCalculator);

  document.getElementById("rangeFarmers").addEventListener("input", (e) => {
    document.getElementById("inputFarmers").value = e.target.value;
    updateCalculator();
  });
  document.getElementById("inputFarmers").addEventListener("input", updateCalculator);

  document.getElementById("inputCofund").addEventListener("input", updateCalculator);
  document.querySelectorAll("[data-cofund]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.getElementById("inputCofund").value = btn.dataset.cofund;
      updateCalculator();
    });
  });
  document.getElementById("btnCalcResetZero").addEventListener("click", () => {
    document.getElementById("inputHa").value = "0";
    document.getElementById("inputFarmers").value = "0";
    document.getElementById("inputCofund").value = "0";
    updateCalculator();
  });

  // Deep-link Routing (?kartu=ST-KUK-001 or ?mode=dashboard)
  const params = new URLSearchParams(window.location.search);
  const kartu = params.get("kartu");
  const mode = params.get("mode");
  if (kartu) {
    for (const cl of clusters) {
      if (cl.parcels.some(p => p.id === kartu)) {
        activeClusterId = cl.id;
        selectedParcelId = kartu;
        openDashboard("kartu", cl.id);
        return;
      }
    }
  } else if (mode === "dashboard") {
    openDashboard("overview");
  }
});
