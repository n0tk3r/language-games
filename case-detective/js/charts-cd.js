/*!
 * Case Detective: its own copy of seven charts of the game Row the Endings (window.CD_ROW_CHARTS).
 *
 * DATA ONLY: it sets window.CD_ROW_CHARTS and has no other effect. The game loads it with the "Every noun" and
 * "Every verb" scripts and draws these charts in the Notebook, each in its chapter's Notebook and in the later
 * chapters' of the same course, beside the noun charts of the units.
 *
 * charts: the charts exactly as Row the Endings has them (do not edit them by hand: a test holds every cell of
 *   this copy against Row the Endings' own file). { id, ch, kind: "verb" | "noun", title, sub, note, vocOn?,
 *   blocks: [ { label, cols: [ { w, entry, gloss } ], rows: [ { k, label, name, voc?, cells: [ { f, s, e, src,
 *   given?, alts? } ] } ] } ] }. A cell's form f is s + e; the game prints e in bold. A row with voc: true is the
 *   vocative, shown only where the chart's vocOn is true (the book brings it in with chapters 2 and 3).
 * titles, notes: the game's own words for each chart, the same text as the chart's title and note with Latin in
 *   <i> and endings in <b> (inline tags <b>, <i>, <u> only). The note of c01-present says "Each present ending"
 *   where Row the Endings, whose endings are tiles, says "Present ending tiles are".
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
  "c05-liber-pulcher"
 ],
 "titles": {
  "c01-present": "<i>laudō</i> and <i>moneō</i>: the present",
  "c04-donum-consilium": "<i>dōnum</i> and <i>cōnsilium</i>",
  "c04-magnus": "<i>magnus, magna, magnum</i>",
  "c04-sum": "<i>sum</i>: the present",
  "c05-imperfect": "<i>laudō</i> and <i>moneō</i>: the imperfect",
  "c05-future": "<i>laudō</i> and <i>moneō</i>: the future",
  "c05-liber-pulcher": "<i>līber</i> and <i>pulcher</i>"
 },
 "notes": {
  "c01-present": "Each present ending is the stem vowel plus a personal ending: <i>laud</i> + <b>ās</b>, <i>mon</i> + <b>ēs</b>. In <i>laudō</i> the <i>ā</i> drops out. Endings: <b>-ō, -s, -t, -mus, -tis, -nt</b>.",
  "c04-donum-consilium": "Neuters: the nominative and the accusative are always alike, and in the plural both end in <b>-a</b>.",
  "c04-magnus": "The masculine and neuter go like <i>amīcus</i> and <i>dōnum</i>, the feminine like <i>porta</i>.",
  "c04-sum": "<i>sum</i> is irregular: learn its six forms as words. It takes a nominative after it: <i>puella est bona</i>.",
  "c05-imperfect": "Imperfect endings: <b>-bam, -bās, -bat, -bāmus, -bātis, -bant</b>. <i>laudābam</i>: I was praising, I used to praise.",
  "c05-future": "Future endings: <b>-bō, -bis, -bit, -bimus, -bitis, -bunt</b>. <b>-bi-</b> is the future, <b>-bā-</b> the imperfect.",
  "c05-liber-pulcher": "The feminine shows the base: <i>lībera</i> keeps the <i>e</i> (<i>līberī</i>), <i>pulchra</i> drops it (<i>pulchrī</i>). The rest goes like <i>magnus</i>."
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
   "sub": "The present of sum, esse, be",
   "blocks": [
    {
     "label": "Indicative",
     "cols": [
      {
       "w": "present",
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
    }
   ],
   "note": "sum is irregular: learn its six forms as words. It takes a nominative after it: puella est bona."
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
   "id": "c05-liber-pulcher",
   "ch": 5,
   "kind": "noun",
   "title": "līber and pulcher",
   "sub": "Adjectives in -er, masculine",
   "blocks": [
    {
     "label": "Singular",
     "cols": [
      {
       "w": "līber",
       "entry": "līber, lībera, līberum",
       "gloss": "free"
      },
      {
       "w": "pulcher",
       "entry": "pulcher, pulchra, pulchrum",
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
        "f": "līber",
        "src": "pattern",
        "s": "līber",
        "e": ""
        },
        {
        "f": "pulcher",
        "src": "pattern",
        "s": "pulcher",
        "e": "",
        "given": true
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
        "f": "līberō",
        "src": "pattern",
        "s": "līber",
        "e": "ō"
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
        "f": "līberum",
        "src": "pattern",
        "s": "līber",
        "e": "um"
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
        "f": "līberō",
        "src": "pattern",
        "s": "līber",
        "e": "ō"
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
        "f": "līber",
        "src": "pattern",
        "s": "līber",
        "e": ""
        },
        {
        "f": "pulcher",
        "src": "pattern",
        "s": "pulcher",
        "e": "",
        "given": true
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
       "w": "līber",
       "entry": "līber, lībera, līberum",
       "gloss": "free"
      },
      {
       "w": "pulcher",
       "entry": "pulcher, pulchra, pulchrum",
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
        "f": "līberī",
        "src": "pattern",
        "s": "līber",
        "e": "ī"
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
        "f": "līberīs",
        "src": "pattern",
        "s": "līber",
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
        "f": "līberōs",
        "src": "pattern",
        "s": "līber",
        "e": "ōs"
        },
        {
        "f": "pulchrōs",
        "src": "pattern",
        "s": "pulchr",
        "e": "ōs"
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
        "f": "līberī",
        "src": "pattern",
        "s": "līber",
        "e": "ī"
        },
        {
        "f": "pulchrī",
        "src": "pattern",
        "s": "pulchr",
        "e": "ī"
        }
       ],
       "voc": true
      }
     ]
    }
   ],
   "vocOn": false,
   "note": "The feminine shows the base: lībera keeps the e (līberī), pulchra drops it (pulchrī). The rest goes like magnus."
  }
 ]
};
