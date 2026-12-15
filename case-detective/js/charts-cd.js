/*!
 * Case Detective: its own copy of twenty-four charts of the game Row the Endings (window.CD_ROW_CHARTS).
 *
 * DATA ONLY: it sets window.CD_ROW_CHARTS and has no other effect. The game loads it with the "Every noun" and
 * "Every verb" scripts and draws these charts in the Notebook, each in its chapter's Notebook and in the later
 * chapters' of the same course, beside the noun charts of the units. (2.9) Thirteen: chapter 8's agō, its future and
 * its orders beside laudō's and moneō's. Of Row the Endings' verb charts of chapters 1 to 8 one is left out,
 * c08-dic-duc-fac: it shows dīcō, faciō and ferō, verbs of later chapters (the note of c08-imperative names their
 * short orders). (2.12) Seventeen: chapter 9's hic, ille and iste and the nine words like sōlus (UNUS NAUTA), drawn
 * as magnus is, the three genders side by side. (2.13) Twenty-one: chapter 10's present, imperfect, future and orders
 * of audiō (the fourth family) and capiō (the third with a borrowed i), side by side with agō as in chapter 8's
 * future and orders. (2.14) Twenty-four: chapter 11's ego and tū (a column for each word: ego and tū, then nōs and
 * vōs), is, ea, id and īdem, eadem, idem (drawn as hic is). Some of their cells have a second form (alts:
 * nostrī beside nostrum, iī beside eī, īsdem beside eīsdem), the first in the game's charts: the Notebook shows it
 * under the form.
 *
 * charts: the charts exactly as Row the Endings has them (do not edit them by hand: a test holds every cell of
 *   this copy against Row the Endings' own file). { id, ch, kind: "verb" | "noun" | "pronoun", title, sub,
 *   note, vocOn?, blocks: [ { label, cols: [ { w, entry, gloss } ], rows: [ { k, label, name, voc?, cells: [ { f, s,
 *   e, src, given?, alts? } ] } ] } ] }; (2.12) the game draws a "pronoun" chart as a "noun" chart (only "verb"
 *   differs). A cell's form f is s + e; the game prints e in bold. A row with voc: true is the vocative, shown only
 *   where the chart's vocOn is true (the book brings it in with chapters 2 and 3).
 * titles, subs, notes: the game's own words for each chart, the same text as the chart's title, sub and note with
 *   Latin in <i> and endings in <b> (inline tags <b>, <i>, <u> only). The note of c01-present says "Each present
 *   ending" where Row the Endings, whose endings are tiles, says "Present ending tiles are".
 * entries (2.7): the line under the title for the charts whose first block has a column for each tense (c06-sum,
 *   c06-possum): the verb's dictionary entry and meaning, as their Infinitive block has them; (2.9) c08-ago: agō's
 *   dictionary entry and its first meanings (Row's columns there say "I shall lead"; the game says "will"); (2.14)
 *   c11-ego-tu: its four words ego, nōs, tū, vōs with their meanings (its first block has ego and tū alone). Every
 *   other chart joins the entries and meanings of its first block's columns.
 * (2.9) The words of chapter 8's three charts are the game's own (Row the Endings' differ): they teach the book's
 *   points of the chapter (agit against aget, the short e of agere, dūc). (2.12) So are those of chapter 9's four:
 *   they say "with a noun" and "alone" where Row the Endings says "adjective" and "pronoun". (2.13) So are
 *   those of chapter 10's four: they teach audīs against capis, audit against audiet, and the short orders. (2.14)
 *   So are those of chapter 11's three: they teach meī against meus, eius for the owner, and m to n before -dem.
 */
