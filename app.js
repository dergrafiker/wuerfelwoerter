// ---------- Vorbedingung: sicherer Zufall ----------
// Ohne diese Pruefung wuerde ein Browser ohne crypto.getRandomValues erst beim
// ersten Wurf mit einer unbehandelten Exception scheitern: die Seite saehe
// intakt aus, bliebe aber einfach leer. Deshalb sofort pruefen, sichtbar
// scheitern und die Bedienelemente stilllegen. Ein Ausweichen auf Math.random
// kommt nicht in Frage - das waere fuer Passphrasen unsicher.
if (typeof crypto === "undefined" || typeof crypto.getRandomValues !== "function") {
  const note = document.createElement("p");
  note.className = "crypto-error";
  note.setAttribute("role", "alert");
  note.textContent =
    "Dieser Browser stellt keinen kryptographisch sicheren Zufall " +
    "(crypto.getRandomValues) bereit. Ohne ihn lassen sich keine sicheren " +
    "Passphrasen würfeln – bitte einen aktuellen Browser verwenden.";
  document.querySelector("header").after(note);
  for (const button of document.querySelectorAll("button")) {
    button.disabled = true;
  }
  throw new Error("crypto.getRandomValues nicht verfügbar");
}

// ---------- Wortliste ----------
// Nomen: großgeschrieben. Verben/Adjektive: klein. Ohne Umlaute und ß.
// prettier-ignore
const NOMEN = ["Adler","Affe","Ampel","Anker","Antwort","Apfel","Arzt","Ast","Atem","Auge","Auto","Bach","Bad","Bahn","Ball","Banane","Band","Bank","Bart","Bauch","Bauer","Baum","Becher","Beere","Bein","Berg","Beruf","Besen","Besuch","Bett","Beutel","Biene","Bild","Birne","Blatt","Blick","Blitz","Blume","Boden","Bogen","Bohne","Boot","Bote","Braten","Brett","Brief","Brille","Brot","Bruder","Brunnen","Brust","Buch","Burg","Butter","Chor","Dach","Dame","Dampf","Datum","Daumen","Decke","Diamant","Dichter","Ding","Donner","Dorf","Dorn","Drache","Draht","Druck","Duft","Ecke","Ehre","Eiche","Eimer","Eisen","Elefant","Ende","Engel","Ente","Erbse","Erde","Esel","Essig","Eule","Fabrik","Faden","Fahne","Fahrrad","Falke","Falle","Farbe","Fass","Feder","Fehler","Feier","Feige","Feld","Fels","Fenster","Ferse","Feuer","Fieber","Figur","Film","Finger","Fisch","Flamme","Flasche","Fleck","Fliege","Flosse","Flug","Flur","Flut","Forelle","Form","Foto","Frage","Freude","Freund","Frieden","Frosch","Frucht","Fuchs","Funke","Futter","Gabel","Gans","Garten","Gast","Geburt","Gedicht","Gefahr","Geige","Geist","Geld","Gericht","Geruch","Geschenk","Gesicht","Gespenst","Gewitter","Giraffe","Gitter","Glas","Glocke","Gold","Gras","Grenze","Griff","Gruppe","Gurke","Gurt","Haar","Hafen","Hafer","Hahn","Haken","Hals","Hammer","Hand","Handel","Harfe","Hase","Haube","Haufen","Haus","Haut","Hecke","Heft","Heimat","Held","Hemd","Herbst","Herd","Herz","Himmel","Hirsch","Hitze","Hobel","Hof","Honig","Horn","Hose","Hotel","Hund","Hut","Idee","Igel","Insel","Jacke","Jagd","Jahr","Jubel","Jugend","Junge","Juwel","Kabel","Kaffee","Kaiser","Kalb","Kamel","Kamera","Kamin","Kamm","Kanal","Kanne","Kanu","Karotte","Karte","Katze","Kegel","Keks","Keller","Kerze","Kessel","Kette","Kiefer","Kies","Kind","Kino","Kirche","Kirsche","Kissen","Kiste","Klavier","Kleid","Klippe","Knie","Knochen","Knopf","Knoten","Koch","Koffer","Kohl","Kohle","Kompass","Konzert","Kopf","Korb","Korn","Krabbe","Kraft","Kragen","Kran","Kranich","Kranz","Kraut","Krebs","Kreide","Kreis","Kreuz","Krone","Krug","Kuchen","Kugel","Kuh","Kunst","Kupfer","Kurve","Lager","Lampe","Land","Lappen","Laterne","Laub","Lauch","Laune","Leben","Leder","Lehrer","Leim","Leine","Leiter","Lerche","Licht","Lied","Linie","Linse","Lippe","Liste","Loch","Locke","Lotse","Luft","Lunge","Lupe","Magen","Magnet","Mais","Maler","Mantel","Markt","Marmor","Maske","Mast","Mauer","Maus","Meer","Mehl","Meister","Melone","Messer","Metall","Miete","Milch","Minute","Mitte","Mond","Moos","Morgen","Motor","Muschel","Musik","Mut","Mutter","Nabel","Nacht","Nadel","Nagel","Name","Nase","Natur","Nebel","Neffe","Nest","Netz","Norden","Note","Nudel","Nummer","Nuss","Obst","Ofen","Ohr","Oma","Onkel","Opa","Oper","Orange","Orgel","Ort","Osten","Otter","Paar","Paket","Palast","Palme","Panda","Papagei","Papier","Park","Party","Pause","Pech","Pedal","Perle","Pfad","Pfanne","Pfau","Pfeffer","Pfeife","Pfeil","Pferd","Pflanze","Pflaume","Pilot","Pilz","Pinsel","Pirat","Planet","Platz","Post","Preis","Prinz","Probe","Puder","Pumpe","Punkt","Puppe","Qualle","Quelle","Rabe","Rad","Rahmen","Rakete","Rand","Rasen","Ratte","Rauch","Raum","Raupe","Regal","Regen","Reh","Reifen","Reihe","Reis","Reise","Rest","Rezept","Richter","Riese","Rind","Ring","Rippe","Ritter","Rock","Roggen","Rohr","Rolle","Rose","Rost","Ruder","Ruf","Ruhe","Ruine","Runde","Sack","Saft","Salat","Salbe","Salz","Samen","Sand","Sattel","Satz","Schaf","Schale","Schatten","Schatz","Schaufel","Schaum","Schere","Schiff","Schild","Schirm","Schlange","Schlitten","Schloss","Schlucht","Schnee","Schnur","Schrank","Schraube","Schrift","Schuh","Schule","Schulter","Schwan","Schwester","See","Segel","Seife","Seil","Seite","Sekunde","Sessel","Sieb","Sieg","Silber","Sirup","Sitz","Socke","Sofa","Sohn","Sommer","Sonne","Sorge","Spargel","Spaten","Spatz","Speck","Speise","Spiegel","Spiel","Spinne","Sport","Sprache","Spur","Stadt","Stall","Stamm","Star","Staub","Stein","Stelle","Stempel","Stern","Steuer","Stiefel","Stier","Stift","Stimme","Stirn","Stock","Stoff","Storch","Strand","Strecke","Strom","Strudel","Stufe","Stuhl","Stunde","Sturm","Suppe","Tafel","Tag","Tal","Tanne","Tante","Tanz","Tasche","Tasse","Tau","Taube","Tee","Teich","Teig","Teil","Teller","Tempel","Teppich","Text","Theater","Thron","Tiger","Tinte","Tisch","Tochter","Tomate","Ton","Topf","Tor","Torte","Traktor","Traube","Traum","Treppe","Trick","Tropfen","Trost","Truhe","Tuch","Tulpe","Tunnel","Turm","Ufer","Uhr","Umzug","Urlaub","Vase","Vater","Ventil","Vers","Vieh","Vogel","Volk","Vorhang","Wache","Waffel","Wagen","Wal","Wald","Wand","Wange","Wanne","Ware","Wein","Welle","Welt","Weste","Wetter","Wiege","Wiese","Wind","Winkel","Winter","Wipfel","Wolf","Wolke","Wolle","Wort","Wunder","Wunsch","Wurm","Wurst","Wurzel","Zahl","Zahn","Zange","Zaun","Zebra","Zehe","Zeile","Zeit","Zelt","Ziege","Ziel","Zimmer","Zimt","Zirkus","Zitrone","Zopf","Zucker","Zug","Zunge","Zwerg","Zwiebel","Zweig"];

