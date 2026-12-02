/* Case Detective: the rogues of the 6th grade (window.CD_VILLAINS). Data only, loaded with the grade's casebook.
 *
 * A rogue, by the key that courses.js names in its case:
 *   name, short (the brass plate, 14 characters at most), alias (24 at most), aliasMid (the alias inside a
 *   sentence), trade, caseTitle (36 at most), place, hook (the casebook's line for a new case)
 *   card { say, en, drawn }   the calling card: the catchphrase, its English if it is Latin, the little picture
 *   trick, rule, after        the gallery: what the rogue did, the grammar that caught them, what they do now
 *   opening[]                 beats 1 to 5 of the case's opening: { mood, say, show: "sign" | "card", sign };
 *                             the last beat is lines.cases.opening of courses.js
 *   leads { <file id>: { leadIn, clue, icon, alt } }   leadIn: one line before the file's briefing. clue: what
 *                             the Inspector says when the file's lamp lights (the evidence). icon: its
 *                             picture. alt: the words for that picture (“Evidence: ...”)
 *   door                      his line when the last lamp lights
 *   finale { door, sign, knock, open, named, answer, clues, constable, step[], van[], closing, gag, see }
 *                             the arrest. door: the door kit, sign: its sign. knock, named, clues, closing:
 *                             the Inspector. open, answer: the rogue. constable: the tall constable. step,
 *                             van: lines of { who: "rogue" | "bearded" | "tall", say }. gag: the rogue's own
 *                             comic beat. see { open, step, away }: the words for the pictures that differ
 *                             from case to case (away only where the wave is the rogue's own)
 *   art                       the recipe for js/rogues.js (accentOn: the part that wears the one red)
 * Text as in data.js: <i> is Latin, <b> an ending, curly quotes, no outer quotes. A “clue” is the Inspector's
 * help in this game, so these lines say evidence.
 */
