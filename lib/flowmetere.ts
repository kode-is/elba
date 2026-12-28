// Content for /flowmetere — flow meters for water, oil and other liquids from
// Kytola Instruments (Finland), which ELBA has sold, fitted and serviced in
// Norwegian process industry for over twenty years (customer folders on the
// company OneDrive go back to 2000: oil-circulation metering on paper
// machines, overhauls and replacements).
//
// Not scraped from the old Framer site. The copy is drawn from Kytola's own
// datasheets on the company OneDrive ("Leverandør ressurser/Kytola": SR1,
// 2950, VEx, V Smart, K Smart, KLD Smart, SLM, OILCOL and the "Lubrication oil
// flow monitoring in rolling mills" application note) and kytola.com's
// oil-circulation pages. Figures stay inside what those documents state;
// docs/handover.md lists the strings for Hlynur to review.
//
// Branding, as on /brannslukking: the page is ELBA's, in ELBA's red, white
// and black. Kytola is named as the manufacturer, but its blue and its logo
// are not used. Spelling follows Kytola's own usage — "Kytola" and "Kytola
// Instruments" in running text (no umlauts; "Kytölä" is the family name, not
// the brand), "KYTOLA®" as the registered mark — and product names are
// written exactly as in the datasheets: SR1, 2950, SRx, VEx, V Smart,
// K Smart, KLD Smart, OVAL D2, SLM, OILCOL.
//
// Most of the flow meters ELBA sells go to water and other liquids, not to
// lubrication oil (Hlynur, preview review 2026-12), so the copy names the
// liquid neutrally ("væske"), puts water first, and says "olje" only where
// the product is for oil. House style: no dashes in sentences; a dash only
// joins the two ends of a range (4–20 mA).
export const KYTOLA_NAME = "Kytola Instruments";

/** The two measuring principles the demo and the comparison table set side by side. */
export type MeterKind = "va" | "oval";

export const METERS: Record<
  MeterKind,
  { label: string; summary: string; steps: { heading: string; text: string }[] }
> = {
  va: {
    label: "Variabelt areal",
    summary:
      "Væsken løfter en flottør i et konisk rør. Jo mer som strømmer gjennom, jo høyere står den. Enkelt, rimelig og lett å lese av på stedet, for vann, andre væsker og gass.",
    steps: [
      {
        heading: "Mengden stilles inn",
        text: "Reguleringsventilen stilles til riktig mengde mens du leser av skalaen. For mye tetningsvann koster både vann og energi.",
      },
      {
        heading: "I drift",
        text: "Flottøren står mellom alarmgrensene og viser mengden. Smart-modellene sender målingen videre som 4–20 mA.",
      },
      {
        heading: "Lav mengde gir alarm",
        text: "Tetter silen seg, synker flottøren forbi lavalarmen. Giveren slår ut, og kontrollrommet får beskjed før tetningen går tørr.",
      },
    ],
  },
  oval: {
    label: "Ovalhjul",
    summary:
      "To ovale tannhjul dreies av oljen og slipper gjennom et fast volum per omdreining. En sensor teller pulsene, så målingen er den samme enten oljen er kald eller varm.",
    steps: [
      {
        heading: "Kald oppstart",
        text: "Ovalhjulene teller volum. Målingen er riktig fra første minutt, også med kald og tykk olje, i hele området 30–1000 cSt.",
      },
      {
        heading: "I drift",
        text: "Pulsene går til en KLD Smart eller OVAL D2, som viser mengden for hvert målepunkt og sammenligner den med alarmgrensene.",
      },
      {
        heading: "Lav mengde gir alarm",
        text: "Faller mengden under grensen, slår alarmreléet ut og meldingen går over Modbus til PLS eller DCS.",
      },
    ],
  },
};

