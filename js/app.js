{
const T = {
  nl: {
    navMap: "Kaart", navFig: "Cijfers", navTl: "Tijdlijn", navNews: "Nieuws", navPod: "Luisteren", navSrc: "Bronnen",
    stamp: "Stand van zaken: 17 december 2026",
    h1: "Oorlog in Oekraïne, 2026: wat de bronnen zeggen",
    lead: "Informatie voor de vrije wereld. Elk feit op deze pagina heeft een bron die je kunt aanklikken, en een label dat zegt hoe goed het is gecontroleerd.",
    now1: "Volgens ISW rukte geen van beide partijen op. Russische veroveringsclaims bij Orikhiv zijn niet bevestigd.",
    now2: "Nieuwjaarsbestand afgesproken. Een extra pauze op 24-26 december geldt alleen als beide kanten meedoen.",
    now3: "Russische claim van veroverd gebied in 2026, tegenover de ISW-schatting.",
    mapHint: "Kies een punt op de kaart om de gebeurtenis en de bron te zien.",
    mapNote: "Schematisch: grenzen van Natural Earth, plaatsen bij benadering. Geen frontlijn en geen bezet gebied, want daar heb ik geen eigen bron voor.",
    figH: "Claims tegenover onafhankelijke schattingen",
    figSub: "Partijen in een oorlog geven hun eigen cijfers. Hier staan ze naast schattingen van ISW, een denktank die alleen openbare, gecontroleerde beelden gebruikt.",
    c1h: "Veroverd gebied door Rusland in 2026", c1a: "Russische claim", c1b: "ISW-schatting",
    c2h: "Russische winst, eerste halfjaar (ISW)",
    c3h: "Russische verliezen in juni 2026", c3a: "Oekraïense schatting", c3b: "Werving per maand",
    c3w: "Let op: de kop van Al Jazeera zegt \"40.000 doden\", maar de tekst spreekt van verliezen (doden, gewonden en vermisten).",
    tlH: "Tijdlijn", stRef: "naslagwerk", lgRef: "Voor 2022-2025: een kerngebeurtenis met een link naar een naslagartikel (Wikipedia) met verdere bronnen. Nog niet per dag tegen nieuwsmedia gecontroleerd.", tlRef: "Voor 2022 tot en met 2025 staan hier de belangrijkste gebeurtenissen. Ik vul deze jaren maand voor maand aan met nieuwsbronnen.", tlCount: "gebeurtenissen met bron",
    tlGap: "Voor augustus 2026 kon ik geen bron lezen. Deze maand is nog leeg.",
    srcH: "Hoe ik controleer",
    stMulti: "meerdere bronnen",
    lgMulti: "Minstens twee onafhankelijke nieuwsmedia melden hetzelfde. Ik heb de koppen vergeleken; verschillen in cijfers staan erbij.",
    podH: "Luisteren",
    podSub: "Podcasts die de oorlog volgen. Ik verwijs ernaar; de inhoud is van de makers.",
    pod1: "Dagelijkse podcast van The Telegraph over de oorlog, met verslaggevers ter plaatse en analisten.",
    newsH: "Nieuws per land",
    newsSub: "Met deze media plaats en controleer ik nieuws. Een feit krijgt het label 'meerdere bronnen' als minstens twee onafhankelijke media het melden.",
    nlH: "Nederland",
    deH: "Duitsland",
    ukH: "Verenigd Koninkrijk",
    intH: "Internationaal",
    refLiveua: "LiveUAMap mag ik met verwijzing gebruiken (hun voorwaarden). DeepStateMap alleen citeren: hun voorwaarden zijn onduidelijk over hergebruik van data.",
    stNews: "één nieuwsbron",
    lgNews: "Eén nieuwsmedium meldt het, vaak op basis van lokale autoriteiten. Nog niet door een tweede medium bevestigd.",
    pod2: "Militaire analyse van de oorlog door Rusland-expert Michael Kofman.",
    pod3: "Gesprekken vanuit Oekraïne over de oorlog, politiek en samenleving.",
    pod4: "Nederlandse podcast over defensie en veiligheid, met analisten van onder meer HCSS.",
    pod5: "Duitse podcast over de oorlog in Oekraïne, met een oud-generaal als vaste gast.",
    listen: "Luister",
    navLive: "Live",
    liveH: "Laatste koppen",
    liveSub: "Koppen over Oekraïne en Rusland van nieuwssites in Nederland, Duitsland, het Verenigd Koninkrijk en daarbuiten, automatisch verzameld. Deze koppen zijn niet door mij gecontroleerd: klik door naar de bron.",
    liveEmpty: "De eerste automatische verzameling heeft nog niet gedraaid. Hier verschijnen straks de nieuwste koppen.",
    liveUpd: "Bijgewerkt",
    unchecked: "niet gecontroleerd",
    stPart: "deels", stOne: "één partij",
    lgIsw: "De enige bron is ISW / Critical Threats. Dat is een Amerikaanse denktank die openbare beelden controleert, maar het blijft één bron.",
    lgPart: "De bron noemt een nieuwsmedium of instantie (zoals Reuters of de IAEA), maar zonder link. Die tweede bron heb ik niet zelf gelezen.",
    lgOne: "Een cijfer of claim van één kant in de oorlog. Niet onafhankelijk bevestigd.",
    xNote: "gebeurtenissen zijn tegen X (Twitter) gecontroleerd. Mijn zoekopdrachten gaven geen X-posts terug.",
    augNote: "maand ontbreekt: augustus 2026. De ISW-pagina gaf een fout.",
    refH: "Verwijzingen",
    refIsw: "dagelijkse analyses, de hoofdbron van de tijdlijn",
    refAj: "nieuws en cijfers",
    refMaps: "alleen als verwijzing. Ik gebruik hun data en kaarten niet.",
    refNe: "landsgrenzen van de kaart (publiek domein)",
    foot: "Informatie voor de vrije wereld. Controleer altijd de bron.",
    toTop: "Naar boven", toBottom: "Naar beneden", zIn: "Inzoomen", zOut: "Uitzoomen", zReset: "Hele kaart",
    vidH: "Video's", navVid: "Video's", vidSub: "Officiële videokanalen met nieuws en toespraken over de oorlog. Ze openen op de site van de maker; deze site laadt zelf geen video's van anderen.",
   
    vt1: "Journaal en uitleg",
    vid1: "Korte nieuwsvideo's uit het NOS Journaal en NOS op 3, met uitleg over de oorlog en wat die betekent voor Nederland. Nederlandstalig.",
    vt2: "Reportages van het front",
    vid2: "Engelstalige reportages, interviews en analyses van de Duitse publieke omroep, vaak met correspondenten in Oekraïne en Rusland.",
    vt3: "Nieuws en achtergrond",
    vid3: "Nieuws, achtergrondverhalen en analyses van de BBC, waaronder BBC Verify, dat beelden en claims uit de oorlog natrekt.",
    vt4: "Toppen en persconferenties",
    vid4: "Persconferenties van de secretaris-generaal, NAVO-toppen en verklaringen over de steun aan Oekraïne. Dit is de eigen stem van de NAVO, geen onafhankelijk nieuws.",
    vt5: "Toespraken van Zelensky",
    vid5: "De dagelijkse videotoespraken en officiële verklaringen van president Zelensky. Dit is de stem van één partij in de oorlog.",
    vt6: "Veiligheidsraad en G20",
    vid6: "Live en opgenomen vergaderingen van de VN, zoals de Veiligheidsraad en de Algemene Vergadering, plus toespraken van wereldleiders.",
    mOver: "Over deze site", mSrc: "Hoe ik controleer", mFaq: "Veelgestelde vragen", mPriv: "Privacyverklaring",
    overH: "Over deze site",
    overP: "Digital Information Defence verzamelt openbaar nieuws over de oorlog van Rusland tegen Oekraïne sinds 1 januari 2026, in het Nederlands en Engels. Elk feit heeft een link naar de bron en een label dat zegt hoe goed het gecontroleerd is. Plaatsnamen staan er in hun Oekraïense vorm, zoals Kyiv, Kharkiv en Odesa.",
    faqH: "Veelgestelde vragen",
    q1: "Waar komt de informatie vandaan?", a1: "Van openbare nieuwsmedia (zoals NOS, BBC, Tagesschau en Al Jazeera) en van ISW. Bij elk bericht staat de link naar de bron.",
    q2: "Waarom staat er geen frontlijn op de kaart?", a2: "Daarvoor heb ik geen eigen bron die ik mag hergebruiken. De kaart is schematisch: grenzen van Natural Earth, plaatsen bij benadering.",
    q3: "Waarom Kyiv en niet Kiev?", a3: "Ik gebruik de Oekraïense namen van plaatsen, niet de Russische. Dat doen ook de meeste Nederlandse en internationale media.",
    q4: "Hoe vaak wordt de site bijgewerkt?", a4: "Elke ochtend komt er een gecontroleerde update bij. De lijst met laatste koppen wordt vaker vernieuwd.",
    q5: "Ik zie een fout. Wat nu?", a5: "Controleer altijd de bron via de link. Een cijfer met het label \"één partij\" is een claim van één kant en niet onafhankelijk bevestigd.",
    privH: "Privacyverklaring", draft: "concept",
    priv1: "Deze site verzamelt geen persoonsgegevens. Er zijn geen accounts, formulieren, cookies, analytics of advertenties.",
    priv2: "De site laadt geen lettertypes, scripts of video's van andere partijen. Pas als je op een link naar een nieuwssite of podcast klikt, ga je naar die partij, en dan geldt hun privacybeleid.",
    priv3: "Je taalkeuze (NL of EN) wordt niet opgeslagen. De server waar de site op draait kan zoals elke webserver technische logbestanden bijhouden; dit deel vul ik aan zodra de hosting vaststaat.",
    all: "Alles", source: "Bron", events: "gebeurtenissen",
    kinds: { attack: "Russische aanval", strike: "Oekraïense aanval in Rusland", spill: "Incident buiten Oekraïne", front: "Front", politics: "Politiek en diplomatie" },
    countries: { UKR: "OEKRAÏNE", RUS: "RUSLAND", BLR: "BELARUS", POL: "POLEN", ROU: "ROEMENIË", MDA: "MOLDAVIË", sea: "Zwarte Zee", azov: "Zee van Azov" },
    months: ["jan", "feb", "mrt", "apr", "mei", "jun", "jul", "aug", "sep", "okt", "nov", "dec"],
    monthsLong: ["Januari", "Februari", "Maart", "April", "Mei", "Juni", "Juli", "Augustus", "September", "Oktober", "November", "December"],
    locale: "nl-NL", mapTitle: "Schematische kaart van Oekraïne en buurlanden met gebeurtenissen"
  },
  en: {
    navMap: "Map", navFig: "Figures", navTl: "Timeline", navNews: "News", navPod: "Listen", navSrc: "Sources",
    stamp: "Status as of 17 December 2026",
    h1: "War in Ukraine, 2026: what the sources say",
    lead: "Information for the free world. Every fact on this page has a source you can click, and a label that says how well it has been checked.",
    now1: "According to ISW, neither side advanced. Russian claims of captured villages near Orikhiv are not confirmed.",
    now2: "New Year ceasefire agreed. An extra pause on 24-26 December only applies if both sides take part.",
    now3: "Russia's claimed territorial gains in 2026, against the ISW estimate.",
    mapHint: "Pick a point on the map to see the event and its source.",
    mapNote: "Schematic: borders from Natural Earth, places approximate. No front line and no occupied area, because I have no source of my own for them.",
    figH: "Claims against independent estimates",
    figSub: "Parties to a war publish their own figures. Here they sit beside estimates from ISW, a think tank that uses only public, verified imagery.",
    c1h: "Territory seized by Russia in 2026", c1a: "Russian claim", c1b: "ISW estimate",
    c2h: "Russian gains, first half of the year (ISW)",
    c3h: "Russian casualties in June 2026", c3a: "Ukrainian estimate", c3b: "Recruitment per month",
    c3w: "Note: the Al Jazeera headline says \"40,000 killed\", but the article speaks of casualties (killed, wounded and missing).",
    tlH: "Timeline", stRef: "reference", lgRef: "For 2022-2025: a key event linked to a reference article (Wikipedia) with further sources. Not yet checked day by day against news outlets.", tlRef: "For 2022 to 2025 this shows the key events. I will fill these years month by month with news sources.", tlCount: "events with a source",
    tlGap: "I could not read a source for August 2026. This month is still empty.",
    srcH: "How I check",
    stMulti: "several sources",
    lgMulti: "At least two independent news outlets report the same thing. I compared the headlines; differences in figures are noted.",
    podH: "Listen",
    podSub: "Podcasts that follow the war. I link to them; the content belongs to their makers.",
    pod1: "The Telegraph's daily podcast on the war, with reporters on the ground and analysts.",
    newsH: "News by country",
    newsSub: "I use these outlets to place and check news. A fact gets the label 'several sources' when at least two independent outlets report it.",
    nlH: "Netherlands",
    deH: "Germany",
    ukH: "United Kingdom",
    intH: "International",
    refLiveua: "LiveUAMap may be used with a reference (their terms). DeepStateMap is cited only: their terms are unclear on data reuse.",
    stNews: "one news source",
    lgNews: "One news outlet reports it, often based on local officials. Not yet confirmed by a second outlet.",
    pod2: "Military analysis of the war by Russia expert Michael Kofman.",
    pod3: "Conversations from Ukraine about the war, politics and society.",
    pod4: "Dutch podcast on defence and security, with analysts from HCSS among others.",
    pod5: "German podcast on the war in Ukraine, with a retired general as a regular guest.",
    listen: "Listen",
    navLive: "Live",
    liveH: "Latest headlines",
    liveSub: "Headlines about Ukraine and Russia from news sites in the Netherlands, Germany, the UK and beyond, collected automatically. I have not checked these headlines: click through to the source.",
    liveEmpty: "The first automatic collection has not run yet. The newest headlines will appear here.",
    liveUpd: "Updated",
    unchecked: "unchecked",
    stPart: "partly", stOne: "one side",
    lgIsw: "The only source is ISW / Critical Threats, a US think tank that verifies public imagery. It is still one source.",
    lgPart: "The source names a news outlet or body (such as Reuters or the IAEA), but without a link. I have not read that second source myself.",
    lgOne: "A figure or claim from one side in the war. Not independently confirmed.",
    xNote: "events have been checked against X (Twitter). My searches returned no X posts.",
    augNote: "month is missing: August 2026. The ISW page returned an error.",
    refH: "References",
    refIsw: "daily analyses, the main source of the timeline",
    refAj: "news and figures",
    refMaps: "reference only. I do not use their data or maps.",
    refNe: "country borders for the map (public domain)",
    foot: "Information for the free world. Always check the source.",
    toTop: "To top", toBottom: "To bottom", zIn: "Zoom in", zOut: "Zoom out", zReset: "Whole map",
    vidH: "Videos", navVid: "Videos", vidSub: "Official video channels with news and speeches about the war. They open on the maker's site; this site does not load other parties' videos itself.",
   
    vt1: "News and explainers",
    vid1: "Short news videos from the Dutch NOS Journaal and NOS op 3, explaining the war and what it means for the Netherlands. In Dutch.",
    vt2: "Reports from the front",
    vid2: "English reports, interviews and analysis from Germany's public broadcaster, often with correspondents in Ukraine and Russia.",
    vt3: "News and background",
    vid3: "News, features and analysis from the BBC, including BBC Verify, which checks footage and claims from the war.",
    vt4: "Summits and press conferences",
    vid4: "Press conferences by the Secretary General, NATO summits and statements on support for Ukraine. This is NATO's own voice, not independent news.",
    vt5: "Zelensky's addresses",
    vid5: "President Zelensky's daily video addresses and official statements. This is the voice of one party in the war.",
    vt6: "Security Council and summits",
    vid6: "Live and recorded UN meetings, such as the Security Council and the General Assembly, plus speeches by world leaders.",
    mOver: "About this site", mSrc: "How I check", mFaq: "FAQ", mPriv: "Privacy statement",
    overH: "About this site",
    overP: "Digital Information Defence collects public news about Russia's war against Ukraine since 1 January 2026, in Dutch and English. Every fact links to its source and has a label saying how well it is checked. Places are named in their Ukrainian form, such as Kyiv, Kharkiv and Odesa.",
    faqH: "Frequently asked questions",
    q1: "Where does the information come from?", a1: "From public news outlets (such as NOS, BBC, Tagesschau and Al Jazeera) and from ISW. Every item links to its source.",
    q2: "Why is there no front line on the map?", a2: "I have no source of my own that I may reuse for it. The map is schematic: Natural Earth borders, approximate places.",
    q3: "Why Kyiv and not Kiev?", a3: "I use the Ukrainian names of places, not the Russian ones. So do most Dutch and international media.",
    q4: "How often is the site updated?", a4: "A checked update is added every morning. The latest headlines list is refreshed more often.",
    q5: "I see a mistake. What now?", a5: "Always check the source through its link. A figure labelled \"one side\" is a claim by one party and not independently confirmed.",
    privH: "Privacy statement", draft: "draft",
    priv1: "This site collects no personal data. There are no accounts, forms, cookies, analytics or ads.",
    priv2: "The site loads no fonts, scripts or videos from third parties. Only when you click a link to a news site or podcast do you go to that party, and their privacy policy applies.",
    priv3: "Your language choice (NL or EN) is not stored. Like any web server, the server hosting the site may keep technical logs; I will complete this part once the hosting is decided.",
    all: "All", source: "Source", events: "events",
    kinds: { attack: "Russian attack", strike: "Ukrainian strike in Russia", spill: "Incident outside Ukraine", front: "Front line", politics: "Politics and diplomacy" },
    countries: { UKR: "UKRAINE", RUS: "RUSSIA", BLR: "BELARUS", POL: "POLAND", ROU: "ROMANIA", MDA: "MOLDOVA", sea: "Black Sea", azov: "Sea of Azov" },
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    monthsLong: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    locale: "en-GB", mapTitle: "Schematic map of Ukraine and neighbours with events"
  }
};
const STATUS = { "single-news": ["news", "één nieuwsbron", "one news source"], "multi": ["multi", "meerdere bronnen", "several sources"], "isw-only": ["isw", "ISW", "ISW"], "partly-checked": ["part", "deels", "partly"], "one-side-estimate": ["one", "één partij", "one side"], "reference": ["ref", "naslagwerk", "reference"] };
const LABELS = [["UKR", 31.2, 49.3, "big"], ["RUS", 39.8, 50.9], ["BLR", 27.6, 53.0], ["POL", 22.0, 52.4], ["ROU", 24.6, 46.0], ["MDA", 28.3, 47.6], ["sea", 31.0, 43.9], ["azov", 36.0, 46.25]];
const SIDE = { "Enerhodar (kerncentrale)": "l", "Galați": "l", "Orikhiv": "b", "Zaporizja": "t", "Belgorod": "t", "Charkiv": "b", "Dnipro": "l", "Taman": "l", "Koepjansk": "r", "Soemy (oblast)": "l" };

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ev = window.EVENTS || [];
const M = window.MAP;
let lang = "nl", month = "all", place = null, year = "2026";
const YEARS = [...new Set(ev.map((e) => e.date.slice(0, 4)))].sort().reverse();
const inYear = () => ev.filter((e) => e.date.startsWith(year));

const proj = (lon, lat) => {
  const [a, b, c, d] = M.bbox;
  return [(lon - a) / (b - a) * M.w, (d - lat) / (d - c) * M.h];
};
const fmtDate = (iso) => new Date(iso + "T12:00:00").toLocaleDateString(T[lang].locale, { day: "numeric", month: "short" });
const statusTag = (s) => { const t = STATUS[s] || STATUS["isw-only"]; return `<span class="tag ${t[0]}">${esc(lang === "nl" ? t[1] : t[2])}</span>`; };
const srcLink = (e) => [`<a href="${esc(e.src)}" target="_blank" rel="noopener">${esc(e.srcName)}</a>`, ...(e.also || []).map((a) => `<a href="${esc(a.u)}" target="_blank" rel="noopener">${esc(a.n)}</a>`)].join(" · ");

const places = {};
ev.forEach((e) => { if (e.lat != null) (places[e.place_nl] = places[e.place_nl] || { lat: e.lat, lon: e.lon, items: [] }).items.push(e); });

function drawMap() {
  if (!window.osmDraw) return;
  return window.osmDraw();
  const svg = document.getElementById("map");
  svg.setAttribute("viewBox", svg.dataset.vb || `0 0 ${M.w} ${M.h}`);
  const cls = { UKR: "c ua", RUS: "c ru", BLR: "c by" };
  const shapes = Object.entries(M.paths).map(([k, d]) => `<path class="${cls[k] || "c"}" d="${d}"/>`).join("");
  const names = LABELS.map(([k, lon, lat, big]) => { const [x, y] = proj(lon, lat); return `<text class="cn ${big || ""}" x="${x.toFixed(0)}" y="${y.toFixed(0)}" text-anchor="middle">${esc(T[lang].countries[k])}</text>`; }).join("");
  const pins = Object.entries(places).map(([nl, p]) => {
    const [x, y] = proj(p.lon, p.lat);
    const e0 = p.items[p.items.length - 1];
    const label = lang === "nl" ? e0.place_nl : e0.place_en;
    const side = SIDE[nl] || "r";
    const [tx, ty, anc] = side === "l" ? [-14, 5, "end"] : side === "t" ? [0, -16, "middle"] : side === "b" ? [0, 26, "middle"] : [14, 5, "start"];
    const n = p.items.length > 1 ? ` (${p.items.length})` : "";
    return `<g class="pin${place === nl ? " on" : ""}" data-place="${esc(nl)}" tabindex="0" role="button" aria-label="${esc(label)}">
      <circle class="halo k-${e0.kind}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="16" style="stroke:currentColor"/>
      <circle class="k-${e0.kind}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8"/>
      <text x="${(x + tx).toFixed(1)}" y="${(y + ty).toFixed(1)}" text-anchor="${anc}">${esc(label + n)}</text></g>`;
  }).join("");
  svg.innerHTML = `<title id="map-title">${esc(T[lang].mapTitle)}</title>${shapes}${names}${pins}`;
}

function showPlace(nl) {
  place = nl;
  const box = document.getElementById("map-detail");
  const p = places[nl];
  if (!p) { box.innerHTML = `<p class="hint">${esc(T[lang].mapHint)}</p>`; drawMap(); return; }
  box.innerHTML = p.items.slice().reverse().map((e) => `
    <time>${esc(fmtDate(e.date))} · ${esc(T[lang].kinds[e.kind])}</time>
    <h3>${esc(lang === "nl" ? e.place_nl : e.place_en)}</h3>
    <p>${esc(e[lang])}</p>
    <p class="src">${srcLink(e)} ${statusTag(e.status)}</p>`).join("");
  drawMap();
  document.querySelectorAll("#tl-list li[data-place]").forEach((li) => li.classList.toggle("on", li.dataset.place === nl));
}

function drawMonths() {
  const yv = inYear(), counts = Array(12).fill(0);
  document.getElementById("years").innerHTML = YEARS.map((y) => `<button type="button" data-y="${y}" aria-pressed="${year === y}">${y}<sup>${ev.filter((e) => e.date.startsWith(y)).length}</sup></button>`).join("");
  document.getElementById("tl-year").textContent = year;
  yv.forEach((e) => counts[+e.date.slice(5, 7) - 1]++);
  const btn = (key, label, n, empty) => `<button type="button" id="m-${key}" data-m="${key}" aria-pressed="${month === key}" class="${empty ? "empty" : ""}">${esc(label)}${n != null ? `<sup>${n}</sup>` : ""}</button>`;
  document.getElementById("months").innerHTML = btn("all", T[lang].all, yv.length) + T[lang].months.map((m, i) => btn(String(i + 1).padStart(2, "0"), m, counts[i] || null, !counts[i])).reverse().join("");
}

function drawList() {
  const list = (month === "all" ? inYear() : inYear().filter((e) => e.date.slice(5, 7) === month)).slice().sort((a, b) => b.date.localeCompare(a.date));
  document.getElementById("tl-count").textContent = list.length;
  document.getElementById("tl-gap").hidden = !(year === "2026" && month === "08");
  document.getElementById("tl-ref").hidden = year === "2026";
  let cur = "";
  document.getElementById("tl-list").innerHTML = list.map((e) => {
    const m = +e.date.slice(5, 7) - 1;
    const head = month === "all" && T[lang].monthsLong[m] !== cur ? `<li class="month-h">${esc(cur = T[lang].monthsLong[m])}</li>` : "";
    const pl = e.lat != null ? `<span class="place">· ${esc(lang === "nl" ? e.place_nl : e.place_en)}</span>` : "";
    return `${head}<li class="k-${e.kind}${e.lat != null ? " pinned" : ""}${e.place_nl === place ? " on" : ""}"${e.lat != null ? ` data-place="${esc(e.place_nl)}" tabindex="0"` : ""}>
      <time>${esc(fmtDate(e.date))}</time><span class="dot"></span>
      <div><p style="color:var(--ink)">${esc(e[lang])}</p><div class="meta">${srcLink(e)} ${statusTag(e.status)} ${pl}</div></div></li>`;
  }).join("");
}

function drawLive() {
  const F = window.FEED || { items: [] };
  const box = document.getElementById("live-list");
  document.getElementById("live-upd").textContent = F.updated ? `${T[lang].liveUpd}: ${new Date(F.updated).toLocaleString(T[lang].locale, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}` : "";
  if (!F.items.length) { box.innerHTML = `<li class="empty">${esc(T[lang].liveEmpty)}</li>`; return; }
  box.innerHTML = F.items.slice(0, 24).map((i) => `<li><span class="outlet">${esc(i.outlet)} · ${esc(i.country)}</span>
    <a href="${esc(i.url)}" target="_blank" rel="noopener">${esc(i.title)}</a>
    <span class="meta">${i.time ? esc(new Date(i.time).toLocaleString(T[lang].locale, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })) : ""} <span class="tag none">${esc(T[lang].unchecked)}</span></span></li>`).join("");
}

function setLang(l) {
  lang = l;
  document.documentElement.lang = l;
  document.querySelectorAll("[data-t]").forEach((el) => { const v = T[l][el.dataset.t]; if (typeof v === "string") el.textContent = v; });
  document.querySelectorAll("[data-ta]").forEach((el) => { const v = T[l][el.dataset.ta]; if (v) { el.setAttribute("aria-label", v); el.title = v; } });
  document.querySelectorAll(".menu[open]").forEach((d) => d.removeAttribute("open"));
  document.querySelectorAll("[data-lang-btn]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.langBtn === l)));
  drawMonths(); drawList(); drawLive(); showPlace(place);
}

document.querySelectorAll("[data-lang-btn]").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.langBtn)));
document.getElementById("years").addEventListener("click", (e) => { const b = e.target.closest("[data-y]"); if (!b) return; year = b.dataset.y; month = "all"; drawMonths(); drawList(); });
document.getElementById("months").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  month = b.dataset.m; drawMonths(); drawList();
});
const pick = (e) => {
  const g = e.target.closest("[data-place]"); if (!g) return;
  if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
  if (e.type === "keydown") e.preventDefault();
  showPlace(g.dataset.place);
  if (g.tagName === "LI") document.getElementById("kaart").scrollIntoView({ block: "start" });
};
["click", "keydown"].forEach((t) => {
  document.getElementById("map").addEventListener(t, pick);
  document.getElementById("tl-list").addEventListener(t, pick);
});

window.mapApi = { places: () => places, selected: () => place, lang: () => lang, showPlace };
drawMonths(); drawList(); drawLive(); drawMap();
window.__app = { T };
}

document.addEventListener("click", (e) => { const m = document.querySelector(".menu"); if (m && m.open && (!m.contains(e.target) || e.target.closest(".menu-pop a"))) m.open = false; });