window.CD_ROW_CHARTS = {
 "version": 1,
 "ids": [
  "c01-present",
  "c04-donum-consilium",
  "c04-magnus",
  "c04-sum",
  "c05-imperfect",
  "c05-future",
  "c05-liber",
  "c05-pulcher",
  "c06-sum",
  "c06-possum",
  "c08-ago",
  "c08-future",
  "c08-imperative",
  "c09-hic",
  "c09-ille",
  "c09-iste",
  "c09-solus",
  "c10-present",
  "c10-imperfect",
  "c10-future",
  "c10-imperative",
  "c11-ego-tu",
  "c11-is-ea-id",
  "c11-idem"
 ],
 "titles": {
  "c01-present": "<i>laudō</i> and <i>moneō</i>: the present",
  "c04-donum-consilium": "<i>dōnum</i> and <i>cōnsilium</i>",
  "c04-magnus": "<i>magnus, magna, magnum</i>",
  "c04-sum": "<i>sum</i>: the present",
  "c05-imperfect": "<i>laudō</i> and <i>moneō</i>: the imperfect",
  "c05-future": "<i>laudō</i> and <i>moneō</i>: the future",
  "c05-liber": "<i>līber, lībera, līberum</i>",
  "c05-pulcher": "<i>pulcher, pulchra, pulchrum</i>",
  "c06-sum": "<i>sum</i>: present, imperfect, future",
  "c06-possum": "<i>possum</i>: present, imperfect, future",
  "c08-ago": "<i>agō</i>: present, imperfect, future",
  "c08-future": "<i>laudō</i>, <i>moneō</i> and <i>agō</i>: the future",
  "c08-imperative": "<i>laudō</i>, <i>moneō</i> and <i>agō</i>: orders and the infinitive",
  "c09-hic": "<i>hic, haec, hoc</i>",
  "c09-ille": "<i>ille, illa, illud</i>",
  "c09-iste": "<i>iste, ista, istud</i>",
  "c09-solus": "<i>sōlus, sōla, sōlum</i>",
  "c10-present": "<i>agō</i>, <i>audiō</i>, <i>capiō</i>: the present",
  "c10-imperfect": "<i>agō</i>, <i>audiō</i>, <i>capiō</i>: the imperfect",
  "c10-future": "<i>agō</i>, <i>audiō</i>, <i>capiō</i>: the future",
  "c10-imperative": "<i>agō</i>, <i>audiō</i>, <i>capiō</i>: orders and the infinitive",
  "c11-ego-tu": "<i>ego</i> and <i>tū</i>",
  "c11-is-ea-id": "<i>is, ea, id</i>",
  "c11-idem": "<i>īdem, eadem, idem</i>"
 },
 "subs": {
  "c01-present": "Present active, with the imperative and the infinitive",
  "c04-donum-consilium": "Second declension neuters",
  "c04-magnus": "The whole adjective: masculine, feminine, neuter",
  "c04-sum": "The present of <i>sum</i>, with its infinitive <i>esse</i>",
  "c05-imperfect": "Imperfect active: the present stem, the tense sign <b>-bā-</b> and the personal endings",
  "c05-future": "Future active: the present stem, the tense sign <b>-bi-</b> and the personal endings",
  "c05-liber": "An adjective in <b>-er</b>, all three genders",
  "c05-pulcher": "An adjective in <b>-er</b>, all three genders",
  "c06-sum": "The irregular verb <i>sum, esse</i>, be",
  "c06-possum": "<i>possum, posse, potuī</i>, be able, can: <i>pot-</i> with the forms of <i>sum</i>",
  "c08-ago": "The <b>present system</b> of the third conjugation, all on <i>ag-</i>, from <i>agere</i> (your book writes the stem <i>age-</i>)",
  "c08-future": "Future active: <b>-bi-</b> in the first two families, <b>-am, -ēs, -et</b> in the third",
  "c08-imperative": "The orders and the infinitive of the three families",
  "c09-hic": "This: with a noun (<i>hic locus</i>, this place) or alone (he, she, it)",
  "c09-ille": "That: with a noun (<i>ille locus</i>, that place) or alone (he, she, it)",
  "c09-iste": "That of yours: it goes exactly like <i>ille</i>",
  "c09-solus": "The nine <b>-īus</b> words: genitive <b>-īus</b> and dative <b>-ī</b> in every gender",
  "c10-present": "The third family, the fourth, and the third with a borrowed <b>i</b>",
  "c10-imperfect": "Imperfect active: <b>-ēbā-</b> in <i>agō</i>, <b>-iēbā-</b> in <i>audiō</i> and <i>capiō</i>",
  "c10-future": "Future active: <b>-am, -ēs, -et</b>, with an <b>i</b> before them in <i>audiō</i> and <i>capiō</i>",
  "c10-imperative": "The orders and the infinitive of the three verbs",
  "c11-ego-tu": "I and we, you (sg.) and you (pl.)",
  "c11-is-ea-id": "He, she, it, they; before a noun, this or that",
  "c11-idem": "The same: <i>is, ea, id</i> with <b>-dem</b>"
 },
 "notes": {
  "c01-present": "Each present ending is the stem vowel plus a personal ending: <i>laud</i> + <b>ās</b>, <i>mon</i> + <b>ēs</b>. In <i>laudō</i> the <i>ā</i> drops out. Endings: <b>-ō, -s, -t, -mus, -tis, -nt</b>.",
  "c04-donum-consilium": "Neuters: the nominative and the accusative are always alike, and in the plural both end in <b>-a</b>.",
  "c04-magnus": "The masculine and neuter go like <i>amīcus</i> and <i>dōnum</i>, the feminine like <i>porta</i>.",
  "c04-sum": "<i>sum</i> is irregular: learn its forms as words. It takes a nominative after it: <i>puella est bona</i>.",
  "c05-imperfect": "Imperfect endings: <b>-bam, -bās, -bat, -bāmus, -bātis, -bant</b>. <i>laudābam</i>: I was praising, I used to praise.",
  "c05-future": "Future endings: <b>-bō, -bis, -bit, -bimus, -bitis, -bunt</b>. <b>-bi-</b> is the future, <b>-bā-</b> the imperfect.",
  "c05-liber": "<i>līber</i> keeps its <i>e</i>: <i>lībera</i>, <i>līberum</i>, <i>līberī</i>. Apart from the masculine nominative and vocative singular (both <i>līber</i>), it goes like <i>magnus</i>.",
  "c05-pulcher": "<i>pulcher</i> drops its <i>e</i>: the feminine <i>pulchra</i> shows the base <i>pulchr-</i>. Apart from the masculine nominative and vocative singular (both <i>pulcher</i>), it goes like <i>magnus</i>.",
  "c06-sum": "Imperfect <i>er-</i> + <b>-am, -ās, -at</b>; future <i>er-</i> + <b>-ō, -is, -it</b>. Watch the third plural: <i>erant</i> (imperfect), <i>erunt</i> (future).",
  "c06-possum": "<i>possum</i> is <i>pot-</i> + <i>sum</i>. Before an <i>s</i> the <i>t</i> becomes <i>s</i>: <i>pos-sum</i>, <i>pos-sumus</i>, <i>pos-sunt</i>; before a vowel it stays: <i>pot-es</i>, <i>pot-eram</i>, <i>pot-erō</i>. The infinitive is <i>posse</i>.",
  "c08-ago": "Present <i>ag-</i> + <b>-ō, -is, -it, -imus, -itis, -unt</b>. Imperfect <b>-ēbam, -ēbās, -ēbat</b>. Future <b>-am, -ēs, -et, -ēmus, -ētis, -ent</b>: no <b>-bi-</b>. Watch <i>agit</i> (present) and <i>aget</i> (future).",
  "c08-future": "<i>laudābit</i>, <i>monēbit</i>, but <i>aget</i>. The third family has no <b>-bi-</b>, and its 1st person singular is <i>agam</i>. Watch <i>agunt</i> (present) and <i>agent</i> (future).",
  "c08-imperative": "The infinitive tells the family: <i>laudāre</i>, <i>monēre</i> (long <b>ē</b>), <i>agere</i> (short <b>e</b>). An order to one person: <i>laudā</i>, <i>monē</i>, <i>age</i>. Four short orders drop the <b>e</b>: <i>dīc</i> “say!”, <i>dūc</i> “lead!”, <i>fac</i> “do, make!”, <i>fer</i> “bring!”. You know <i>dūcō</i> now (<i>dūc</i>, but <i>dūcite</i>); the other three verbs come later.",
  "c09-hic": "<i>Huius</i> and <i>huic</i> serve all three genders. Mind the long marks: <i>hōc</i> and <i>hāc</i> are ablatives; <i>hoc</i> is the neuter nominative and accusative.",
  "c09-ille": "Like <i>magnus</i>, except <i>ille</i>, the neuter <i>illud</i>, the genitive <i>illīus</i> and the dative <i>illī</i> in all three genders.",
  "c09-iste": "<i>Iste</i> points to something near the person you are talking to, and it can sound scornful: <i>iste tyrannus</i>, that tyrant of yours.",
  "c09-solus": "UNUS NAUTA: <i>ūnus, nūllus, ūllus, sōlus, neuter, alius, uter, tōtus, alter</i>. Apart from <b>-īus</b> and <b>-ī</b> they go like <i>magnus</i> (<i>alius</i> has <i>aliud</i>, and borrows <i>alterīus</i> for “of another”).",
  "c10-present": "<i>Audiō</i> keeps a long <b>ī</b>: <i>audīs, audīmus, audītis</i>. <i>Capiō</i> has a short i, like <i>agis</i>: <i>capis, capimus, capitis</i>. But <i>capiō</i> and <i>capiunt</i> have the i of <i>audiō</i> and <i>audiunt</i>.",
  "c10-imperfect": "Was hearing, was taking: <b>-iēbā-</b> in both.",
  "c10-future": "One letter apart: <i>audit</i> hears, <i>audiet</i> will hear; <i>capiunt</i> they take, <i>capient</i> they will take.",
  "c10-imperative": "Short orders: <i>dīc</i>, <i>dūc</i>, <i>fac</i>. Their plurals are regular: <i>dīcite</i>, <i>dūcite</i>, <i>facite</i>.",
  "c11-ego-tu": "The genitives <i>meī</i>, <i>tuī</i>, <i>nostrī</i>, <i>nostrum</i>, <i>vestrī</i>, <i>vestrum</i> are not used for owning: my, your, our are <i>meus</i>, <i>tuus</i>, <i>noster</i>, <i>vester</i>. With <i>cum</i>: <i>mēcum</i>, <i>tēcum</i>, <i>nōbīscum</i>, <i>vōbīscum</i>.",
  "c11-is-ea-id": "<i>Eius</i> is his, her and its; <i>eōrum</i> and <i>eārum</i> are their. They follow the owner, never the thing owned: <i>fīlia eius</i>, his daughter or her daughter.",
  "c11-idem": "Before <b>-dem</b>, m becomes n: <i>eundem</i>, <i>eandem</i>, <i>eōrundem</i>, <i>eārundem</i>. <i>Īdem</i> with a long ī is masculine; <i>idem</i> is neuter."
 },
 "entries": {
  "c06-sum": "<i>sum, esse, fuī, futūrum</i>, be",
  "c06-possum": "<i>possum, posse, potuī</i>, be able, can",
  "c08-ago": "<i>agō, agere, ēgī, āctum</i>, drive, lead, do, act",
  "c11-ego-tu": "<i>ego, meī</i>, I; <i>nōs</i>, we; <i>tū, tuī</i>, you (sg.); <i>vōs</i>, you (pl.)"
 },
 "charts": [
  {
   "id": "c01-present",
   "ch": 1,
   "kind": "verb",
   "title": "laudō and moneō: the present",
   "sub": "Present active, with the imperative and the infinitive",
   "blocks": [
    {
     "label": "Present active",
     "cols": [
      {
       "w": "laudō",
       "entry": "laudō, laudāre, laudāvī, laudātum",
       "gloss": "praise"
      },
      {
       "w": "moneō",
       "entry": "moneō, monēre, monuī, monitum",
       "gloss": "remind, advise, warn"
      }
     ],
     "rows": [
      {
       "k": "1s",
       "label": "1st sg.",
       "name": "first person singular",
       "cells": [
        {
        "f": "laudō",
        "src": "ref",
        "s": "laud",
        "e": "ō"
        },
        {
        "f": "moneō",
        "src": "ref",
        "s": "mon",
        "e": "eō"
        }
       ]
      },
      {
       "k": "2s",
       "label": "2nd sg.",
       "name": "second person singular",
       "cells": [
        {
        "f": "laudās",
        "src": "ref",
        "s": "laud",
        "e": "ās"
        },
        {
        "f": "monēs",
        "src": "ref",
        "s": "mon",
        "e": "ēs"
        }
       ]
      },
      {
       "k": "3s",
       "label": "3rd sg.",
       "name": "third person singular",
       "cells": [
        {
        "f": "laudat",
        "src": "ref",
        "s": "laud",
        "e": "at"
        },
        {
        "f": "monet",
        "src": "ref",
        "s": "mon",
        "e": "et"
        }
       ]
      },
      {
       "k": "1p",
       "label": "1st pl.",
       "name": "first person plural",
       "cells": [
        {
        "f": "laudāmus",
        "src": "ref",
        "s": "laud",
        "e": "āmus"
        },
        {
        "f": "monēmus",
        "src": "ref",
        "s": "mon",
        "e": "ēmus"
        }
       ]
      },
      {
       "k": "2p",
       "label": "2nd pl.",
       "name": "second person plural",
       "cells": [
        {
        "f": "laudātis",
        "src": "ref",
        "s": "laud",
        "e": "ātis"
        },
        {
        "f": "monētis",
        "src": "ref",
        "s": "mon",
        "e": "ētis"
        }
       ]
      },
      {
       "k": "3p",
       "label": "3rd pl.",
       "name": "third person plural",
       "cells": [
        {
        "f": "laudant",
        "src": "ref",
        "s": "laud",
        "e": "ant"
        },
        {
        "f": "monent",
        "src": "ref",
        "s": "mon",
        "e": "ent"
        }
       ]
      }
     ]
    },
    {
     "label": "Imperative",
     "cols": [
      {
       "w": "laudō",
       "entry": "laudō, laudāre, laudāvī, laudātum",
       "gloss": "praise"
      },
      {
       "w": "moneō",
       "entry": "moneō, monēre, monuī, monitum",
       "gloss": "remind, advise, warn"
      }
     ],
     "rows": [
      {
       "k": "imps",
       "label": "Sg.",
       "name": "imperative singular",
       "cells": [
        {
        "f": "laudā",
        "src": "ref",
        "s": "laud",
        "e": "ā"
        },
        {
        "f": "monē",
        "src": "ref",
        "s": "mon",
        "e": "ē"
        }
       ]
      },
      {
       "k": "impp",
       "label": "Pl.",
       "name": "imperative plural",
       "cells": [
        {
        "f": "laudāte",
        "src": "ref",
        "s": "laud",
        "e": "āte"
        },
        {
        "f": "monēte",
        "src": "ref",
        "s": "mon",
        "e": "ēte"
        }
       ]
      }
     ]
    },
    {
     "label": "Infinitive",
     "cols": [
      {
       "w": "laudō",
       "entry": "laudō, laudāre, laudāvī, laudātum",
       "gloss": "praise"
      },
      {
       "w": "moneō",
       "entry": "moneō, monēre, monuī, monitum",
       "gloss": "remind, advise, warn"
      }
     ],
     "rows": [
      {
       "k": "inf",
       "label": "Inf.",
       "name": "present active infinitive",
       "cells": [
        {
        "f": "laudāre",
        "src": "ref",
        "s": "laud",
        "e": "āre"
        },
        {
        "f": "monēre",
        "src": "ref",
        "s": "mon",
        "e": "ēre"
        }
       ]
      }
     ]
    }
   ],
   "note": "Present ending tiles are the stem vowel plus a personal ending: laud + ās, mon + ēs. In laudō the ā drops out. Endings: -ō, -s, -t, -mus, -tis, -nt."
  },
  {
   "id": "c04-donum-consilium",
   "ch": 4,
   "kind": "noun",
   "title": "dōnum and cōnsilium",
   "sub": "Second declension neuters",
   "blocks": [
    {
     "label": "Singular",
     "cols": [
      {
       "w": "dōnum",
       "entry": "dōnum, dōnī, n.",
       "gloss": "gift, present"
      },
      {
       "w": "cōnsilium",
       "entry": "cōnsilium, cōnsiliī, n.",
       "gloss": "plan, purpose, counsel"
      }
     ],
     "rows": [
      {
       "k": "noms",
       "label": "Nom.",
       "name": "nominative singular",
       "cells": [
        {
        "f": "dōnum",
        "src": "ref",
        "s": "dōn",
        "e": "um"
        },
        {
        "f": "cōnsilium",
        "src": "pattern",
        "s": "cōnsili",
        "e": "um"
        }
       ]
      },
      {
       "k": "gens",
       "label": "Gen.",
       "name": "genitive singular",
       "cells": [
        {
        "f": "dōnī",
        "src": "ref",
        "s": "dōn",
        "e": "ī"
        },
        {
        "f": "cōnsiliī",
        "src": "pattern",
        "s": "cōnsili",
        "e": "ī"
        }
       ]
      },
      {
       "k": "dats",
       "label": "Dat.",
       "name": "dative singular",
       "cells": [
        {
        "f": "dōnō",
        "src": "ref",
        "s": "dōn",
        "e": "ō"
        },
        {
        "f": "cōnsiliō",
        "src": "pattern",
        "s": "cōnsili",
        "e": "ō"
        }
       ]
      },
      {
       "k": "accs",
       "label": "Acc.",
       "name": "accusative singular",
       "cells": [
        {
        "f": "dōnum",
        "src": "ref",
        "s": "dōn",
        "e": "um"
        },
        {
        "f": "cōnsilium",
        "src": "pattern",
        "s": "cōnsili",
        "e": "um"
        }
       ]
      },
      {
       "k": "abls",
       "label": "Abl.",
       "name": "ablative singular",
       "cells": [
        {
        "f": "dōnō",
        "src": "ref",
        "s": "dōn",
        "e": "ō"
        },
        {
        "f": "cōnsiliō",
        "src": "pattern",
        "s": "cōnsili",
        "e": "ō"
        }
       ]
      }
     ]
    },
    {
     "label": "Plural",
     "cols": [
      {
       "w": "dōnum",
       "entry": "dōnum, dōnī, n.",
       "gloss": "gift, present"
      },
      {
       "w": "cōnsilium",
       "entry": "cōnsilium, cōnsiliī, n.",
       "gloss": "plan, purpose, counsel"
      }
     ],
     "rows": [
      {
       "k": "nomp",
       "label": "Nom.",
       "name": "nominative plural",
       "cells": [
        {
        "f": "dōna",
        "src": "ref",
        "s": "dōn",
        "e": "a"
        },
        {
        "f": "cōnsilia",
        "src": "pattern",
        "s": "cōnsili",
        "e": "a"
        }
       ]
      },
      {
       "k": "genp",
       "label": "Gen.",
       "name": "genitive plural",
       "cells": [
        {
        "f": "dōnōrum",
        "src": "ref",
        "s": "dōn",
        "e": "ōrum"
        },
        {
        "f": "cōnsiliōrum",
        "src": "pattern",
        "s": "cōnsili",
        "e": "ōrum"
        }
       ]
      },
      {
       "k": "datp",
       "label": "Dat.",
       "name": "dative plural",
       "cells": [
        {
        "f": "dōnīs",
        "src": "ref",
        "s": "dōn",
        "e": "īs"
        },
        {
        "f": "cōnsiliīs",
        "src": "pattern",
        "s": "cōnsili",
        "e": "īs"
        }
       ]
      },
      {
       "k": "accp",
       "label": "Acc.",
       "name": "accusative plural",
       "cells": [
        {
        "f": "dōna",
        "src": "ref",
        "s": "dōn",
        "e": "a"
        },
        {
        "f": "cōnsilia",
        "src": "pattern",
        "s": "cōnsili",
        "e": "a"
        }
       ]
      },
      {
       "k": "ablp",
       "label": "Abl.",
       "name": "ablative plural",
       "cells": [
        {
        "f": "dōnīs",
        "src": "ref",
        "s": "dōn",
        "e": "īs"
        },
        {
        "f": "cōnsiliīs",
        "src": "pattern",
        "s": "cōnsili",
        "e": "īs"
        }
       ]
      }
     ]
    }
   ],
   "vocOn": false,
   "note": "Neuters: the nominative and the accusative are always alike, and in the plural both end in -a."
  },
  {
   "id": "c04-magnus",
   "ch": 4,
   "kind": "noun",
   "title": "magnus, magna, magnum",
   "sub": "The whole adjective: masculine, feminine, neuter",
   "blocks": [
    {
     "label": "Singular",
     "cols": [
      {
       "w": "M.",
       "entry": "magnus",
       "gloss": "large, great"
      },
      {
       "w": "F.",
       "entry": "magna",
       "gloss": "large, great"
      },
      {
       "w": "N.",
       "entry": "magnum",
       "gloss": "large, great"
      }
     ],
     "rows": [
      {
       "k": "noms",
       "label": "Nom.",
       "name": "nominative singular",
       "cells": [
        {
        "f": "magnus",
        "src": "ref",
        "s": "magn",
        "e": "us"
        },
        {
        "f": "magna",
        "src": "ref",
        "s": "magn",
        "e": "a"
        },
        {
        "f": "magnum",
        "src": "ref",
        "s": "magn",
        "e": "um"
        }
       ]
      },
      {
       "k": "gens",
       "label": "Gen.",
       "name": "genitive singular",
       "cells": [
        {
        "f": "magnī",
        "src": "ref",
        "s": "magn",
        "e": "ī"
        },
        {
        "f": "magnae",
        "src": "ref",
        "s": "magn",
        "e": "ae"
        },
        {
        "f": "magnī",
        "src": "ref",
        "s": "magn",
        "e": "ī"
        }
       ]
      },
      {
       "k": "dats",
       "label": "Dat.",
       "name": "dative singular",
       "cells": [
        {
        "f": "magnō",
        "src": "ref",
        "s": "magn",
        "e": "ō"
        },
        {
        "f": "magnae",
        "src": "ref",
        "s": "magn",
        "e": "ae"
        },
        {
        "f": "magnō",
        "src": "ref",
        "s": "magn",
        "e": "ō"
        }
       ]
      },
      {
       "k": "accs",
       "label": "Acc.",
       "name": "accusative singular",
       "cells": [
        {
        "f": "magnum",
        "src": "ref",
        "s": "magn",
        "e": "um"
        },
        {
        "f": "magnam",
        "src": "ref",
        "s": "magn",
        "e": "am"
        },
        {
        "f": "magnum",
        "src": "ref",
        "s": "magn",
        "e": "um"
        }
       ]
      },
      {
       "k": "abls",
       "label": "Abl.",
       "name": "ablative singular",
       "cells": [
        {
        "f": "magnō",
        "src": "ref",
        "s": "magn",
        "e": "ō"
        },
        {
        "f": "magnā",
        "src": "ref",
        "s": "magn",
        "e": "ā"
        },
        {
        "f": "magnō",
        "src": "ref",
        "s": "magn",
        "e": "ō"
        }
       ]
      },
      {
       "k": "vocs",
       "label": "Voc.",
       "name": "vocative singular",
       "cells": [
        {
        "f": "magne",
        "src": "ref",
        "s": "magn",
        "e": "e"
        },
        {
        "f": "magna",
        "src": "ref",
        "s": "magn",
        "e": "a"
        },
        {
        "f": "magnum",
        "src": "ref",
        "s": "magn",
        "e": "um"
        }
       ],
       "voc": true
      }
     ]
    },
    {
     "label": "Plural",
     "cols": [
      {
       "w": "M.",
       "entry": "magnus",
       "gloss": "large, great"
      },
      {
       "w": "F.",
       "entry": "magna",
       "gloss": "large, great"
      },
      {
       "w": "N.",
       "entry": "magnum",
       "gloss": "large, great"
      }
     ],
     "rows": [
      {
       "k": "nomp",
       "label": "Nom.",
       "name": "nominative plural",
       "cells": [
        {
        "f": "magnī",
        "src": "ref",
        "s": "magn",
        "e": "ī"
        },
        {
        "f": "magnae",
        "src": "ref",
        "s": "magn",
        "e": "ae"
        },
        {
        "f": "magna",
        "src": "ref",
        "s": "magn",
        "e": "a"
        }
       ]
      },
      {
       "k": "genp",
       "label": "Gen.",
       "name": "genitive plural",
       "cells": [
        {
        "f": "magnōrum",
        "src": "ref",
        "s": "magn",
        "e": "ōrum"
        },
        {
        "f": "magnārum",
        "src": "ref",
        "s": "magn",
        "e": "ārum"
        },
        {
        "f": "magnōrum",
        "src": "ref",
        "s": "magn",
        "e": "ōrum"
        }
       ]
      },
      {
       "k": "datp",
       "label": "Dat.",
       "name": "dative plural",
       "cells": [
        {
        "f": "magnīs",
        "src": "ref",
        "s": "magn",
        "e": "īs"
        },
        {
        "f": "magnīs",
        "src": "ref",
        "s": "magn",
        "e": "īs"
        },
        {
        "f": "magnīs",
        "src": "ref",
        "s": "magn",
        "e": "īs"
        }
       ]
      },
      {
       "k": "accp",
       "label": "Acc.",
       "name": "accusative plural",
       "cells": [
        {
        "f": "magnōs",
        "src": "ref",
        "s": "magn",
        "e": "ōs"
        },
        {
        "f": "magnās",
        "src": "ref",
        "s": "magn",
        "e": "ās"
        },
        {
        "f": "magna",
        "src": "ref",
        "s": "magn",
        "e": "a"
        }
       ]
      },
      {
       "k": "ablp",
       "label": "Abl.",
       "name": "ablative plural",
       "cells": [
        {
        "f": "magnīs",
        "src": "ref",
        "s": "magn",
        "e": "īs"
        },
        {
        "f": "magnīs",
        "src": "ref",
        "s": "magn",
        "e": "īs"
        },
        {
        "f": "magnīs",
        "src": "ref",
        "s": "magn",
        "e": "īs"
        }
       ]
      },
      {
       "k": "vocp",
       "label": "Voc.",
       "name": "vocative plural",
       "cells": [
        {
        "f": "magnī",
        "src": "ref",
        "s": "magn",
        "e": "ī"
        },
        {
        "f": "magnae",
        "src": "ref",
        "s": "magn",
        "e": "ae"
        },
        {
        "f": "magna",
        "src": "ref",
        "s": "magn",
        "e": "a"
        }
       ],
       "voc": true
      }
     ]
    }
   ],
   "vocOn": false,
   "note": "The masculine and neuter go like amīcus and dōnum, the feminine like porta."
  },
  {
   "id": "c04-sum",
   "ch": 4,
   "kind": "verb",
   "title": "sum: the present",
   "sub": "The present of sum, with its infinitive esse",
   "blocks": [
    {
     "label": "Present",
     "cols": [
      {
       "w": "sum",
       "entry": "sum, esse, fuī, futūrum",
       "gloss": "be"
      }
     ],
     "rows": [
      {
       "k": "1s",
       "label": "1st sg.",
       "name": "first person singular",
       "cells": [
        {
        "f": "sum",
        "src": "ref",
        "s": "",
        "e": "sum"
        }
       ]
      },
      {
       "k": "2s",
       "label": "2nd sg.",
       "name": "second person singular",
       "cells": [
        {
        "f": "es",
        "src": "ref",
        "s": "",
        "e": "es"
        }
       ]
      },
      {
       "k": "3s",
       "label": "3rd sg.",
       "name": "third person singular",
       "cells": [
        {
        "f": "est",
        "src": "ref",
        "s": "",
        "e": "est"
        }
       ]
      },
      {
       "k": "1p",
       "label": "1st pl.",
       "name": "first person plural",
       "cells": [
        {
        "f": "sumus",
        "src": "ref",
        "s": "",
        "e": "sumus"
        }
       ]
      },
      {
       "k": "2p",
       "label": "2nd pl.",
       "name": "second person plural",
       "cells": [
        {
        "f": "estis",
        "src": "ref",
        "s": "",
        "e": "estis"
        }
       ]
      },
      {
       "k": "3p",
       "label": "3rd pl.",
       "name": "third person plural",
       "cells": [
        {
        "f": "sunt",
        "src": "ref",
        "s": "",
        "e": "sunt"
        }
       ]
      }
     ]
    },
    {
     "label": "Infinitive",
     "cols": [
      {
       "w": "sum",
       "entry": "sum, esse, fuī, futūrum",
       "gloss": "be"
      }
     ],
     "rows": [
      {
       "k": "inf",
       "label": "Inf.",
       "name": "present infinitive",
       "cells": [
        {
        "f": "esse",
        "src": "ref",
        "s": "",
        "e": "esse"
        }
       ]
      }
     ]
    }
   ],
   "note": "sum is irregular: learn its forms as words. It takes a nominative after it: puella est bona."
  },
  {
   "id": "c05-imperfect",
   "ch": 5,
   "kind": "verb",
   "title": "laudō and moneō: the imperfect",
   "sub": "Imperfect active: the present stem, the tense sign -bā- and the personal endings",
   "blocks": [
    {
     "label": "Imperfect active",
     "cols": [
      {
       "w": "laudō",
       "entry": "laudō, laudāre, laudāvī, laudātum",
       "gloss": "praise"
      },
      {
       "w": "moneō",
       "entry": "moneō, monēre, monuī, monitum",
       "gloss": "remind, advise, warn"
      }
     ],
     "rows": [
      {
       "k": "1s",
       "label": "1st sg.",
       "name": "first person singular",
       "cells": [
        {
        "f": "laudābam",
        "src": "ref",
        "s": "laudā",
        "e": "bam"
        },
        {
        "f": "monēbam",
        "src": "ref",
        "s": "monē",
        "e": "bam"
        }
       ]
      },
      {
       "k": "2s",
       "label": "2nd sg.",
       "name": "second person singular",
       "cells": [
        {
        "f": "laudābās",
        "src": "ref",
        "s": "laudā",
        "e": "bās"
        },
        {
        "f": "monēbās",
        "src": "ref",
        "s": "monē",
        "e": "bās"
        }
       ]
      },
      {
       "k": "3s",
       "label": "3rd sg.",
       "name": "third person singular",
       "cells": [
        {
        "f": "laudābat",
        "src": "ref",
        "s": "laudā",
        "e": "bat"
        },
        {
        "f": "monēbat",
        "src": "ref",
        "s": "monē",
        "e": "bat"
        }
       ]
      },
      {
       "k": "1p",
       "label": "1st pl.",
       "name": "first person plural",
       "cells": [
        {
        "f": "laudābāmus",
        "src": "ref",
        "s": "laudā",
        "e": "bāmus"
        },
        {
        "f": "monēbāmus",
        "src": "ref",
        "s": "monē",
        "e": "bāmus"
        }
       ]
      },
      {
       "k": "2p",
       "label": "2nd pl.",
       "name": "second person plural",
       "cells": [
        {
        "f": "laudābātis",
        "src": "ref",
        "s": "laudā",
        "e": "bātis"
        },
        {
        "f": "monēbātis",
        "src": "ref",
        "s": "monē",
        "e": "bātis"
        }
       ]
      },
      {
       "k": "3p",
       "label": "3rd pl.",
       "name": "third person plural",
       "cells": [
        {
        "f": "laudābant",
        "src": "ref",
        "s": "laudā",
        "e": "bant"
        },
        {
        "f": "monēbant",
        "src": "ref",
        "s": "monē",
        "e": "bant"
        }
       ]
      }
     ]
    }
   ],
   "note": "Imperfect endings: -bam, -bās, -bat, -bāmus, -bātis, -bant. laudābam: I was praising, I used to praise."
  },
  {
   "id": "c05-future",
   "ch": 5,
   "kind": "verb",
   "title": "laudō and moneō: the future",
   "sub": "Future active: the present stem, the tense sign -bi- and the personal endings",
   "blocks": [
    {
     "label": "Future active",
     "cols": [
      {
       "w": "laudō",
       "entry": "laudō, laudāre, laudāvī, laudātum",
       "gloss": "praise"
      },
      {
       "w": "moneō",
       "entry": "moneō, monēre, monuī, monitum",
       "gloss": "remind, advise, warn"
      }
     ],
     "rows": [
      {
       "k": "1s",
       "label": "1st sg.",
       "name": "first person singular",
       "cells": [
        {
        "f": "laudābō",
        "src": "ref",
        "s": "laudā",
        "e": "bō"
        },
        {
        "f": "monēbō",
        "src": "ref",
        "s": "monē",
        "e": "bō"
        }
       ]
      },
      {
       "k": "2s",
       "label": "2nd sg.",
       "name": "second person singular",
       "cells": [
        {
        "f": "laudābis",
        "src": "ref",
        "s": "laudā",
        "e": "bis"
        },
        {
        "f": "monēbis",
        "src": "ref",
        "s": "monē",
        "e": "bis"
        }
       ]
      },
      {
       "k": "3s",
       "label": "3rd sg.",
       "name": "third person singular",
       "cells": [
        {
        "f": "laudābit",
        "src": "ref",
        "s": "laudā",
        "e": "bit"
        },
        {
        "f": "monēbit",
        "src": "ref",
        "s": "monē",
        "e": "bit"
        }
       ]
      },
      {
       "k": "1p",
       "label": "1st pl.",
       "name": "first person plural",
       "cells": [
        {
        "f": "laudābimus",
        "src": "ref",
        "s": "laudā",
        "e": "bimus"
        },
        {
        "f": "monēbimus",
        "src": "ref",
        "s": "monē",
        "e": "bimus"
        }
       ]
      },
      {
       "k": "2p",
       "label": "2nd pl.",
       "name": "second person plural",
       "cells": [
        {
        "f": "laudābitis",
        "src": "ref",
        "s": "laudā",
        "e": "bitis"
        },
        {
        "f": "monēbitis",
        "src": "ref",
        "s": "monē",
        "e": "bitis"
        }
       ]
      },
      {
       "k": "3p",
       "label": "3rd pl.",
       "name": "third person plural",
       "cells": [
        {
        "f": "laudābunt",
        "src": "ref",
        "s": "laudā",
        "e": "bunt"
        },
        {
        "f": "monēbunt",
        "src": "ref",
        "s": "monē",
        "e": "bunt"
        }
       ]
      }
     ]
    }
   ],
   "note": "Future endings: -bō, -bis, -bit, -bimus, -bitis, -bunt. -bi- is the future, -bā- the imperfect."
  },
  {
   "id": "c05-liber",
   "ch": 5,
   "kind": "noun",
   "title": "līber, lībera, līberum",
   "sub": "An adjective in -er, all three genders",
   "blocks": [
    {
     "label": "Singular",
     "cols": [
      {
       "w": "M.",
       "entry": "līber",
       "gloss": "free"
      },
      {
       "w": "F.",
       "entry": "lībera",
       "gloss": "free"
      },
      {
       "w": "N.",
       "entry": "līberum",
       "gloss": "free"
      }
     ],
     "rows": [
      {
       "k": "noms",
       "label": "Nom.",
       "name": "nominative singular",
       "cells": [
        {
        "f": "līber",
        "src": "pattern",
        "s": "līber",
        "e": ""
        },
        {
        "f": "lībera",
        "src": "pattern",
        "s": "līber",
        "e": "a"
        },
        {
        "f": "līberum",
        "src": "pattern",
        "s": "līber",
        "e": "um"
        }
       ]
      },
      {
       "k": "gens",
       "label": "Gen.",
       "name": "genitive singular",
       "cells": [
        {
        "f": "līberī",
        "src": "pattern",
        "s": "līber",
        "e": "ī"
        },
        {
        "f": "līberae",
        "src": "pattern",
        "s": "līber",
        "e": "ae"
        },
        {
        "f": "līberī",
        "src": "pattern",
        "s": "līber",
        "e": "ī"
        }
       ]
      },
      {
       "k": "dats",
       "label": "Dat.",
       "name": "dative singular",
       "cells": [
        {
        "f": "līberō",
        "src": "pattern",
        "s": "līber",
        "e": "ō"
        },
        {
        "f": "līberae",
        "src": "pattern",
        "s": "līber",
        "e": "ae"
        },
        {
        "f": "līberō",
        "src": "pattern",
        "s": "līber",
        "e": "ō"
        }
       ]
      },
      {
       "k": "accs",
       "label": "Acc.",
       "name": "accusative singular",
       "cells": [
        {
        "f": "līberum",
        "src": "pattern",
        "s": "līber",
        "e": "um"
        },
        {
        "f": "līberam",
        "src": "pattern",
        "s": "līber",
        "e": "am"
        },
        {
        "f": "līberum",
        "src": "pattern",
        "s": "līber",
        "e": "um"
        }
       ]
      },
      {
       "k": "abls",
       "label": "Abl.",
       "name": "ablative singular",
       "cells": [
        {
        "f": "līberō",
        "src": "pattern",
        "s": "līber",
        "e": "ō"
        },
        {
        "f": "līberā",
        "src": "pattern",
        "s": "līber",
        "e": "ā"
        },
        {
        "f": "līberō",
        "src": "pattern",
        "s": "līber",
        "e": "ō"
        }
       ]
      },
      {
       "k": "vocs",
       "label": "Voc.",
       "name": "vocative singular",
       "cells": [
        {
        "f": "līber",
        "src": "pattern",
        "s": "līber",
        "e": ""
        },
        {
        "f": "lībera",
        "src": "pattern",
        "s": "līber",
        "e": "a"
        },
        {
        "f": "līberum",
        "src": "pattern",
        "s": "līber",
        "e": "um"
        }
       ],
       "voc": true
      }
     ]
    },
    {
     "label": "Plural",
     "cols": [
      {
       "w": "M.",
       "entry": "līber",
       "gloss": "free"
      },
      {
       "w": "F.",
       "entry": "lībera",
       "gloss": "free"
      },
      {
       "w": "N.",
       "entry": "līberum",
       "gloss": "free"
      }
     ],
     "rows": [
      {
       "k": "nomp",
       "label": "Nom.",
       "name": "nominative plural",
       "cells": [
        {
        "f": "līberī",
        "src": "pattern",
        "s": "līber",
        "e": "ī"
        },
        {
        "f": "līberae",
        "src": "pattern",
        "s": "līber",
        "e": "ae"
        },
        {
        "f": "lībera",
        "src": "pattern",
        "s": "līber",
        "e": "a"
        }
       ]
      },
      {
       "k": "genp",
       "label": "Gen.",
       "name": "genitive plural",
       "cells": [
        {
        "f": "līberōrum",
        "src": "pattern",
        "s": "līber",
        "e": "ōrum"
        },
        {
        "f": "līberārum",
        "src": "pattern",
        "s": "līber",
        "e": "ārum"
        },
        {
        "f": "līberōrum",
        "src": "pattern",
        "s": "līber",
        "e": "ōrum"
        }
       ]
      },
      {
       "k": "datp",
       "label": "Dat.",
       "name": "dative plural",
       "cells": [
        {
        "f": "līberīs",
        "src": "pattern",
        "s": "līber",
        "e": "īs"
        },
        {
        "f": "līberīs",
        "src": "pattern",
        "s": "līber",
        "e": "īs"
        },
        {
        "f": "līberīs",
        "src": "pattern",
        "s": "līber",
        "e": "īs"
        }
       ]
      },
      {
       "k": "accp",
       "label": "Acc.",
       "name": "accusative plural",
       "cells": [
        {
        "f": "līberōs",
        "src": "pattern",
        "s": "līber",
        "e": "ōs"
        },
        {
        "f": "līberās",
        "src": "pattern",
        "s": "līber",
        "e": "ās"
        },
        {
        "f": "lībera",
        "src": "pattern",
        "s": "līber",
        "e": "a"
        }
       ]
      },
      {
       "k": "ablp",
       "label": "Abl.",
       "name": "ablative plural",
       "cells": [
        {
        "f": "līberīs",
        "src": "pattern",
        "s": "līber",
        "e": "īs"
        },
        {
        "f": "līberīs",
        "src": "pattern",
        "s": "līber",
        "e": "īs"
        },
        {
        "f": "līberīs",
        "src": "pattern",
        "s": "līber",
        "e": "īs"
        }
       ]
      },
      {
       "k": "vocp",
       "label": "Voc.",
       "name": "vocative plural",
       "cells": [
        {
        "f": "līberī",
        "src": "pattern",
        "s": "līber",
        "e": "ī"
        },
        {
        "f": "līberae",
        "src": "pattern",
        "s": "līber",
        "e": "ae"
        },
        {
        "f": "lībera",
        "src": "pattern",
        "s": "līber",
        "e": "a"
        }
       ],
       "voc": true
      }
     ]
    }
   ],
   "vocOn": false,
   "note": "līber keeps its e: lībera, līberum, līberī. Apart from the masculine nominative and vocative singular (both līber), it goes like magnus."
  },
  {
   "id": "c05-pulcher",
   "ch": 5,
   "kind": "noun",
   "title": "pulcher, pulchra, pulchrum",
   "sub": "An adjective in -er, all three genders",
   "blocks": [
    {
     "label": "Singular",
     "cols": [
      {
       "w": "M.",
       "entry": "pulcher",
       "gloss": "beautiful, handsome; fine"
      },
      {
       "w": "F.",
       "entry": "pulchra",
       "gloss": "beautiful, handsome; fine"
      },
      {
       "w": "N.",
       "entry": "pulchrum",
       "gloss": "beautiful, handsome; fine"
      }
     ],
     "rows": [
      {
       "k": "noms",
       "label": "Nom.",
       "name": "nominative singular",
       "cells": [
        {
        "f": "pulcher",
        "src": "pattern",
        "s": "pulcher",
        "e": "",
        "given": true
        },
        {
        "f": "pulchra",
        "src": "pattern",
        "s": "pulchr",
        "e": "a"
        },
        {
        "f": "pulchrum",
        "src": "pattern",
        "s": "pulchr",
        "e": "um"
        }
       ]
      },
      {
       "k": "gens",
       "label": "Gen.",
       "name": "genitive singular",
       "cells": [
        {
        "f": "pulchrī",
        "src": "pattern",
        "s": "pulchr",
        "e": "ī"
        },
        {
        "f": "pulchrae",
        "src": "pattern",
        "s": "pulchr",
        "e": "ae"
        },
        {
        "f": "pulchrī",
        "src": "pattern",
        "s": "pulchr",
        "e": "ī"
        }
       ]
      },
      {
       "k": "dats",
       "label": "Dat.",
       "name": "dative singular",
       "cells": [
        {
        "f": "pulchrō",
        "src": "pattern",
        "s": "pulchr",
        "e": "ō"
        },
        {
        "f": "pulchrae",
        "src": "pattern",
        "s": "pulchr",
        "e": "ae"
        },
        {
        "f": "pulchrō",
        "src": "pattern",
        "s": "pulchr",
        "e": "ō"
        }
       ]
      },
      {
       "k": "accs",
       "label": "Acc.",
       "name": "accusative singular",
       "cells": [
        {
        "f": "pulchrum",
        "src": "pattern",
        "s": "pulchr",
        "e": "um"
        },
        {
        "f": "pulchram",
        "src": "pattern",
        "s": "pulchr",
        "e": "am"
        },
        {
        "f": "pulchrum",
        "src": "pattern",
        "s": "pulchr",
        "e": "um"
        }
       ]
      },
      {
       "k": "abls",
       "label": "Abl.",
       "name": "ablative singular",
       "cells": [
        {
        "f": "pulchrō",
        "src": "pattern",
        "s": "pulchr",
        "e": "ō"
        },
        {
        "f": "pulchrā",
        "src": "pattern",
        "s": "pulchr",
        "e": "ā"
        },
        {
        "f": "pulchrō",
        "src": "pattern",
        "s": "pulchr",
        "e": "ō"
        }
       ]
      },
      {
       "k": "vocs",
       "label": "Voc.",
       "name": "vocative singular",
       "cells": [
        {
        "f": "pulcher",
        "src": "pattern",
        "s": "pulcher",
        "e": "",
        "given": true
        },
        {
        "f": "pulchra",
        "src": "pattern",
        "s": "pulchr",
        "e": "a"
        },
        {
        "f": "pulchrum",
        "src": "pattern",
        "s": "pulchr",
        "e": "um"
        }
       ],
       "voc": true
      }
     ]
    },
    {
     "label": "Plural",
     "cols": [
      {
       "w": "M.",
       "entry": "pulcher",
       "gloss": "beautiful, handsome; fine"
      },
      {
       "w": "F.",
       "entry": "pulchra",
       "gloss": "beautiful, handsome; fine"
      },
      {
       "w": "N.",
       "entry": "pulchrum",
       "gloss": "beautiful, handsome; fine"
      }
     ],
     "rows": [
      {
       "k": "nomp",
       "label": "Nom.",
       "name": "nominative plural",
       "cells": [
        {
        "f": "pulchrī",
        "src": "pattern",
        "s": "pulchr",
        "e": "ī"
        },
        {
        "f": "pulchrae",
        "src": "pattern",
        "s": "pulchr",
        "e": "ae"
        },
        {
        "f": "pulchra",
        "src": "pattern",
        "s": "pulchr",
        "e": "a"
        }
       ]
      },
      {
       "k": "genp",
       "label": "Gen.",
       "name": "genitive plural",
       "cells": [
        {
        "f": "pulchrōrum",
        "src": "pattern",
        "s": "pulchr",
        "e": "ōrum"
        },
        {
        "f": "pulchrārum",
        "src": "pattern",
        "s": "pulchr",
        "e": "ārum"
        },
        {
        "f": "pulchrōrum",
        "src": "pattern",
        "s": "pulchr",
        "e": "ōrum"
        }
       ]
      },
      {
       "k": "datp",
       "label": "Dat.",
       "name": "dative plural",
       "cells": [
        {
        "f": "pulchrīs",
        "src": "pattern",
        "s": "pulchr",
        "e": "īs"
        },
        {
        "f": "pulchrīs",
        "src": "pattern",
        "s": "pulchr",
        "e": "īs"
        },
        {
        "f": "pulchrīs",
        "src": "pattern",
        "s": "pulchr",
        "e": "īs"
        }
       ]
      },
      {
       "k": "accp",
       "label": "Acc.",
       "name": "accusative plural",
       "cells": [
        {
        "f": "pulchrōs",
        "src": "pattern",
        "s": "pulchr",
        "e": "ōs"
        },
        {
        "f": "pulchrās",
        "src": "pattern",
        "s": "pulchr",
        "e": "ās"
        },
        {
        "f": "pulchra",
        "src": "pattern",
        "s": "pulchr",
        "e": "a"
        }
       ]
      },
      {
       "k": "ablp",
       "label": "Abl.",
       "name": "ablative plural",
       "cells": [
        {
        "f": "pulchrīs",
        "src": "pattern",
        "s": "pulchr",
        "e": "īs"
        },
        {
        "f": "pulchrīs",
        "src": "pattern",
        "s": "pulchr",
        "e": "īs"
        },
        {
        "f": "pulchrīs",
        "src": "pattern",
        "s": "pulchr",
        "e": "īs"
        }
       ]
      },
      {
       "k": "vocp",
       "label": "Voc.",
       "name": "vocative plural",
       "cells": [
        {
        "f": "pulchrī",
        "src": "pattern",
        "s": "pulchr",
        "e": "ī"
        },
        {
        "f": "pulchrae",
        "src": "pattern",
        "s": "pulchr",
        "e": "ae"
        },
        {
        "f": "pulchra",
        "src": "pattern",
        "s": "pulchr",
        "e": "a"
        }
       ],
       "voc": true
      }
     ]
    }
   ],
   "vocOn": false,
   "note": "pulcher drops its e: the feminine pulchra shows the base pulchr-. Apart from the masculine nominative and vocative singular (both pulcher), it goes like magnus."
  },
  {
   "id": "c06-sum",
   "ch": 6,
   "kind": "verb",
   "title": "sum: present, imperfect, future",
   "sub": "The irregular verb sum, esse, be",
   "blocks": [
    {
     "label": "Indicative",
     "cols": [
      {
       "w": "present",
       "entry": "sum",
       "gloss": "I am"
      },
      {
       "w": "imperfect",
       "entry": "eram",
       "gloss": "I was"
      },
      {
       "w": "future",
       "entry": "erō",
       "gloss": "I shall be"
      }
     ],
     "rows": [
      {
       "k": "1s",
       "label": "1st sg.",
       "name": "first person singular",
       "cells": [
        {
        "f": "sum",
        "src": "ref",
        "s": "",
        "e": "sum"
        },
        {
        "f": "eram",
        "src": "ref",
        "s": "er",
        "e": "am"
        },
        {
        "f": "erō",
        "src": "ref",
        "s": "er",
        "e": "ō"
        }
       ]
      },
      {
       "k": "2s",
       "label": "2nd sg.",
       "name": "second person singular",
       "cells": [
        {
        "f": "es",
        "src": "ref",
        "s": "",
        "e": "es"
        },
        {
        "f": "erās",
        "src": "ref",
        "s": "er",
        "e": "ās"
        },
        {
        "f": "eris",
        "src": "ref",
        "s": "er",
        "e": "is"
        }
       ]
      },
      {
       "k": "3s",
       "label": "3rd sg.",
       "name": "third person singular",
       "cells": [
        {
        "f": "est",
        "src": "ref",
        "s": "",
        "e": "est"
        },
        {
        "f": "erat",
        "src": "ref",
        "s": "er",
        "e": "at"
        },
        {
        "f": "erit",
        "src": "ref",
        "s": "er",
        "e": "it"
        }
       ]
      },
      {
       "k": "1p",
       "label": "1st pl.",
       "name": "first person plural",
       "cells": [
        {
        "f": "sumus",
        "src": "ref",
        "s": "",
        "e": "sumus"
        },
        {
        "f": "erāmus",
        "src": "ref",
        "s": "er",
        "e": "āmus"
        },
        {
        "f": "erimus",
        "src": "ref",
        "s": "er",
        "e": "imus"
        }
       ]
      },
      {
       "k": "2p",
       "label": "2nd pl.",
       "name": "second person plural",
       "cells": [
        {
        "f": "estis",
        "src": "ref",
        "s": "",
        "e": "estis"
        },
        {
        "f": "erātis",
        "src": "ref",
        "s": "er",
        "e": "ātis"
        },
        {
        "f": "eritis",
        "src": "ref",
        "s": "er",
        "e": "itis"
        }
       ]
      },
      {
       "k": "3p",
       "label": "3rd pl.",
       "name": "third person plural",
       "cells": [
        {
        "f": "sunt",
        "src": "ref",
        "s": "",
        "e": "sunt"
        },
        {
        "f": "erant",
        "src": "ref",
        "s": "er",
        "e": "ant"
        },
        {
        "f": "erunt",
        "src": "ref",
        "s": "er",
        "e": "unt"
        }
       ]
      }
     ]
    },
    {
     "label": "Infinitive",
     "cols": [
      {
       "w": "sum",
       "entry": "sum, esse, fuī, futūrum",
       "gloss": "be"
      }
     ],
     "rows": [
      {
       "k": "inf",
       "label": "Inf.",
       "name": "present infinitive",
       "cells": [
        {
        "f": "esse",
        "src": "ref",
        "s": "",
        "e": "esse"
        }
       ]
      }
     ]
    }
   ],
   "note": "Imperfect er- + -am, -ās, -at; future er- + -ō, -is, -it. Watch the third plural: erant (imperfect), erunt (future)."
  },
  {
   "id": "c06-possum",
   "ch": 6,
   "kind": "verb",
   "title": "possum: present, imperfect, future",
   "sub": "possum, posse, potuī, be able, can: pot- with the forms of sum",
   "blocks": [
    {
     "label": "Indicative",
     "cols": [
      {
       "w": "present",
       "entry": "possum",
       "gloss": "I can"
      },
      {
       "w": "imperfect",
       "entry": "poteram",
       "gloss": "I could, I was able"
      },
      {
       "w": "future",
       "entry": "poterō",
       "gloss": "I shall be able"
      }
     ],
     "rows": [
      {
       "k": "1s",
       "label": "1st sg.",
       "name": "first person singular",
       "cells": [
        {
        "f": "possum",
        "src": "ref",
        "s": "pos",
        "e": "sum"
        },
        {
        "f": "poteram",
        "src": "ref",
        "s": "pot",
        "e": "eram"
        },
        {
        "f": "poterō",
        "src": "ref",
        "s": "pot",
        "e": "erō"
        }
       ]
      },
      {
       "k": "2s",
       "label": "2nd sg.",
       "name": "second person singular",
       "cells": [
        {
        "f": "potes",
        "src": "ref",
        "s": "pot",
        "e": "es"
        },
        {
        "f": "poterās",
        "src": "ref",
        "s": "pot",
        "e": "erās"
        },
        {
        "f": "poteris",
        "src": "ref",
        "s": "pot",
        "e": "eris"
        }
       ]
      },
      {
       "k": "3s",
       "label": "3rd sg.",
       "name": "third person singular",
       "cells": [
        {
        "f": "potest",
        "src": "ref",
        "s": "pot",
        "e": "est"
        },
        {
        "f": "poterat",
        "src": "ref",
        "s": "pot",
        "e": "erat"
        },
        {
        "f": "poterit",
        "src": "ref",
        "s": "pot",
        "e": "erit"
        }
       ]
      },
      {
       "k": "1p",
       "label": "1st pl.",
       "name": "first person plural",
       "cells": [
        {
        "f": "possumus",
        "src": "ref",
        "s": "pos",
        "e": "sumus"
        },
        {
        "f": "poterāmus",
        "src": "ref",
        "s": "pot",
        "e": "erāmus"
        },
        {
        "f": "poterimus",
        "src": "ref",
        "s": "pot",
        "e": "erimus"
        }
       ]
      },
      {
       "k": "2p",
       "label": "2nd pl.",
       "name": "second person plural",
       "cells": [
        {
        "f": "potestis",
        "src": "ref",
        "s": "pot",
        "e": "estis"
        },
        {
        "f": "poterātis",
        "src": "ref",
        "s": "pot",
        "e": "erātis"
        },
        {
        "f": "poteritis",
        "src": "ref",
        "s": "pot",
        "e": "eritis"
        }
       ]
      },
      {
       "k": "3p",
       "label": "3rd pl.",
       "name": "third person plural",
       "cells": [
        {
        "f": "possunt",
        "src": "ref",
        "s": "pos",
        "e": "sunt"
        },
        {
        "f": "poterant",
        "src": "ref",
        "s": "pot",
        "e": "erant"
        },
        {
        "f": "poterunt",
        "src": "ref",
        "s": "pot",
        "e": "erunt"
        }
       ]
      }
     ]
    },
    {
     "label": "Infinitive",
     "cols": [
      {
       "w": "possum",
       "entry": "possum, posse, potuī",
       "gloss": "be able, can"
      }
     ],
     "rows": [
      {
       "k": "inf",
       "label": "Inf.",
       "name": "present infinitive",
       "cells": [
        {
        "f": "posse",
        "src": "ref",
        "s": "",
        "e": "posse"
        }
       ]
      }
     ]
    }
   ],
   "note": "possum is pot- + sum. Before an s the t becomes s: pos-sum, pos-sumus, pos-sunt; before a vowel it stays: pot-es, pot-eram, pot-erō. The infinitive is posse."
  },
  {
   "id": "c08-ago",
   "ch": 8,
   "kind": "verb",
   "title": "agō: present, imperfect, future",
   "sub": "The third conjugation: the present system of agō",
   "blocks": [
    {
     "label": "Active",
     "cols": [
      {
       "w": "present",
       "entry": "agō",
       "gloss": "I lead"
      },
      {
       "w": "imperfect",
       "entry": "agēbam",
       "gloss": "I was leading"
      },
      {
       "w": "future",
       "entry": "agam",
       "gloss": "I shall lead"
      }
     ],
     "rows": [
      {
       "k": "1s",
       "label": "1st sg.",
       "name": "first person singular",
       "cells": [
        {
        "f": "agō",
        "src": "ref",
        "s": "ag",
        "e": "ō"
        },
        {
        "f": "agēbam",
        "src": "ref",
        "s": "ag",
        "e": "ēbam"
        },
        {
        "f": "agam",
        "src": "ref",
        "s": "ag",
        "e": "am"
        }
       ]
      },
      {
       "k": "2s",
       "label": "2nd sg.",
       "name": "second person singular",
       "cells": [
        {
        "f": "agis",
        "src": "ref",
        "s": "ag",
        "e": "is"
        },
        {
        "f": "agēbās",
        "src": "ref",
        "s": "ag",
        "e": "ēbās"
        },
        {
        "f": "agēs",
        "src": "ref",
        "s": "ag",
        "e": "ēs"
        }
       ]
      },
      {
       "k": "3s",
       "label": "3rd sg.",
       "name": "third person singular",
       "cells": [
        {
        "f": "agit",
        "src": "ref",
        "s": "ag",
        "e": "it"
        },
        {
        "f": "agēbat",
        "src": "ref",
        "s": "ag",
        "e": "ēbat"
        },
        {
        "f": "aget",
        "src": "ref",
        "s": "ag",
        "e": "et"
        }
       ]
      },
      {
       "k": "1p",
       "label": "1st pl.",
       "name": "first person plural",
       "cells": [
        {
        "f": "agimus",
        "src": "ref",
        "s": "ag",
        "e": "imus"
        },
        {
        "f": "agēbāmus",
        "src": "ref",
        "s": "ag",
        "e": "ēbāmus"
        },
        {
        "f": "agēmus",
        "src": "ref",
        "s": "ag",
        "e": "ēmus"
        }
       ]
      },
      {
       "k": "2p",
       "label": "2nd pl.",
       "name": "second person plural",
       "cells": [
        {
        "f": "agitis",
        "src": "ref",
        "s": "ag",
        "e": "itis"
        },
        {
        "f": "agēbātis",
        "src": "ref",
        "s": "ag",
        "e": "ēbātis"
        },
        {
        "f": "agētis",
        "src": "ref",
        "s": "ag",
        "e": "ētis"
        }
       ]
      },
      {
       "k": "3p",
       "label": "3rd pl.",
       "name": "third person plural",
       "cells": [
        {
        "f": "agunt",
        "src": "ref",
        "s": "ag",
        "e": "unt"
        },
        {
        "f": "agēbant",
        "src": "ref",
        "s": "ag",
        "e": "ēbant"
        },
        {
        "f": "agent",
        "src": "ref",
        "s": "ag",
        "e": "ent"
        }
       ]
      }
     ]
    }
   ],
   "note": "agis, agit are the present; agēs, aget the future. The third conjugation's future has no -bi-: agam, agēs, aget."
  },
  {
   "id": "c08-future",
   "ch": 8,
   "kind": "verb",
   "title": "laudō, moneō, agō: the future",
   "sub": "The future of the first three conjugations",
   "blocks": [
    {
     "label": "Future active",
     "cols": [
      {
       "w": "laudō",
       "entry": "laudō, laudāre, laudāvī, laudātum",
       "gloss": "praise"
      },
      {
       "w": "moneō",
       "entry": "moneō, monēre, monuī, monitum",
       "gloss": "remind, advise, warn"
      },
      {
       "w": "agō",
       "entry": "agō, agere, ēgī, āctum",
       "gloss": "drive, lead, do"
      }
     ],
     "rows": [
      {
       "k": "1s",
       "label": "1st sg.",
       "name": "first person singular",
       "cells": [
        {
        "f": "laudābō",
        "src": "ref",
        "s": "laudā",
        "e": "bō"
        },
        {
        "f": "monēbō",
        "src": "ref",
        "s": "monē",
        "e": "bō"
        },
        {
        "f": "agam",
        "src": "ref",
        "s": "ag",
        "e": "am"
        }
       ]
      },
      {
       "k": "2s",
       "label": "2nd sg.",
       "name": "second person singular",
       "cells": [
        {
        "f": "laudābis",
        "src": "ref",
        "s": "laudā",
        "e": "bis"
        },
        {
        "f": "monēbis",
        "src": "ref",
        "s": "monē",
        "e": "bis"
        },
        {
        "f": "agēs",
        "src": "ref",
        "s": "ag",
        "e": "ēs"
        }
       ]
      },
      {
       "k": "3s",
       "label": "3rd sg.",
       "name": "third person singular",
       "cells": [
        {
        "f": "laudābit",
        "src": "ref",
        "s": "laudā",
        "e": "bit"
        },
        {
        "f": "monēbit",
        "src": "ref",
        "s": "monē",
        "e": "bit"
        },
        {
        "f": "aget",
        "src": "ref",
        "s": "ag",
        "e": "et"
        }
       ]
      },
      {
       "k": "1p",
       "label": "1st pl.",
       "name": "first person plural",
       "cells": [
        {
        "f": "laudābimus",
        "src": "ref",
        "s": "laudā",
        "e": "bimus"
        },
        {
        "f": "monēbimus",
        "src": "ref",
        "s": "monē",
        "e": "bimus"
        },
        {
        "f": "agēmus",
        "src": "ref",
        "s": "ag",
        "e": "ēmus"
        }
       ]
      },
      {
       "k": "2p",
       "label": "2nd pl.",
       "name": "second person plural",
       "cells": [
        {
        "f": "laudābitis",
        "src": "ref",
        "s": "laudā",
        "e": "bitis"
        },
        {
        "f": "monēbitis",
        "src": "ref",
        "s": "monē",
        "e": "bitis"
        },
        {
        "f": "agētis",
        "src": "ref",
        "s": "ag",
        "e": "ētis"
        }
       ]
      },
      {
       "k": "3p",
       "label": "3rd pl.",
       "name": "third person plural",
       "cells": [
        {
        "f": "laudābunt",
        "src": "ref",
        "s": "laudā",
        "e": "bunt"
        },
        {
        "f": "monēbunt",
        "src": "ref",
        "s": "monē",
        "e": "bunt"
        },
        {
        "f": "agent",
        "src": "ref",
        "s": "ag",
        "e": "ent"
        }
       ]
      }
     ]
    }
   ],
   "note": "laudō and moneō: -bō, -bis, -bit. agō: -am, -ēs, -et."
  },
  {
   "id": "c08-imperative",
   "ch": 8,
   "kind": "verb",
   "title": "laudō, moneō, agō: imperative and infinitive",
   "sub": "Commands and the infinitive of the first three conjugations",
   "blocks": [
    {
     "label": "Imperative",
     "cols": [
      {
       "w": "laudō",
       "entry": "laudō, laudāre, laudāvī, laudātum",
       "gloss": "praise"
      },
      {
       "w": "moneō",
       "entry": "moneō, monēre, monuī, monitum",
       "gloss": "remind, advise, warn"
      },
      {
       "w": "agō",
       "entry": "agō, agere, ēgī, āctum",
       "gloss": "drive, lead, do"
      }
     ],
     "rows": [
      {
       "k": "imps",
       "label": "Sg.",
       "name": "imperative singular",
       "cells": [
        {
        "f": "laudā",
        "src": "ref",
        "s": "laud",
        "e": "ā"
        },
        {
        "f": "monē",
        "src": "ref",
        "s": "mon",
        "e": "ē"
        },
        {
        "f": "age",
        "src": "ref",
        "s": "ag",
        "e": "e"
        }
       ]
      },
      {
       "k": "impp",
       "label": "Pl.",
       "name": "imperative plural",
       "cells": [
        {
        "f": "laudāte",
        "src": "ref",
        "s": "laud",
        "e": "āte"
        },
        {
        "f": "monēte",
        "src": "ref",
        "s": "mon",
        "e": "ēte"
        },
        {
        "f": "agite",
        "src": "ref",
        "s": "ag",
        "e": "ite"
        }
       ]
      }
     ]
    },
    {
     "label": "Infinitive",
     "cols": [
      {
       "w": "laudō",
       "entry": "laudō, laudāre, laudāvī, laudātum",
       "gloss": "praise"
      },
      {
       "w": "moneō",
       "entry": "moneō, monēre, monuī, monitum",
       "gloss": "remind, advise, warn"
      },
      {
       "w": "agō",
       "entry": "agō, agere, ēgī, āctum",
       "gloss": "drive, lead, do"
      }
     ],
     "rows": [
      {
       "k": "inf",
       "label": "Inf.",
       "name": "present active infinitive",
       "cells": [
        {
        "f": "laudāre",
        "src": "ref",
        "s": "laud",
        "e": "āre"
        },
        {
        "f": "monēre",
        "src": "ref",
        "s": "mon",
        "e": "ēre"
        },
        {
        "f": "agere",
        "src": "ref",
        "s": "ag",
        "e": "ere"
        }
       ]
      }
     ]
    }
   ],
   "note": "The singular imperative is the infinitive without -re: laudā, monē, age. Four third conjugation verbs drop the e: dīc, dūc, fac, fer."
  },
  {
   "id": "c09-hic",
   "ch": 9,
   "kind": "pronoun",
   "title": "hic, haec, hoc",
   "sub": "The demonstrative this: an adjective (hic locus, this place) or a pronoun (he, she, it)",
   "blocks": [
    {
     "label": "Singular",
     "cols": [
      {
       "w": "M.",
       "entry": "hic",
       "gloss": "this"
      },
      {
       "w": "F.",
       "entry": "haec",
       "gloss": "this"
      },
      {
       "w": "N.",
       "entry": "hoc",
       "gloss": "this"
      }
     ],
     "rows": [
      {
       "k": "noms",
       "label": "Nom.",
       "name": "nominative singular",
       "cells": [
        {
        "f": "hic",
        "src": "ref",
        "s": "",
        "e": "hic"
        },
        {
        "f": "haec",
        "src": "ref",
        "s": "",
        "e": "haec"
        },
        {
        "f": "hoc",
        "src": "ref",
        "s": "",
        "e": "hoc"
        }
       ]
      },
      {
       "k": "gens",
       "label": "Gen.",
       "name": "genitive singular",
       "cells": [
        {
        "f": "huius",
        "src": "ref",
        "s": "",
        "e": "huius"
        },
        {
        "f": "huius",
        "src": "ref",
        "s": "",
        "e": "huius"
        },
        {
        "f": "huius",
        "src": "ref",
        "s": "",
        "e": "huius"
        }
       ]
      },
      {
       "k": "dats",
       "label": "Dat.",
       "name": "dative singular",
       "cells": [
        {
        "f": "huic",
        "src": "ref",
        "s": "",
        "e": "huic"
        },
        {
        "f": "huic",
        "src": "ref",
        "s": "",
        "e": "huic"
        },
        {
        "f": "huic",
        "src": "ref",
        "s": "",
        "e": "huic"
        }
       ]
      },
      {
       "k": "accs",
       "label": "Acc.",
       "name": "accusative singular",
       "cells": [
        {
        "f": "hunc",
        "src": "ref",
        "s": "",
        "e": "hunc"
        },
        {
        "f": "hanc",
        "src": "ref",
        "s": "",
        "e": "hanc"
        },
        {
        "f": "hoc",
        "src": "ref",
        "s": "",
        "e": "hoc"
        }
       ]
      },
      {
       "k": "abls",
       "label": "Abl.",
       "name": "ablative singular",
       "cells": [
        {
        "f": "hōc",
        "src": "ref",
        "s": "",
        "e": "hōc"
        },
        {
        "f": "hāc",
        "src": "ref",
        "s": "",
        "e": "hāc"
        },
        {
        "f": "hōc",
        "src": "ref",
        "s": "",
        "e": "hōc"
        }
       ]
      }
     ]
    },
    {
     "label": "Plural",
     "cols": [
      {
       "w": "M.",
       "entry": "hic",
       "gloss": "this"
      },
      {
       "w": "F.",
       "entry": "haec",
       "gloss": "this"
      },
      {
       "w": "N.",
       "entry": "hoc",
       "gloss": "this"
      }
     ],
     "rows": [
      {
       "k": "nomp",
       "label": "Nom.",
       "name": "nominative plural",
       "cells": [
        {
        "f": "hī",
        "src": "ref",
        "s": "",
        "e": "hī"
        },
        {
        "f": "hae",
        "src": "ref",
        "s": "",
        "e": "hae"
        },
        {
        "f": "haec",
        "src": "ref",
        "s": "",
        "e": "haec"
        }
       ]
      },
      {
       "k": "genp",
       "label": "Gen.",
       "name": "genitive plural",
       "cells": [
        {
        "f": "hōrum",
        "src": "ref",
        "s": "",
        "e": "hōrum"
        },
        {
        "f": "hārum",
        "src": "ref",
        "s": "",
        "e": "hārum"
        },
        {
        "f": "hōrum",
        "src": "ref",
        "s": "",
        "e": "hōrum"
        }
       ]
      },
      {
       "k": "datp",
       "label": "Dat.",
       "name": "dative plural",
       "cells": [
        {
        "f": "hīs",
        "src": "ref",
        "s": "",
        "e": "hīs"
        },
        {
        "f": "hīs",
        "src": "ref",
        "s": "",
        "e": "hīs"
        },
        {
        "f": "hīs",
        "src": "ref",
        "s": "",
        "e": "hīs"
        }
       ]
      },
      {
       "k": "accp",
       "label": "Acc.",
       "name": "accusative plural",
       "cells": [
        {
        "f": "hōs",
        "src": "ref",
        "s": "",
        "e": "hōs"
        },
        {
        "f": "hās",
        "src": "ref",
        "s": "",
        "e": "hās"
        },
        {
        "f": "haec",
        "src": "ref",
        "s": "",
        "e": "haec"
        }
       ]
      },
      {
       "k": "ablp",
       "label": "Abl.",
       "name": "ablative plural",
       "cells": [
        {
        "f": "hīs",
        "src": "ref",
        "s": "",
        "e": "hīs"
        },
        {
        "f": "hīs",
        "src": "ref",
        "s": "",
        "e": "hīs"
        },
        {
        "f": "hīs",
        "src": "ref",
        "s": "",
        "e": "hīs"
        }
       ]
      }
     ]
    }
   ],
   "note": "huius and huic serve all three genders. Mind the long marks: hōc and hāc are ablatives; hoc is the neuter nominative and accusative."
  },
  {
   "id": "c09-ille",
   "ch": 9,
   "kind": "pronoun",
   "title": "ille, illa, illud",
   "sub": "The demonstrative that: an adjective (ille locus, that place) or a pronoun (he, she, it)",
   "blocks": [
    {
     "label": "Singular",
     "cols": [
      {
       "w": "M.",
       "entry": "ille",
       "gloss": "that"
      },
      {
       "w": "F.",
       "entry": "illa",
       "gloss": "that"
      },
      {
       "w": "N.",
       "entry": "illud",
       "gloss": "that"
      }
     ],
     "rows": [
      {
       "k": "noms",
       "label": "Nom.",
       "name": "nominative singular",
       "cells": [
        {
        "f": "ille",
        "src": "ref",
        "s": "ill",
        "e": "e"
        },
        {
        "f": "illa",
        "src": "ref",
        "s": "ill",
        "e": "a"
        },
        {
        "f": "illud",
        "src": "ref",
        "s": "ill",
        "e": "ud"
        }
       ]
      },
      {
       "k": "gens",
       "label": "Gen.",
       "name": "genitive singular",
       "cells": [
        {
        "f": "illīus",
        "src": "ref",
        "s": "ill",
        "e": "īus"
        },
        {
        "f": "illīus",
        "src": "ref",
        "s": "ill",
        "e": "īus"
        },
        {
        "f": "illīus",
        "src": "ref",
        "s": "ill",
        "e": "īus"
        }
       ]
      },
      {
       "k": "dats",
       "label": "Dat.",
       "name": "dative singular",
       "cells": [
        {
        "f": "illī",
        "src": "ref",
        "s": "ill",
        "e": "ī"
        },
        {
        "f": "illī",
        "src": "ref",
        "s": "ill",
        "e": "ī"
        },
        {
        "f": "illī",
        "src": "ref",
        "s": "ill",
        "e": "ī"
        }
       ]
      },
      {
       "k": "accs",
       "label": "Acc.",
       "name": "accusative singular",
       "cells": [
        {
        "f": "illum",
        "src": "ref",
        "s": "ill",
        "e": "um"
        },
        {
        "f": "illam",
        "src": "ref",
        "s": "ill",
        "e": "am"
        },
        {
        "f": "illud",
        "src": "ref",
        "s": "ill",
        "e": "ud"
        }
       ]
      },
      {
       "k": "abls",
       "label": "Abl.",
       "name": "ablative singular",
       "cells": [
        {
        "f": "illō",
        "src": "ref",
        "s": "ill",
        "e": "ō"
        },
        {
        "f": "illā",
        "src": "ref",
        "s": "ill",
        "e": "ā"
        },
        {
        "f": "illō",
        "src": "ref",
        "s": "ill",
        "e": "ō"
        }
       ]
      }
     ]
    },
    {
     "label": "Plural",
     "cols": [
      {
       "w": "M.",
       "entry": "ille",
       "gloss": "that"
      },
      {
       "w": "F.",
       "entry": "illa",
       "gloss": "that"
      },
      {
       "w": "N.",
       "entry": "illud",
       "gloss": "that"
      }
     ],
     "rows": [
      {
       "k": "nomp",
       "label": "Nom.",
       "name": "nominative plural",
       "cells": [
        {
        "f": "illī",
        "src": "ref",
        "s": "ill",
        "e": "ī"
        },
        {
        "f": "illae",
        "src": "ref",
        "s": "ill",
        "e": "ae"
        },
        {
        "f": "illa",
        "src": "ref",
        "s": "ill",
        "e": "a"
        }
       ]
      },
      {
       "k": "genp",
       "label": "Gen.",
       "name": "genitive plural",
       "cells": [
        {
        "f": "illōrum",
        "src": "ref",
        "s": "ill",
        "e": "ōrum"
        },
        {
        "f": "illārum",
        "src": "ref",
        "s": "ill",
        "e": "ārum"
        },
        {
        "f": "illōrum",
        "src": "ref",
        "s": "ill",
        "e": "ōrum"
        }
       ]
      },
      {
       "k": "datp",
       "label": "Dat.",
       "name": "dative plural",
       "cells": [
        {
        "f": "illīs",
        "src": "ref",
        "s": "ill",
        "e": "īs"
        },
        {
        "f": "illīs",
        "src": "ref",
        "s": "ill",
        "e": "īs"
        },
        {
        "f": "illīs",
        "src": "ref",
        "s": "ill",
        "e": "īs"
        }
       ]
      },
      {
       "k": "accp",
       "label": "Acc.",
       "name": "accusative plural",
       "cells": [
        {
        "f": "illōs",
        "src": "ref",
        "s": "ill",
        "e": "ōs"
        },
        {
        "f": "illās",
        "src": "ref",
        "s": "ill",
        "e": "ās"
        },
        {
        "f": "illa",
        "src": "ref",
        "s": "ill",
        "e": "a"
        }
       ]
      },
      {
       "k": "ablp",
       "label": "Abl.",
       "name": "ablative plural",
       "cells": [
        {
        "f": "illīs",
        "src": "ref",
        "s": "ill",
        "e": "īs"
        },
        {
        "f": "illīs",
        "src": "ref",
        "s": "ill",
        "e": "īs"
        },
        {
        "f": "illīs",
        "src": "ref",
        "s": "ill",
        "e": "īs"
        }
       ]
      }
     ]
    }
   ],
   "note": "Like magnus, except the masculine ille, the neuter illud (nominative and accusative), and the genitive illīus and dative illī in all three genders."
  },
  {
   "id": "c09-iste",
   "ch": 9,
   "kind": "pronoun",
   "title": "iste, ista, istud",
   "sub": "That of yours: declined exactly like ille",
   "blocks": [
    {
     "label": "Singular",
     "cols": [
      {
       "w": "M.",
       "entry": "iste",
       "gloss": "that (of yours)"
      },
      {
       "w": "F.",
       "entry": "ista",
       "gloss": "that (of yours)"
      },
      {
       "w": "N.",
       "entry": "istud",
       "gloss": "that (of yours)"
      }
     ],
     "rows": [
      {
       "k": "noms",
       "label": "Nom.",
       "name": "nominative singular",
       "cells": [
        {
        "f": "iste",
        "src": "pattern",
        "s": "ist",
        "e": "e"
        },
        {
        "f": "ista",
        "src": "pattern",
        "s": "ist",
        "e": "a"
        },
        {
        "f": "istud",
        "src": "pattern",
        "s": "ist",
        "e": "ud"
        }
       ]
      },
      {
       "k": "gens",
       "label": "Gen.",
       "name": "genitive singular",
       "cells": [
        {
        "f": "istīus",
        "src": "pattern",
        "s": "ist",
        "e": "īus"
        },
        {
        "f": "istīus",
        "src": "pattern",
        "s": "ist",
        "e": "īus"
        },
        {
        "f": "istīus",
        "src": "pattern",
        "s": "ist",
        "e": "īus"
        }
       ]
      },
      {
       "k": "dats",
       "label": "Dat.",
       "name": "dative singular",
       "cells": [
        {
        "f": "istī",
        "src": "pattern",
        "s": "ist",
        "e": "ī"
        },
        {
        "f": "istī",
        "src": "pattern",
        "s": "ist",
        "e": "ī"
        },
        {
        "f": "istī",
        "src": "pattern",
        "s": "ist",
        "e": "ī"
        }
       ]
      },
      {
       "k": "accs",
       "label": "Acc.",
       "name": "accusative singular",
       "cells": [
        {
        "f": "istum",
        "src": "pattern",
        "s": "ist",
        "e": "um"
        },
        {
        "f": "istam",
        "src": "pattern",
        "s": "ist",
        "e": "am"
        },
        {
        "f": "istud",
        "src": "pattern",
        "s": "ist",
        "e": "ud"
        }
       ]
      },
      {
       "k": "abls",
       "label": "Abl.",
       "name": "ablative singular",
       "cells": [
        {
        "f": "istō",
        "src": "pattern",
        "s": "ist",
        "e": "ō"
        },
        {
        "f": "istā",
        "src": "pattern",
        "s": "ist",
        "e": "ā"
        },
        {
        "f": "istō",
        "src": "pattern",
        "s": "ist",
        "e": "ō"
        }
       ]
      }
     ]
    },
    {
     "label": "Plural",
     "cols": [
      {
       "w": "M.",
       "entry": "iste",
       "gloss": "that (of yours)"
      },
      {
       "w": "F.",
       "entry": "ista",
       "gloss": "that (of yours)"
      },
      {
       "w": "N.",
       "entry": "istud",
       "gloss": "that (of yours)"
      }
     ],
     "rows": [
      {
       "k": "nomp",
       "label": "Nom.",
       "name": "nominative plural",
       "cells": [
        {
        "f": "istī",
        "src": "pattern",
        "s": "ist",
        "e": "ī"
        },
        {
        "f": "istae",
        "src": "pattern",
        "s": "ist",
        "e": "ae"
        },
        {
        "f": "ista",
        "src": "pattern",
        "s": "ist",
        "e": "a"
        }
       ]
      },
      {
       "k": "genp",
       "label": "Gen.",
       "name": "genitive plural",
       "cells": [
        {
        "f": "istōrum",
        "src": "pattern",
        "s": "ist",
        "e": "ōrum"
        },
        {
        "f": "istārum",
        "src": "pattern",
        "s": "ist",
        "e": "ārum"
        },
        {
        "f": "istōrum",
        "src": "pattern",
        "s": "ist",
        "e": "ōrum"
        }
       ]
      },
      {
       "k": "datp",
       "label": "Dat.",
       "name": "dative plural",
       "cells": [
        {
        "f": "istīs",
        "src": "pattern",
        "s": "ist",
        "e": "īs"
        },
        {
        "f": "istīs",
        "src": "pattern",
        "s": "ist",
        "e": "īs"
        },
        {
        "f": "istīs",
        "src": "pattern",
        "s": "ist",
        "e": "īs"
        }
       ]
      },
      {
       "k": "accp",
       "label": "Acc.",
       "name": "accusative plural",
       "cells": [
        {
        "f": "istōs",
        "src": "pattern",
        "s": "ist",
        "e": "ōs"
        },
        {
        "f": "istās",
        "src": "pattern",
        "s": "ist",
        "e": "ās"
        },
        {
        "f": "ista",
        "src": "pattern",
        "s": "ist",
        "e": "a"
        }
       ]
      },
      {
       "k": "ablp",
       "label": "Abl.",
       "name": "ablative plural",
       "cells": [
        {
        "f": "istīs",
        "src": "pattern",
        "s": "ist",
        "e": "īs"
        },
        {
        "f": "istīs",
        "src": "pattern",
        "s": "ist",
        "e": "īs"
        },
        {
        "f": "istīs",
        "src": "pattern",
        "s": "ist",
        "e": "īs"
        }
       ]
      }
     ]
    }
   ],
   "note": "iste goes like ille: ista, istud, istīus, istī. It points to something near the person spoken to, and can sound scornful: iste homō, that fellow."
  },
  {
   "id": "c09-solus",
   "ch": 9,
   "kind": "noun",
   "title": "sōlus, sōla, sōlum",
   "sub": "The -īus adjectives: genitive -īus and dative -ī in every gender",
   "blocks": [
    {
     "label": "Singular",
     "cols": [
      {
       "w": "M.",
       "entry": "sōlus",
       "gloss": "alone, only"
      },
      {
       "w": "F.",
       "entry": "sōla",
       "gloss": "alone, only"
      },
      {
       "w": "N.",
       "entry": "sōlum",
       "gloss": "alone, only"
      }
     ],
     "rows": [
      {
       "k": "noms",
       "label": "Nom.",
       "name": "nominative singular",
       "cells": [
        {
        "f": "sōlus",
        "src": "ref",
        "s": "sōl",
        "e": "us"
        },
        {
        "f": "sōla",
        "src": "ref",
        "s": "sōl",
        "e": "a"
        },
        {
        "f": "sōlum",
        "src": "ref",
        "s": "sōl",
        "e": "um"
        }
       ]
      },
      {
       "k": "gens",
       "label": "Gen.",
       "name": "genitive singular",
       "cells": [
        {
        "f": "sōlīus",
        "src": "ref",
        "s": "sōl",
        "e": "īus"
        },
        {
        "f": "sōlīus",
        "src": "ref",
        "s": "sōl",
        "e": "īus"
        },
        {
        "f": "sōlīus",
        "src": "ref",
        "s": "sōl",
        "e": "īus"
        }
       ]
      },
      {
       "k": "dats",
       "label": "Dat.",
       "name": "dative singular",
       "cells": [
        {
        "f": "sōlī",
        "src": "ref",
        "s": "sōl",
        "e": "ī"
        },
        {
        "f": "sōlī",
        "src": "ref",
        "s": "sōl",
        "e": "ī"
        },
        {
        "f": "sōlī",
        "src": "ref",
        "s": "sōl",
        "e": "ī"
        }
       ]
      },
      {
       "k": "accs",
       "label": "Acc.",
       "name": "accusative singular",
       "cells": [
        {
        "f": "sōlum",
        "src": "ref",
        "s": "sōl",
        "e": "um"
        },
        {
        "f": "sōlam",
        "src": "ref",
        "s": "sōl",
        "e": "am"
        },
        {
        "f": "sōlum",
        "src": "ref",
        "s": "sōl",
        "e": "um"
        }
       ]
      },
      {
       "k": "abls",
       "label": "Abl.",
       "name": "ablative singular",
       "cells": [
        {
        "f": "sōlō",
        "src": "ref",
        "s": "sōl",
        "e": "ō"
        },
        {
        "f": "sōlā",
        "src": "ref",
        "s": "sōl",
        "e": "ā"
        },
        {
        "f": "sōlō",
        "src": "ref",
        "s": "sōl",
        "e": "ō"
        }
       ]
      }
     ]
    },
    {
     "label": "Plural",
     "cols": [
      {
       "w": "M.",
       "entry": "sōlus",
       "gloss": "alone, only"
      },
      {
       "w": "F.",
       "entry": "sōla",
       "gloss": "alone, only"
      },
      {
       "w": "N.",
       "entry": "sōlum",
       "gloss": "alone, only"
      }
     ],
     "rows": [
      {
       "k": "nomp",
       "label": "Nom.",
       "name": "nominative plural",
       "cells": [
        {
        "f": "sōlī",
        "src": "ref",
        "s": "sōl",
        "e": "ī"
        },
        {
        "f": "sōlae",
        "src": "ref",
        "s": "sōl",
        "e": "ae"
        },
        {
        "f": "sōla",
        "src": "ref",
        "s": "sōl",
        "e": "a"
        }
       ]
      },
      {
       "k": "genp",
       "label": "Gen.",
       "name": "genitive plural",
       "cells": [
        {
        "f": "sōlōrum",
        "src": "ref",
        "s": "sōl",
        "e": "ōrum"
        },
        {
        "f": "sōlārum",
        "src": "ref",
        "s": "sōl",
        "e": "ārum"
        },
        {
        "f": "sōlōrum",
        "src": "ref",
        "s": "sōl",
        "e": "ōrum"
        }
       ]
      },
      {
       "k": "datp",
       "label": "Dat.",
       "name": "dative plural",
       "cells": [
        {
        "f": "sōlīs",
        "src": "ref",
        "s": "sōl",
        "e": "īs"
        },
        {
        "f": "sōlīs",
        "src": "ref",
        "s": "sōl",
        "e": "īs"
        },
        {
        "f": "sōlīs",
        "src": "ref",
        "s": "sōl",
        "e": "īs"
        }
       ]
      },
      {
       "k": "accp",
       "label": "Acc.",
       "name": "accusative plural",
       "cells": [
        {
        "f": "sōlōs",
        "src": "ref",
        "s": "sōl",
        "e": "ōs"
        },
        {
        "f": "sōlās",
        "src": "ref",
        "s": "sōl",
        "e": "ās"
        },
        {
        "f": "sōla",
        "src": "ref",
        "s": "sōl",
        "e": "a"
        }
       ]
      },
      {
       "k": "ablp",
       "label": "Abl.",
       "name": "ablative plural",
       "cells": [
        {
        "f": "sōlīs",
        "src": "ref",
        "s": "sōl",
        "e": "īs"
        },
        {
        "f": "sōlīs",
        "src": "ref",
        "s": "sōl",
        "e": "īs"
        },
        {
        "f": "sōlīs",
        "src": "ref",
        "s": "sōl",
        "e": "īs"
        }
       ]
      }
     ]
    }
   ],
   "vocOn": false,
   "note": "UNUS NAUTA: ūnus, nūllus, ūllus, sōlus, neuter, alius, uter, tōtus, alter. Apart from -īus and -ī, they go like magnus (alius has aliud)."
  },
  {
   "id": "c10-present",
   "ch": 10,
   "kind": "verb",
   "title": "agō, audiō, capiō: the present",
   "sub": "The fourth conjugation and the -iō verbs of the third, beside agō",
   "blocks": [
    {
     "label": "Present active",
     "cols": [
      {
       "w": "agō",
       "entry": "agō, agere, ēgī, āctum",
       "gloss": "drive, lead, do"
      },
      {
       "w": "audiō",
       "entry": "audiō, audīre, audīvī, audītum",
       "gloss": "hear"
      },
      {
       "w": "capiō",
       "entry": "capiō, capere, cēpī, captum",
       "gloss": "take"
      }
     ],
     "rows": [
      {
       "k": "1s",
       "label": "1st sg.",
       "name": "first person singular",
       "cells": [
        {
        "f": "agō",
        "src": "ref",
        "s": "ag",
        "e": "ō"
        },
        {
        "f": "audiō",
        "src": "ref",
        "s": "aud",
        "e": "iō"
        },
        {
        "f": "capiō",
        "src": "ref",
        "s": "cap",
        "e": "iō"
        }
       ]
      },
      {
       "k": "2s",
       "label": "2nd sg.",
       "name": "second person singular",
       "cells": [
        {
        "f": "agis",
        "src": "ref",
        "s": "ag",
        "e": "is"
        },
        {
        "f": "audīs",
        "src": "ref",
        "s": "aud",
        "e": "īs"
        },
        {
        "f": "capis",
        "src": "ref",
        "s": "cap",
        "e": "is"
        }
       ]
      },
      {
       "k": "3s",
       "label": "3rd sg.",
       "name": "third person singular",
       "cells": [
        {
        "f": "agit",
        "src": "ref",
        "s": "ag",
        "e": "it"
        },
        {
        "f": "audit",
        "src": "ref",
        "s": "aud",
        "e": "it"
        },
        {
        "f": "capit",
        "src": "ref",
        "s": "cap",
        "e": "it"
        }
       ]
      },
      {
       "k": "1p",
       "label": "1st pl.",
       "name": "first person plural",
       "cells": [
        {
        "f": "agimus",
        "src": "ref",
        "s": "ag",
        "e": "imus"
        },
        {
        "f": "audīmus",
        "src": "ref",
        "s": "aud",
        "e": "īmus"
        },
        {
        "f": "capimus",
        "src": "ref",
        "s": "cap",
        "e": "imus"
        }
       ]
      },
      {
       "k": "2p",
       "label": "2nd pl.",
       "name": "second person plural",
       "cells": [
        {
        "f": "agitis",
        "src": "ref",
        "s": "ag",
        "e": "itis"
        },
        {
        "f": "audītis",
        "src": "ref",
        "s": "aud",
        "e": "ītis"
        },
        {
        "f": "capitis",
        "src": "ref",
        "s": "cap",
        "e": "itis"
        }
       ]
      },
      {
       "k": "3p",
       "label": "3rd pl.",
       "name": "third person plural",
       "cells": [
        {
        "f": "agunt",
        "src": "ref",
        "s": "ag",
        "e": "unt"
        },
        {
        "f": "audiunt",
        "src": "ref",
        "s": "aud",
        "e": "iunt"
        },
        {
        "f": "capiunt",
        "src": "ref",
        "s": "cap",
        "e": "iunt"
        }
       ]
      }
     ]
    }
   ],
   "note": "audiō keeps a long ī: audīs, audīmus, audītis. capiō is third conjugation, with a short i: capis, capimus, capitis. Both keep the i in -iō and -iunt."
  },
  {
   "id": "c10-imperfect",
   "ch": 10,
   "kind": "verb",
   "title": "agō, audiō, capiō: the imperfect",
   "sub": "audiō and capiō put -iē- before the -bam endings",
   "blocks": [
    {
     "label": "Imperfect active",
     "cols": [
      {
       "w": "agō",
       "entry": "agō, agere, ēgī, āctum",
       "gloss": "drive, lead, do"
      },
      {
       "w": "audiō",
       "entry": "audiō, audīre, audīvī, audītum",
       "gloss": "hear"
      },
      {
       "w": "capiō",
       "entry": "capiō, capere, cēpī, captum",
       "gloss": "take"
      }
     ],
     "rows": [
      {
       "k": "1s",
       "label": "1st sg.",
       "name": "first person singular",
       "cells": [
        {
        "f": "agēbam",
        "src": "ref",
        "s": "ag",
        "e": "ēbam"
        },
        {
        "f": "audiēbam",
        "src": "ref",
        "s": "aud",
        "e": "iēbam"
        },
        {
        "f": "capiēbam",
        "src": "ref",
        "s": "cap",
        "e": "iēbam"
        }
       ]
      },
      {
       "k": "2s",
       "label": "2nd sg.",
       "name": "second person singular",
       "cells": [
        {
        "f": "agēbās",
        "src": "ref",
        "s": "ag",
        "e": "ēbās"
        },
        {
        "f": "audiēbās",
        "src": "ref",
        "s": "aud",
        "e": "iēbās"
        },
        {
        "f": "capiēbās",
        "src": "ref",
        "s": "cap",
        "e": "iēbās"
        }
       ]
      },
      {
       "k": "3s",
       "label": "3rd sg.",
       "name": "third person singular",
       "cells": [
        {
        "f": "agēbat",
        "src": "ref",
        "s": "ag",
        "e": "ēbat"
        },
        {
        "f": "audiēbat",
        "src": "ref",
        "s": "aud",
        "e": "iēbat"
        },
        {
        "f": "capiēbat",
        "src": "ref",
        "s": "cap",
        "e": "iēbat"
        }
       ]
      },
      {
       "k": "1p",
       "label": "1st pl.",
       "name": "first person plural",
       "cells": [
        {
        "f": "agēbāmus",
        "src": "ref",
        "s": "ag",
        "e": "ēbāmus"
        },
        {
        "f": "audiēbāmus",
        "src": "ref",
        "s": "aud",
        "e": "iēbāmus"
        },
        {
        "f": "capiēbāmus",
        "src": "ref",
        "s": "cap",
        "e": "iēbāmus"
        }
       ]
      },
      {
       "k": "2p",
       "label": "2nd pl.",
       "name": "second person plural",
       "cells": [
        {
        "f": "agēbātis",
        "src": "ref",
        "s": "ag",
        "e": "ēbātis"
        },
        {
        "f": "audiēbātis",
        "src": "ref",
        "s": "aud",
        "e": "iēbātis"
        },
        {
        "f": "capiēbātis",
        "src": "ref",
        "s": "cap",
        "e": "iēbātis"
        }
       ]
      },
      {
       "k": "3p",
       "label": "3rd pl.",
       "name": "third person plural",
       "cells": [
        {
        "f": "agēbant",
        "src": "ref",
        "s": "ag",
        "e": "ēbant"
        },
        {
        "f": "audiēbant",
        "src": "ref",
        "s": "aud",
        "e": "iēbant"
        },
        {
        "f": "capiēbant",
        "src": "ref",
        "s": "cap",
        "e": "iēbant"
        }
       ]
      }
     ]
    }
   ],
   "note": "agēbam, but audiēbam and capiēbam: the i stays, then -ēbam, -ēbās, -ēbat."
  },
  {
   "id": "c10-future",
   "ch": 10,
   "kind": "verb",
   "title": "agō, audiō, capiō: the future",
   "sub": "Like agō: -am, -ēs, -et, with no -bi-",
   "blocks": [
    {
     "label": "Future active",
     "cols": [
      {
       "w": "agō",
       "entry": "agō, agere, ēgī, āctum",
       "gloss": "drive, lead, do"
      },
      {
       "w": "audiō",
       "entry": "audiō, audīre, audīvī, audītum",
       "gloss": "hear"
      },
      {
       "w": "capiō",
       "entry": "capiō, capere, cēpī, captum",
       "gloss": "take"
      }
     ],
     "rows": [
      {
       "k": "1s",
       "label": "1st sg.",
       "name": "first person singular",
       "cells": [
        {
        "f": "agam",
        "src": "ref",
        "s": "ag",
        "e": "am"
        },
        {
        "f": "audiam",
        "src": "ref",
        "s": "aud",
        "e": "iam"
        },
        {
        "f": "capiam",
        "src": "ref",
        "s": "cap",
        "e": "iam"
        }
       ]
      },
      {
       "k": "2s",
       "label": "2nd sg.",
       "name": "second person singular",
       "cells": [
        {
        "f": "agēs",
        "src": "ref",
        "s": "ag",
        "e": "ēs"
        },
        {
        "f": "audiēs",
        "src": "ref",
        "s": "aud",
        "e": "iēs"
        },
        {
        "f": "capiēs",
        "src": "ref",
        "s": "cap",
        "e": "iēs"
        }
       ]
      },
      {
       "k": "3s",
       "label": "3rd sg.",
       "name": "third person singular",
       "cells": [
        {
        "f": "aget",
        "src": "ref",
        "s": "ag",
        "e": "et"
        },
        {
        "f": "audiet",
        "src": "ref",
        "s": "aud",
        "e": "iet"
        },
        {
        "f": "capiet",
        "src": "ref",
        "s": "cap",
        "e": "iet"
        }
       ]
      },
      {
       "k": "1p",
       "label": "1st pl.",
       "name": "first person plural",
       "cells": [
        {
        "f": "agēmus",
        "src": "ref",
        "s": "ag",
        "e": "ēmus"
        },
        {
        "f": "audiēmus",
        "src": "ref",
        "s": "aud",
        "e": "iēmus"
        },
        {
        "f": "capiēmus",
        "src": "ref",
        "s": "cap",
        "e": "iēmus"
        }
       ]
      },
      {
       "k": "2p",
       "label": "2nd pl.",
       "name": "second person plural",
       "cells": [
        {
        "f": "agētis",
        "src": "ref",
        "s": "ag",
        "e": "ētis"
        },
        {
        "f": "audiētis",
        "src": "ref",
        "s": "aud",
        "e": "iētis"
        },
        {
        "f": "capiētis",
        "src": "ref",
        "s": "cap",
        "e": "iētis"
        }
       ]
      },
      {
       "k": "3p",
       "label": "3rd pl.",
       "name": "third person plural",
       "cells": [
        {
        "f": "agent",
        "src": "ref",
        "s": "ag",
        "e": "ent"
        },
        {
        "f": "audient",
        "src": "ref",
        "s": "aud",
        "e": "ient"
        },
        {
        "f": "capient",
        "src": "ref",
        "s": "cap",
        "e": "ient"
        }
       ]
      }
     ]
    }
   ],
   "note": "audiam, audiēs, audiet and capiam, capiēs, capiet go like agam, agēs, aget, with the i kept. audiēs is the future; audīs is the present."
  },
  {
   "id": "c10-imperative",
   "ch": 10,
   "kind": "verb",
   "title": "agō, audiō, capiō: imperative and infinitive",
   "sub": "Commands and the infinitive",
   "blocks": [
    {
     "label": "Imperative",
     "cols": [
      {
       "w": "agō",
       "entry": "agō, agere, ēgī, āctum",
       "gloss": "drive, lead, do"
      },
      {
       "w": "audiō",
       "entry": "audiō, audīre, audīvī, audītum",
       "gloss": "hear"
      },
      {
       "w": "capiō",
       "entry": "capiō, capere, cēpī, captum",
       "gloss": "take"
      }
     ],
     "rows": [
      {
       "k": "imps",
       "label": "Sg.",
       "name": "imperative singular",
       "cells": [
        {
        "f": "age",
        "src": "ref",
        "s": "ag",
        "e": "e"
        },
        {
        "f": "audī",
        "src": "ref",
        "s": "aud",
        "e": "ī"
        },
        {
        "f": "cape",
        "src": "ref",
        "s": "cap",
        "e": "e"
        }
       ]
      },
      {
       "k": "impp",
       "label": "Pl.",
       "name": "imperative plural",
       "cells": [
        {
        "f": "agite",
        "src": "ref",
        "s": "ag",
        "e": "ite"
        },
        {
        "f": "audīte",
        "src": "ref",
        "s": "aud",
        "e": "īte"
        },
        {
        "f": "capite",
        "src": "ref",
        "s": "cap",
        "e": "ite"
        }
       ]
      }
     ]
    },
    {
     "label": "Infinitive",
     "cols": [
      {
       "w": "agō",
       "entry": "agō, agere, ēgī, āctum",
       "gloss": "drive, lead, do"
      },
      {
       "w": "audiō",
       "entry": "audiō, audīre, audīvī, audītum",
       "gloss": "hear"
      },
      {
       "w": "capiō",
       "entry": "capiō, capere, cēpī, captum",
       "gloss": "take"
      }
     ],
     "rows": [
      {
       "k": "inf",
       "label": "Inf.",
       "name": "present active infinitive",
       "cells": [
        {
        "f": "agere",
        "src": "ref",
        "s": "ag",
        "e": "ere"
        },
        {
        "f": "audīre",
        "src": "ref",
        "s": "aud",
        "e": "īre"
        },
        {
        "f": "capere",
        "src": "ref",
        "s": "cap",
        "e": "ere"
        }
       ]
      }
     ]
    }
   ],
   "note": "audiō keeps its ī: audī, audīte, audīre. capiō goes like agō here: cape, capite, capere."
  },
  {
   "id": "c11-ego-tu",
   "ch": 11,
   "kind": "pronoun",
   "title": "ego and tū",
   "sub": "The personal pronouns: I, we; you",
   "blocks": [
    {
     "label": "Singular",
     "cols": [
      {
       "w": "ego",
       "entry": "ego, meī",
       "gloss": "I"
      },
      {
       "w": "tū",
       "entry": "tū, tuī",
       "gloss": "you"
      }
     ],
     "rows": [
      {
       "k": "noms",
       "label": "Nom.",
       "name": "nominative singular",
       "cells": [
        {
        "f": "ego",
        "src": "ref",
        "s": "",
        "e": "ego"
        },
        {
        "f": "tū",
        "src": "ref",
        "s": "",
        "e": "tū"
        }
       ]
      },
      {
       "k": "gens",
       "label": "Gen.",
       "name": "genitive singular",
       "cells": [
        {
        "f": "meī",
        "src": "ref",
        "s": "",
        "e": "meī"
        },
        {
        "f": "tuī",
        "src": "ref",
        "s": "",
        "e": "tuī"
        }
       ]
      },
      {
       "k": "dats",
       "label": "Dat.",
       "name": "dative singular",
       "cells": [
        {
        "f": "mihi",
        "src": "ref",
        "s": "",
        "e": "mihi"
        },
        {
        "f": "tibi",
        "src": "ref",
        "s": "",
        "e": "tibi"
        }
       ]
      },
      {
       "k": "accs",
       "label": "Acc.",
       "name": "accusative singular",
       "cells": [
        {
        "f": "mē",
        "src": "ref",
        "s": "",
        "e": "mē"
        },
        {
        "f": "tē",
        "src": "ref",
        "s": "",
        "e": "tē"
        }
       ]
      },
      {
       "k": "abls",
       "label": "Abl.",
       "name": "ablative singular",
       "cells": [
        {
        "f": "mē",
        "src": "ref",
        "s": "",
        "e": "mē"
        },
        {
        "f": "tē",
        "src": "ref",
        "s": "",
        "e": "tē"
        }
       ]
      }
     ]
    },
    {
     "label": "Plural",
     "cols": [
      {
       "w": "nōs",
       "entry": "nōs, nostrum",
       "gloss": "we"
      },
      {
       "w": "vōs",
       "entry": "vōs, vestrum",
       "gloss": "you (pl.)"
      }
     ],
     "rows": [
      {
       "k": "nomp",
       "label": "Nom.",
       "name": "nominative plural",
       "cells": [
        {
        "f": "nōs",
        "src": "ref",
        "s": "",
        "e": "nōs"
        },
        {
        "f": "vōs",
        "src": "ref",
        "s": "",
        "e": "vōs"
        }
       ]
      },
      {
       "k": "genp",
       "label": "Gen.",
       "name": "genitive plural",
       "cells": [
        {
        "f": "nostrum",
        "src": "ref",
        "s": "",
        "e": "nostrum",
        "alts": [
        "nostrī"
        ]
        },
        {
        "f": "vestrum",
        "src": "ref",
        "s": "",
        "e": "vestrum",
        "alts": [
        "vestrī"
        ]
        }
       ]
      },
      {
       "k": "datp",
       "label": "Dat.",
       "name": "dative plural",
       "cells": [
        {
        "f": "nōbīs",
        "src": "ref",
        "s": "",
        "e": "nōbīs"
        },
        {
        "f": "vōbīs",
        "src": "ref",
        "s": "",
        "e": "vōbīs"
        }
       ]
      },
      {
       "k": "accp",
       "label": "Acc.",
       "name": "accusative plural",
       "cells": [
        {
        "f": "nōs",
        "src": "ref",
        "s": "",
        "e": "nōs"
        },
        {
        "f": "vōs",
        "src": "ref",
        "s": "",
        "e": "vōs"
        }
       ]
      },
      {
       "k": "ablp",
       "label": "Abl.",
       "name": "ablative plural",
       "cells": [
        {
        "f": "nōbīs",
        "src": "ref",
        "s": "",
        "e": "nōbīs"
        },
        {
        "f": "vōbīs",
        "src": "ref",
        "s": "",
        "e": "vōbīs"
        }
       ]
      }
     ]
    }
   ],
   "note": "These genitives never mean my or your: for that, use meus, tuus, noster, vester. nostrum, vestrum: of us, of you (ūnus nostrum, one of us)."
  },
  {
   "id": "c11-is-ea-id",
   "ch": 11,
   "kind": "pronoun",
   "title": "is, ea, id",
   "sub": "He, she, it; as an adjective, this or that (ea fēmina, this woman)",
   "blocks": [
    {
     "label": "Singular",
     "cols": [
      {
       "w": "M.",
       "entry": "is",
       "gloss": "he; this, that"
      },
      {
       "w": "F.",
       "entry": "ea",
       "gloss": "she; this, that"
      },
      {
       "w": "N.",
       "entry": "id",
       "gloss": "it; this, that"
      }
     ],
     "rows": [
      {
       "k": "noms",
       "label": "Nom.",
       "name": "nominative singular",
       "cells": [
        {
        "f": "is",
        "src": "ref",
        "s": "",
        "e": "is"
        },
        {
        "f": "ea",
        "src": "ref",
        "s": "",
        "e": "ea"
        },
        {
        "f": "id",
        "src": "ref",
        "s": "",
        "e": "id"
        }
       ]
      },
      {
       "k": "gens",
       "label": "Gen.",
       "name": "genitive singular",
       "cells": [
        {
        "f": "eius",
        "src": "ref",
        "s": "",
        "e": "eius"
        },
        {
        "f": "eius",
        "src": "ref",
        "s": "",
        "e": "eius"
        },
        {
        "f": "eius",
        "src": "ref",
        "s": "",
        "e": "eius"
        }
       ]
      },
      {
       "k": "dats",
       "label": "Dat.",
       "name": "dative singular",
       "cells": [
        {
        "f": "eī",
        "src": "ref",
        "s": "",
        "e": "eī"
        },
        {
        "f": "eī",
        "src": "ref",
        "s": "",
        "e": "eī"
        },
        {
        "f": "eī",
        "src": "ref",
        "s": "",
        "e": "eī"
        }
       ]
      },
      {
       "k": "accs",
       "label": "Acc.",
       "name": "accusative singular",
       "cells": [
        {
        "f": "eum",
        "src": "ref",
        "s": "",
        "e": "eum"
        },
        {
        "f": "eam",
        "src": "ref",
        "s": "",
        "e": "eam"
        },
        {
        "f": "id",
        "src": "ref",
        "s": "",
        "e": "id"
        }
       ]
      },
      {
       "k": "abls",
       "label": "Abl.",
       "name": "ablative singular",
       "cells": [
        {
        "f": "eō",
        "src": "ref",
        "s": "",
        "e": "eō"
        },
        {
        "f": "eā",
        "src": "ref",
        "s": "",
        "e": "eā"
        },
        {
        "f": "eō",
        "src": "ref",
        "s": "",
        "e": "eō"
        }
       ]
      }
     ]
    },
    {
     "label": "Plural",
     "cols": [
      {
       "w": "M.",
       "entry": "is",
       "gloss": "he; this, that"
      },
      {
       "w": "F.",
       "entry": "ea",
       "gloss": "she; this, that"
      },
      {
       "w": "N.",
       "entry": "id",
       "gloss": "it; this, that"
      }
     ],
     "rows": [
      {
       "k": "nomp",
       "label": "Nom.",
       "name": "nominative plural",
       "cells": [
        {
        "f": "eī",
        "src": "ref",
        "s": "",
        "e": "eī",
        "alts": [
        "iī"
        ]
        },
        {
        "f": "eae",
        "src": "ref",
        "s": "",
        "e": "eae"
        },
        {
        "f": "ea",
        "src": "ref",
        "s": "",
        "e": "ea"
        }
       ]
      },
      {
       "k": "genp",
       "label": "Gen.",
       "name": "genitive plural",
       "cells": [
        {
        "f": "eōrum",
        "src": "ref",
        "s": "",
        "e": "eōrum"
        },
        {
        "f": "eārum",
        "src": "ref",
        "s": "",
        "e": "eārum"
        },
        {
        "f": "eōrum",
        "src": "ref",
        "s": "",
        "e": "eōrum"
        }
       ]
      },
      {
       "k": "datp",
       "label": "Dat.",
       "name": "dative plural",
       "cells": [
        {
        "f": "eīs",
        "src": "ref",
        "s": "",
        "e": "eīs"
        },
        {
        "f": "eīs",
        "src": "ref",
        "s": "",
        "e": "eīs"
        },
        {
        "f": "eīs",
        "src": "ref",
        "s": "",
        "e": "eīs"
        }
       ]
      },
      {
       "k": "accp",
       "label": "Acc.",
       "name": "accusative plural",
       "cells": [
        {
        "f": "eōs",
        "src": "ref",
        "s": "",
        "e": "eōs"
        },
        {
        "f": "eās",
        "src": "ref",
        "s": "",
        "e": "eās"
        },
        {
        "f": "ea",
        "src": "ref",
        "s": "",
        "e": "ea"
        }
       ]
      },
      {
       "k": "ablp",
       "label": "Abl.",
       "name": "ablative plural",
       "cells": [
        {
        "f": "eīs",
        "src": "ref",
        "s": "",
        "e": "eīs"
        },
        {
        "f": "eīs",
        "src": "ref",
        "s": "",
        "e": "eīs"
        },
        {
        "f": "eīs",
        "src": "ref",
        "s": "",
        "e": "eīs"
        }
       ]
      }
     ]
    }
   ],
   "note": "eius means his, her, its; eōrum, eārum their. They follow the owner, not the thing owned: eius vīta, his life."
  },
  {
   "id": "c11-idem",
   "ch": 11,
   "kind": "pronoun",
   "title": "īdem, eadem, idem",
   "sub": "The same: is, ea, id with -dem",
   "blocks": [
    {
     "label": "Singular",
     "cols": [
      {
       "w": "M.",
       "entry": "īdem",
       "gloss": "the same"
      },
      {
       "w": "F.",
       "entry": "eadem",
       "gloss": "the same"
      },
      {
       "w": "N.",
       "entry": "idem",
       "gloss": "the same"
      }
     ],
     "rows": [
      {
       "k": "noms",
       "label": "Nom.",
       "name": "nominative singular",
       "cells": [
        {
        "f": "īdem",
        "src": "pattern",
        "s": "",
        "e": "īdem"
        },
        {
        "f": "eadem",
        "src": "pattern",
        "s": "",
        "e": "eadem"
        },
        {
        "f": "idem",
        "src": "pattern",
        "s": "",
        "e": "idem"
        }
       ]
      },
      {
       "k": "gens",
       "label": "Gen.",
       "name": "genitive singular",
       "cells": [
        {
        "f": "eiusdem",
        "src": "pattern",
        "s": "",
        "e": "eiusdem"
        },
        {
        "f": "eiusdem",
        "src": "pattern",
        "s": "",
        "e": "eiusdem"
        },
        {
        "f": "eiusdem",
        "src": "pattern",
        "s": "",
        "e": "eiusdem"
        }
       ]
      },
      {
       "k": "dats",
       "label": "Dat.",
       "name": "dative singular",
       "cells": [
        {
        "f": "eīdem",
        "src": "pattern",
        "s": "",
        "e": "eīdem"
        },
        {
        "f": "eīdem",
        "src": "pattern",
        "s": "",
        "e": "eīdem"
        },
        {
        "f": "eīdem",
        "src": "pattern",
        "s": "",
        "e": "eīdem"
        }
       ]
      },
      {
       "k": "accs",
       "label": "Acc.",
       "name": "accusative singular",
       "cells": [
        {
        "f": "eundem",
        "src": "pattern",
        "s": "",
        "e": "eundem"
        },
        {
        "f": "eandem",
        "src": "pattern",
        "s": "",
        "e": "eandem"
        },
        {
        "f": "idem",
        "src": "pattern",
        "s": "",
        "e": "idem"
        }
       ]
      },
      {
       "k": "abls",
       "label": "Abl.",
       "name": "ablative singular",
       "cells": [
        {
        "f": "eōdem",
        "src": "pattern",
        "s": "",
        "e": "eōdem"
        },
        {
        "f": "eādem",
        "src": "pattern",
        "s": "",
        "e": "eādem"
        },
        {
        "f": "eōdem",
        "src": "pattern",
        "s": "",
        "e": "eōdem"
        }
       ]
      }
     ]
    },
    {
     "label": "Plural",
     "cols": [
      {
       "w": "M.",
       "entry": "īdem",
       "gloss": "the same"
      },
      {
       "w": "F.",
       "entry": "eadem",
       "gloss": "the same"
      },
      {
       "w": "N.",
       "entry": "idem",
       "gloss": "the same"
      }
     ],
     "rows": [
      {
       "k": "nomp",
       "label": "Nom.",
       "name": "nominative plural",
       "cells": [
        {
        "f": "eīdem",
        "src": "pattern",
        "s": "",
        "e": "eīdem",
        "alts": [
        "īdem"
        ]
        },
        {
        "f": "eaedem",
        "src": "pattern",
        "s": "",
        "e": "eaedem"
        },
        {
        "f": "eadem",
        "src": "pattern",
        "s": "",
        "e": "eadem"
        }
       ]
      },
      {
       "k": "genp",
       "label": "Gen.",
       "name": "genitive plural",
       "cells": [
        {
        "f": "eōrundem",
        "src": "pattern",
        "s": "",
        "e": "eōrundem"
        },
        {
        "f": "eārundem",
        "src": "pattern",
        "s": "",
        "e": "eārundem"
        },
        {
        "f": "eōrundem",
        "src": "pattern",
        "s": "",
        "e": "eōrundem"
        }
       ]
      },
      {
       "k": "datp",
       "label": "Dat.",
       "name": "dative plural",
       "cells": [
        {
        "f": "eīsdem",
        "src": "pattern",
        "s": "",
        "e": "eīsdem",
        "alts": [
        "īsdem"
        ]
        },
        {
        "f": "eīsdem",
        "src": "pattern",
        "s": "",
        "e": "eīsdem",
        "alts": [
        "īsdem"
        ]
        },
        {
        "f": "eīsdem",
        "src": "pattern",
        "s": "",
        "e": "eīsdem",
        "alts": [
        "īsdem"
        ]
        }
       ]
      },
      {
       "k": "accp",
       "label": "Acc.",
       "name": "accusative plural",
       "cells": [
        {
        "f": "eōsdem",
        "src": "pattern",
        "s": "",
        "e": "eōsdem"
        },
        {
        "f": "eāsdem",
        "src": "pattern",
        "s": "",
        "e": "eāsdem"
        },
        {
        "f": "eadem",
        "src": "pattern",
        "s": "",
        "e": "eadem"
        }
       ]
      },
      {
       "k": "ablp",
       "label": "Abl.",
       "name": "ablative plural",
       "cells": [
        {
        "f": "eīsdem",
        "src": "pattern",
        "s": "",
        "e": "eīsdem",
        "alts": [
        "īsdem"
        ]
        },
        {
        "f": "eīsdem",
        "src": "pattern",
        "s": "",
        "e": "eīsdem",
        "alts": [
        "īsdem"
        ]
        },
        {
        "f": "eīsdem",
        "src": "pattern",
        "s": "",
        "e": "eīsdem",
        "alts": [
        "īsdem"
        ]
        }
       ]
      }
     ]
    }
   ],
   "note": "Before -dem, m becomes n: eundem, eandem, eōrundem, eārundem. Mind the long marks: īdem is masculine, idem neuter."
  }
 ]
};