export const COMPARISON: { feature: string; va: string; oval: string }[] = [
  { feature: "Passer best til", va: "Vann, andre væsker og gass", oval: "Olje til lagre og gir" },
  { feature: "Måleprinsipp", va: "Flottør i konisk rør", oval: "Fast volum per omdreining" },
  { feature: "Påvirkes av viskositet", va: "Ja, skalaen lages for væsken", oval: "Nei, 30–1000 cSt" },
  { feature: "Avlesning på stedet", va: "Skala på røret", oval: "Gjennomsiktig deksel" },
  { feature: "Signal", va: "Alarmgiver, 4–20 mA (Smart)", oval: "Pulser til display" },
  { feature: "Service under drift", va: "Hurtigbytte av rør", oval: "Bypassventil" },
];

export type Product = {
  name: string;
  kind: string;
  text: string;
  facts: string[];
  image: { src: string; alt: string; width: number; height: number };
};

// Product photos are Kytola's own, cut out from the datasheets (and the
// OVAL D2 shot from kytola.com) — public/images/flowmetere/.
// Water and general meters first, then the oil range and the displays.
export const PRODUCTS: Product[] = [
  {
    name: "SLM",
    kind: "Tetningsvann",
    text: "For pumper, omrørere og raffinører med akseltetning. Riktig mengde tetningsvann beskytter tetningen og sparer vann og energi.",
    facts: ["Tetteresistent reguleringsventil", "Innebygd rørrenser", "Alle modeller klare for alarm"],
    image: { src: "/images/flowmetere/slm.webp", alt: "Kytola SLM flowmeter for tetningsvann med trykkmåler", width: 307, height: 412 },
  },
  {
    name: "VEx",
    kind: "Flerrørs flowmeter, variabelt areal",
    text: "1–7 rør i samme ramme, hvert med egen reguleringsventil. For tetningsvann, kjølevann, spylevann, smøreolje og gass.",
    facts: ["Aluminium, AISI 316 eller polyamid", "Hurtigbytte av rør", "Klar for lavalarm"],
    image: { src: "/images/flowmetere/vex.webp", alt: "Kytola VEx flerrørs flowmeter med seks rør", width: 472, height: 461 },
  },
  {
    name: "V Smart og K Smart",
    kind: "Variabelt areal med 4–20 mA",
    text: "Flowmeter med innebygd transmitter og alarmlys: grønt innenfor grensene, gult ved høy og rødt ved lav mengde.",
    facts: ["4–20 mA, 3-leder", "Oppsett via USB-C", "Opptil 30 bar", "IP65"],
    image: { src: "/images/flowmetere/v-smart.webp", alt: "Kytola V Smart flowmeter med transmitter", width: 368, height: 904 },
  },
  {
    name: "SR1 og 2950",
    kind: "Ovalhjulsmålere for olje",
    text: "Utviklet for smøreolje i krevende industri. Gjennomsiktig deksel viser at oljen går, og pulsutgangen gir nøyaktig mengde uansett temperatur.",
    facts: ["Opptil 120 L/min (SR1) og 70 L/min (2950)", "30–1000 cSt", "Bypassventil for service under drift", "ATEX som tillegg"],
    image: { src: "/images/flowmetere/sr1.webp", alt: "Kytola SR1 ovalhjulsmåler med gjennomsiktig deksel", width: 184, height: 228 },
  },
  {
    name: "SRx målerblokk",
    kind: "Flere smørepunkter i én blokk",
    text: "Ovalhjulsmålere samlet i blokker for sentralsmøring med mange små punkter, klare til å henges ved siden av displayet.",
    facts: ["0,1–6 L/min per kanal", "KLD Smart kan monteres på blokken"],
    image: { src: "/images/flowmetere/srblokk.webp", alt: "Kytola SRx målerblokker for oljesmøring", width: 514, height: 421 },
  },
  {
    name: "KLD Smart",
    kind: "Berøringsskjerm, 1–8 kanaler",
    text: "Viser mengde og alarmer for hvert målepunkt, med flere alarmnivåer og totalteller. Står alene eller kobles til styresystemet.",
    facts: ["Puls- eller mA-inngang", "Alarmrelé og 4–20 mA ut", "Modbus RTU og Modbus TCP", "IP65, stålkapsling"],
    image: { src: "/images/flowmetere/kld.webp", alt: "Kytola KLD Smart display med berøringsskjerm", width: 369, height: 533 },
  },
  {
    name: "OVAL D2",
    kind: "Målestasjon, opptil 64 kanaler",
    text: "For anlegg med mange målepunkter, som papir- og kartongmaskiner. Overvåker hvert punkt med egne lav- og høyalarmer.",
    facts: ["Opptil 64 målepunkter", "Lav- og høyalarm per punkt", "Modbus mot PLS eller DCS"],
    image: { src: "/images/flowmetere/oval-d2.webp", alt: "Kytola OVAL D2 målestasjon", width: 510, height: 391 },
  },
];