// prettier-ignore
const VERBEN = ["angeln","atmen","backen","baden","bauen","beben","beten","biegen","bieten","binden","bitten","blasen","bleiben","blicken","blinken","bohren","brauchen","brechen","brennen","bringen","brummen","buchen","danken","denken","dichten","dienen","drehen","ducken","duften","ehren","eilen","enden","erben","fahren","fallen","falten","fangen","fassen","fegen","feiern","filmen","finden","fischen","fliegen","fliehen","folgen","formen","forschen","fragen","frieren","geben","gehen","gelten","gewinnen","glauben","gleiten","graben","greifen","grinsen","haben","haften","halten","handeln","hauen","heben","heilen","heizen","helfen","heulen","hoffen","holen","hopsen","hupen","husten","jagen","jubeln","kauen","kaufen","kichern","klagen","klappen","kleben","klettern","klingen","klopfen","kneten","kochen","kommen","kosten","kratzen","kriechen","lachen","laden","landen","laufen","lauschen","leben","legen","lehren","leihen","lernen","lesen","leuchten","lieben","liefern","liegen","loben","locken","malen","meiden","meinen","melden","melken","merken","messen","mischen","murmeln","nagen","nehmen","neigen","nicken","nieseln","packen","parken","passen","pfeifen","pflanzen","planen","platzen","proben","pumpen","putzen","raten","rauschen","rechnen","reden","regnen","reiben","reimen","reisen","reiten","rennen","retten","riechen","ringen","rodeln","rollen","rosten","rudern","rufen","ruhen","sagen","sammeln","saugen","schauen","schenken","schieben","schlafen","schmecken","schneiden","schreiben","schwimmen","segeln","sehen","senden","senken","singen","sinken","sitzen","spielen","sparen","springen","staunen","stehen","steigen","stellen","sticken","stimmen","streichen","streuen","suchen","tanzen","tasten","tauchen","tauen","teilen","tragen","treffen","trennen","treten","trinken","trocknen","turnen","wandern","warten","waschen","weben","wecken","weinen","werfen","wiegen","winken","wippen","wohnen","zeigen","zelten","ziehen","zwinkern"];

