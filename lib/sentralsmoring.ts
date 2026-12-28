// Content for /anlegg — progressive central lubrication for construction
// machines, built around an animated excavator (components/sentralsmoring/
// LubricationDemo.tsx) and a divider cutaway (DividerDemo.tsx).
//
// The drawing is a 50-tonne class excavator (CAT 350 proportions) with an
// electric piston pump, a main progressive divider on the upper frame and a
// secondary one on the boom. No makes are named on the page; greasing
// intervals are from the machine makers' maintenance schedules. docs/handover.md lists the
// sources and what is still for ELBA to confirm.
//
// House style for this copy: plain statements, one term per thing
// (sentralsmøring for the method, smøreanlegg for the hardware,
// hovedfordeler/sekundærfordeler, smørepunkt, bolt og bøssing, fettpresse,
// overtrykksventil, indikatorstift, overvåking), no slogans, and at most one
// dash per paragraph — none in headings, status lines or lists.

export type LubeMode = "automatisk" | "manuell";

export type DemoStep = { heading: string; text: string };

export const MODES: Record<LubeMode, { label: string; summary: string; steps: DemoStep[] }> = {
  automatisk: {
    label: "Sentralsmøring",
    summary:
      "Styringen starter pumpen med faste pauser mens maskinen er i drift. Hvert smørepunkt får små doser i fast rekkefølge, mens bom, stikke og skuffe jobber.",
    steps: [
      {
        heading: "Pumpen starter etter fast pause",
        text: "Pausetiden telles mens tenningen er på. Når den er ute, går pumpen en innstilt tid, og røreverket i beholderen mater fettet frem til pumpeelementet.",
      },
      {
        heading: "Fordelerne doserer så lenge pumpen går",
        text: "Hovedfordeleren på overvognen gir hvert punkt sin dose i fast rekkefølge, og mater sekundærfordeleren på bommen.",
      },
      {
        heading: "Fettet kommer inn under arbeid",
        text: "Dosene kommer mens maskinen graver og løfter. Lastretningen i leddene skifter hele tiden, så også den belastede siden av bolten får nytt fett.",
      },
    ],
  },
  manuell: {
    label: "Manuell smøring",
    summary:
      "Med fettpresse smøres maskinen én gang ved skiftstart, slik maskinprodusentene foreskriver for skuffeleddene. Fettet må holde til neste dag.",
    steps: [
      {
        heading: "Smøring ved skiftstart",
        text: "Maskinen står med skuffa på bakken, og føreren går rundt med fettpressen. Punkter som er vanskelige å nå, blir lett hoppet over.",
      },
      {
        heading: "Overskuddet presses ut",
        text: "Det er riktig å smøre til rent fett kommer ut ved pakningene. Det lageret ikke tar imot, legger seg utenpå og samler skitt.",
      },
      {
        heading: "Fettfilmen tynnes ut",
        text: "Utover skiftet blir fettfilmen tynnere, raskest i vått og sandholdig arbeid. Den belastede siden av bolten tørker først.",
      },
    ],
  },
};

/** The points in the drawing, in the order the dividers serve them. A 50-tonne machine has more. */
export const MAIN_POINTS = ["Svingkrans", "Bomsylinder, fot", "Bomfot", "Bomsylinder, stang", "Stikkesylinder, fot"] as const;
export const SECONDARY_POINTS = [
  "Bom/stikke-ledd",
  "Stikkesylinder, stang",
  "Skuffesylinder, fot",
  "Mellomlenke",
  "Lenkeledd",
  "Skuffelenke",
  "Skuffebolt",
] as const;
export const LUBE_POINTS = [...MAIN_POINTS, ...SECONDARY_POINTS];
/** The one the operator skips in the manual round: on top of the boom, hard to reach from the ground. */
export const SKIPPED_POINT = "Stikkesylinder, fot";

/** Three moments of the working day, as the grease chart shows them. */
export const DAY_MOMENTS = [
  {
    when: "Etter fettpressen",
    heading: "Mer enn lageret tar imot",
    text: "Det er riktig å smøre til rent fett kommer ut ved pakningene. Alt etter det havner utenpå bolten og samler grus og skitt.",
    tone: "cream",
  },
  {
    when: "Utover skiftet",
    heading: "Tynnere fettfilm",
    text: "Fettfilmen tynnes ut gjennom dagen, raskest i vått og sandholdig arbeid. Punkter som er vanskelige å nå, blir lett hoppet over.",
    tone: "cream",
  },
  {
    when: "Med sentralsmøring",
    heading: "Jevn fettmengde",
    text: "Små doser med faste pauser holder fettmengden jevn gjennom hele skiftet, også i punktene ingen rekker med fettpressen.",
    tone: "red",
  },
] as const;