/** The rest of the range, named so customers know to ask. */
export const MORE_PRODUCTS = [
  "Metallrørs flowmetere (MP)",
  "Akrylmålere (A, C, D, E og L)",
  "OILCOL oljefargeanalysator",
  "KVM Suite overvåkingsprogram",
  "Tilbakeslagsventiler",
  "Konstantstrømregulatorer",
];

export const INDUSTRIES: { heading: string; text: string }[] = [
  {
    heading: "Pumper og prosess",
    text: "Tetningsvann til pumper, omrørere og raffinører, kjølevann, spylevann og andre væsker i prosessen.",
  },
  {
    heading: "Papir og kartong",
    text: "Vann og olje til hundrevis av punkter i samme fabrikk. Her har vi levert Kytola i over 20 år.",
  },
  {
    heading: "Valseverk og metall",
    text: "Varme og kalde valselinjer og store girkasser. Ovalhjulsmålerne tåler forurenset olje.",
  },
];

export const PROCESS: { heading: string; text: string }[] = [
  {
    heading: "Kartlegging",
    text: "Vi går gjennom anlegget: hvilke væsker som skal måles, antall målepunkter, mengder, trykk og hvor alarmene skal gå.",
  },
  {
    heading: "Riktig måler",
    text: "Vi velger måleprinsipp, materialer, tilkoblinger og display etter væsken og målepunktet.",
  },
  {
    heading: "Montering og oppsett",
    text: "Vi monterer, setter alarmgrensene og kobler målerne til PLS eller DCS.",
  },
  {
    heading: "Service og deler",
    text: "Overhaling, bytte av målere og reservedeler til eksisterende Kytola-anlegg.",
  },
];

export const FAQ_ITEMS = [
  {
    question: "Hvilke væsker kan målerne brukes til?",
    answer:
      "Vann, olje og andre væsker. Målerne med variabelt areal brukes blant annet til tetningsvann, kjølevann og spylevann, og kan også måle luft og andre gasser. Ovalhjulsmålerne er laget for olje. Fortell oss hvilken væske, mengde og temperatur det gjelder, så finner vi riktig måler.",
  },
  {
    question: "Skal vi velge variabelt areal eller ovalhjul?",
    answer:
      "Variabelt areal er enkelt og rimelig, og passer til vann og andre væsker der mengden skal vises på stedet. Ovalhjul måler volum og er uavhengig av viskositet og temperatur, og er det tryggeste valget for olje til kritiske lagre og gir. Mange fabrikker bruker begge.",
  },
  {
    question: "Kan målerne kobles til styresystemet vårt?",
    answer:
      "Ja. Smart-modellene med variabelt areal gir 4–20 mA. KLD Smart og OVAL D2 snakker Modbus RTU (RS-485), og Modbus TCP over Ethernet som tillegg. Alle displayene har alarmrelé.",
  },
  {
    question: "Vi har et eldre Kytola-anlegg. Kan dere hjelpe?",
    answer:
      "Ja. Vi har overhalt og byttet Kytola-målere i norske fabrikker i over 20 år, og skaffer deler også til eldre modeller. Ovalhjulsmålere med bypassventil kan tas ut til service uten å stoppe anlegget.",
  },
  {
    question: "Finnes det utførelser for eksplosjonsfarlige områder?",
    answer: "Ovalhjulsmålerne SR1 og 2950 kan leveres i ATEX-utførelse (II 2GD c TX).",
  },
];
