const STORAGE_KEY = "khonsou_journal_entries_v1";
const MAX_CHARS = 350;
const DRIVE_CLIENT_ID = "REMPLACE_PAR_TON_CLIENT_ID_GOOGLE.apps.googleusercontent.com";
const DRIVE_SCOPE = "https://www.googleapis.com/auth/drive.file";
const DRIVE_FILENAME = "khonsou_journal_data.json";

const ANECDOTES = [
  {
    titre: "Le voyageur de la nuit",
    texte: "À Thèbes, Khonsou incarne la clarté qui traverse l'obscurité et guide la mesure du temps lunaire.",
    source: "Repère : traditions thébaines, Nouvel Empire"
  },
  {
    titre: "La triade de Thèbes",
    texte: "Il forme avec Amon et Mout la triade thébaine, réunissant souveraineté, maternité cosmique et rythme lunaire.",
    source: "Repère : temple d'Amon, Karnak"
  },
  {
    titre: "Son grand temple à Karnak",
    texte: "Érigé dans l'enceinte d'Amon sur la rive est du Nil, le sanctuaire de Khonsou rappelle la densité rituelle de Karnak.",
    source: "Repère : Arnold, Temples of the Last Pharaohs"
  },
  {
    titre: "Le dieu qui délibère",
    texte: "Sous l'épithète Khonsou-Neferhotep, il est invoqué pour l'apaisement, la justice et la décision juste.",
    source: "Repère : Wilkinson, The Complete Gods and Goddesses of Ancient Egypt"
  },
  {
    titre: "La stèle de Bakhtan",
    texte: "Un récit tardif met en scène une statue de Khonsou envoyée au loin pour apaiser un mal réputé rebelle.",
    source: "Repère : stèle de Bakhtan, Louvre"
  },
  {
    titre: "Le croissant et le disque",
    texte: "Son iconographie associe souvent le croissant lunaire au disque, marquant les transitions du mois.",
    source: "Repère : iconographie royale égyptienne"
  },
  {
    titre: "Le rythme des scribes",
    texte: "Les calendriers lunaires structuraient les fêtes, les tours de service et les relevés d'observation.",
    source: "Repère : calendriers lunaires d'Égypte"
  },
  {
    titre: "Le bandeau du voyageur",
    texte: "Enveloppé comme un enfant royal ou un voyageur, il condense la puissance dans une forme contenue.",
    source: "Repère : reliefs de Karnak"
  },
  {
    titre: "Entre Louxor et Karnak",
    texte: "Les axes processionnels reliaient les sanctuaires thébains dans une géographie sacrée continue.",
    source: "Repère : topographie de Thèbes"
  },
  {
    titre: "La mémoire écrite",
    texte: "Noter brièvement chaque jour évite la saturation : une trace courte suffit à fixer le réel.",
    source: "Méthode : journal bref 350 signes"
  },
  {
    titre: "Les phases silencieuses",
    texte: "La décroissance n'est pas une perte d'élan, mais une réduction du bruit avant la nouvelle lunaison.",
    source: "Observation : cycle synodique"
  },
  {
    titre: "L'archive souveraine",
    texte: "Garder tes entrées au format JSON te laisse propriétaire de tes textes, hors de toute plateforme fermée.",
    source: "Architecture : local-first + export"
  }
];

let dayOffset = 0;
let driveToken = null;
let tokenClient = null;

const elDate = document.getElementById("date-fr");
const elMeta = document.getElementById("anecdote-meta");
const elTitle = document.getElementById("anecdote-title");
const elBody = document.getElementById("anecdote-body");
const elSource = document.getElementById("anecdote-source");
const elInput = document.getElementById("journal-input");
const elCount = document.getElementById("char-count");
const elSaveStatus = document.getElementById("save-status");
const elDriveStatus = document.getElementById("drive-status");
const elSyncDrive = document.getElementById("sync-drive");

function getTargetDate(offset) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + offset);
  return d;
}

function getDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function getDayOfYear(date) {
  const start = new Date(date.getFullYear(), 0, 0);
  return Math.floor((date - start) / 86400000);
}

function loadEntries() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveEntries(entries) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

function render() {
  const date = getTargetDate(dayOffset);
  const key = getDateKey(date);
  const idx = getDayOfYear(date) % ANECDOTES.length;
  const anecdote = ANECDOTES[idx];
  const entries = loadEntries();
  const text = (entries[key] || "").slice(0, MAX_CHARS);

  elDate.textContent = new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(date);

  elMeta.textContent = `Anecdote ${idx + 1} sur ${ANECDOTES.length} · ${key}`;
  elTitle.textContent = anecdote.titre;
  elBody.textContent = anecdote.texte;
  elSource.textContent = anecdote.source;

  elInput.value = text;
  elCount.textContent = `${text.length} / ${MAX_CHARS}`;
  elSaveStatus.textContent = `Entrée ${key} chargée (localStorage)`;
}

