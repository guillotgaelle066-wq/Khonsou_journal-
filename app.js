const anecdotes = [
  {
    title: "Le troisième membre de la triade thébaine",
    story: "À Thèbes, Khonsou forme avec Amon et Mout la triade divine de Karnak. Il y est présenté comme leur fils et comme une divinité lunaire.",
    source: "Wilkinson, The Complete Gods and Goddesses of Ancient Egypt (2003), entrée « Khonsu »."
  },
  {
    title: "Un nom associé au voyage",
    story: "Le nom Khonsou est généralement rapproché du verbe égyptien ḫns, « traverser » ou « voyager ». Cette étymologie s’accorde avec l’image du dieu parcourant le ciel au fil des nuits.",
    source: "Wilkinson, The Complete Gods and Goddesses of Ancient Egypt (2003), entrée « Khonsu »."
  },
  {
    title: "Le cycle de la Lune et le temps",
    story: "Comme dieu lunaire, Khonsou est associé au cycle visible de la Lune. Dans l’Égypte ancienne, l’observation des phases lunaires aidait à organiser les calendriers et les fêtes religieuses.",
    source: "Wilkinson, The Complete Gods and Goddesses of Ancient Egypt (2003); Parker, The Calendars of Ancient Egypt (1950)."
  },
  {
    title: "La mèche de l’enfance",
    story: "Dans l’iconographie, Khonsou peut apparaître comme un jeune homme momiforme portant la mèche latérale de l’enfance. Le disque lunaire et le croissant complètent souvent son couvre-chef.",
    source: "Wilkinson, The Complete Gods and Goddesses of Ancient Egypt (2003), entrée « Khonsu »."
  },
  {
    title: "Son grand temple est à Karnak",
    story: "Le temple de Khonsou se trouve dans l’enceinte d’Amon à Karnak, sur la rive est du Nil à Thèbes. Il rappelle que le vaste complexe était consacré à de nombreuses divinités, pas seulement à Amon.",
    source: "Arnold, Temples of the Last Pharaohs (1999); Wilkinson, The Complete Gods and Goddesses of Ancient Egypt (2003)."
  },
  {
    title: "Ramessès III et le temple de Khonsou",
    story: "Le chantier du temple de Khonsou à Karnak est principalement associé au roi Ramessès III, à la XXe dynastie. Des souverains postérieurs ont poursuivi ou complété sa décoration.",
    source: "Arnold, Temples of the Last Pharaohs (1999), section consacrée à Karnak."
  },
  {
    title: "Une maison divine dans le grand domaine d’Amon",
    story: "Le temple possède son propre sanctuaire et ses espaces de culte au sein du domaine de Karnak. Son architecture montre comment un dieu de la famille thébaine disposait d’un lieu de culte distinct dans le grand ensemble.",
    source: "Arnold, Temples of the Last Pharaohs (1999), section consacrée à Karnak."
  },
  {
    title: "La procession vers Louxor",
    story: "Lors de la fête d’Opet, les statues cultuelles d’Amon, de Mout et de Khonsou quittaient Karnak en procession vers le temple de Louxor. Le voyage rituel renforçait le lien entre les deux sanctuaires thébains.",
    source: "The Epigraphic Survey, The Festival Procession of Opet in the Colonnade Hall (1994); Wilkinson (2003)."
  },
  {
    title: "Karnak et Louxor, deux étapes d’un même rituel",
    story: "Khonsou appartient à la triade dont les images participaient à la fête d’Opet entre Karnak et Louxor. Son principal temple propre était à Karnak : Louxor était le point d’arrivée de la procession, pas son temple principal.",
    source: "The Epigraphic Survey, The Festival Procession of Opet in the Colonnade Hall (1994); Arnold, Temples of the Last Pharaohs (1999)."
  },
  {
    title: "La stèle de Bakhtan raconte une guérison",
    story: "La stèle de Bakhtan raconte qu’une princesse étrangère, Bentresh, est malade et qu’un dieu envoyé depuis Thèbes la guérit. Le récit met en scène les pouvoirs protecteurs de Khonsou.",
    source: "Lichtheim, Ancient Egyptian Literature, vol. II (1976), « The Possessed Princess »."
  },
  {
    title: "Deux formes de Khonsou dans le récit",
    story: "Dans le récit de Bakhtan, Khonsou-Neferhotep, honoré à Thèbes, délègue une part de son pouvoir à une autre forme du dieu, Khonsou-Pa-ir-sekherou, qui part pour Bakhtan.",
    source: "Lichtheim, Ancient Egyptian Literature, vol. II (1976), « The Possessed Princess »."
  },
  {
    title: "Un récit littéraire, pas un rapport médical",
    story: "La stèle présente l’histoire comme un épisode du règne de Ramessès II, mais elle est étudiée comme un récit littéraire et religieux. Elle témoigne des croyances en l’efficacité protectrice du dieu, non d’une guérison vérifiable au sens moderne.",
    source: "Lichtheim, Ancient Egyptian Literature, vol. II (1976), « The Possessed Princess »; Wilkinson (2003)."
  },
  {
    title: "Un dieu protecteur",
    story: "Les prières et les récits associent Khonsou à la protection et à la guérison. La stèle de Bakhtan illustre cette réputation en racontant l’intervention du dieu face à une maladie attribuée à un esprit.",
    source: "Lichtheim, Ancient Egyptian Literature, vol. II (1976); Wilkinson (2003), entrée « Khonsu »."
  },
  {
    title: "Le calendrier civil n’est pas le calendrier lunaire",
    story: "Les Égyptiens utilisaient plusieurs façons de dater le temps. Le cycle lunaire était important pour les fêtes et les cultes, tandis que le calendrier civil de 365 jours suivait une autre organisation.",
    source: "Parker, The Calendars of Ancient Egypt (1950); Wilkinson (2003)."
  }
];

const dateElement = document.querySelector("#today-date");
const titleElement = document.querySelector("#daily-title");
const storyElement = document.querySelector("#daily-story");
const sourceElement = document.querySelector("#daily-source");
const countElement = document.querySelector("#entry-count");
let displayedDate = new Date();
displayedDate.setHours(0, 0, 0, 0);

function dayOfYear(date) {
  const start = Date.UTC(date.getFullYear(), 0, 1);
  const current = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.floor((current - start) / 86_400_000);
}

function renderDay() {
  const formattedDate = new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(displayedDate);
  const anecdoteIndex = dayOfYear(displayedDate) % anecdotes.length;
  const anecdote = anecdotes[anecdoteIndex];

  dateElement.textContent = formattedDate;
  countElement.textContent = `Anecdote ${anecdoteIndex + 1} sur ${anecdotes.length}`;
  titleElement.textContent = anecdote.title;
  storyElement.textContent = anecdote.story;
  sourceElement.textContent = anecdote.source;
}

document.querySelector("#previous-day").addEventListener("click", () => {
  displayedDate.setDate(displayedDate.getDate() - 1);
  renderDay();
});

document.querySelector("#next-day").addEventListener("click", () => {
  displayedDate.setDate(displayedDate.getDate() + 1);
  renderDay();
});

renderDay();

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch((error) => {
      console.error("Échec de l’enregistrement du service worker :", error);
    });
  });
}