// prettier-ignore
const ADJEKTIVE = ["artig","bequem","blank","blass","blau","braun","breit","bunt","dicht","dick","dunkel","eckig","edel","eifrig","eilig","einfach","eisig","emsig","eng","ernst","fair","falsch","faul","fein","fern","feucht","flach","flink","flott","frech","frei","fremd","froh","gelb","gerade","gering","gesund","glatt","golden","grau","grob","gut","hager","hart","heiser","hell","herb","hoch","hohl","jung","kahl","kalt","klar","klein","klug","knapp","krumm","kurz","lahm","lang","laut","lecker","leer","leicht","leise","lila","locker","luftig","lustig","mager","matt","mild","munter","mutig","nah","nass","nett","neu","oval","prima","rasch","rau","reich","reif","rein","rosa","rot","ruhig","rund","sanft","satt","sauber","sauer","scharf","scheu","schick","schief","schlau","schmal","schnell","schwarz","schwer","seicht","selten","sicher","silbern","spitz","stark","steil","still","stolz","stumm","tapfer","teuer","tief","treu","trocken","wach","wahr","warm","weich","weise","weit","wild","winzig","zahm","zart"];

// Pool bauen und Duplikate (case-insensitiv) entfernen
const seen = new Set();
const POOL = [];
for (const wordList of [NOMEN, VERBEN, ADJEKTIVE]) {
  for (const word of wordList) {
    const key = word.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      POOL.push(word);
    }
  }
}
const NOUN_SET = new Set(NOMEN);

// ---------- Grenzwerte ----------
const MIN_WORDS = 3;
const MAX_WORDS = 10;
// Aus dem Markup ablesen, damit ein laengeres Formatfeld nicht stillschweigend
// an der Entropieskala vorbeilaeuft.
const MAX_FORMAT_LENGTH = document.getElementById("fmtIn").maxLength;

