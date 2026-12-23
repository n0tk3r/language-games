/* Case Detective: the rogues of the 8th grade (window.CD_VILLAINS). Data only, loaded with the grade's casebook.
 * The fields of a rogue are described at the top of js/villains/g6.js. Text as in data.js: <i> is Latin, <b> an
 * ending, curly quotes, no outer quotes. A “clue” is the Inspector's help in this game, so these lines say
 * evidence.
 */
(window.CD_VILLAINS = window.CD_VILLAINS || {}).ambrose = {
  name: "Ambrose Byfield",
  short: "A. Byfield",
  alias: "The Hidden Agent",
  aliasMid: "the Hidden Agent",
  trade: "gentleman of Mayfair",
  caseTitle: "The Case of the Hidden Doer",
  place: "Mayfair",
  hook: "Mysterious notes are turning up all over Mayfair.",
  card: { say: "<i>Nōn ā mē!</i>", en: "Not by me!", drawn: "A paw print" },
  trick: "He left notes all over Mayfair with passive verbs, so nobody could tell who had done it.",
  rule: "A passive verb hides its doer; beside it, a person after <i>ā</i> or <i>ab</i> is the doer, and a tool in the plain ablative is the means.",
  after: "Ambrose Byfield now says “I did it” when he did it. Pudding is very proud.",
  opening: [
    { mood: "wave", say: "Detective! Come quickly. Mayfair is full of mysterious notes." },
    { mood: "point", show: "sign", sign: "The roses are being picked.",
      say: "“The roses are being picked.” “The bell was being rung at midnight.” “The cake will be eaten tomorrow.”" },
    { mood: "think", say: "Every note hides its doer. A passive verb can do that. By whom? Nobody says." },
    { mood: "search", show: "card", say: "Our rogue left a card: “<i>Nōn ā mē!</i> Not by me! The Hidden Agent.”" },
    { mood: "point", say: "Beside a passive verb, a person after <i>ā</i> or <i>ab</i> is the doer. That is how we will find him." }
  ],
  leads: {
    "c18-pass": {
      leadIn: "The notes all use passive verbs: something is done, but by whom? First, let’s learn to spot a passive verb.",
      clue: "Evidence! Tiny paw prints beside a gentleman’s boot print. Our rogue keeps a small dog.",
      icon: "paw-prints", alt: "tiny paw prints beside a boot print"
    },
    "c18-impf": {
      leadIn: "Some notes tell what was being done, or used to be done. Let’s learn the imperfect passive next.",
      clue: "Evidence! A thread of pale-gray wool from a fine coat, caught on a rose bush.",
      icon: "wool-thread", alt: "a thread of pale-gray wool"
    },
    "c18-fut": {
      leadIn: "One note even says what will be done tomorrow. Let’s learn the future passive.",
      clue: "Evidence! A dog biscuit stamped with the crest of a gentlemen’s club.",
      icon: "dog-biscuit", alt: "a dog biscuit with a club’s crest"
    },
    "c18-agent": {
      leadIn: "Some notes name the doer after all. To read them, we must know: was it a person, or a thing?",
      clue: "Evidence! A note signed with a paw print: “Pudding did it.” Who is Pudding?",
      icon: "paw-note", alt: "a note signed with a paw print"
    }
  },
  door: "That’s every lamp! The Hidden Agent is at his club, with his pug. Let’s knock.",
  finale: {
    door: "club", sign: "",
    knock: "This is his club. The Hidden Agent is inside, with his pug. Ready, detective?",
    open: "Mistakes were made, Inspector. Not by me.",
    named: "The Hidden Agent, I presume. You are Ambrose Byfield of Mayfair, and this is Pudding!",
    answer: "A gentleman was named. By you.",
    clues: "Paw prints. A gray wool thread. A club’s dog biscuit. A note signed by a pug. All the evidence points to you.",
    constable: "Evening, Inspector! Is this the gentleman with the pug?",
    step: [
      { who: "bearded", say: "Mind the step, sir." },
      { who: "rogue", say: "After you, Pudding." }
    ],
    van: [
      { who: "rogue", say: "I am being led away. By constables!" },
      { who: "tall", say: "Well spotted, sir." }
    ],
    closing: "From now on, every note in Mayfair says who did it.",
    gag: "pug",
    see: {
      open: "A gentleman in a pale-gray top hat stands in the doorway, with a small pug on a leash.",
      step: "Pudding the pug hops up the step first and looks back, very pleased."
    }
  },
  art: {
    build: "dandy", head: "round", hair: "center-part", hat: "top-hat",
    top: "morning-coat", under: "silk-waistcoat", neck: "cravat-pin", legs: "trousers", boots: "duty", pet: "pug",
    face: { nose: "round", brows: "arch", mouth: "smile" },
    accentOn: "under",
    colors: { accent: "#c1272d", skin: "#e2ae84", hair: "#5e3a22", hat: "#c9cdd0", coat: "#c5c9cc", cravat: "#f3e6c8",
      legs: "#9ea3aa", cuff: "#fffaf0", glove: "#a9adb3", boots: "#2a2420", pug: "#dcb47e", muzzle: "#3b2a22" }
  }
};