/**
 * Parts for the lubrication system, grouped the way a mechanic looks for
 * them. Pumps and dividers are not in the web catalogue (ELBA carries several
 * makes, and the range is growing), so those groups lead to a request; the
 * rest link to their catalogue categories.
 */
export type PartGroup = {
  heading: string;
  text: string;
  icon: string;
  links: { label: string; href: string }[];
  ask?: string;
};

export const PARTS: PartGroup[] = [
  {
    heading: "Pumper og pumpedeler",
    text: "Pumper fra flere produsenter, og deler til dem: pumpeelementer, beholdere, overtrykksventiler og kretskort.",
    icon: "olje",
    links: [],
    ask: "Spør om pumpe eller pumpedel",
  },
  {
    heading: "Fordelere",
    text: "Progressive fordelere og seksjoner, indikatorstifter og sensorer for syklusovervåking. Vi bygger fordeleren etter antall punkter.",
    icon: "komponenter",
    links: [],
    ask: "Spør om fordelere",
  },
  {
    heading: "Koblinger og rør",
    text: "Alt som kobler pumpe, fordelere og smørepunkter sammen.",
    icon: "teknisk",
    links: [
      { label: "Rørender", href: "/produkter/rørender" },
      { label: "Banjokoblinger", href: "/produkter/banjokoblinger" },
      { label: "Lynfittings", href: "/produkter/lynfittings" },
      { label: "Snittringmatur", href: "/produkter/snittringmatur" },
      { label: "Skruhylser", href: "/produkter/skruhylser" },
      { label: "Forlengere", href: "/produkter/forlengere" },
      { label: "Skottgjennomføring", href: "/produkter/skottgjennomføring" },
    ],
  },
  {
    heading: "Slanger, fett og påfylling",
    text: "Slanger til bevegelige ledd, fett til anlegget og utstyr for å fylle beholderen.",
    icon: "rask-service",
    links: [
      { label: "Slanger", href: "/produkter/slanger" },
      { label: "Fett", href: "/produkter/fett" },
      { label: "Fylleutstyr", href: "/produkter/fylleutstyr" },
      { label: "Fyllenippler", href: "/produkter/fyllenippler" },
    ],
  },
];

/**
 * What the newest pump generation ELBA supplies can do (built-in controller,
 * app, CAN bus). From the manufacturer's product pages; the make and model are
 * deliberately not named on the page yet. docs/handover.md lists the sources.
 */
export const PUMP_FEATURES = [
  {
    value: "App og display",
    text: "Pausetid, smøretid og mengde stilles inn på pumpens eget display eller fra mobil via Bluetooth og wifi. Appen virker også uten mobildekning.",
  },
  {
    value: "Logg og varsler",
    text: "Pumpen logger sykluser og hendelser, og varsler når fettet i beholderen begynner å ta slutt.",
  },
  {
    value: "CAN-bus",
    text: "Pumpen kan kobles til maskinens CAN-bus og jobbe sammen med maskinens eget styresystem.",
  },
  {
    value: "Tre kretser",
    text: "Opptil tre pumpeelementer gir tre separate progressive kretser fra én pumpe, for eksempel overvogn, bom og redskap.",
  },
  {
    value: "0,6–4 cm³/min",
    text: "Mengden stilles trinnløst innenfor dette området, med opptil 350 bar til å presse fettet ut i lange slanger og kalde punkter.",
  },
  {
    value: "IP69K, −40 til +80 °C",
    text: "Tåler høytrykksvask og norsk vinter, i et kompakt hus som får plass der det er trangt.",
  },
] as const;

/** The divider cutaway (components/sentralsmoring/DividerDemo.tsx): running normally, and with outlet 3 blocked. */
export type DividerMode = "normal" | "blokkert";