(window.CD_VILLAINS = window.CD_VILLAINS || {}).lily = {
  name: "Lily Limelight",
  short: "Lily Limelight",
  alias: "The Ending Swapper",
  aliasMid: "the Ending Swapper",
  trade: "scene painter of Drury Lane",
  caseTitle: "The Case of the Surprise Endings",
  place: "Covent Garden",
  hook: "Someone is swapping endings at the flower market.",
  card: { say: "Everyone loves a surprise ending!", en: "", drawn: "A little gold brush" },
  trick: "She repainted the endings on the flower market’s Latin banners, so the words took new jobs.",
  rule: "In Latin, the ending, not the place in the sentence, gives a noun its job.",
  after: "Lily Limelight now paints the market’s banners. Every ending in its place.",
  opening: [
    { mood: "wave", say: "Detective! Come quickly. Something odd has happened at the flower market." },
    { mood: "point", show: "sign", sign: "<i>Poēta puellae rosam dat.</i>",
      say: "Yesterday this banner said: <i>Poēta puellae rosam dat.</i> “The poet gives a rose to the girl.”" },
    { mood: "oops", show: "sign", sign: "<i>Poēta puellam rosae dat.</i>",
      say: "Tonight it says: <i>Poēta puellam rosae dat.</i> “The poet gives the girl to a rose!”" },
    { mood: "think", say: "Two endings were swapped. In Latin, a new ending gives a word a new job." },
    { mood: "search", show: "card", say: "Our rogue left a card: “Everyone loves a surprise ending! The Ending Swapper.”" }
  ],
  leads: {
    jobs: {
      leadIn: "To catch a swapper, we must know every ending’s job. Let’s start with the jobs.",
      clue: "Evidence! Drops of gold paint on the cobbles. Our rogue paints with gold.",
      icon: "gold-paint", alt: "drops of gold paint"
    },
    endings: {
      leadIn: "The paint seller’s order slips are smudged. To read them, we must pick the right form: <i>puellārum</i> or <i>puellās</i>?",
      clue: "Evidence! The paint seller remembers a customer. Gold paint every night, and always humming a show tune.",
      icon: "order-slip", alt: "the paint seller’s order slip"
    },
    ae: {
      leadIn: "The Swapper’s favorite trick is <b>-ae</b>. One ending, three suspects. Let’s learn to tell them apart.",
      clue: "Evidence! A torn theater ticket from Drury Lane. On the back, in gold: <b>-ae, -ae, -ae</b>.",
      icon: "theater-ticket", alt: "a torn theater ticket from Drury Lane"
    },
    final: {
      leadIn: "The Swapper’s practice sheets turned up at the theater. Any case could be on them. Read each sentence whole.",
      clue: "Evidence! Every practice sheet is signed with a little gold brush. The Swapper works in the theater’s paint loft.",
      icon: "practice-sheet", alt: "a practice sheet signed with a gold brush"
    }
  },
  door: "That’s every lamp! The Swapper is cornered in the paint loft. Let’s knock.",
  finale: {
    door: "stage", sign: "Theatre Royal",
    knock: "This is the stage door of the Theatre Royal. The paint loft is right upstairs. Ready, detective?",
    open: "Who’s there? Oh, how lovely! An audience!",
    named: "The Ending Swapper, I presume. You are Lily Limelight, scene painter of Drury Lane!",
    answer: "Guilty! But wasn’t it a marvelous twist?",
    clues: "Gold paint. An order slip. A theater ticket. Your own practice sheets. All the evidence points to you.",
    constable: "Evening, Inspector! Is this the lady with the gold paint?",
    step: [
      { who: "bearded", say: "Mind the step, miss. There’s tea at the station." },
      { who: "rogue", say: "Tea? Bravo! What a finale!" }
    ],
    van: [{ who: "rogue", say: "Everyone loves a surprise ending!" }],
    closing: "Not tonight. Tonight, every ending goes back where it belongs.",
    gag: "bow",
    see: {
      open: "A painter in a spotted apron sweeps a bow, a gold paint pot in her hand.",
      step: "Lily rests her hand on his arm and takes a deep stage bow on the step.",
      away: "Lily waves a paint-spotted handkerchief from the van’s little window."
    }
  },
  art: {
    build: "slim", head: "round", hair: "bun", hairProp: "brush", hat: null,
    top: "bodice", over: "bib-apron", neck: "kerchief", legs: "skirt-bustle", boots: "ankle", prop: "paint-pot",
    accentOn: "neck",
    face: { nose: "button", brows: "arch", mouth: "grin" },
    colors: {
      dress: "#7c9edb", dressShade: "#5d7dbf", stripe: "#f7efdc", apron: "#e9dab9", apronShade: "#cbb68e",
      accent: "#c1272d", skin: "#f0c19c", hair: "#74391b", hairShade: "#5a2a12", boots: "#74462a", bootsShade: "#4e2d18"
    }
  }
};