// Endung: # = Ziffer 0-9, % = Ziffer 1-9 (wie FakerPHP numerify()), ! = Sonderzeichen.
// \ macht das naechste Zeichen zu festem Text, alles andere bleibt ohnehin fest.
const PLACEHOLDERS = { "#": "0123456789", "%": "123456789", "!": "!#$%&*+=?@" };
const FORMAT_RE = /\\(.)|[#%!]/gu;

// ---------- Zustand ----------
// maxLength 0 = keine Grenze.
const state = { words: 5, separator: "-", format: "!##", maxLength: 0 };
// Mehrere Vorschlaege auf einmal; der erste wird gross mit Kacheln gezeigt.
const PHRASE_COUNT = 10;
let phrases = [];
// Entropie der Woerter beim letzten Wurf. Haengt an den gewuerfelten Phrasen,
// nicht am Eingabefeld: die Maximallaenge wirkt erst beim naechsten Wurf.
let wordBits = 0;

// ---------- Kryptographisch sicherer Zufall ----------
const UINT32_RANGE = 4294967296;

function randInt(max) {
  // Ohne diese Pruefung liefert max <= 0 kommentarlos NaN: 4294967296 % 0 ist
  // NaN, die Schleife bricht sofort ab und value % 0 ist wieder NaN. Das landete
  // dann unbemerkt in der Passphrase.
  if (!Number.isInteger(max) || max < 1 || max > UINT32_RANGE) {
    throw new RangeError(`randInt: max muss ganzzahlig zwischen 1 und 2^32 liegen, war: ${max}`);
  }
  // Den ueberhaengenden Restbereich verwerfen, sonst entsteht Modulo-Bias.
  const limit = UINT32_RANGE - (UINT32_RANGE % max);
  const buffer = new Uint32Array(1);
  let value;
  do {
    crypto.getRandomValues(buffer);
    value = buffer[0];
  } while (value >= limit);
  return value % max;
}

function randomSuffix() {
  return state.format.replace(
    FORMAT_RE,
    (placeholder, literal) =>
      literal ?? PLACEHOLDERS[placeholder][randInt(PLACEHOLDERS[placeholder].length)]
  );
}

// Gleichverteilt in [0, max) fuer max als BigInt >= 1n.
function randBigInt(max) {
  const bitLength = max.toString(2).length;
  let value;
  do {
    value = 0n;
    for (let i = 0; i < bitLength; i += 32) {
      value = (value << 32n) | BigInt(randInt(UINT32_RANGE));
    }
    // Auf die Bitlaenge von max kuerzen, sonst wuerde fast jeder Wurf verworfen.
    value &= (1n << BigInt(bitLength)) - 1n;
  } while (value >= max);
  return value;
}

// ---------- Maximallaenge ----------
// Wortlaenge -> Anzahl Woerter im Pool. Alle Woerter sind ASCII, length zaehlt
// also Zeichen.
const WORD_LENGTHS = new Map();
for (const word of POOL) {
  WORD_LENGTHS.set(word.length, (WORD_LENGTHS.get(word.length) ?? 0) + 1);
}

// Anzahl Wortfolgen aus count Woertern mit zusammen hoechstens budget Zeichen.
// Haengt nur vom Pool ab, darf also fuer die ganze Sitzung gemerkt werden.
const fitCounts = new Map();
function countFits(count, budget) {
  if (budget < 0) {
    return 0n;
  }
  if (count === 0) {
    return 1n;
  }
  const key = `${count},${budget}`;
  if (!fitCounts.has(key)) {
    let sum = 0n;
    for (const [length, words] of WORD_LENGTHS) {
      sum += BigInt(words) * countFits(count - 1, budget - length);
    }
    fitCounts.set(key, sum);
  }
  return fitCounts.get(key);
}

// Zeichen, die fuer die Woerter bleiben. Infinity = frei wuerfeln: ohne Grenze
// oder wenn keine Wortfolge passt (die Zeilen bleiben dann rot).
function wordBudget() {
  if (!state.maxLength) {
    return Infinity;
  }
  // Jeder Platzhalter und jedes \x wird genau ein Zeichen der Endung.
  const suffixLength = [...state.format.replace(FORMAT_RE, "x")].length;
  const budget = state.maxLength - suffixLength - (state.words - 1) * state.separator.length;
  return countFits(state.words, budget) > 0n ? budget : Infinity;
}

// Jedes Wort so stark gewichtet, wie passende Folgen mit ihm beginnen. Das ist
// dieselbe Verteilung wie "so lange neu wuerfeln, bis die Phrase passt", nur
// ohne Wartezeit bei engen Grenzen.
function pickWord(wordsLeft, budget) {
  if (budget === Infinity) {
    return POOL[randInt(POOL.length)];
  }
  let rest = randBigInt(countFits(wordsLeft, budget));
  return POOL.find((word) => {
    const weight = countFits(wordsLeft - 1, budget - word.length);
    if (rest < weight) {
      return true;
    }
    rest -= weight;
    return false;
  });
}

// ---------- Generieren ----------
function newPhrase(budget) {
  const parts = [];
  let left = budget;
  for (let i = state.words; i > 0; i--) {
    const word = pickWord(i, left);
    parts.push(word);
    left -= word.length;
  }
  return { parts, number: randomSuffix() };
}

function roll() {
  const budget = wordBudget();
  // Gleichverteilt ueber alle passenden Folgen, also genau log2 ihrer Anzahl.
  wordBits = Math.log2(Number(countFits(state.words, budget)));
  phrases = Array.from({ length: PHRASE_COUNT }, () => newPhrase(budget));
  render();
}

// Bei geaendertem Format nur die Endungen neu wuerfeln, die Woerter bleiben.
function rerollNumbers() {
  for (const phrase of phrases) {
    phrase.number = randomSuffix();
  }
  render();
}

function phraseString(phrase = phrases[0]) {
  return phrase.parts.join(state.separator) + phrase.number; // Endung ohne Trennzeichen
}

// ---------- Anzeige ----------
// Mit Maximallaenge: Teil bis zur Grenze gruen, Rest rot. Die Anzahl kommt per
// CSS ::after aus data-over, steht also nicht im textContent und wird nicht mitkopiert.
function showPhrase(node, text) {
  delete node.dataset.over;
  if (!state.maxLength) {
    node.textContent = text;
    return;
  }
  // Codepoints, damit ein Emoji aus der Endung nicht zerteilt wird.
  const chars = [...text];
  const over = chars.slice(state.maxLength);
  node.textContent = "";
  for (const [className, part] of [
    ["fit", chars.slice(0, state.maxLength)],
    ["over", over],
  ]) {
    const span = document.createElement("span");
    span.className = className;
    span.textContent = part.join("");
    node.append(span);
  }
  if (over.length) {
    node.dataset.over = `${over.length} Zeichen zu lang`;
  }
}

function render() {
  const current = phrases[0];
  const tiles = document.getElementById("tiles");
  tiles.innerHTML = "";
  current.parts.forEach((word, i) => {
    if (i > 0 && state.separator) {
      addTile(tiles, "tile sep", state.separator, i);
    }
    addTile(tiles, NOUN_SET.has(word) ? "tile noun" : "tile", word, i);
  });
  if (current.number) {
    addTile(tiles, "tile num", current.number, current.parts.length);
  }
  showPhrase(document.getElementById("phraseOut"), phraseString());
  renderMore();
  renderEntropy();
}

function renderMore() {
  const list = document.getElementById("moreList");
  list.innerHTML = "";
  phrases.slice(1).forEach((phrase, i) => {
    const li = document.createElement("li");
    const text = document.createElement("span");
    text.className = "more-phrase";
    showPhrase(text, phraseString(phrase));
    const button = document.createElement("button");
    button.className = "btn btn-copy";
    button.textContent = "Kopieren";
    button.setAttribute("aria-label", `Vorschlag ${i + 2} kopieren`);
    li.append(text, button);
    list.appendChild(li);
  });
}

// Bei .tile.sep ist die Animation aus, dort wirkt die Verzoegerung nicht.
function addTile(parent, className, text, index) {
  const tile = document.createElement("span");
  tile.className = className;
  tile.style.animationDelay = `${index * 60}ms`;
  tile.textContent = text;
  parent.appendChild(tile);
}

const BITS_PER_WORD = Math.log2(POOL.length);
const BITS_PER_DIGIT = Math.log2(10);
// Obergrenze der Skala: was die Bedienelemente ueberhaupt hergeben. Vorher stand
// hier fest 110, das echte Maximum liegt aber darueber - die letzten Stufen
// zeigten deshalb keinen Fortschritt mehr.
// Kein Platzhalter hat mehr als 10 Zeichen, also hoechstens BITS_PER_DIGIT je Formatzeichen.
const MAX_BITS = MAX_WORDS * BITS_PER_WORD + MAX_FORMAT_LENGTH * BITS_PER_DIGIT;

// [Obergrenze in Bit (exklusiv), Label, Farbe]
const STRENGTH_LEVELS = [
  [45, "schwach", "#C33B2C"],
  [60, "brauchbar", "#D9B95C"],
  [80, "stark", "#9DBBA6"],
  [Infinity, "sehr stark", "#9DBBA6"],
];

function renderEntropy() {
  let bits = wordBits;
  for (const [placeholder, literal] of state.format.matchAll(FORMAT_RE)) {
    if (!literal) {
      bits += Math.log2(PLACEHOLDERS[placeholder].length);
    }
  }
  const roundedBits = Math.round(bits * 10) / 10;
  document.getElementById("bitsVal").textContent = roundedBits.toLocaleString("de-DE");

  const [, label, color] = STRENGTH_LEVELS.find(([maxBits]) => bits < maxBits);
  const labelElement = document.getElementById("entLabel");
  labelElement.textContent = label;
  labelElement.style.color = color;
  document.getElementById("entFill").style.width = `${Math.min(100, (bits / MAX_BITS) * 100)}%`;

  // Knackzeit-Schätzung: Offline-Angriff, im Mittel wird der halbe Suchraum
  // durchsucht. Die Raten der Angreifer-Stufen stehen als data-gps im Markup
  // (siehe #entTiers) - hier nur auslesen, damit Anzeige und Rechnung nicht
  // auseinanderlaufen koennen.
  const halfSearchSpace = 2 ** (bits - 1);
  for (const tierTime of document.querySelectorAll("#entTiers dd[data-gps]")) {
    tierTime.textContent = humanTime(halfSearchSpace / Number(tierTime.dataset.gps));
  }
}

const TIME_UNITS = [
  [31557600 * 1e9, "Mrd. Jahre"],
  [31557600 * 1e6, "Mio. Jahre"],
  [31557600 * 1e3, "Tsd. Jahre"],
  [31557600, "Jahre"],
  [86400, "Tage"],
  [3600, "Stunden"],
  [60, "Minuten"],
  [1, "Sekunden"],
];

function humanTime(seconds) {
  // NaN ist kleiner-als-1-Vergleichen gegenueber immun und rutschte frueher
  // stillschweigend als "unter einer Sekunde" durch.
  if (Number.isNaN(seconds)) {
    return "unbekannt";
  }
  if (seconds === Infinity) {
    return "praktisch unendlich lange";
  }
  if (seconds < 1) {
    return "unter einer Sekunde";
  }
  for (const [unitSeconds, name] of TIME_UNITS) {
    if (seconds >= unitSeconds) {
      const amount = seconds / unitSeconds;
      const amountText =
        amount >= 100
          ? Math.round(amount).toLocaleString("de-DE")
          : (Math.round(amount * 10) / 10).toLocaleString("de-DE");
      return `ca. ${amountText} ${name}`;
    }
  }
  return "unter einer Sekunde"; // unerreichbar: s >= 1 trifft immer die Sekunden-Einheit
}

// ---------- Bedienung ----------
// Timer-Handles, damit schnelle Mehrfachklicks sich nicht gegenseitig
// zuruecksetzen: ohne clearTimeout beendet der erste Timer den Zustand des
// letzten Klicks zu frueh.
let rollTimer = 0;
// Ein Timer je Kopieren-Knopf (Haupt-Knopf und Listen-Knoepfe).
const copyTimers = new Map();

document.getElementById("rollBtn").addEventListener("click", (event) => {
  const button = event.currentTarget;
  button.classList.add("rolling");
  clearTimeout(rollTimer);
  rollTimer = setTimeout(() => button.classList.remove("rolling"), 400);
  roll();
});

// Gibt zurueck, ob wirklich kopiert wurde - der Button darf keinen Erfolg
// melden, den es nicht gab.
function legacyCopy(node) {
  const selection = window.getSelection();
  if (!selection) {
    return false;
  }
  const range = document.createRange();
  range.selectNodeContents(node);
  selection.removeAllRanges();
  selection.addRange(range);
  let ok;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  // Bei Erfolg die Markierung aufraeumen; scheitert es, bleibt die Phrase
  // markiert, damit man von Hand kopieren kann.
  if (ok) {
    selection.removeAllRanges();
  }
  return ok;
}

async function copyFrom(node) {
  // In unsicheren Kontexten fehlt navigator.clipboard komplett.
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(node.textContent);
      return true;
    } catch {
      // Verweigert oder abgebrochen - unten der aeltere Weg.
    }
  }
  return legacyCopy(node);
}

