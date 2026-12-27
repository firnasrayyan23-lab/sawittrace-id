/* =====================================================================
   SawitTrace ID — Portal Transparansi + Enterprise Sidebar Dashboard
   Organic Multi-Vertex GIS Polygons + Interactive Draw + Full CRUD
   100% Sesuai Pilihan A (Model Hybrid Ringan) • Kalimantan Timur
   ===================================================================== */

const STORAGE_KEY_CLUSTERS = "sawittrace_clusters_v5";
const STORAGE_KEY_QUEUE = "sawittrace_offline_queue_v5";

const DEFAULT_CLUSTERS = [
  {
    id: "kukar",
    code: "ID-KUK-014",
    name: "Klaster KUD Rimba Lestari",
    district: "Kutai Kartanegara, Kaltim",
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Perkebunan_kelapa_sawit_milik_rakyat_%281%29.JPG/960px-Perkebunan_kelapa_sawit_milik_rakyat_%281%29.JPG",
    photoFallback: "assets/cluster_kukar.jpg",
    targetHa: 300,
    center: [-0.4918, 116.9522],
    forestZone: [
      [-0.486, 116.9562], [-0.4856, 116.9605], [-0.4864, 116.9652],
      [-0.4895, 116.9665], [-0.4932, 116.9658], [-0.4962, 116.9635],
      [-0.4958, 116.9585], [-0.4935, 116.9568], [-0.4912, 116.9554], [-0.4882, 116.9558]
    ],
    desc: "Klaster sawit swadaya Kecamatan Anggana dalam pendampingan persiapan poligon e-STDB dan arsip ICS menuju wajib ISPO 2029.",
    parcels: [
      { id: "ST-KUK-001", farmer: "H. Supriadi (Demo)", village: "Sungai Meriam", areaHa: 2.93, legalType: "SKT Desa", plantYear: 2014, forestOverlap: false, docs: { polygon: true, ktp: true, landDoc: true, noForest: true }, coords: [[-0.48993, 116.94657], [-0.48958, 116.94607], [-0.48927, 116.94548], [-0.48968, 116.94487], [-0.49017, 116.94463], [-0.49075, 116.94454], [-0.49098, 116.94518], [-0.49087, 116.94584], [-0.49052, 116.94643]] },
      { id: "ST-KUK-002", farmer: "Siti Rahmawati (Demo)", village: "Sungai Meriam", areaHa: 2.14, legalType: "SHM", plantYear: 2016, forestOverlap: false, docs: { polygon: true, ktp: true, landDoc: true, noForest: true }, coords: [[-0.49026, 116.9494], [-0.48966, 116.94943], [-0.48939, 116.9488], [-0.48928, 116.94815], [-0.48975, 116.94783], [-0.49027, 116.94794], [-0.49075, 116.94836], [-0.49065, 116.949]] },
      { id: "ST-KUK-003", farmer: "M. Ridwan (Demo)", village: "Sidomulyo", areaHa: 3.32, legalType: "SKT Desa", plantYear: 2013, forestOverlap: false, docs: { polygon: true, ktp: true, landDoc: false, noForest: true }, coords: [[-0.49255, 116.94682], [-0.49222, 116.94624], [-0.49226, 116.94558], [-0.49245, 116.94481], [-0.49312, 116.94459], [-0.49358, 116.94496], [-0.49388, 116.94548], [-0.49377, 116.94623], [-0.49318, 116.94661]] },
      { id: "ST-KUK-004", farmer: "Ardiansyah (Demo)", village: "Sidomulyo", areaHa: 2.48, legalType: "SHM", plantYear: 2017, forestOverlap: false, docs: { polygon: true, ktp: true, landDoc: true, noForest: true }, coords: [[-0.49308, 116.94995], [-0.49246, 116.94992], [-0.49212, 116.94927], [-0.49232, 116.94865], [-0.49269, 116.9481], [-0.49329, 116.94837], [-0.49359, 116.94895], [-0.49361, 116.94965]] },
      { id: "ST-KUK-005", farmer: "Nurhayati (Demo)", village: "Handil Terusan", areaHa: 3.62, legalType: "SKT Desa", plantYear: 2012, forestOverlap: false, docs: { polygon: true, ktp: false, landDoc: false, noForest: true }, coords: [[-0.48993, 116.95341], [-0.48946, 116.95291], [-0.48906, 116.95228], [-0.48949, 116.95161], [-0.48995, 116.95114], [-0.4906, 116.95109], [-0.49086, 116.9518], [-0.49099, 116.95253], [-0.49054, 116.9531]] },
      { id: "ST-KUK-006", farmer: "Bambang Sutrisno (Demo)", village: "Handil Terusan", areaHa: 2.66, legalType: "SHM", plantYear: 2015, forestOverlap: false, docs: { polygon: true, ktp: true, landDoc: true, noForest: true }, coords: [[-0.49339, 116.95323], [-0.49273, 116.95335], [-0.49233, 116.95271], [-0.49214, 116.95201], [-0.49263, 116.9516], [-0.49326, 116.95147], [-0.49373, 116.95206], [-0.49371, 116.95272]] },
      { id: "ST-KUK-007", farmer: "Junaidi (Demo)", village: "Muara Pantuan", areaHa: 3.46, legalType: "SKT Desa", plantYear: 2018, forestOverlap: true, docs: { polygon: true, ktp: true, landDoc: true, noForest: false }, coords: [[-0.48948, 116.95733], [-0.48907, 116.95681], [-0.48877, 116.95613], [-0.48928, 116.95554], [-0.48979, 116.95515], [-0.49043, 116.9552], [-0.49057, 116.95593], [-0.49063, 116.95665], [-0.49009, 116.95711]] },
      { id: "ST-KUK-008", farmer: "Hendra Kusuma (Demo)", village: "Sungai Meriam", areaHa: 2.26, legalType: "SHM", plantYear: 2019, forestOverlap: false, docs: { polygon: true, ktp: true, landDoc: true, noForest: true }, coords: [[-0.49531, 116.94919], [-0.49491, 116.94874], [-0.49463, 116.94813], [-0.49498, 116.94752], [-0.49547, 116.94736], [-0.49599, 116.94754], [-0.49606, 116.94826], [-0.49584, 116.94891]] }
    ]
  },
  {
    id: "paser",
    code: "ID-PSR-009",
    name: "Klaster Koperasi Bumi Sejahtera",
    district: "Kabupaten Paser, Kaltim",
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Panen_Sawit.jpg/960px-Panen_Sawit.jpg",
    photoFallback: "assets/cluster_paser.jpg",
    targetHa: 260,
    center: [-1.8118, 116.1222],
    forestZone: [
      [-1.8058, 116.1264], [-1.8055, 116.1312], [-1.8072, 116.1358],
      [-1.8115, 116.1364], [-1.8156, 116.1342], [-1.816, 116.1288],
      [-1.8132, 116.1262], [-1.8102, 116.1255], [-1.8078, 116.1268]
    ],
    desc: "Sentra pekebun sawit rakyat wilayah Kuaro–Long Ikis dengan progres kelengkapan SHM/SKT tinggi siap menuju audit eksternal ISPO.",
    parcels: [
      { id: "ST-PSR-001", farmer: "Slamet Riyadi (Demo)", village: "Kerta Bumi", areaHa: 3.12, legalType: "SHM", plantYear: 2014, forestOverlap: false, docs: { polygon: true, ktp: true, landDoc: true, noForest: true }, coords: [[-1.81, 116.11673], [-1.80958, 116.11625], [-1.80925, 116.11564], [-1.80964, 116.11502], [-1.81009, 116.11459], [-1.81068, 116.11461], [-1.81091, 116.11525], [-1.81102, 116.11594], [-1.81057, 116.11644]] },
      { id: "ST-PSR-002", farmer: "Dewi Sartika (Demo)", village: "Kerta Bumi", areaHa: 2.52, legalType: "SHM", plantYear: 2015, forestOverlap: false, docs: { polygon: true, ktp: true, landDoc: true, noForest: true }, coords: [[-1.81031, 116.11966], [-1.80968, 116.11966], [-1.80942, 116.11897], [-1.80937, 116.11827], [-1.80988, 116.11792], [-1.81043, 116.11812], [-1.81095, 116.11859], [-1.81078, 116.1193]] },
      { id: "ST-PSR-003", farmer: "Darmawan (Demo)", village: "Rangan", areaHa: 3.48, legalType: "SHM", plantYear: 2013, forestOverlap: false, docs: { polygon: true, ktp: true, landDoc: true, noForest: true }, coords: [[-1.81262, 116.11707], [-1.81228, 116.11647], [-1.81213, 116.11582], [-1.81237, 116.11502], [-1.81303, 116.1149], [-1.81353, 116.11511], [-1.81397, 116.11558], [-1.81378, 116.11636], [-1.81326, 116.11683]] },
      { id: "ST-PSR-004", farmer: "Syahruddin (Demo)", village: "Rangan", areaHa: 2.72, legalType: "SKT Desa", plantYear: 2017, forestOverlap: false, docs: { polygon: true, ktp: true, landDoc: true, noForest: true }, coords: [[-1.81343, 116.1203], [-1.81278, 116.12033], [-1.81241, 116.11965], [-1.81225, 116.11888], [-1.8128, 116.11858], [-1.81339, 116.11854], [-1.8139, 116.11911], [-1.8138, 116.11982]] },
      { id: "ST-PSR-005", farmer: "Kartini (Demo)", village: "Padang Jaya", areaHa: 2.33, legalType: "SKT Desa", plantYear: 2018, forestOverlap: false, docs: { polygon: true, ktp: true, landDoc: false, noForest: true }, coords: [[-1.81018, 116.12358], [-1.80976, 116.12313], [-1.8095, 116.1225], [-1.80988, 116.12193], [-1.8104, 116.12181], [-1.81096, 116.12195], [-1.81102, 116.12269], [-1.81072, 116.12327]] }
    ]
  },
  {
    id: "kutim",
    code: "ID-KTM-021",
    name: "Klaster Gapoktan Sangatta Hijau",
    district: "Kutai Timur, Kaltim",
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Palm_oil_plantations_ESA19484729.jpeg/960px-Palm_oil_plantations_ESA19484729.jpeg",
    photoFallback: "assets/cluster_kutim.jpg",
    targetHa: 320,
    center: [0.5082, 117.5322],
    forestZone: [
      [0.5138, 117.5364], [0.5142, 117.5415], [0.5124, 117.546],
      [0.5082, 117.5466], [0.5044, 117.5442], [0.5042, 117.5384],
      [0.5068, 117.5362], [0.5096, 117.5356], [0.512, 117.5368]
    ],
    desc: "Tahap awal survei poligon offline untuk pemisahan persil APL dengan zona lindung sebelum pendaftaran e-STDB kolektif.",
    parcels: [
      { id: "ST-KTM-001", farmer: "Yusuf Effendi (Demo)", village: "Teluk Lingga", areaHa: 3.67, legalType: "SHM", plantYear: 2015, forestOverlap: false, docs: { polygon: true, ktp: true, landDoc: true, noForest: true }, coords: [[0.51006, 117.52683], [0.5105, 117.52629], [0.51078, 117.52561], [0.51037, 117.52497], [0.50988, 117.52449], [0.50921, 117.5245], [0.50901, 117.52525], [0.50894, 117.52599], [0.50943, 117.52653]] },
      { id: "ST-KTM-002", farmer: "Rusliansyah (Demo)", village: "Teluk Lingga", areaHa: 2.94, legalType: "SKT Desa", plantYear: 2016, forestOverlap: false, docs: { polygon: true, ktp: true, landDoc: false, noForest: true }, coords: [[0.50944, 117.53012], [0.51009, 117.53015], [0.51046, 117.52942], [0.51051, 117.52862], [0.50995, 117.52832], [0.50931, 117.52826], [0.50896, 117.52899], [0.50894, 117.52975]] },
      { id: "ST-KTM-003", farmer: "Mariani (Demo)", village: "Swarga Bara", areaHa: 2.61, legalType: "SKT Desa", plantYear: 2018, forestOverlap: false, docs: { polygon: true, ktp: true, landDoc: true, noForest: true }, coords: [[0.50715, 117.52696], [0.50749, 117.5264], [0.50765, 117.52569], [0.50708, 117.52524], [0.50651, 117.52521], [0.50598, 117.52552], [0.50606, 117.52627], [0.50652, 117.52678]] },
      { id: "ST-KTM-004", farmer: "Faisal Rahman (Demo)", village: "Swarga Bara", areaHa: 3.34, legalType: "Belum Lengkap", plantYear: 2017, forestOverlap: true, docs: { polygon: true, ktp: true, landDoc: false, noForest: false }, coords: [[0.50963, 117.53758], [0.5102, 117.53724], [0.51073, 117.53675], [0.51053, 117.53601], [0.51022, 117.53546], [0.50964, 117.53523], [0.50922, 117.53583], [0.5089, 117.53647], [0.50917, 117.53711]] },
      { id: "ST-KTM-005", farmer: "Surya Ningsih (Demo)", village: "Singa Gembara", areaHa: 2.84, legalType: "Belum Lengkap", plantYear: 2019, forestOverlap: false, docs: { polygon: true, ktp: false, landDoc: false, noForest: true }, coords: [[0.50695, 117.53074], [0.50751, 117.53039], [0.50741, 117.52961], [0.50711, 117.52887], [0.50645, 117.52888], [0.50604, 117.52932], [0.50586, 117.53003], [0.50633, 117.53063]] }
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
    center: [-0.985, 117.065],
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Perkebunan_kelapa_sawit_milik_rakyat_%281%29.JPG/960px-Perkebunan_kelapa_sawit_milik_rakyat_%281%29.JPG",
    photoFallback: "assets/cluster_kukar.jpg"
  },
  paser: {
    district: "Kabupaten Paser, Kaltim",
    prefix: "ST-PSR-",
    codePrefix: "ID-PSR-",
    center: [-1.792, 116.148],
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Panen_Sawit.jpg/960px-Panen_Sawit.jpg",
    photoFallback: "assets/cluster_paser.jpg"
  },
  kutim: {
    district: "Kutai Timur, Kaltim",
    prefix: "ST-KTM-",
    codePrefix: "ID-KTM-",
    center: [0.532, 117.515],
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Palm_oil_plantations_ESA19484729.jpeg/960px-Palm_oil_plantations_ESA19484729.jpeg",
    photoFallback: "assets/cluster_kutim.jpg"
  },
  berau: {
    district: "Kabupaten Berau, Kaltim",
    prefix: "ST-BRU-",
    codePrefix: "ID-BRU-",
    center: [2.142, 117.465],
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Palm_oil_plantations_ESA19484729.jpeg/960px-Palm_oil_plantations_ESA19484729.jpeg",
    photoFallback: "assets/cluster_kutim.jpg"
  },
  ppu: {
    district: "Penajam Paser Utara (PPU), Kaltim",
    prefix: "ST-PPU-",
    codePrefix: "ID-PPU-",
    center: [-1.298, 116.695],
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
            <div><span>Luas Sampel Terpetakan</span><strong class="num">${area.toFixed(2).replace(".", ",")} Ha</strong></div>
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

  document.getElementById("dashClusterSubtitle").textContent = `${c.name} • ${c.district} (Simulasi Pra-Pilot)`;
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
    { dot: "", text: `${ready} persil di ${c.name} lulus cek spasial multi-titik & kelengkapan dasar e-STDB.`, time: "Pembaruan Klaster • Simulasi Des 2026" },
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
        attribution: "Citra Satelit Esri • SawitTrace ID Kaltim",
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
    }).addTo(leafletMap).bindTooltip("Zona Kawasan Hutan (Simulasi Overlay)", { sticky: true });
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
    <text x="${fCx}" y="${fCy + 12}" text-anchor="middle" fill="#2E6346" font-size="10.5" font-family="Source Sans 3, sans-serif">(Simulasi Overlay)</text>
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
  if (notify) showToast(offlineVector ? "Beralih ke Peta Vektor Offline (zero-signal)." : "Beralih ke Citra Satelit Esri.");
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
      ? `<strong>Flag Kawasan Hutan:</strong> Poligon (${p.coords.length} titik) menyentuh zona hutan simulasi. Gunakan <em>Ubah Bentuk Poligon di Peta</em> jika batas keliru.`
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
    document.getElementById("mVillage").value = getParcels()[0] ? getParcels()[0].village : "Sungai Meriam";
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
    `Data kebun milik ${p.farmer} (Desa ${p.village}, ${Number(p.areaHa).toFixed(2).replace(".", ",")} Ha) akan dihapus dari klaster ${getCluster().name}. Anda tetap bisa memulihkan data contoh kapan saja lewat Reset Data Demo.`,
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
    "Reset Seluruh Data Demo?",
    "Semua perubahan (tambah, edit, hapus, dan antrean offline) akan dikembalikan ke data awal simulasi 3 klaster Kalimantan Timur.",
    "Ya, Reset Demo",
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
      showToast("Data demo SawitTrace ID berhasil dikembalikan ke kondisi awal.");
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
        parcel_id: p.id, cluster: c.name, farmer_demo: p.farmer, village: p.village,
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
    document.getElementById("cDesc").value = "Koperasi sawit swadaya dalam pendampingan pemetaan poligon e-STDB & persiapan wajib ISPO 2029.";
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
    `Klaster ${c.name} (${c.parcels.length} persil) akan dihapus dari daftar. Anda tetap bisa memulihkan klaster bawaan kapan saja lewat Reset Data Demo.`,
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
      resEl.innerHTML = `<strong>${newParcel.id} Flag Kawasan Hutan:</strong> Poligon (${newParcel.coords.length} titik) menyentuh zona hutan simulasi — otomatis ditandai <em>Perlu Verifikasi Dinas</em>.`;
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
    list.innerHTML = `<p style="margin:0;">Tidak ada data tertahan. Aktifkan <em>Simulasi Offline Kebun</em> di sidebar kiri bawah untuk menguji antrean lokal.</p>`;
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
    showToast("Matikan Simulasi Offline Kebun terlebih dahulu untuk menyinkronkan.");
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
  if (!p) return;
  const st = getParcelStatus(p);
  const meta = getStatusMeta(st);
  const [clat, clng] = getCentroid(p.coords);
  const docsDone = Object.values(p.docs).filter(Boolean).length;
  const pct = Math.round((docsDone / 4) * 100);
  const c = getCluster();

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
  document.getElementById("pcCoopFoot").textContent = `${c.name} • Acuan Perpres No. 16/2025`;

  const badge = document.getElementById("pcBadge");
  badge.textContent = meta.label.toUpperCase();
  badge.className = "pc-badge " + st;

  document.getElementById("pcPct").textContent = pct + "%";
  document.getElementById("pcProgFill").style.width = pct + "%";
  document.getElementById("pcNote").textContent =
    st === "ready" ? "Poligon & berkas lengkap — siap diunggah pengurus ke portal e-STDB."
    : st === "flag" ? "Berbatasan kawasan hutan (simulasi) — menunggu verifikasi Dinas/BPN."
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
  if (el) el.textContent = `Wajib ISPO Mar 2029 • ~${months} bln`;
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
        { id: `${reg.prefix}001`, farmer: "Anggota Awal 1 (Contoh)", village: "Desa Utama", areaHa: Number(calcAreaHa(c1).toFixed(2)), legalType: "SHM", plantYear: 2016, forestOverlap: checkForestOverlap(c1, forestZone), docs: { polygon: true, ktp: true, landDoc: true, noForest: !checkForestOverlap(c1, forestZone) }, coords: c1 },
        { id: `${reg.prefix}002`, farmer: "Anggota Awal 2 (Contoh)", village: "Desa Utama", areaHa: Number(calcAreaHa(c2).toFixed(2)), legalType: "SKT Desa", plantYear: 2018, forestOverlap: checkForestOverlap(c2, forestZone), docs: { polygon: true, ktp: true, landDoc: false, noForest: !checkForestOverlap(c2, forestZone) }, coords: c2 }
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
      id: nextParcelId(), farmer: "Samsul Bahri (Sampel QField)", village: "Sungai Meriam",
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
      id: nextParcelId(), farmer: "Rahmat Hidayat (Sampel Flag)", village: "Batas Hutan",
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