export const DIVIDER_MODES: Record<DividerMode, { label: string; summary: string; steps: DemoStep[] }> = {
  normal: {
    label: "Normal drift",
    summary:
      "Tre stempler og seks utløp. Hvert stempel styrer trykket til det neste, så de går i fast rekkefølge, og hvert slag sender en fast mengde ut til ett smørepunkt.",
    steps: [
      {
        heading: "Trykket skyver ett stempel",
        text: "Fettet fra pumpen presser stempelet til endestopp. Fettet foran stempelet går ut gjennom ett utløp.",
      },
      {
        heading: "Stempelet åpner veien til det neste",
        text: "I endestopp åpner sporet i stempelet kanalen til neste stempel. A, B og C går til høyre og så tilbake, og leverer til utløp 1 til 6.",
      },
      {
        heading: "Indikatorstiften viser syklusen",
        text: "Stiften følger stempel A ut og inn én gang per runde. Går den, går fordeleren. Slangene må likevel sjekkes, for en avrevet slange ser ikke stiften.",
      },
    ],
  },
  blokkert: {
    label: "Tett utløp",
    summary:
      "Et tett smørepunkt stopper hele fordeleren. Står en sekundærfordeler, stopper også hovedfordeleren som mater den, og hele smøreanlegget står.",
    steps: [
      {
        heading: "To utløp får fett",
        text: "Stempel A og B går som normalt og leverer til utløp 1 og 2.",
      },
      {
        heading: "Utløp 3 er tett",
        text: "Stempel C får ikke skjøvet fettet ut og blir stående. Da kan heller ikke A og B gå videre, og ingen av punktene på fordeleren får fett.",
      },
      {
        heading: "Trykket stiger",
        text: "Overtrykksventilen på pumpeelementet åpner og slipper ut fett, og indikatorstiften står stille. Med overvåking får du varsel når syklusen ikke blir fullført.",
      },
    ],
  },
};

export const FAQ_ITEMS = [
  {
    question: "Smører anlegget når maskinen står?",
    answer:
      "Nei. Vi kobler styringen til tenningen, så pausetiden telles bare når maskinen er på. Når maskinen er slått av, stopper også pumpen.",
  },
  {
    question: "Hvor ofte smører det, og hvor mye?",
    answer:
      "Pausetid og smøretid stilles inn etter maskin, antall punkter og hvordan maskinen brukes. På et progressivt anlegg låser fordeleren forholdet mellom punktene, og pumpens smøretid avgjør hvor mye fett som går ut totalt. På enlinje- og tolinjeanlegg er det dosererne som bestemmer mengden til hvert smørepunkt, og de kan byttes ut hvis et punkt trenger mer eller mindre. Vi stiller inn anlegget ved montering og justerer ved behov.",
  },
  {
    question: "Hva skjer hvis et smørepunkt tetter seg?",
    answer:
      "Det kommer an på anlegget. På et progressivt anlegg stopper fordeleren, og står en sekundærfordeler, stopper også hovedfordeleren. Indikatorstiften står stille, og overtrykksventilen på pumpen slipper ut fett. Vi anbefaler syklusovervåking, som varsler når fordeleren ikke går rundt. På enlinje- og tolinjeanlegg fortsetter smøringen til de andre punktene, og bare det tette punktet står uten fett.",
  },
  {
    question: "Smører dere hydraulikkhammere også?",
    answer:
      "Ja. Til hydraulikkhammere leverer og monterer vi BEKA Hamax. Det er en hydraulisk drevet smørepumpe som sitter på hammeren eller bæremaskinen og presser meiselpasta inn i meiselbøssingen så lenge hammeren går. Meisel og bøssinger får jevn smøring der slitasjen er størst, uten at føreren må stoppe og smøre for hånd.",
  },
  {
    question: "Kan anlegget ettermonteres?",
    answer:
      "Ja. Vi leverer modelltilpassede kit for både nye og brukte maskiner. Ettermontering er særlig aktuelt på maskiner med høy belastning, mange smørepunkter eller varierende vedlikeholdsrutiner.",
  },
  {
    question: "Hva med vinter og kulde?",
    answer:
      "Fettet må passe temperaturen og lengden på slangene. Med feil type fett i kulde kan overtrykksventilen slippe ut fett uten at noe er tett. Vi velger fett og slangedimensjon etter hvor maskinen skal jobbe.",
  },
  {
    question: "Hva skjer om anlegget får en feil?",
    answer:
      "På et progressivt anlegg uten overvåking ser du feilen på indikatorstiften og på overtrykksventilen. Med overvåking får føreren eller verkstedet varsel. Vi har deler på lager og hjelper med feilsøkingen.",
  },
];