async function copyAndReport(button, node) {
  const ok = await copyFrom(node);
  button.textContent = ok ? "Kopiert" : "Fehlgeschlagen";
  button.classList.toggle("done", ok);
  button.classList.toggle("fail", !ok);
  clearTimeout(copyTimers.get(button));
  copyTimers.set(
    button,
    setTimeout(
      () => {
        copyTimers.delete(button);
        button.textContent = "Kopieren";
        button.classList.remove("done", "fail");
      },
      ok ? 1500 : 3000
    )
  );
}

document.getElementById("copyBtn").addEventListener("click", (event) => {
  copyAndReport(event.currentTarget, document.getElementById("phraseOut"));
});

document.getElementById("moreList").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (button) {
    copyAndReport(button, button.previousElementSibling);
  }
});

function stepWords(delta) {
  const words = state.words + delta;
  if (words < MIN_WORDS || words > MAX_WORDS) {
    return;
  }
  state.words = words;
  syncWords();
  roll();
}
document.getElementById("wMinus").addEventListener("click", () => stepWords(-1));
document.getElementById("wPlus").addEventListener("click", () => stepWords(1));

// An den Grenzen wurden Klicks vorher kommentarlos verschluckt - der Button sah
// aus wie immer und tat nichts. Jetzt ist er sichtbar deaktiviert.
function syncWords() {
  document.getElementById("wVal").textContent = state.words;
  document.getElementById("wMinus").disabled = state.words <= MIN_WORDS;
  document.getElementById("wPlus").disabled = state.words >= MAX_WORDS;
}

