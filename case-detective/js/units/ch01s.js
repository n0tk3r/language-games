/*!
 * Case Detective: “Sounds and Letters” for Wheelock's chapter 1 (6th grade, Latin IA), add-on "1s".
 *
 * This file is DATA ONLY. It sets window.CD_MORE["1s"] and has no other effect. The game loads it with the
 * files of chapter 1 (js/units/ch01.js; chapter 1's entry in js/courses.js names it in more) and adds its file
 * after the chapter's case files.
 *
 * Strings named say / why / prompt, and the texts in whyNot, may contain the inline tags <b>, <i> and <u> only.
 * Everything else is plain text: the title and blurb, the recap, and the option labels.
 *
 * Shape:
 * CD_MORE["1s"] = {
 *   chapter: 1, grade: 6,
 *   files: [
 *     c1-sounds  Sounds and Letters: twelve 'choice' questions on the Roman alphabet and how Latin is said
 *                (the letters, long and short vowels, diphthongs, c and g, v, consonant i, qu, s and t,
 *                b before s, ph and the other letters with a breath, syllables). Each question has a topic.
 *   ]
 * }
 */
(function () {
  "use strict";
  var CD_MORE = window.CD_MORE = window.CD_MORE || {};

  CD_MORE["1s"] = {
    chapter: 1, grade: 6,
    files: [{
      id: "c1-sounds", n: 5, title: "Sounds and Letters",
      blurb: "How Latin sounds: its letters, long and short vowels, c and g, v and i.",
      briefing: [
        { mood: "wave", say: "Before we read a single word, detective, let’s learn how a Roman would say it aloud." },
        { mood: "point", show: "recap", say: "Keep these sounds in your notebook. Each one comes up again and again in the book." },
        { mood: "think", say: "Mind the trap: in English, c and g can go soft, as in “city” and “gem”. In Latin they are always hard." },
        { mood: "search", say: "Let’s listen to some words together. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: {
        kind: "signs", heading: "Sounds to remember",
        items: [
          { sign: "ē", tense: "like the ey of “they”", example: "valē", meaning: "good-bye", endings: "" },
          { sign: "ae", tense: "one sound, like the word “eye”", example: "saepe", meaning: "often", endings: "" },
          { sign: "c", tense: "always hard, as in “cake”", example: "cōgitō", meaning: "I think", endings: "" },
          { sign: "v", tense: "like the w of “wagon”", example: "vir", meaning: "man", endings: "" },
          { sign: "qu", tense: "like the qu of “queen”", example: "quid", meaning: "what", endings: "" }
        ]
      },
      questions: [
        {
          id: "c1-snd-1", topic: "letters", type: "choice", shuffle: true,
          prompt: "Which two letters of our alphabet did the Romans not have?",
          options: [
            { k: "jw", label: "j and w" },
            { k: "qx", label: "q and x" },
            { k: "cv", label: "c and v" },
            { k: "st", label: "s and t" }
          ],
          answer: "jw",
          whyNot: {
            qx: "Romans had both: <i>quid</i>, “what”, starts with <b>q</b>, and <i>exitium</i>, “ruin”, has an <b>x</b>.",
            cv: "Romans had both: <i>cōgitō</i> starts with <b>c</b>, and <i>vīta</i> starts with <b>v</b>.",
            st: "Romans had both: <i>stultus</i>, “foolish”, starts with <b>s</b> and then <b>t</b>."
          },
          clues: [
            { say: "Look for these letters in <i>quid</i> and <i>exitium</i>: the Romans wrote them.", eliminates: "qx" },
            { say: "<i>Stultus</i>, “foolish”, starts with two letters the Romans had.", eliminates: "st" }
          ],
          why: "The Roman alphabet had no <b>j</b> and no <b>w</b>. Their <b>i</b> could say y, and their <b>v</b> said w."
        },
        {
          id: "c1-snd-2", topic: "vowels", type: "choice", shuffle: true,
          prompt: "In <i>monēre</i>, “to warn”, the <b>ē</b> sounds like the vowel of which word?",
          options: [
            { k: "they", label: "they" },
            { k: "pet", label: "pet" },
            { k: "see", label: "see" },
            { k: "her", label: "her" }
          ],
          answer: "they",
          whyNot: {
            pet: "That is a short e. The line over the <b>ē</b> makes it long: <i>monēre</i> is “mo-nay-reh”.",
            see: "English e can say “ee”, but Latin <b>ē</b> never does. In Latin that is the sound of <b>ī</b>, as in <i>vīta</i>.",
            her: "Latin <b>ē</b> is a clear vowel with no r sound in it: <i>monēre</i> is “mo-nay-reh”."
          },
          clues: [
            { say: "The line over the <b>ē</b> means it is long: not the quick e of “pet”.", eliminates: "pet" },
            { say: "In Latin the “ee” sound is written with an i, as in <i>vīta</i>.", eliminates: "see" }
          ],
          why: "Long <b>ē</b> sounds like the ey of “they”: <i>monēre</i> is “mo-nay-reh”, and <i>valē</i> is “wa-lay”."
        },
        {
          id: "c1-snd-3", topic: "short", type: "choice", shuffle: true,
          prompt: "The <b>u</b> of <i>puella</i>, “girl”, is short. It sounds like the u of which word?",
          options: [
            { k: "put", label: "put" },
            { k: "rude", label: "rude" },
            { k: "cute", label: "cute" },
            { k: "cup", label: "cup" }
          ],
          answer: "put",
          whyNot: {
            rude: "That is the long <b>ū</b>, held longer, as in <i>fortūna</i>. A short u is quicker.",
            cute: "In “cute” the u starts with a y sound. A Latin <b>u</b> never adds a y.",
            cup: "In “cup” the u says “uh”. A Latin <b>u</b> keeps its oo sound, short or long."
          },
          clues: [
            { say: "A Latin <b>u</b> never begins with a y sound.", eliminates: "cute" },
            { say: "There is no line over this <b>u</b>, so it is short, not long.", eliminates: "rude" }
          ],
          why: "Short <b>u</b> sounds like the u of “put”: <i>puella</i>. Long <b>ū</b>, as in <i>fortūna</i>, is held longer, like the u of “rude”."
        },
        {
          id: "c1-snd-4", topic: "diphthong", type: "choice", shuffle: true,
          prompt: "Which word has a diphthong (two vowels said together as one sound)?",
          options: [
            { k: "nauta", label: "nauta", latin: true },
            { k: "patria", label: "patria", latin: true },
            { k: "poēta", label: "poēta", latin: true },
            { k: "fīlius", label: "fīlius", latin: true }
          ],
          answer: "nauta",
          whyNot: {
            patria: "In <i>patria</i> the <b>i</b> and the a are two syllables: pa-tri-a.",
            "poēta": "<i>Poēta</i> has three syllables, po-ē-ta: the o and the <b>ē</b> are said apart.",
            "fīlius": "In <i>fīlius</i> the i and the <b>u</b> are said apart: fī-li-us."
          },
          clues: [
            { say: "In Latin, <b>ia</b> is never a diphthong.", eliminates: "patria" },
            { say: "Say <i>poēta</i> slowly: you hear three syllables, po-ē-ta.", eliminates: "poēta" }
          ],
          why: "<i>Nauta</i> has <b>au</b>, one sound like the ow of “now”: “now-ta”. The Latin diphthongs are ae, au, oe, ei, eu and ui."
        },
        {
          id: "c1-snd-5", topic: "cg", type: "choice", shuffle: true,
          prompt: "In <i>magister</i>, “teacher”, the <b>g</b> comes before an i. How does it sound?",
          options: [
            { k: "gift", label: "like the g of “gift”" },
            { k: "giant", label: "like the g of “giant”" },
            { k: "sign", label: "silent, as in “sign”" }
          ],
          answer: "gift",
          whyNot: {
            giant: "English g can soften before i, as in “giant”. Latin <b>g</b> never does, even before e or i.",
            sign: "Romans said every letter they wrote. The <b>g</b> of <i>magister</i> is heard, and it is hard."
          },
          clues: [
            { say: "Romans said every letter they wrote.", eliminates: "sign" },
            { say: "Latin <b>g</b> has only one sound, wherever it stands in a word." }
          ],
          why: "Latin <b>g</b> is always hard, as in “gift”, and <b>c</b> as in “cat”, even before e or i: <i>magister</i>, <i>cēnō</i>."
        },
        {
          id: "c1-snd-6", topic: "v", type: "choice", shuffle: true,
          prompt: "<i>Vocō</i>, “I call”, begins with the same sound as which English word?",
          options: [
            { k: "wagon", label: "wagon" },
            { k: "van", label: "van" },
            { k: "fan", label: "fan" },
            { k: "ban", label: "ban" }
          ],
          answer: "wagon",
          whyNot: {
            van: "That is the English v. A Roman’s <b>v</b> sounded like w: <i>vocō</i> is “woh-koh”.",
            fan: "Latin <b>v</b> is never an f. Your lips round for it, as they do for w.",
            ban: "Latin <b>v</b> is never a b. Your lips do not close for it."
          },
          clues: [
            { say: "Latin <b>v</b> is never an f sound.", eliminates: "fan" },
            { say: "Your lips never close to say a Roman <b>v</b>.", eliminates: "ban" }
          ],
          why: "Consonant <b>v</b> sounds like English w: <i>vocō</i> is “woh-koh”, and <i>valē</i> is “wa-lay”."
        },
        {
          id: "c1-snd-7", topic: "i", type: "choice", shuffle: true,
          prompt: "How did a Roman say <i>iuvō</i>, “I help”?",
          options: [
            { k: "yw", label: "“yoo-woh”" },
            { k: "jv", label: "“joo-voh”" },
            { k: "eev", label: "“ee-oo-voh”" },
            { k: "yv", label: "“yoo-voh”" }
          ],
          answer: "yw",
          whyNot: {
            jv: "Romans had no j sound. The <b>i</b> before a vowel says y, and the <b>v</b> says w.",
            eev: "At a word’s start, before a vowel, <b>i</b> is not a vowel of its own: <i>iuvō</i> has two syllables.",
            yv: "The start is right, but a Roman’s <b>v</b> sounds like w."
          },
          clues: [
            { say: "The Roman alphabet had no j, and no j sound either.", eliminates: "jv" },
            { say: "Before a vowel at a word’s start, <b>i</b> is a consonant.", eliminates: "eev" }
          ],
          why: "At a word’s start before a vowel, <b>i</b> sounds like y, and <b>v</b> like w: <i>iuvō</i> is “yoo-woh”."
        },
        {
          id: "c1-snd-8", topic: "qu", type: "choice", shuffle: true,
          prompt: "How does the <b>qu</b> of <i>quandō</i>, “when”, sound?",
          options: [
            { k: "queen", label: "like the qu of “queen”" },
            { k: "cat", label: "like the c of “cat”" },
            { k: "when", label: "like the wh of “when”" }
          ],
          answer: "queen",
          whyNot: {
            cat: "Close, but <b>qu</b> has a w after the k sound: <i>quandō</i> is “kwan-doh”.",
            when: "<i>Quandō</i> means “when”, but it starts with a k sound and then a w: “kwan-doh”."
          },
          clues: [
            { say: "Listen for a k sound at the very start.", eliminates: "when" },
            { say: "After the k comes a little w sound." }
          ],
          why: "<b>qu</b> is a k and a w said together, as in “queen”: <i>quandō</i> is “kwan-doh”, and <i>quid</i> is “kwid”."
        },
        {
          id: "c1-snd-9", topic: "st", type: "choice", shuffle: true,
          prompt: "How does the <b>t</b> of <i>sapientia</i>, “wisdom”, sound?",
          options: [
            { k: "top", label: "like the t of “top”" },
            { k: "nation", label: "like the ti of “nation”" },
            { k: "thin", label: "like the th of “thin”" }
          ],
          answer: "top",
          whyNot: {
            nation: "In English, ti before a vowel can say sh. Latin <b>t</b> never does: “sa-pi-en-ti-a”.",
            thin: "A Latin <b>t</b> with no h after it is a plain t, as in “top”."
          },
          clues: [
            { say: "There is no h after this <b>t</b>, so no breath sound.", eliminates: "thin" },
            { say: "English changes some letters before an i. Does Latin?" }
          ],
          why: "Latin <b>t</b> is always the t of “top”, and <b>s</b> always the s of “sun”: <i>sapientia</i> is “sa-pi-en-ti-a”."
        },
        {
          id: "c1-snd-10", topic: "b", type: "choice", shuffle: true,
          prompt: "<i>Urbs</i>, “city”, is a word of a later chapter. Which English word ends with the same sound?",
          options: [
            { k: "chirps", label: "chirps" },
            { k: "herbs", label: "herbs" },
            { k: "nerves", label: "nerves" }
          ],
          answer: "chirps",
          whyNot: {
            herbs: "In “herbs” the b stays a b. Before s, a Latin <b>b</b> sounds like p: <i>urbs</i> is “urps”.",
            nerves: "Latin <b>b</b> is never a v. Before s it sounds like p: <i>urbs</i> is “urps”."
          },
          clues: [
            { say: "Latin <b>b</b> is never a v.", eliminates: "nerves" },
            { say: "Before s or t, a Latin <b>b</b> loses its buzz." }
          ],
          why: "Before s or t, <b>b</b> sounds like p: <i>urbs</i> is said “urps”, like the end of “chirps”."
        },
        {
          id: "c1-snd-11", topic: "ph", type: "choice", shuffle: true,
          prompt: "How did a Roman say the <b>ph</b> of <i>philosophia</i>, “philosophy”?",
          options: [
            { k: "tophat", label: "as in “top hat”" },
            { k: "phone", label: "like the ph of “phone”" },
            { k: "van", label: "like the v of “van”" }
          ],
          answer: "tophat",
          whyNot: {
            phone: "English ph says f, as in “phone”. In Latin the <b>p</b> is still heard, with a puff of breath after it.",
            van: "Latin <b>ph</b> is never a v. Your lips close for the p, then a breath follows."
          },
          clues: [
            { say: "Latin has no English v sound: its <b>v</b> is said like w.", eliminates: "van" },
            { say: "<b>ph</b>, <b>ch</b> and <b>th</b> are each a letter with a breath, an h, after it." }
          ],
          why: "<b>ph</b> is a p with a breath after it, as in “top hat”. So <b>ch</b> is a k with a breath: <i>pulcher</i>, “beautiful”."
        },
        {
          id: "c1-snd-12", topic: "syllables", type: "choice", shuffle: true,
          prompt: "How many syllables does <i>puellae</i>, “girls”, have?",
          options: [
            { k: "three", label: "three" },
            { k: "two", label: "two" },
            { k: "four", label: "four" }
          ],
          answer: "three",
          whyNot: {
            two: "Say it slowly: pu-el-lae. The <b>u</b> and the e are said apart, so that makes three.",
            four: "There are four vowels, but <b>ae</b> is one sound, so it counts once: pu-el-lae."
          },
          clues: [
            { say: "<b>ae</b> is a diphthong: two vowels, one sound.", eliminates: "four" },
            { say: "A word has as many syllables as it has vowels and diphthongs." }
          ],
          why: "Count the vowels and diphthongs: u, e and <b>ae</b> make three syllables, pu-el-lae. So <i>puellae</i> has three."
        }
      ]
    }]
  };
}());