elInput.addEventListener("input", () => {
  const clipped = elInput.value.slice(0, MAX_CHARS);
  if (elInput.value !== clipped) elInput.value = clipped;

  const key = getDateKey(getTargetDate(dayOffset));
  const entries = loadEntries();
  entries[key] = clipped;
  saveEntries(entries);

  elCount.textContent = `${clipped.length} / ${MAX_CHARS}`;
  elSaveStatus.textContent = `Enregistré pour ${key}`;
});

document.getElementById("prev-day").addEventListener("click", () => {
  dayOffset -= 1;
  render();
});

document.getElementById("today-day").addEventListener("click", () => {
  dayOffset = 0;
  render();
});

document.getElementById("next-day").addEventListener("click", () => {
  dayOffset += 1;
  render();
});

document.getElementById("export-json").addEventListener("click", () => {
  const payload = {
    app: "Khonsou_journal-",
    exportedAt: new Date().toISOString(),
    entries: loadEntries()
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `khonsou-journal-${getDateKey(new Date())}.json`;
  a.click();
  URL.revokeObjectURL(url);
  elSaveStatus.textContent = "Export .json téléchargé";
});

document.getElementById("import-json").addEventListener("change", async (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    const incoming = parsed.entries && typeof parsed.entries === "object" ? parsed.entries : parsed;
    const merged = { ...loadEntries() };
    for (const [k, v] of Object.entries(incoming)) {
      if (typeof v === "string") merged[k] = v.slice(0, MAX_CHARS);
    }
    saveEntries(merged);
    render();
    elSaveStatus.textContent = "Import .json fusionné";
  } catch {
    elSaveStatus.textContent = "Fichier JSON invalide";
  }
  event.target.value = "";
});

function initDriveClient() {
  if (!window.google?.accounts?.oauth2 || DRIVE_CLIENT_ID.startsWith("REMPLACE_")) {
    return null;
  }
  return window.google.accounts.oauth2.initTokenClient({
    client_id: DRIVE_CLIENT_ID,
    scope: DRIVE_SCOPE,
    callback: (resp) => {
      if (resp.error) {
        elDriveStatus.textContent = `Erreur OAuth : ${resp.error}`;
        return;
      }
      driveToken = resp.access_token;
      elSyncDrive.disabled = false;
      elDriveStatus.textContent = "Drive connecté";
    }
  });
}

document.getElementById("connect-drive").addEventListener("click", () => {
  if (DRIVE_CLIENT_ID.startsWith("REMPLACE_")) {
    elDriveStatus.textContent = "Ajoute ton CLIENT_ID Google Cloud dans app.js (export JSON déjà actif)";
    return;
  }
  tokenClient = tokenClient || initDriveClient();
  tokenClient?.requestAccessToken({ prompt: "consent" });
});

async function findDriveFileId() {
  const q = encodeURIComponent(`name='${DRIVE_FILENAME}' and trashed=false`);
  const res = await fetch(`https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id,name)`, {
    headers: { Authorization: `Bearer ${driveToken}` }
  });
  const data = await res.json();
  return data.files?.[0]?.id || null;
}

elSyncDrive.addEventListener("click", async () => {
  if (!driveToken) return;
  elDriveStatus.textContent = "Synchronisation en cours...";
  const content = JSON.stringify({
    app: "Khonsou_journal-",
    updatedAt: new Date().toISOString(),
    entries: loadEntries()
  }, null, 2);

  const fileId = await findDriveFileId();
  const metadata = { name: DRIVE_FILENAME, mimeType: "application/json" };
  const form = new FormData();
  form.append("metadata", new Blob([JSON.stringify(metadata)], { type: "application/json" }));
  form.append("file", new Blob([content], { type: "application/json" }));

  const url = fileId
    ? `https://www.googleapis.com/upload/drive/v3/files/${fileId}?uploadType=multipart`
    : "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart";
  const method = fileId ? "PATCH" : "POST";

  const res = await fetch(url, {
    method,
    headers: { Authorization: `Bearer ${driveToken}` },
    body: form
  });

  elDriveStatus.textContent = res.ok
    ? `Synchronisé sur Drive (${DRIVE_FILENAME})`
    : "Échec de synchronisation Drive";
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

render();