window.CD_VILLAINS.freddie = {
  name: "Freddie Fairweather",
  short: "F. Fairweather",
  alias: "The Fair-Weather Friend",
  aliasMid: "the Fair-Weather Friend",
  trade: "the sunniest borrower in Southwark",
  caseTitle: "The Case of the Fair-Weather Friend",
  place: "Borough Market",
  hook: "Things are going missing at Borough Market.",
  card: { say: "<i>Salvē, amīce!</i>", en: "Hello, friend!", drawn: "A little sun" },
  trick: "He called <i>Salvē, amīce!</i> to each stall keeper, borrowed things “for a friend”, and was gone when it rained.",
  rule: "A second-declension ending tells the job: <i>amīcus</i> does it, <i>amīce</i> is called, and <b>-ī</b>, <b>-ō</b> and <b>-īs</b> each have more than one job.",
  after: "Freddie Fairweather now runs the market’s lost-and-found. Rain or shine.",
  opening: [
    { mood: "wave", say: "Detective! Come quickly. Things are going missing at Borough Market." },
    { mood: "point", show: "sign", sign: "<i>Salvē, amīce!</i>",
      say: "Every sunny morning, a cheerful man calls <i>Salvē, amīce!</i> to each stall keeper. “Hello, friend!”" },
    { mood: "oops", say: "He borrows a basket or a bell “for a friend”. When it rains, he is gone, and so are the things." },
    { mood: "think", say: "His notes are in Latin. Their endings tell us who does it, and who is being called." },
    { mood: "search", show: "card", say: "He left a card: “<i>Salvē, amīce!</i> The Fair-Weather Friend.”" }
  ],
  leads: {
    "c3-endings": {
      leadIn: "His notes leave new fingerprints: second-declension endings, like <i>amīcus</i>. Let’s learn them.",
      clue: "Evidence! Every note is signed <i>Amīcus tuus</i>, “your friend”, with a little drawing of the sun.",
      icon: "sun-note", alt: "a note signed with a little sun"
    },
    "c3-looks": {
      leadIn: "His notes are full of look-alike endings. <b>-ī</b>, <b>-ō</b> and <b>-īs</b> wear disguises. Let the sentence decide.",
      clue: "Evidence! A basket straw, dry as a bone, though it rained all night. Our friend stays indoors when it rains.",
      icon: "basket-straw", alt: "a dry basket straw"
    },
    "c3-calling": {
      leadIn: "He calls everyone <i>amīce</i>. Who is being called, and who is being renamed?",
      clue: "Evidence! The baker says a cheerful man always waits out the rain in the tea shop by the market.",
      icon: "teacup", alt: "a teacup from the tea shop"
    },
    "c3-final": {
      leadIn: "Both declensions, every job. Read each sentence whole.",
      clue: "Evidence! A brass weight and a cheese bell, under a table in the tea shop.",
      icon: "weight-and-bell", alt: "a brass weight and a cheese bell"
    }
  },
  door: "That’s every lamp! Our fair-weather friend is waiting out the rain in the tea shop. Let’s knock.",
  finale: {
    door: "tea-shop", sign: "Tea Rooms",
    knock: "This is the tea shop by the market. Our friend is inside, out of the rain. Ready, detective?",
    open: "Inspector, my friend! Lovely weather, isn’t it?",
    named: "The Fair-Weather Friend, I presume. You are Freddie Fairweather, the sunniest borrower in Southwark!",
    answer: "Guilty, my friend! But only on sunny days.",
    clues: "A sun on every note. A dry basket straw. A tea shop on rainy days. A brass weight and a cheese bell. All the evidence points to you.",
    constable: "Evening, Inspector! Is this the gentleman with the barometer?",
    step: [
      { who: "rogue", say: "Rain! Friends, I must dash!" },
      { who: "bearded", say: "The van has a roof, sir." }
    ],
    van: [{ who: "rogue", say: "<i>Valēte, amīcī!</i>" }],
    closing: "“Goodbye, friends,” he says. Rain or shine, the market gets its things back.",
    gag: "rain",
    see: {
      open: "A cheerful man in a tan suit and a brown bowler hat stands in the doorway.",
      step: "Rain begins to fall again. Freddie takes one look at his barometer and hops into the van."
    }
  },
  art: {
    build: "gent", head: "round", hair: "curls", whiskers: "chops", hat: "bowler",
    top: "sack-coat", under: "waistcoat", neck: "bow-tie", legs: "trousers", boots: "duty", prop: "barometer",
    face: { nose: "round", brows: "flat", mouth: "grin" },
    accentOn: "neck",
    colors: {
      coat: "#dcbc8a", vest: "#e6cc9d", legs: "#d2b07c", cuff: "#fffaf0", hat: "#6e4a2c",
      accent: "#c1272d", skin: "#f3c7a2", hair: "#c58d45", boots: "#5d3a22"
    }
  }
};
(window.CD_VILLAINS = window.CD_VILLAINS || {}).lavinia = {
  name: "Lavinia Lancers",
  short: "L. Lancers",
  alias: "The Dance-Card Trickster",
  aliasMid: "the Dance-Card Trickster",
  trade: "dancing mistress of Islington",
  caseTitle: "The Case of the Mixed-Up Dance",
  place: "Islington",
  hook: "Someone has mixed up the dance cards at the Christmas ball.",
  card: { say: "Change partners!", en: "", drawn: "A little dance card" },
  trick: "At the Christmas ball she swapped the names on every dance card, so the wrong partners met, and she put the dances out of order.",
  rule: "A describing word and its noun are partners: they match in gender, case and number wherever they stand, and the ending, not the place, decides the job.",
  after: "Lavinia Lancers now writes the dance cards for the Christmas ball. Every partner is the right one.",
  opening: [
    { mood: "wave", say: "Detective! Come quickly. There is trouble at the Christmas ball in Islington." },
    { mood: "point", show: "sign", sign: "<i>agricola magnus</i>",
      say: "A proper dance card pairs partners who belong together, like <i>agricola magnus</i>, “the great farmer”." },
    { mood: "oops", say: "Tonight every card is mixed up! The wrong partners meet, and the dances are out of order." },
    { mood: "think", say: "In Latin, a describing word and its noun are partners too. They match in gender, case and number, wherever they stand." },
    { mood: "search", show: "card", say: "Our rogue left a card: “Change partners! The Dance-Card Trickster.”" }
  ],
  leads: {
    "c3-agree": {
      leadIn: "To put the dance cards right, we must know which words are partners. Let’s match them.",
      clue: "Evidence! A dance card with every partner swapped. The new names are written in tiny, neat handwriting.",
      icon: "dance-card", alt: "a dance card with the partners swapped"
    },
    "c3-nouns": {
      leadIn: "To read every card at the ball, we need every noun of chapters 2 and 3. Let’s run through them.",
      clue: "Evidence! A tiny pencil on a gray silk cord, under the musicians’ chairs. It came off a dance card.",
      icon: "tiny-pencil", alt: "a tiny pencil on a gray silk cord"
    },
    "c3-order": {
      leadIn: "Her sentences are as mixed up as her dances. The ending, not the place, decides the job.",
      clue: "Evidence! The ball’s program, every dance out of order. On the back: “Change partners!”",
      icon: "dance-program", alt: "the ball’s program, out of order"
    },
    "c3-test": {
      leadIn: "One last paper: both declensions, every job. Keep the beat!",
      clue: "Evidence! A handbill for a dancing school round the corner, with a little satin slipper on it.",
      icon: "handbill", alt: "a handbill for a dancing school"
    }
  },
  door: "That’s every lamp! The Trickster is at her dancing school, round the corner. Let’s knock.",
  finale: {
    door: "dancing-school", sign: "Dancing Lessons",
    knock: "This is the dancing school, round the corner from the ball. Our trickster is inside. Ready, detective?",
    open: "One, two, three, and turn! Oh. Good evening, Inspector.",
    named: "The Dance-Card Trickster, I presume. You are Lavinia Lancers, dancing mistress of Islington!",
    answer: "Guilty! But wasn’t it fun to change partners?",
    clues: "Swapped dance cards. A tiny pencil. A program out of order. A handbill for this very school. All the evidence points to you.",
    constable: "Evening, Inspector! Is this the lady with the dance card?",
    step: [
      { who: "rogue", say: "Clip, clop! Those horses keep perfect time." },
      { who: "rogue", say: "May I have this dance?" },
      { who: "bearded", say: "Just as far as the van, miss." }
    ],
    van: [{ who: "rogue", say: "Change partners!" }],
    closing: "Every dancer gets the right partner back. The ball can go on, in order.",
    gag: "clap",
    see: {
      open: "A lady in a gray silk dress with a red sash stands in the doorway, in the middle of a dance step.",
      step: "She claps along to the horses’ hooves, then takes the constable’s arm as if for a dance."
    }
  },
  art: {
    build: "slim", head: "round", hair: "piled",
    top: "silk-bodice", neck: "brooch", over: "flounce", legs: "skirt-bustle", boots: "slipper", prop: "dance-card",
    face: { nose: "round", brows: "arch", mouth: "grin" },
    accentOn: "top",
    colors: {
      coat: "#aeaaa6", dress: "#bcb8b3", cuff: "#f6eedc", ribbon: "#f3e6c8", card: "#fffaf0", stocking: "#f3ead6",
      accent: "#c1272d", skin: "#d29a6b", hair: "#3b2216", boots: "#d9d3ca"
    }
  }
};