window.CD_VILLAINS.lettice = {
  name: "Lettice Snaffle",
  short: "L. Snaffle",
  alias: "The Quick Hands",
  aliasMid: "the Quick Hands",
  trade: "shopper of Kensington High Street",
  caseTitle: "The Case of the Pinched Pineapple",
  place: "Kensington High Street",
  hook: "Fruit is vanishing on Kensington High Street.",
  card: { say: "<i>Dextrā et sinistrā!</i>", en: "With the right hand and the left!", drawn: "A wax cherry" },
  trick: "She took fruit all along Kensington High Street: from carts, from baskets, even from hands.",
  rule: "Fourth-declension nouns wear a <b>u</b> (<i>frūctus, frūctūs</i>; <i>manus, manūs</i>), and the ablative says where from and what from.",
  after: "Lettice Snaffle now keeps a fruit stall on Kensington High Street. Every apple is paid for.",
  opening: [
    { mood: "wave", say: "Detective! Come quickly. Fruit is vanishing on Kensington High Street." },
    { mood: "oops", say: "The fruit seller’s prize pineapple is gone. So is a crate of oranges, and a basket of figs." },
    { mood: "think", say: "Taken from carts, from baskets, even from hands. In Latin, the ablative tells us where things came from." },
    { mood: "search", show: "card", say: "Our rogue left a card: “<i>Dextrā et sinistrā!</i> With the right hand and the left! The Quick Hands.”" },
    { mood: "point", say: "<i>Manus</i>, “hand”, and <i>frūctus</i>, “fruit”, are fourth-declension words. Their endings wear a <b>u</b>." }
  ],
  leads: {
    "c20-fourth": {
      leadIn: "Our rogue writes shopping lists in Latin, and fruit is a fourth-declension word: <i>frūctus</i>. Let’s crack the endings with a <b>u</b>.",
      clue: "Evidence! A wax cherry on the cobbles. It fell off a lady’s hat.",
      icon: "wax-cherry", alt: "a wax cherry"
    },
    "c20-manus": {
      leadIn: "Our rogue is The Quick Hands. <i>Manus</i>, “hand”, is a fourth-declension word, and feminine: <i>dextra manus</i>. Let’s match each adjective.",
      clue: "Evidence! A scrap of brown velvet, caught on a fruit crate.",
      icon: "velvet-scrap", alt: "a scrap of brown velvet"
    },
    "c20-from": {
      leadIn: "Fruit taken from carts, from baskets, from hands. <i>Ā</i> and <i>ab</i> can do three jobs. Let’s tell them apart.",
      clue: "Evidence! A milliner says a lady with cherries on her hat bought a very big velvet hand-warmer.",
      icon: "hatbox", alt: "a milliner’s hatbox"
    },
    "c20-final": {
      leadIn: "All seven ablative jobs. Read the whole sentence first.",
      clue: "Evidence! A trail of orange peel leads to the milliner’s side door.",
      icon: "orange-peel", alt: "a trail of orange peel"
    }
  },
  door: "That’s every lamp! The Quick Hands is behind the milliner’s side door. Let’s knock.",
  finale: {
    door: "milliner", sign: "Milliner",
    knock: "This is the milliner’s side door. The Quick Hands is inside. Ready, detective?",
    open: "Inspector! Would you care for an orange?",
    named: "The Quick Hands, I presume. You are Lettice Snaffle, and that is a very big hand-warmer!",
    answer: "Guilty! But they were so very ripe.",
    clues: "A wax cherry. A scrap of brown velvet. A milliner’s hatbox. A trail of orange peel. All the evidence points to you.",
    constable: "Evening, Inspector! Is this the lady with the hand-warmer?",
    step: [{ who: "bearded", say: "<i>Dextrā et sinistrā</i>, miss." }],
    van: [
      { who: "rogue", say: "Do they have fruit at the station?" },
      { who: "tall", say: "Only biscuits, miss." }
    ],
    closing: "Every orange goes back to its stall. Well caught, constables.",
    gag: "oranges",
    see: {
      open: "A lady with red cherries on her hat stands in the doorway, holding a very big hand-warmer.",
      step: "Oranges roll out of her hand-warmer. The constables catch them, one in each hand."
    }
  },
  art: {
    build: "slim", head: "round", hair: "chignon", hat: "cherry-hat",
    top: "jacket-bodice", neck: "frill", legs: "skirt-bustle", boots: "ankle", prop: "muff",
    face: { nose: "button", brows: "arch", mouth: "smile" },
    accentOn: "hat",
    colors: {
      coat: "#2c6652", dress: "#efe3c6", cuff: "#f6eedc", glove: "#f3ead6", hat: "#7b4c2c", muff: "#7b4c2c", fur: "#c9a27a",
      accent: "#c1272d", skin: "#a86b45", hair: "#33221c", boots: "#5a3a26"
    }
  }
};
(window.CD_VILLAINS = window.CD_VILLAINS || {}).nettie = {
  name: "Nettie Purlwise",
  short: "N. Purlwise",
  alias: "The Midday Knitter",
  aliasMid: "the Midday Knitter",
  trade: "knitter of St Martin’s Lane",
  caseTitle: "The Case of the Knitted Lions",
  place: "Trafalgar Square",
  hook: "Someone is knitting scarves for the statues of London.",
  card: { say: "<i>Mediō diē!</i>", en: "At midday!", drawn: "A little ball of wool" },
  trick: "She bought up all the wool in the shops and knitted scarves for the statues, even the lions, one every day at noon.",
  rule: "Fifth-declension nouns like <i>rēs</i> and <i>diēs</i> wear an <b>e</b> in every ending, and <i>in</i> with the ablative tells where.",
  after: "Nettie Purlwise now runs a knitting circle above the wool shop. Its scarves go to people who are cold.",
  opening: [
    { mood: "wave", say: "Detective! Come quickly. Something odd is happening in Trafalgar Square." },
    { mood: "point", show: "sign", sign: "<i>Mediō diē!</i>",
      say: "Every day at noon, a statue turns up in a knitted scarf, even the lions! Each scarf has a tag: <i>Mediō diē!</i> “At midday!”" },
    { mood: "oops", say: "And all over London, the wool shops have run out of wool." },
    { mood: "think", say: "<i>Diē</i> is a form of <i>diēs</i>, “day”. It is a noun of the fifth declension. Her tags will lead us to her." },
    { mood: "search", show: "card", say: "Our rogue left a card: “<i>Mediō diē!</i> The Midday Knitter.”" }
  ],
  leads: {
    "c22-fifth": {
      leadIn: "Every tag says <i>Mediō diē!</i> <i>Diēs</i> is a fifth-declension noun. Let’s learn its endings.",
      clue: "Evidence! A tag on a lion’s scarf: <i>Mediō diē</i>, “at midday”. It is tied on with cream wool.",
      icon: "scarf-tag", alt: "a knitted scarf with a tag"
    },
    "c22-nouns": {
      leadIn: "A knitter counts every stitch. Let’s count every noun, ten at a time.",
      clue: "Evidence! A wooden knitting needle by Nelson’s Column, with three stitches still on it.",
      icon: "knitting-needle", alt: "a knitting needle with three stitches on it"
    },
    "c22-where": {
      leadIn: "Where does each scarf turn up, and where does the knitter come from? Let’s follow the little words.",
      clue: "Evidence! A trail of cream wool, from the lions all the way to St Martin’s Lane.",
      icon: "wool-trail", alt: "a trail of cream wool"
    },
    "c22-final": {
      leadIn: "Her last tags hold all eight ablative jobs, each with a fifth-declension noun. Read each sentence whole.",
      clue: "Evidence! A slip from the wool shop in St Martin’s Lane. All its wool was sold to the lady upstairs.",
      icon: "wool-slip", alt: "a slip from the wool shop"
    }
  },
  door: "That’s every lamp! The Midday Knitter lives above the wool shop in St Martin’s Lane. Let’s knock.",
  finale: {
    door: "wool-shop", sign: "Wool Shop",
    knock: "Her rooms are above the wool shop. The Midday Knitter is at home, knitting. Ready, detective?",
    open: "Good evening, Inspector! Do come in. Mind the wool.",
    named: "The Midday Knitter, I presume. You are Nettie Purlwise, knitter of St Martin’s Lane!",
    answer: "Guilty, dear. But the lions looked so cold.",
    clues: "A midday tag. A knitting needle. A trail of cream wool. A slip from the wool shop. All the evidence points to you.",
    constable: "Evening, Inspector! Is this the lady with the knitting?",
    step: [
      { who: "rogue", say: "Oh, the poor horses look cold! I knitted them a scarf." },
      { who: "bearded", say: "They say thank you, ma’am." }
    ],
    van: [
      { who: "rogue", say: "Same time tomorrow? <i>Mediō diē!</i>" },
      { who: "tall", say: "Not tomorrow, ma’am." }
    ],
    closing: "The wool shops will fill up again. And the lions will have to keep warm in their own manes.",
    gag: "scarf",
    see: {
      open: "A silver-haired lady in a little bonnet and a cream shawl stands in the doorway, a knitting bag on her arm.",
      step: "She holds up a long green scarf for the van’s two horses. They look pleased."
    }
  },
  art: {
    build: "slim", head: "round", hair: "coil", hat: "bonnet",
    top: "shawl-dress", neck: "band", legs: "skirt-bustle", boots: "ankle", prop: "knit-bag", wave: "scarf",
    face: { nose: "button", brows: "flat", mouth: "smile" },
    accentOn: "prop",
    colors: {
      coat: "#6e4a33", dress: "#7a5439", shawl: "#efe3c6", cuff: "#efe3c6", glove: "#efe3c6", tips: "#f3caa5",
      hat: "#5a3b2a", band: "#7b5a3e", frill: "#f6eedc", bag: "#6f8f6a", scarf: "#5f8a3a",
      accent: "#c1272d", skin: "#f3caa5", hair: "#d8d5ce", boots: "#3d2a1f"
    }
  }
};