document.getElementById("sepSeg").addEventListener("click", (event) => {
  const clicked = event.target.closest("button");
  if (!clicked) {
    return;
  }
  state.separator = clicked.dataset.sep;
  for (const button of event.currentTarget.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", button === clicked ? "true" : "false");
  }
  render();
});

const formatInput = document.getElementById("fmtIn");
formatInput.addEventListener("input", () => {
  state.format = formatInput.value;
  for (const button of document.querySelectorAll("#fmtSeg button")) {
    button.setAttribute("aria-pressed", button.dataset.fmt === state.format ? "true" : "false");
  }
  rerollNumbers();
});

document.getElementById("fmtSeg").addEventListener("click", (event) => {
  const clicked = event.target.closest("button");
  if (!clicked) {
    return;
  }
  formatInput.value = clicked.dataset.fmt;
  formatInput.dispatchEvent(new Event("input"));
});

const maxIn = document.getElementById("maxIn");
maxIn.addEventListener("input", () => {
  const value = Math.floor(maxIn.valueAsNumber);
  state.maxLength = value > 0 ? value : 0; // leer, 0 oder negativ: keine Grenze
  render();
});

// ---------- Start ----------
document.getElementById("poolSize").textContent = POOL.length.toLocaleString("de-DE");
syncWords();
roll();
