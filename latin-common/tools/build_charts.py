#!/usr/bin/env python3
"""Builds latin-common/js/charts.js, the charts of Row the Endings, and checks every form.

Forms are not typed here: they are read from the tables of section 7 ("Paradigm charts in Wheelock's
layout") of the project's hillsdale-latin-curriculum.md, which were checked cell by cell against the
official Wheelock GrammarQuick card, the University of Victoria 7th-edition pages and Wiktionary.
Two charts have cells that section does not print as a word: nauta (declined like porta, the
porta endings on the base naut-) and the interrogative quis, quid (singular from the section's own
line on it, plural = the relative quī, quae, quod, as that line says). Those cells are marked "pattern"
and get an independent Latin review. amīcus and frūctus are in section 7 and in Wheelock's own chapter 3
and 20 tables, but the curriculum's paradigm source notes (05b) list them as "pattern only": the sources
checked there (GrammarQuick card, UVic pages, Wiktionary) were not seen printing those exact words. So
they carry "pattern" until someone checks them against the book; two Latin reviews checked every cell.
The fourth declension table has no vocative row: both frūctus and cornū vocatives copy the nominative
(add_voc), so those cells are "pattern" in both columns.

    python3 build_charts.py path/to/hillsdale-latin-curriculum.md ../js/charts.js
"""
import json, re, sys

SRC, OUT = sys.argv[1], sys.argv[2]
text = open(SRC, encoding="utf-8").read()
sec = text[text.index("## 7. Paradigm charts"):text.index("## 8. ")]

# ---------------------------------------------------------------- read the reference tables
tables = {}
title = None
lines = sec.split("\n")
i = 0
while i < len(lines):
    ln = lines[i]
    m = re.match(r"^\*\*(.+?)\*\*", ln)
    if m:
        title = m.group(1)
    if ln.startswith("|") and i + 1 < len(lines) and re.match(r"^\|[-| ]+\|$", lines[i + 1]):
        head = [c.strip() for c in ln.strip("|").split("|")]
        rows = []
        j = i + 2
        block = ""
        while j < len(lines) and lines[j].startswith("|"):
            cells = [c.strip() for c in lines[j].strip("|").split("|")]
            if cells[0].startswith("*") and all(not c for c in cells[1:]):
                block = cells[0].strip("*")
            else:
                rows.append((block, cells[0], cells[1:]))
            j += 1
        key = title or ("table@%d" % i)
        n = 2
        while key in tables:
            key = "%s #%d" % (title, n)
            n += 1
        tables[key] = {"head": head[1:], "rows": rows}
        i = j
        continue
    i += 1

def T(prefix):
    hits = [k for k in tables if k.startswith(prefix)]
    if len(hits) != 1:
        raise SystemExit("table %r: %r" % (prefix, hits))
    return tables[hits[0]]

def col(t, colprefix, block=None, labels=None):
    """{(block, rowlabel): form} for the column whose header starts with colprefix"""
    idx = [k for k, h in enumerate(t["head"]) if h.startswith(colprefix)]
    if len(idx) != 1:
        raise SystemExit("column %r in %r" % (colprefix, t["head"]))
    k = idx[0]
    return {(b, r): cells[k] for b, r, cells in t["rows"]
            if (block is None or b == block) and (labels is None or r in labels)}

# ---------------------------------------------------------------- chart model
CASES = [("nom", "Nom.", "nominative"), ("gen", "Gen.", "genitive"), ("dat", "Dat.", "dative"),
         ("acc", "Acc.", "accusative"), ("abl", "Abl.", "ablative"), ("voc", "Voc.", "vocative")]
PERSONS = [("1s", "1st sg.", "first person singular", "Sg. 1"), ("2s", "2nd sg.", "second person singular", "Sg. 2"),
           ("3s", "3rd sg.", "third person singular", "Sg. 3"), ("1p", "1st pl.", "first person plural", "Pl. 1"),
           ("2p", "2nd pl.", "second person plural", "Pl. 2"), ("3p", "3rd pl.", "third person plural", "Pl. 3")]

def cell(form, src, stem=None, given=False, alts=None):
    """stem: the part shown at the first step; the rest is the ending the player gives"""
    c = {"f": form, "src": src}
    if stem is not None:
        if not form.startswith(stem):
            raise SystemExit("stem %r does not start %r" % (stem, form))
        c["s"] = stem
        c["e"] = form[len(stem):]
    if given:
        c["given"] = True
    if alts:
        c["alts"] = alts
    return c

def set_alts(c, block, k, ci, alts):
    b = [x for x in c["blocks"] if x["label"] == block][0]
    r = [x for x in b["rows"] if x["k"] == k][0]
    r["cells"][ci]["alts"] = alts
def noun_chart(cid, ch, title, sub, words, vocab_default, note=None):
    """words: list of dicts {w, entry, gloss, forms: {(block,label): form}, base, src, given_labels}"""
    blocks = []
    for bname, blabel in (("Singular", "Singular"), ("Plural", "Plural")):
        rows = []
        for key, lab, name in CASES:
            cells = []
            have = True
            for wd in words:
                f = wd["forms"].get((bname, lab))
                if f is None:
                    have = False
                    break
                base = wd["base"]
                given = f and not f.startswith(base)
                cells.append(cell(f, wd["src"], stem=(f if given else base), given=given))
            if not have:
                continue
            row = {"k": key + ("s" if bname == "Singular" else "p"), "label": lab,
                   "name": name + (" singular" if bname == "Singular" else " plural"), "cells": cells}
            if key == "voc":
                row["voc"] = True
            rows.append(row)
        if rows:   # a plural-only word (mīlia) has no singular block
            blocks.append({"label": blabel, "cols": [{"w": wd["w"], "entry": wd["entry"], "gloss": wd["gloss"]} for wd in words],
                           "rows": rows})
    c = {"id": cid, "ch": ch, "kind": "noun", "title": title, "sub": sub, "blocks": blocks, "vocOn": vocab_default}
    if note:
        c["note"] = note
    return c

def verb_rows(forms_by_col, labels, bases, src, keys=PERSONS):
    rows = []
    for key, lab, name, reflab in keys:
        cells = [cell(forms_by_col[k][reflab], src, stem=bases[k]) for k in range(len(bases))]
        rows.append({"k": key, "label": lab, "name": name, "cells": cells})
    return rows

REF = "ref"        # read from a section 7 table, printed as that word there
PAT = "pattern"    # built from a section 7 table's endings, or from its text: independent review

charts = []

# ---- chapter 1: laudō and moneō, present active, imperatives, infinitive
pres = T("Present (Ch. 1, 8, 10)")
imp = T("table@")  if False else None
ipi = [t for k, t in tables.items() if t["head"][:1] == ["1st: laudō"] and any(r[1].startswith("Imperative sg.") for r in t["rows"])][0]
def vcol(t, c):
    return {r: v for (b, r), v in col(t, c).items()}
L, M, A, AU, C = "1st: laudō", "2nd: moneō", "3rd: agō", "4th: audiō", "3rd -iō: capiō"
VCOLS = {"laudō": (L, "laud", "laudō, laudāre, laudāvī, laudātum", "praise"),
         "moneō": (M, "mon", "moneō, monēre, monuī, monitum", "remind, advise, warn"),
         "agō": (A, "ag", "agō, agere, ēgī, āctum", "drive, lead, do"),
         "audiō": (AU, "aud", "audiō, audīre, audīvī, audītum", "hear"),
         "capiō": (C, "cap", "capiō, capere, cēpī, captum", "take")}

def verb_chart(cid, ch, title, sub, verbs, blocks_spec, note=None, stems=None):
    """stems: {verb: stem} where the chapter shows another base (laudā + bam in chapter 5)"""
    stems = stems or {}
    cols = [{"w": v, "entry": VCOLS[v][2], "gloss": VCOLS[v][3]} for v in verbs]
    blocks = []
    for blabel, table, keys in blocks_spec:
        rows = []
        for key, lab, name, reflab in keys:
            cells = []
            for v in verbs:
                f = vcol(table, VCOLS[v][0])[reflab]
                cells.append(cell(f, REF, stem=stems.get(v, VCOLS[v][1])))
            rows.append({"k": key, "label": lab, "name": name, "cells": cells})
        blocks.append({"label": blabel, "cols": cols, "rows": rows})
    c = {"id": cid, "ch": ch, "kind": "verb", "title": title, "sub": sub, "blocks": blocks}
    if note:
        c["note"] = note
    return c

IMPV = [("imps", "Sg.", "imperative singular", "Imperative sg. (Ch. 1, 8, 10)"),
        ("impp", "Pl.", "imperative plural", "Imperative pl.")]
INFA = [("inf", "Inf.", "present active infinitive", "Present active infinitive")]
INFP = [("infp", "Inf.", "present passive infinitive", "Present passive infinitive (Ch. 18, 21)")]

charts.append(verb_chart("c01-present", 1, "laudō and moneō: the present", "Present active, with the imperative and the infinitive",
                         ["laudō", "moneō"],
                         [("Present active", pres, PERSONS), ("Imperative", ipi, IMPV), ("Infinitive", ipi, INFA)],
                         note="Present ending tiles are the stem vowel plus a personal ending: laud + ās, mon + ēs. In laudō the ā drops out. Endings: -ō, -s, -t, -mus, -tis, -nt."))
# errō and valeō: the class's own paradigm verbs, on laudō's and moneō's endings (pattern: an independent review)
VCOLS["errō"] = (L, "err", "errō, errāre, errāvī, errātum", "wander, err")
VCOLS["valeō"] = (M, "val", "valeō, valēre, valuī, valitūrum", "be well, be strong")
def swap_stem(chart, old_new):
    """the same chart with each column's stem swapped (laud -> err): every cell becomes a pattern cell"""
    for bl in chart["blocks"]:
        for r in bl["rows"]:
            for k, ce in enumerate(r["cells"]):
                o, n = old_new[k]
                assert ce["f"].startswith(o) and ce["s"].startswith(o), (ce, o)
                ce["f"], ce["s"], ce["src"] = n + ce["f"][len(o):], n + ce["s"][len(o):], PAT
    return chart
charts.append(swap_stem(verb_chart("c01-erro-valeo", 1, "errō and valeō: the present", "Two more verbs on the same endings, with the imperative and the infinitive",
                         ["laudō", "moneō"],
                         [("Present active", pres, PERSONS), ("Imperative", ipi, IMPV), ("Infinitive", ipi, INFA)],
                         note="errō, I wander; errās, you wander; errat, he, she, it wanders; errātis, you all wander. valē, valēte: goodbye (be well)."),
                      [("laud", "err"), ("mon", "val")]))
for _b in charts[-1]["blocks"]:
    _b["cols"] = [{"w": v, "entry": VCOLS[v][2], "gloss": VCOLS[v][3]} for v in ("errō", "valeō")]

# ---- chapter 2: porta with magna
t1 = T("First declension (Ch. 2)")
charts.append(noun_chart("c02-porta-magna", 2, "porta with magna", "First declension, with an adjective that agrees",
    [{"w": "porta", "entry": "porta, portae, f.", "gloss": "gate", "forms": col(t1, "porta"), "base": "port", "src": REF},
     {"w": "magna", "entry": "magnus, magna, magnum", "gloss": "large, great", "forms": col(t1, "magna"), "base": "magn", "src": REF}],
    True, note="The base is the genitive singular without its ending: portae, port-."))
def swap_forms(forms, old, new):
    return {k: new + v[len(old):] for k, v in forms.items() if v.startswith(old)}
charts.append(noun_chart("c02-patria-antiqua", 2, "patria antīqua", "The old country, in all six cases: the noun and its adjective together",
    [{"w": "patria", "entry": "patria, patriae, f.", "gloss": "fatherland, native land, (one's) country", "forms": swap_forms(col(t1, "porta"), "port", "patri"), "base": "patri", "src": PAT},
     {"w": "antīqua", "entry": "antīquus, antīqua, antīquum", "gloss": "ancient, old-time", "forms": swap_forms(col(t1, "magna"), "magn", "antīqu"), "base": "antīqu", "src": PAT}],
    True, note="The adjective agrees with its noun in gender, number and case: patriae antīquae, of the old country. The ablative singular has a long ā: patriā antīquā."))
assert len(charts[-1]["blocks"]) == 2 and all(len(b["rows"]) == 6 for b in charts[-1]["blocks"])

# ---- chapter 3: amīcus magnus; puer, ager; nauta magnus
t2 = T("Second declension, masculine (Ch. 3)")
tadj = T("First and second declension adjective")
magnus_m = col(tadj, "Masculine")
charts.append(noun_chart("c03-amicus-magnus", 3, "amīcus magnus", "Second declension, with magnus",
    [{"w": "amīcus", "entry": "amīcus, amīcī, m.", "gloss": "friend", "forms": col(t2, "amīcus"), "base": "amīc", "src": PAT},
     {"w": "magnus", "entry": "magnus, magna, magnum", "gloss": "large, great", "forms": magnus_m, "base": "magn", "src": REF}],
    True, note="Second declension nouns and adjectives in -us have a vocative singular in -e: amīce magne. But nouns in -ius have a vocative in -ī: fīlius, fīlī."))
charts.append(noun_chart("c03-puer-ager", 3, "puer and ager", "Second declension nouns in -er",
    [{"w": "puer", "entry": "puer, puerī, m.", "gloss": "boy", "forms": col(t2, "puer"), "base": "puer", "src": REF},
     {"w": "ager", "entry": "ager, agrī, m.", "gloss": "field, farm", "forms": col(t2, "ager"), "base": "agr", "src": REF}],
    True, note="puer keeps its e (puerī), ager drops it (agrī). The genitive shows which."))
def second_m(nom, base, voc):
    """a second declension masculine from amīcus's endings (section 7): nom and vocative singular given"""
    f = {k: base + v[len("amīc"):] for k, v in col(t2, "amīcus").items()}
    f[("Singular", "Nom.")] = nom
    f[("Singular", "Voc.")] = voc
    return f
charts.append(noun_chart("c03-filius-vir", 3, "fīlius and vir", "Two more second declension masculines",
    [{"w": "fīlius", "entry": "fīlius, fīliī, m.", "gloss": "son", "forms": second_m("fīlius", "fīli", "fīlī"), "base": "fīl", "src": PAT},
     {"w": "vir", "entry": "vir, virī, m.", "gloss": "man, hero", "forms": second_m("vir", "vir", "vir"), "base": "vir", "src": PAT}],
    True, note="Nouns in -ius have a vocative singular in -ī: fīlī (not fīlie). vir has no ending in the nominative and vocative singular, like puer."))
meus_f = {k: "me" + v[len("magn"):] for k, v in magnus_m.items()}
meus_f[("Singular", "Voc.")] = "mī"
charts.append(noun_chart("c03-amicus-meus", 3, "amīcus meus", "my friend: meus, with its vocative mī",
    [{"w": "amīcus", "entry": "amīcus, amīcī, m.", "gloss": "friend", "forms": col(t2, "amīcus"), "base": "amīc", "src": PAT},
     {"w": "meus", "entry": "meus, mea, meum", "gloss": "my", "forms": meus_f, "base": "me", "src": PAT}],
    True, note="meus declines like magnus, but its vocative singular is mī: valē, mī amīce, goodbye, my friend."))
porta_end = col(t1, "endings")
nauta = {k: "naut" + v.lstrip("-") for k, v in porta_end.items()}
charts.append(noun_chart("c03-nauta-magnus", 3, "nauta magnus", "A first declension noun that is masculine",
    [{"w": "nauta", "entry": "nauta, nautae, m.", "gloss": "sailor", "forms": nauta, "base": "naut", "src": PAT},
     {"w": "magnus", "entry": "magnus, magna, magnum", "gloss": "large, great", "forms": magnus_m, "base": "magn", "src": REF}],
    True, note="An adjective agrees with its noun in gender, number and case, but not always in its ending: nauta is masculine, so nauta magnus."))

# ---------------------------------------------------------------- charts with gender or tense columns
GENDER_W = {"Masculine": "M.", "Feminine": "F.", "Neuter": "N.", "Masc. and Fem.": "M. and F."}

def gender_chart(cid, ch, kind, title, sub, cols, forms, stems, src, voc_on=False, note=None, alts=None):
    """cols: [(w, entry, gloss)] with w M. / F. / N. / M. and F.; forms: {w: {(block, label): form}};
    stems: {w: stem} ("" = the whole word is the tile); alts: {form: [other right answers]}"""
    alts = alts or {}
    blocks = []
    for bname in ("Singular", "Plural"):
        rows = []
        for key, lab, name in CASES:
            if any((bname, lab) not in forms[w] for w, e, g in cols):
                continue
            cells = []
            for w, e, g in cols:
                f = forms[w][(bname, lab)]
                st = stems[w]
                given = not f.startswith(st)
                cells.append(cell(f, src if isinstance(src, str) else src[w], stem=(f if given else st), given=given, alts=alts.get(f)))
            row = {"k": key + ("s" if bname == "Singular" else "p"), "label": lab,
                   "name": name + (" singular" if bname == "Singular" else " plural"), "cells": cells}
            if key == "voc":
                row["voc"] = True
            rows.append(row)
        if rows:
            blocks.append({"label": bname, "cols": [{"w": w, "entry": e, "gloss": g} for w, e, g in cols], "rows": rows})
    c = {"id": cid, "ch": ch, "kind": kind, "title": title, "sub": sub, "blocks": blocks}
    if kind == "noun":
        c["vocOn"] = voc_on
    if note:
        c["note"] = note
    return c

def gcols(t, block=None):
    """{M.: forms, F.: forms, N.: forms} from a table with Masculine | Feminine | Neuter columns"""
    out = {}
    for h in t["head"]:
        if h in GENDER_W:
            out[GENDER_W[h]] = col(t, h)
    return out

def tense_chart(cid, ch, title, sub, block_label, cols, forms, stems, src=None, note=None):
    """one block of person rows, a column per tense. cols: [(w, entry, gloss)]; forms: {w: {"Sg. 1": form}};
    stems: {w: stem or {reflab: stem}}"""
    rows = []
    for key, lab, name, reflab in PERSONS:
        cells = []
        for w, e, g in cols:
            st = stems[w]
            st = st[reflab] if isinstance(st, dict) else st
            cells.append(cell(forms[w][reflab], src or REF, stem=st))
        rows.append({"k": key, "label": lab, "name": name, "cells": cells})
    c = {"id": cid, "ch": ch, "kind": "verb", "title": title, "sub": sub,
         "blocks": [{"label": block_label, "cols": [{"w": w, "entry": e, "gloss": g} for w, e, g in cols], "rows": rows}]}
    if note:
        c["note"] = note
    return c

# ---- chapter 4: dōnum and cōnsilium; magnus, magna, magnum; the present of sum
t2n = T("Second declension, neuter (Ch. 4)")
charts.append(noun_chart("c04-donum-consilium", 4, "dōnum and cōnsilium", "Second declension neuters",
    [{"w": "dōnum", "entry": "dōnum, dōnī, n.", "gloss": "gift, present", "forms": col(t2n, "dōnum"), "base": "dōn", "src": REF},
     {"w": "cōnsilium", "entry": "cōnsilium, cōnsiliī, n.", "gloss": "plan, purpose, counsel", "forms": col(t2n, "cōnsilium"), "base": "cōnsili", "src": PAT}],
    False, note="Neuters: the nominative and the accusative are always alike, and in the plural both end in -a."))
mg = gcols(tadj)
charts.append(gender_chart("c04-magnus", 4, "noun", "magnus, magna, magnum", "The whole adjective: masculine, feminine, neuter",
    [("M.", "magnus", "large, great"), ("F.", "magna", "large, great"), ("N.", "magnum", "large, great")],
    mg, {"M.": "magn", "F.": "magn", "N.": "magn"}, REF,
    note="The masculine and neuter go like amīcus and dōnum, the feminine like porta."))
tsum = T("sum, esse")
sum_pres = vcol(tsum, "Present")
assert [k for k in tables if k.startswith("sum, esse, fuī, futūrum")]   # esse: printed in the table's title
SUMCOL = [{"w": "sum", "entry": "sum, esse, fuī, futūrum", "gloss": "be"}]
charts.append({"id": "c04-sum", "ch": 4, "kind": "verb", "title": "sum: the present", "sub": "The present of sum, with its infinitive esse",
    "blocks": [{"label": "Present", "cols": SUMCOL,
                "rows": [{"k": key, "label": lab, "name": name, "cells": [cell(sum_pres[reflab], REF, stem="")]} for key, lab, name, reflab in PERSONS]},
               {"label": "Infinitive", "cols": SUMCOL,
                "rows": [{"k": "inf", "label": "Inf.", "name": "present infinitive", "cells": [cell("esse", REF, stem="")]}]}],
    "note": "sum is irregular: learn its forms as words. It takes a nominative after it: puella est bona."})

# ---- chapter 5: laudō and moneō, imperfect and future; līber and pulcher
impf = T("Imperfect (Ch. 5, 8, 10)")
fut = T("Future (Ch. 5, 8, 10)")
PRES_STEM = {"laudō": "laudā", "moneō": "monē"}
charts.append(verb_chart("c05-imperfect", 5, "laudō and moneō: the imperfect", "Imperfect active: the present stem, the tense sign -bā- and the personal endings",
                         ["laudō", "moneō"], [("Imperfect active", impf, PERSONS)], stems=PRES_STEM,
                         note="Imperfect endings: -bam, -bās, -bat, -bāmus, -bātis, -bant. laudābam: I was praising, I used to praise."))
charts.append(verb_chart("c05-future", 5, "laudō and moneō: the future", "Future active: the present stem, the tense sign -bi- and the personal endings",
                         ["laudō", "moneō"], [("Future active", fut, PERSONS)], stems=PRES_STEM,
                         note="Future endings: -bō, -bis, -bit, -bimus, -bitis, -bunt. -bi- is the future, -bā- the imperfect. laudābō: I will praise."))
def er_adj(nom, base):
    """masculine forms of an adjective in -er, from magnus's endings on its base (section 7: "Otherwise they decline like magnus")"""
    f = {k: base + v[len("magn"):] for k, v in mg["M."].items()}
    f[("Singular", "Nom.")] = nom
    f[("Singular", "Voc.")] = nom
    return f
assert "līber, lībera, līberum" in sec and "pulcher, pulchra, pulchrum" in sec
def er_adj3(m_nom, base):
    """an adjective in -er in all three genders: magnus's endings on its base, the masculine nominative and vocative its own
    (section 7: "keep or drop the e exactly as the feminine shows ... Otherwise they decline like magnus")"""
    out = {}
    for g in ("M.", "F.", "N."):
        out[g] = {k: base + v[len("magn"):] for k, v in mg[g].items()}
    out["M."][("Singular", "Nom.")] = m_nom
    out["M."][("Singular", "Voc.")] = m_nom
    return out
for cid, (m, f, n), base, gloss, note in (
        ("c05-liber", ("līber", "lībera", "līberum"), "līber", "free",
         "līber keeps its e: lībera, līberum, līberī. Apart from the masculine nominative and vocative singular (both līber), it goes like magnus."),
        ("c05-pulcher", ("pulcher", "pulchra", "pulchrum"), "pulchr", "beautiful, handsome; fine",
         "pulcher drops its e: the feminine pulchra shows the base pulchr-. Apart from the masculine nominative and vocative singular (both pulcher), it goes like magnus.")):
    charts.append(gender_chart(cid, 5, "noun", m + ", " + f + ", " + n, "An adjective in -er, all three genders",
        [("M.", m, gloss), ("F.", f, gloss), ("N.", n, gloss)], er_adj3(m, base), {"M.": base, "F.": base, "N.": base}, PAT, note=note))

# ---- chapter 6: sum and possum, present, imperfect, future
SUMC = [("present", "sum", "I am"), ("imperfect", "eram", "I was"), ("future", "erō", "I shall be")]
def with_inf(c, w, entry, gloss, inf):
    """an Infinitive block under a chart of tense columns: one column, the verb's own"""
    c["blocks"].append({"label": "Infinitive", "cols": [{"w": w, "entry": entry, "gloss": gloss}],
                        "rows": [{"k": "inf", "label": "Inf.", "name": "present infinitive", "cells": [cell(inf, REF, stem="")]}]})
    return c
charts.append(tense_chart("c06-sum", 6, "sum: present, imperfect, future", "The irregular verb sum, esse, be", "Indicative",
    SUMC, {"present": sum_pres, "imperfect": vcol(tsum, "Imperfect"), "future": vcol(tsum, "Future")},
    {"present": "", "imperfect": "er", "future": "er"},
    note="Imperfect er- + -am, -ās, -at; future er- + -ō, -is, -it. Watch the third plural: erant (imperfect), erunt (future)."))
with_inf(charts[-1], "sum", "sum, esse, fuī, futūrum", "be", "esse")
tpos = T("possum, posse")
pos_pres = vcol(tpos, "Present")
POS_STEM = {r: ("pos" if f.startswith("poss") else "pot") for r, f in pos_pres.items()}
charts.append(tense_chart("c06-possum", 6, "possum: present, imperfect, future", "possum, posse, potuī, be able, can: pot- with the forms of sum", "Indicative",
    [("present", "possum", "I can"), ("imperfect", "poteram", "I could, I was able"), ("future", "poterō", "I shall be able")],
    {"present": pos_pres, "imperfect": vcol(tpos, "Imperfect"), "future": vcol(tpos, "Future")},
    {"present": POS_STEM, "imperfect": "pot", "future": "pot"},
    note="possum is pot- + sum. Before an s the t becomes s: pos-sum, pos-sumus, pos-sunt; before a vowel it stays: pot-es, pot-eram, pot-erō. The infinitive is posse."))
assert "possum, posse, potuī" in [k for k in tables if k.startswith("possum, posse")][0]   # posse: printed in the table's title
with_inf(charts[-1], "possum", "possum, posse, potuī", "be able, can", "posse")
# deus and dea: the forms Wheelock's chapter 6 vocabulary prints (voc. deus; pl. dī, dīs; dea, deābus), the rest on
# amīcus's and porta's endings (pattern: an independent review). deī and deīs are found for dī and dīs (alts).
deus_f = {k: "de" + v[len("amīc"):] for k, v in col(t2, "amīcus").items()}
deus_f[("Singular", "Voc.")] = "deus"
for _lab, _f in (("Nom.", "dī"), ("Dat.", "dīs"), ("Abl.", "dīs"), ("Voc.", "dī")):
    deus_f[("Plural", _lab)] = _f
dea_f = swap_forms(col(t1, "porta"), "port", "de")
assert dea_f[("Plural", "Dat.")] == "deīs"
dea_f[("Plural", "Dat.")] = dea_f[("Plural", "Abl.")] = "deābus"
charts.append(noun_chart("c06-deus-dea", 6, "deus and dea", "god and goddess: a few forms of their own",
    [{"w": "deus", "entry": "deus, deī, m.", "gloss": "god", "forms": deus_f, "base": "de", "src": PAT},   # dī, dīs: shown whole
     {"w": "dea", "entry": "dea, deae, f.", "gloss": "goddess", "forms": dea_f, "base": "de", "src": PAT}],
    True, note="deus: vocative deus; plural dī and dīs (deī, deīs are found too). dea has deābus, so goddesses are not mixed up with gods (dīs)."))
for _k in ("nomp", "vocp"):
    set_alts(charts[-1], "Plural", _k, 0, ["deī"])
for _k in ("datp", "ablp"):
    set_alts(charts[-1], "Plural", _k, 0, ["deīs"])

# ---- chapter 7: third declension consonant stems
t3 = T("Third declension, consonant stems (Ch. 7)")
charts.append(noun_chart("c07-rex-virtus", 7, "rēx and virtūs", "Third declension, masculine and feminine",
    [{"w": "rēx", "entry": "rēx, rēgis, m.", "gloss": "king", "forms": col(t3, "rēx"), "base": "rēg", "src": REF},
     {"w": "virtūs", "entry": "virtūs, virtūtis, f.", "gloss": "courage, manliness, excellence", "forms": col(t3, "virtūs"), "base": "virtūt", "src": REF}],
    False, note="The nominative does not show the base: take the genitive and drop -is. rēgis, rēg-; virtūtis, virtūt-."))
charts.append(noun_chart("c07-homo-corpus", 7, "homō and corpus", "Third declension, with a neuter",
    [{"w": "homō", "entry": "homō, hominis, m.", "gloss": "human being, man", "forms": col(t3, "homō"), "base": "homin", "src": PAT},
     {"w": "corpus", "entry": "corpus, corporis, n.", "gloss": "body", "forms": col(t3, "corpus"), "base": "corpor", "src": PAT}],
    False, note="A neuter's accusative is its nominative, and its plural nominative and accusative end in -a: corpus, corpora."))

charts.append(noun_chart("c07-rex-magnus", 7, "rēx magnus", "A third declension noun with a first and second declension adjective",
    [{"w": "rēx", "entry": "rēx, rēgis, m.", "gloss": "king", "forms": col(t3, "rēx"), "base": "rēg", "src": REF},
     {"w": "magnus", "entry": "magnus, magna, magnum", "gloss": "large, great", "forms": {k: v for k, v in magnus_m.items() if k[1] != "Voc."}, "base": "magn", "src": REF}],
    False, note="The adjective agrees in gender, number and case, but its endings are its own: rēgem magnum, rēge magnō, rēgibus magnīs."))

# ---- chapter 8: agō, the present system
ago = {"present": vcol(pres, A), "imperfect": vcol(impf, A), "future": vcol(fut, A)}
charts.append(tense_chart("c08-ago", 8, "agō: present, imperfect, future", "The third conjugation: the present system of agō", "Active",
    [("present", "agō", "I lead"), ("imperfect", "agēbam", "I was leading"), ("future", "agam", "I shall lead")],
    ago, {"present": "ag", "imperfect": "ag", "future": "ag"},
    note="agis, agit are the present; agēs, aget the future. The third conjugation's future has no -bi-: agam, agēs, aget."))
charts.append(verb_chart("c08-future", 8, "laudō, moneō, agō: the future", "The future of the first three conjugations",
                         ["laudō", "moneō", "agō"], [("Future active", fut, PERSONS)], stems={"laudō": "laudā", "moneō": "monē", "agō": "ag"},
                         note="laudō and moneō: -bō, -bis, -bit. agō: -am, -ēs, -et."))
charts.append(verb_chart("c08-imperative", 8, "laudō, moneō, agō: imperative and infinitive", "Commands and the infinitive of the first three conjugations",
                         ["laudō", "moneō", "agō"], [("Imperative", ipi, IMPV), ("Infinitive", ipi, INFA)],
                         note="The singular imperative is the infinitive without -re: laudā, monē, age. Four third conjugation verbs drop the e: dīc, dūc, fac, fer."))

line8 = [l for l in sec.split("\n") if l.startswith("Irregular singular imperatives")][0]
assert "dīc, dūc, fac, fer (from dīcō, dūcō, faciō, ferō)" in line8, line8
DDF = [("dīcō", "dīcō, dīcere, dīxī, dictum", "say, tell", "dīc", "dīcite", "dīcere"),
       ("dūcō", "dūcō, dūcere, dūxī, ductum", "lead", "dūc", "dūcite", "dūcere"),
       ("faciō", "faciō, facere, fēcī, factum", "make, do", "fac", "facite", "facere"),
       ("ferō", "ferō, ferre, tulī, lātum", "carry, bear", "fer", "ferte", "ferre")]
charts.append({"id": "c08-dic-duc-fac", "ch": 8, "kind": "verb", "title": "dīc, dūc, fac, fer: short commands", "sub": "Four verbs with a short singular imperative",
    "blocks": [{"label": "Imperative", "cols": [{"w": w, "entry": e, "gloss": g} for w, e, g, a, b, c in DDF],
                "rows": [{"k": "imps", "label": "Sg.", "name": "imperative singular", "cells": [cell(a, PAT, stem="") for w, e, g, a, b, c in DDF]},
                         {"k": "impp", "label": "Pl.", "name": "imperative plural", "cells": [cell(b, PAT, stem="") for w, e, g, a, b, c in DDF]}]},
               {"label": "Infinitive", "cols": [{"w": w, "entry": e, "gloss": g} for w, e, g, a, b, c in DDF],
                "rows": [{"k": "inf", "label": "Inf.", "name": "present active infinitive", "cells": [cell(c, PAT, stem="") for w, e, g, a, b, c in DDF]}]}],
    "note": "The singular drops its final e: dīc, dūc, fac, fer. The plurals dīcite, dūcite, facite are regular; ferō is irregular (ferte, ferre), and the rest of it comes in chapter 31."})

# ---- chapter 9: hic, ille, iste; sōlus and the other -īus adjectives
thic = T("Demonstrative hic")
tille = T("Demonstrative ille")
tsolus = T("The nine adjectives")
assert "iste, ista, istud declines the same way" in [k for k in tables if k.startswith("Demonstrative ille")][0]
charts.append(gender_chart("c09-hic", 9, "pronoun", "hic, haec, hoc", "The demonstrative this: an adjective (hic locus, this place) or a pronoun (he, she, it)",
    [("M.", "hic", "this"), ("F.", "haec", "this"), ("N.", "hoc", "this")], gcols(thic), {"M.": "", "F.": "", "N.": ""}, REF,
    note="huius and huic serve all three genders. Mind the long marks: hōc and hāc are ablatives; hoc is the neuter nominative and accusative."))
ille_f = gcols(tille)
charts.append(gender_chart("c09-ille", 9, "pronoun", "ille, illa, illud", "The demonstrative that: an adjective (ille locus, that place) or a pronoun (he, she, it)",
    [("M.", "ille", "that"), ("F.", "illa", "that"), ("N.", "illud", "that")], ille_f, {"M.": "ill", "F.": "ill", "N.": "ill"}, REF,
    note="Like magnus, except the masculine ille, the neuter illud (nominative and accusative), and the genitive illīus and dative illī in all three genders."))
iste_f = {g: {k: "ist" + v[len("ill"):] for k, v in fs.items()} for g, fs in ille_f.items()}
charts.append(gender_chart("c09-iste", 9, "pronoun", "iste, ista, istud", "That of yours: declined exactly like ille",
    [("M.", "iste", "that (of yours)"), ("F.", "ista", "that (of yours)"), ("N.", "istud", "that (of yours)")], iste_f, {"M.": "ist", "F.": "ist", "N.": "ist"}, PAT,
    note="iste goes like ille: ista, istud, istīus, istī. It points to something near the person spoken to, and can sound scornful: iste homō, that fellow."))
charts.append(gender_chart("c09-solus", 9, "noun", "sōlus, sōla, sōlum", "The -īus adjectives: genitive -īus and dative -ī in every gender",
    [("M.", "sōlus", "alone, only"), ("F.", "sōla", "alone, only"), ("N.", "sōlum", "alone, only")], gcols(tsolus), {"M.": "sōl", "F.": "sōl", "N.": "sōl"}, REF,
    note="UNUS NAUTA: ūnus, nūllus, ūllus, sōlus, neuter, alius, uter, tōtus, alter. Apart from -īus and -ī, they go like magnus (alius has aliud)."))

# ---- chapter 10: audiō and capiō beside agō, the present system
AAC = ["agō", "audiō", "capiō"]
charts.append(verb_chart("c10-present", 10, "agō, audiō, capiō: the present", "The fourth conjugation and the -iō verbs of the third, beside agō",
                         AAC, [("Present active", pres, PERSONS)],
                         note="audiō keeps a long ī: audīs, audīmus, audītis. capiō is third conjugation, with a short i: capis, capimus, capitis. Both keep the i in -iō and -iunt."))
charts.append(verb_chart("c10-imperfect", 10, "agō, audiō, capiō: the imperfect", "audiō and capiō put -iē- before the -bam endings",
                         AAC, [("Imperfect active", impf, PERSONS)],
                         note="agēbam, but audiēbam and capiēbam: the i stays, then -ēbam, -ēbās, -ēbat."))
charts.append(verb_chart("c10-future", 10, "agō, audiō, capiō: the future", "Like agō: -am, -ēs, -et, with no -bi-",
                         AAC, [("Future active", fut, PERSONS)],
                         note="audiam, audiēs, audiet and capiam, capiēs, capiet go like agam, agēs, aget, with the i kept. audiēs is the future; audīs is the present."))
charts.append(verb_chart("c10-imperative", 10, "agō, audiō, capiō: imperative and infinitive", "Commands and the infinitive",
                         AAC, [("Imperative", ipi, IMPV), ("Infinitive", ipi, INFA)],
                         note="audiō keeps its ī: audī, audīte, audīre. capiō goes like agō here: cape, capite, capere."))

# ---- chapter 11: ego and tū; is, ea, id; īdem, eadem, idem
tpers = T("Personal pronouns (Ch. 11)")
tis = T("is, ea, id")
CASE_LAB = {k: (l, n) for k, l, n in CASES}
def word_rows(block, cols_forms, src):
    """rows of whole words, one column per {(block, label): form}; "nostrum / nostrī": nostrum, with nostrī right too"""
    rows = []
    for key in ("nom", "gen", "dat", "acc", "abl"):
        lab, name = CASE_LAB[key]
        cells = []
        for forms in cols_forms:
            parts = [x.strip() for x in forms[(block, lab)].split("/")]
            cells.append(cell(parts[0], src, stem="", alts=parts[1:] or None))
        rows.append({"k": key + ("s" if block == "Singular" else "p"), "label": lab,
                     "name": name + (" singular" if block == "Singular" else " plural"), "cells": cells})
    return rows
p1, p2 = col(tpers, "1st person"), col(tpers, "2nd person")
charts.append({"id": "c11-ego-tu", "ch": 11, "kind": "pronoun", "title": "ego and tū", "sub": "The personal pronouns: I, we; you",
               "blocks": [{"label": "Singular", "cols": [{"w": "ego", "entry": "ego, meī", "gloss": "I"}, {"w": "tū", "entry": "tū, tuī", "gloss": "you"}],
                           "rows": word_rows("Singular", [p1, p2], REF)},
                          {"label": "Plural", "cols": [{"w": "nōs", "entry": "nōs, nostrum", "gloss": "we"}, {"w": "vōs", "entry": "vōs, vestrum", "gloss": "you (pl.)"}],
                           "rows": word_rows("Plural", [p1, p2], REF)}],
               "note": "These genitives never mean my or your: for that, use meus, tuus, noster, vester. nostrum, vestrum: of us, of you (ūnus nostrum, one of us)."})
is_f = gcols(tis)
assert is_f["M."][("Plural", "Nom.")] == "eī (iī)", is_f["M."][("Plural", "Nom.")]
is_f["M."][("Plural", "Nom.")] = "eī"
IS_COLS = [("M.", "is", "he; this, that"), ("F.", "ea", "she; this, that"), ("N.", "id", "it; this, that")]
charts.append(gender_chart("c11-is-ea-id", 11, "pronoun", "is, ea, id", "He, she, it; as an adjective, this or that (ea fēmina, this woman)",
    IS_COLS, is_f, {"M.": "", "F.": "", "N.": ""}, REF,
    note="eius means his, her, its; eōrum, eārum their. They follow the owner, not the thing owned: eius vīta, his life."))
set_alts(charts[-1], "Plural", "nomp", 0, ["iī"])
line = [l for l in sec.split("\n") if l.startswith("īdem, eadem, idem")][0]
assert "is, ea, id plus -dem" in line and "eundem, eandem, eōrundem, eārundem" in line, line
def dem(f):
    """is, ea, id + -dem: is becomes īdem, id idem, and m before d becomes n (eundem)"""
    if f == "is":
        return "īdem"
    if f == "id":
        return "idem"
    return (f[:-1] + "n" if f.endswith("m") else f) + "dem"
idem_f = {g: {k: dem(v) for k, v in fs.items()} for g, fs in is_f.items()}
charts.append(gender_chart("c11-idem", 11, "pronoun", "īdem, eadem, idem", "The same: is, ea, id with -dem",
    [("M.", "īdem", "the same"), ("F.", "eadem", "the same"), ("N.", "idem", "the same")], idem_f, {"M.": "", "F.": "", "N.": ""}, PAT,
    note="Before -dem, m becomes n: eundem, eandem, eōrundem, eārundem. Mind the long marks: īdem is masculine, idem neuter."))
set_alts(charts[-1], "Plural", "nomp", 0, ["īdem"])
for _k in ("datp", "ablp"):
    for _ci in range(3):
        set_alts(charts[-1], "Plural", _k, _ci, ["īsdem"])

# ---- chapter 12: the perfect active system of every verb, with sum and possum; a synopsis
tperf = T("Perfect (Ch. 12)")
tplpf = T("Pluperfect (Ch. 12)")
tfpf = T("Future perfect (Ch. 12)")
line12 = [l for l in sec.split("\n") if l.startswith("An alternative 3rd person plural ending -ēre")][0]
assert "(laudāvēre)" in line12, line12
PERF_STEM = {"laudō": "laudāv", "moneō": "monu", "agō": "ēg", "audiō": "audīv", "capiō": "cēp"}
PERF_EN = {"laudō": ("praised", "praised"), "moneō": ("warned", "warned"), "agō": ("led", "led"), "audiō": ("heard", "heard"), "capiō": ("took", "taken")}
PERF_NOTE = {
    "laudō": "Stem: the 3rd principal part without -ī (laudāvī, laudāv-). Pluperfect: + eram, erās; future perfect: + erō, eris, but -erint.",
    "moneō": "monuī gives the stem monu-: the u belongs to the stem. monuistī, monueram, monuerō.",
    "agō": "agō's perfect stem is ēg- (ēgī). Learn the 3rd principal part; the endings are the same as laudō's.",
    "audiō": "audīvī gives the stem audīv-, with its long ī: audīvistī, audīveram, audīverō.",
    "capiō": "capiō's perfect stem is cēp- (cēpī): the i is gone and the a becomes ē. cēpit, he took; cēperat, he had taken.",
}
def perf_alt(c, stem):
    """the perfect's other 3rd person plural, -ēre (laudāvēre), is right too"""
    r = [x for x in c["blocks"][0]["rows"] if x["k"] == "3p"][0]
    r["cells"][0]["alts"] = [stem + "ēre"]
for v in ["laudō", "moneō", "agō", "audiō", "capiō"]:
    st, (pt, pp) = PERF_STEM[v], PERF_EN[v]
    f = {"perfect": vcol(tperf, VCOLS[v][0]), "pluperfect": vcol(tplpf, VCOLS[v][0]), "future perfect": vcol(tfpf, VCOLS[v][0])}
    charts.append(tense_chart("c12-" + {"laudō": "laudo", "moneō": "moneo", "agō": "ago", "audiō": "audio", "capiō": "capio"}[v],
        12, v + ": the perfect system", VCOLS[v][2] + ": perfect, pluperfect, future perfect", "Active",
        [("perfect", f["perfect"]["Sg. 1"], "I " + pt + ", have " + pp), ("pluperfect", f["pluperfect"]["Sg. 1"], "I had " + pp),
         ("future perfect", f["future perfect"]["Sg. 1"], "I shall have " + pp)],
        f, {"perfect": st, "pluperfect": st, "future perfect": st}, note=PERF_NOTE[v]))
    perf_alt(charts[-1], st)
# sum and possum: the perfect is in the curriculum's tables; the pluperfect and future perfect are built from it
SUM_PF = {"sum": (tsum, "fu", "sum, esse, fuī, futūrum", [("perfect", "fuī", "I was, have been"), ("pluperfect", "fueram", "I had been"), ("future perfect", "fuerō", "I shall have been")],
                  "sum is regular in the perfect system: the stem fu- with the same endings. fuerat, he had been."),
          "possum": (tpos, "potu", "possum, posse, potuī", [("perfect", "potuī", "I was able, could"), ("pluperfect", "potueram", "I had been able"), ("future perfect", "potuerō", "I shall have been able")],
                     "possum's perfect stem is potu- (potuī), with the same endings: potuit, he could; potuerat, he had been able.")}
lp = vcol(tperf, L)
for v, (tt, st, entry, cols, note) in SUM_PF.items():
    pf = vcol(tt, "Perfect")
    assert pf["Sg. 1"] == st + "ī", pf
    f = {"perfect": pf,
         "pluperfect": {r: st + x[len("laudāv"):] for r, x in vcol(tplpf, L).items()},
         "future perfect": {r: st + x[len("laudāv"):] for r, x in vcol(tfpf, L).items()}}
    assert all(lp[r][len("laudāv"):] == pf[r][len(st):] for r in lp), (v, pf)
    charts.append(tense_chart("c12-" + v, 12, v + ": the perfect system", entry + ": perfect, pluperfect, future perfect", "Active",
        cols, f, {"perfect": st, "pluperfect": st, "future perfect": st}, note=note))
    for c_i, src in ((0, REF), (1, PAT), (2, PAT)):
        for r in charts[-1]["blocks"][0]["rows"]:
            r["cells"][c_i]["src"] = src
    perf_alt(charts[-1], st)
# a synopsis: one person through the six tenses, in the order of the book's synopsis
SYN = [("pres", "Pres.", "present", pres), ("fut", "Fut.", "future", fut), ("impf", "Impf.", "imperfect", impf),
       ("perf", "Perf.", "perfect", tperf), ("fpf", "F. perf.", "future perfect", tfpf), ("plpf", "Plupf.", "pluperfect", tplpf)]
SYNV = ["laudō", "agō", "audiō"]
charts.append({"id": "c12-synopsis", "ch": 12, "kind": "verb", "title": "A synopsis: laudō, agō, audiō",
               "sub": "One person, the 3rd singular, through all six tenses",
               "blocks": [{"label": "Third person singular", "cols": [{"w": v, "entry": VCOLS[v][2], "gloss": VCOLS[v][3]} for v in SYNV],
                           "rows": [{"k": k, "label": lab, "name": name, "cells": [cell(vcol(t, VCOLS[v][0])["Sg. 3"], REF, stem="") for v in SYNV]}
                                    for k, lab, name, t in SYN]}],
               "note": "The present system comes from the 2nd principal part (laudāre), the perfect system from the 3rd (laudāvī)."})

# ---- chapter 13: the reflexive pronouns; ipse
trefl = T("Reflexive pronoun of the 3rd person (Ch. 13)")
line13 = [l for l in sec.split("\n") if l.startswith("First and second person reflexives are the ordinary personal pronouns")][0]
assert "(meī, mihi, mē; tuī, tibi, tē)" in line13, line13
s3 = col(trefl, "*himself")
assert s3[("Singular", "Nom.")] == "—" and s3[("Plural", "Nom.")] == "—", s3
def refl_forms(personal, plural_gen):
    """a personal pronoun's forms as a reflexive: no nominative; the genitive plural nostrī, vestrī"""
    f = {k: v for k, v in personal.items() if k[1] != "Nom."}
    f[("Plural", "Gen.")] = plural_gen
    return f
assert p1[("Plural", "Gen.")] == "nostrum / nostrī" and p2[("Plural", "Gen.")] == "vestrum / vestrī"
RCOLS = [{"w": "1st person", "entry": "meī; nostrī", "gloss": "myself; ourselves"},
         {"w": "2nd person", "entry": "tuī; vestrī", "gloss": "yourself; yourselves"},
         {"w": "3rd person", "entry": "suī", "gloss": "himself, herself, itself; themselves"}]
rf = [refl_forms(p1, "nostrī"), refl_forms(p2, "vestrī"), {k: v for k, v in s3.items() if k[1] != "Nom."}]
rblocks = []
for bname in ("Singular", "Plural"):
    rows = []
    for key in ("gen", "dat", "acc", "abl"):
        lab, name = CASE_LAB[key]
        rows.append({"k": key + ("s" if bname == "Singular" else "p"), "label": lab, "name": name + (" singular" if bname == "Singular" else " plural"),
                     "cells": [cell(f[(bname, lab)], REF, stem="", alts=(["sēsē"] if f[(bname, lab)] == "sē" else None)) for f in rf]})
    rblocks.append({"label": bname, "cols": RCOLS, "rows": rows})
charts.append({"id": "c13-reflexive", "ch": 13, "kind": "pronoun", "title": "Reflexive pronouns", "sub": "They point back to the subject: myself, yourself, himself. No nominative",
               "blocks": rblocks,
               "note": "suī, sibi, sē serve every gender and both numbers: sē laudat, he praises himself; sē laudant, they praise themselves."})
assert "the reflexive suus, -a, -um; non-reflexive *his, her, its, their* is eius, eōrum, eārum" in sec, "suus line"
suus_f = {g: {k: "su" + v[len("magn"):] for k, v in mg[g].items() if k[1] != "Voc."} for g in mg}
assert suus_f["M."][("Singular", "Nom.")] == "suus" and suus_f["N."][("Plural", "Gen.")] == "suōrum", suus_f
charts.append(gender_chart("c13-suus", 13, "noun", "suus, sua, suum", "The reflexive possessive: his own, her own, their own. It goes like magnus",
    [("M.", "suus", "his, her, its, their own"), ("F.", "sua", "his, her, its, their own"), ("N.", "suum", "his, her, its, their own")],
    suus_f, {"M.": "su", "F.": "su", "N.": "su"}, PAT,
    note="suus points back to the subject: amīcum suum laudat, he praises his own friend. Someone else's is eius: amīcum eius laudat."))
tipse = T("Intensive ipse")
charts.append(gender_chart("c13-ipse", 13, "pronoun", "ipse, ipsa, ipsum", "The intensive: myself, himself, itself; the very",
    [("M.", "ipse", "himself"), ("F.", "ipsa", "herself"), ("N.", "ipsum", "itself")], gcols(tipse), {"M.": "ips", "F.": "ips", "N.": "ips"}, REF,
    note="Like ille, but the neuter is ipsum. It stresses a word, it is not reflexive: rēx ipse, the king himself; ipse sē laudat, he himself praises himself."))
charts.append(gender_chart("c13-quisque", 13, "pronoun", "quisque, quidque", "Each one, each thing: the forms the chapter's word list gives",
    [("M. and F.", "quisque", "each one, each person"), ("N.", "quidque", "each thing")],
    {"M. and F.": {("Singular", "Nom."): "quisque", ("Singular", "Gen."): "cuiusque", ("Singular", "Dat."): "cuique"},
     "N.": {("Singular", "Nom."): "quidque", ("Singular", "Gen."): "cuiusque", ("Singular", "Dat."): "cuique"}},
    {"M. and F.": "", "N.": ""}, PAT,
    note="The -que stays on every form: cuius-que, cui-que. The genitive and dative serve every gender, as huius and huic do."))

# ---- chapter 14: third declension i-stems; vīs
t3i = T("Third declension, i-stems (Ch. 14)")
assert "neuters also have -ī in the ablative singular and -ia in the nominative and accusative plural" in sec
charts.append(noun_chart("c14-civis-urbs", 14, "cīvis and urbs", "Third declension i-stems, masculine and feminine: -ium",
    [{"w": "cīvis", "entry": "cīvis, cīvis, m. and f.", "gloss": "citizen", "forms": col(t3i, "cīvis"), "base": "cīv", "src": REF},
     {"w": "urbs", "entry": "urbs, urbis, f.", "gloss": "city", "forms": col(t3i, "urbs"), "base": "urb", "src": REF}],
    False, note="i-stems have -ium: cīvium, urbium. Nouns in -is or -ēs with as many syllables in the genitive are i-stems: cīvis, cīvis; nūbēs, nūbis."))
def neut_i(nom, base):
    """a neuter i-stem in -al (animal): mare's endings on the base, the nominative and accusative singular as printed"""
    mf = col(t3i, "mare")
    out = {k: base + v[len("mar"):] for k, v in mf.items()}
    out[("Singular", "Nom.")] = nom
    out[("Singular", "Acc.")] = nom
    return out
anim = neut_i("animal", "animāl")
assert anim[("Singular", "Abl.")] == "animālī" and anim[("Plural", "Gen.")] == "animālium", anim
charts.append(noun_chart("c14-mare-animal", 14, "mare and animal", "Third declension i-stems, neuter: -ī, -ia, -ium",
    [{"w": "mare", "entry": "mare, maris, n.", "gloss": "sea", "forms": col(t3i, "mare"), "base": "mar", "src": REF},
     {"w": "animal", "entry": "animal, animālis, n.", "gloss": "a living creature, animal", "forms": anim, "base": "animāl", "src": PAT}],
    False, note="Neuters in -e, -al and -ar take -ī in the ablative singular and -ia in the plural: marī, maria; animālī, animālia."))
def third(nom, base, gen_pl, neuter=False):
    """a third declension noun from cīvis's (or mare's) endings, with its own genitive plural"""
    model = col(t3i, "mare") if neuter else col(t3i, "cīvis")
    cut = len("mar") if neuter else len("cīv")
    f = {k: base + v[cut:] for k, v in model.items()}
    f[("Singular", "Nom.")] = nom
    if neuter:
        f[("Singular", "Acc.")] = nom
        f[("Singular", "Abl.")] = base + "e"
        for lab in ("Nom.", "Acc."):
            f[("Plural", lab)] = base + "a"
    f[("Plural", "Gen.")] = gen_pl
    return f
nubes_f, pars_f, ius_f = third("nūbēs", "nūb", "nūbium"), third("pars", "part", "partium"), third("iūs", "iūr", "iūrum", neuter=True)
assert ius_f[("Singular", "Abl.")] == "iūre" and ius_f[("Plural", "Nom.")] == "iūra" and pars_f[("Singular", "Abl.")] == "parte", (ius_f, pars_f)
charts.append(noun_chart("c14-nubes-pars-ius", 14, "nūbēs, pars and iūs", "i-stem or not? The genitive plural tells",
    [{"w": "nūbēs", "entry": "nūbēs, nūbis, f.", "gloss": "cloud", "forms": nubes_f, "base": "nūb", "src": PAT},
     {"w": "pars", "entry": "pars, partis, f.", "gloss": "part, share; direction", "forms": pars_f, "base": "part", "src": PAT},
     {"w": "iūs", "entry": "iūs, iūris, n.", "gloss": "right, justice, law", "forms": ius_f, "base": "iūr", "src": PAT}],
    False, note="pars and urbs end in -s after a base of two consonants (part-, urb-), so they are i-stems. iūs is not (iūrum), nor are pater and frāter."))
vis_f = {k: v.strip("()") for k, v in col(t3i, "vīs").items()}
assert vis_f[("Singular", "Acc.")] == "vim" and vis_f[("Plural", "Nom.")] == "vīrēs", vis_f
vir_f = {k: v for k, v in second_m("vir", "vir", "vir").items() if k[1] != "Voc."}
charts.append(noun_chart("c14-vis-vir", 14, "vīs and vir", "vīs, an irregular i-stem, beside vir: two words not to mix up",
    [{"w": "vīs", "entry": "vīs, vīs, f.; vīrēs, vīrium (pl.)", "gloss": "force, power; (pl.) strength", "forms": vis_f, "base": "", "src": REF},
     {"w": "vir", "entry": "vir, virī, m.", "gloss": "man, hero", "forms": vir_f, "base": "", "src": PAT}],
    False, note="vīrēs (strength) has a long ī, virī (men) a short i. Only the genitive vīs and dative vī are rare; the ablative vī, by force, is common."))

# ---- chapter 15: ūnus, duo, trēs, mīlia
unus_f = {g: {k: "ūn" + v[len("sōl"):] for k, v in fs.items() if k[0] == "Singular"} for g, fs in gcols(tsolus).items()}
assert unus_f["F."][("Singular", "Gen.")] == "ūnīus" and unus_f["N."][("Singular", "Dat.")] == "ūnī", unus_f
charts.append(gender_chart("c15-unus", 15, "noun", "ūnus, ūna, ūnum", "One: an -īus adjective, like sōlus",
    [("M.", "ūnus", "one"), ("F.", "ūna", "one"), ("N.", "ūnum", "one")], unus_f, {"M.": "ūn", "F.": "ūn", "N.": "ūn"}, PAT,
    note="ūnīus and ūnī in every gender. One of a group takes ex or dē with the ablative: ūnus ex amīcīs, one of the friends."))
DUO = {"M.": ["duo", "duōrum", "duōbus", "duōs", "duōbus"], "F.": ["duae", "duārum", "duābus", "duās", "duābus"], "N.": ["duo", "duōrum", "duōbus", "duo", "duōbus"]}
CASE5 = ["Nom.", "Gen.", "Dat.", "Acc.", "Abl."]
duo_f = {g: {("Plural", lab): f for lab, f in zip(CASE5, fs)} for g, fs in DUO.items()}
charts.append(gender_chart("c15-duo", 15, "noun", "duo, duae, duo", "Two: plural only, with -ōbus and -ābus",
    [("M.", "duo", "two"), ("F.", "duae", "two"), ("N.", "duo", "two")], duo_f, {"M.": "du", "F.": "du", "N.": "du"}, PAT,
    note="Dative and ablative duōbus, duābus; accusative duōs, duās, duo. From four (quattuor) to a hundred, the numbers never change."))
civ, mar = col(t3i, "cīvis"), col(t3i, "mare")
tres_f = {"M. and F.": {k: "tr" + v[len("cīv"):] for k, v in civ.items() if k[0] == "Plural"},
          "N.": {k: "tr" + v[len("mar"):] for k, v in mar.items() if k[0] == "Plural"}}
assert tres_f["M. and F."][("Plural", "Nom.")] == "trēs" and tres_f["N."][("Plural", "Gen.")] == "trium" and tres_f["N."][("Plural", "Acc.")] == "tria", tres_f
charts.append(gender_chart("c15-tres", 15, "noun", "trēs, tria: and mīlia, thousands", "Three, and thousands: both plural, with i-stem endings",
    [("M. and F.", "trēs", "three"), ("N.", "tria", "three")], tres_f, {"M. and F.": "tr", "N.": "tr"}, PAT,
    note="trēs goes like cīvēs, tria like maria. mīlle (a thousand) never changes, but mīlia is a noun: tria mīlia virōrum, three thousand men."))
milia_f = {k: "mīl" + v[len("mar"):] for k, v in mar.items() if k[0] == "Plural"}
assert milia_f[("Plural", "Gen.")] == "mīlium" and milia_f[("Plural", "Dat.")] == "mīlibus", milia_f
_b = charts[-1]["blocks"][0]
assert _b["label"] == "Plural" and len(charts[-1]["blocks"]) == 1
_b["cols"].append({"w": "mīlia", "entry": "mīlle; mīlia, mīlium, n. pl.", "gloss": "a thousand; thousands"})
for _row in _b["rows"]:
    _row["cells"].append(cell(milia_f[("Plural", _row["label"])], PAT, stem="mīl"))

# ---- chapter 16: third declension adjectives
t3adj = T("Third declension adjectives (Ch. 16)")
assert "three (ācer, ācris, ācre, *sharp*), two (fortis, forte), one (potēns, gen. potentis, *powerful*)" in sec
fortis_f = gcols(t3adj)
assert fortis_f["M. and F."][("Singular", "Abl.")] == "fortī" and fortis_f["N."][("Plural", "Nom.")] == "fortia", fortis_f
def adj3(base, nom_m, nom_f, nom_n):
    """a third declension adjective from fortis's endings on its base, with its own nominatives"""
    out = {g: {k: base + v[len("fort"):] for k, v in fs.items()} for g, fs in fortis_f.items()}
    mf, n = out["M. and F."], out["N."]
    m, f = dict(mf), dict(mf)
    m[("Singular", "Nom.")], f[("Singular", "Nom.")] = nom_m, nom_f
    n[("Singular", "Nom.")] = n[("Singular", "Acc.")] = nom_n
    return m, f, n
acer_m, acer_fem, acer_n = adj3("ācr", "ācer", "ācris", "ācre")
assert acer_m[("Singular", "Gen.")] == "ācris" and acer_n[("Plural", "Nom.")] == "ācria" and acer_fem[("Plural", "Gen.")] == "ācrium"
pot_m, _pot_f, pot_n = adj3("potent", "potēns", "potēns", "potēns")
assert pot_m[("Singular", "Acc.")] == "potentem" and pot_n[("Singular", "Acc.")] == "potēns" and pot_n[("Plural", "Nom.")] == "potentia"
charts.append(gender_chart("c16-fortis", 16, "noun", "fortis, forte", "Two endings: fortis for masculine and feminine, forte for neuter",
    [("M. and F.", "fortis", "strong, brave"), ("N.", "forte", "strong, brave")], fortis_f, {"M. and F.": "fort", "N.": "fort"}, REF,
    note="An i-stem, like cīvis and mare, but the ablative singular is -ī in every gender: fortī. Genitive plural -ium, neuter plural -ia."))
charts.append(gender_chart("c16-acer", 16, "noun", "ācer, ācris, ācre", "Three endings in the nominative singular; after it, like fortis",
    [("M.", "ācer", "sharp, keen, eager"), ("F.", "ācris", "sharp, keen, eager"), ("N.", "ācre", "sharp, keen, eager")],
    {"M.": acer_m, "F.": acer_fem, "N.": acer_n}, {"M.": "ācr", "F.": "ācr", "N.": "ācr"}, PAT,
    note="Only the nominative singular has three forms. ācer drops its e (ācris), but celer keeps it: celer, celeris, celere."))
charts.append(gender_chart("c16-potens", 16, "noun", "potēns, (gen.) potentis", "One ending in the nominative: the genitive shows the base",
    [("M. and F.", "potēns", "able, powerful"), ("N.", "potēns", "able, powerful")], {"M. and F.": pot_m, "N.": pot_n}, {"M. and F.": "potent", "N.": "potent"}, PAT,
    note="potēns serves every gender in the nominative; the neuter accusative is potēns too. Learn the genitive: potentis, base potent-."))

# ---- chapter 17: the relative pronoun
rel17 = T("Relative pronoun quī, quae, quod")
charts.append(gender_chart("c17-qui", 17, "pronoun", "quī, quae, quod", "The relative pronoun: who, which, that",
    [("M.", "quī", "who, that"), ("F.", "quae", "who, that"), ("N.", "quod", "which, that")], gcols(rel17), {"M.": "", "F.": "", "N.": ""}, REF,
    note="Gender and number from the word it refers to, case from its own clause: fēmina quam laudās, the woman whom you praise."))

# ---- chapter 18: laudō and moneō, present system passive
pp = T("Present passive (Ch. 18, 21)")
ip = T("Imperfect passive (Ch. 18, 21)")
fp = T("Future passive (Ch. 18, 21)")
charts.append(verb_chart("c18-present-passive", 18, "laudō and moneō: present passive", "Present passive, with the passive infinitive",
                         ["laudō", "moneō"], [("Present passive", pp, PERSONS), ("Infinitive", ipi, INFP)],
                         note="Passive endings: -or (-r), -ris, -tur, -mur, -minī, -ntur."))
charts.append(verb_chart("c18-imperfect-passive", 18, "laudō and moneō: imperfect passive", "Imperfect passive: -bā- and the passive endings",
                         ["laudō", "moneō"], [("Imperfect passive", ip, PERSONS)]))
charts.append(verb_chart("c18-future-passive", 18, "laudō and moneō: future passive", "Future passive: the tense sign -bi- (-bo-, -be-, -bu-) and the passive endings",
                         ["laudō", "moneō"], [("Future passive", fp, PERSONS)],
                         note="Watch the second singular: laudāberis, monēberis."))

# ---- chapter 19: perfect passive system of laudō; quis, quid
tpp = T("table@") if False else [t for k, t in tables.items() if t["head"][:3] == ["Perfect passive", "Pluperfect passive", "Future perfect passive"]][0]
rows = []
for key, lab, name, reflab in PERSONS:
    cells = []
    for c_i, h in enumerate(["Perfect passive", "Pluperfect passive", "Future perfect passive"]):
        ref = vcol(tpp, h)[reflab]                     # "laudātus, -a, -um sum"
        m = re.match(r"^(laudāt(?:us|ī)), -(a|ae), -(um|a) (\w+)$", ref)
        if not m:
            raise SystemExit("perfect passive cell %r" % ref)
        part, aux = m.group(1), m.group(4)
        sg = part.endswith("us")
        fem, neu = ("laudāta", "laudātum") if sg else ("laudātae", "laudāta")
        f = part + " " + aux
        cells.append(cell(f, REF, stem=part + " ", alts=[fem + " " + aux, neu + " " + aux, ref]))
    rows.append({"k": key, "label": lab, "name": name, "cells": cells})
charts.append({"id": "c19-perfect-passive", "ch": 19, "kind": "verb", "title": "laudō: the perfect passive system",
               "sub": "The participle laudātus, -a, -um with sum, eram, erō",
               "blocks": [{"label": "Perfect passive system", "cols": [{"w": "perfect", "entry": "laudātus sum", "gloss": "I was praised, I have been praised"},
                                                                    {"w": "pluperfect", "entry": "laudātus eram", "gloss": "I had been praised"},
                                                                    {"w": "future perfect", "entry": "laudātus erō", "gloss": "I shall have been praised"}],
                           "rows": rows}],
               "note": "The participle agrees with the subject: laudātus (a man), laudāta (a woman), laudātum (a thing); plural laudātī, laudātae, laudāta. Any of them is right here."})

rel = T("Relative pronoun quī, quae, quod")
line = [l for l in sec.split("\n") if l.startswith("Interrogative pronoun (Ch. 19)")][0]
# "singular quis (m./f.), quid (n.), cuius, cui, quem / quid, quō"
assert "quis (m./f.), quid (n.), cuius, cui, quem / quid, quō" in line, line
qs_mf = {"nom": "quis", "gen": "cuius", "dat": "cui", "acc": "quem", "abl": "quō"}
qs_n = {"nom": "quid", "gen": "cuius", "dat": "cui", "acc": "quid", "abl": "quō"}
lab = {k: l for k, l, n in CASES}
def qrow(key, block, vals):
    name = dict((k, n) for k, l, n in CASES)[key] + (" singular" if block == "Singular" else " plural")
    return {"k": key + ("s" if block == "Singular" else "p"), "label": lab[key], "name": name,
            "cells": [cell(v, s, stem="") for v, s in vals]}
sg_rows = [qrow(k, "Singular", [(qs_mf[k], PAT), (qs_n[k], PAT)]) for k in ["nom", "gen", "dat", "acc", "abl"]]
relp = {g: col(rel, g, block="Plural") for g in ("Masculine", "Feminine", "Neuter")}
pl_rows = [qrow(k, "Plural", [(relp[g][("Plural", lab[k])], REF) for g in ("Masculine", "Feminine", "Neuter")])
           for k in ["nom", "gen", "dat", "acc", "abl"]]
charts.append({"id": "c19-quis-quid", "ch": 19, "kind": "pronoun", "title": "quis, quid", "sub": "The interrogative pronoun: who? what?",
               "blocks": [{"label": "Singular", "cols": [{"w": "M. and F.", "entry": "quis", "gloss": "who?"}, {"w": "N.", "entry": "quid", "gloss": "what?"}], "rows": sg_rows},
                          {"label": "Plural", "cols": [{"w": "M.", "entry": "quī", "gloss": "who?"}, {"w": "F.", "entry": "quae", "gloss": "who?"}, {"w": "N.", "entry": "quae", "gloss": "what?"}], "rows": pl_rows}],
               "note": "The plural is the same as the relative pronoun quī, quae, quod."})
# the interrogative adjective: chapter 19's own, so an 8th grader (whose course starts at chapter 18) declines it too
charts.append(gender_chart("c19-qui-adj", 19, "pronoun", "quī? quae? quod?", "The interrogative adjective: which? what? what kind of?",
    [("M.", "quī", "which? what?"), ("F.", "quae", "which? what?"), ("N.", "quod", "which? what?")], gcols(rel17), {"M.": "", "F.": "", "N.": ""}, REF,
    note="The same forms as the relative pronoun, but it goes with a noun: quem librum legis? which book are you reading?"))

# ---- chapter 20: frūctus, cornū
t4 = T("Fourth declension (Ch. 20)")
def add_voc(forms):
    f = dict(forms)
    f[("Singular", "Voc.")] = forms[("Singular", "Nom.")]
    f[("Plural", "Voc.")] = forms[("Plural", "Nom.")]
    return f
charts.append(noun_chart("c20-fructus-cornu", 20, "frūctus and cornū", "Fourth declension",
    [{"w": "frūctus", "entry": "frūctus, frūctūs, m.", "gloss": "fruit", "forms": add_voc(col(t4, "frūctus")), "base": "frūct", "src": PAT},
     {"w": "cornū", "entry": "cornū, cornūs, n.", "gloss": "horn", "forms": add_voc(col(t4, "cornū")), "base": "corn", "src": REF}],
    False, note="Most fourth declension nouns are masculine like frūctus; the few neuters end in -ū like cornū."))
for _b in charts[-1]["blocks"]:                    # section 7 prints no fourth declension vocative: built, so "pattern"
    for _r in _b["rows"]:
        if _r.get("voc"):
            for _c in _r["cells"]:
                _c["src"] = PAT

# ---- chapter 21: agō, audiō, capiō, present system passive
charts.append(verb_chart("c21-present-passive", 21, "agō, audiō, capiō: present passive", "Present passive, with the passive infinitive",
                         ["agō", "audiō", "capiō"], [("Present passive", pp, PERSONS), ("Infinitive", ipi, INFP)],
                         note="The third conjugation's passive infinitive ends in -ī: agere becomes agī, capere becomes capī. The fourth ends in -īrī: audīre becomes audīrī."))
charts.append(verb_chart("c21-imperfect-passive", 21, "agō, audiō, capiō: imperfect passive", "Imperfect passive",
                         ["agō", "audiō", "capiō"], [("Imperfect passive", ip, PERSONS)]))
charts.append(verb_chart("c21-future-passive", 21, "agō, audiō, capiō: future passive", "Future passive",
                         ["agō", "audiō", "capiō"], [("Future passive", fp, PERSONS)],
                         note="Second singular: agēris (future) against ageris (present); only the long ē tells them apart."))

# ---- chapter 22: rēs, diēs
t5 = T("Fifth declension (Ch. 22)")
charts.append(noun_chart("c22-res-dies", 22, "rēs and diēs", "Fifth declension",
    [{"w": "rēs", "entry": "rēs, reī, f.", "gloss": "thing, matter", "forms": add_voc(col(t5, "rēs")), "base": "r", "src": REF},
     {"w": "diēs", "entry": "diēs, diēī, m.", "gloss": "day", "forms": add_voc(col(t5, "diēs")), "base": "di", "src": REF}],
    False, note="The e of the genitive and dative singular is long after a vowel (diēī) and short after a consonant (reī)."))

# ---------------------------------------------------------------- chapters 23 to 27
def forms_row(cid, t, verbs, spec, src=REF):
    """rows of whole forms read from the imperatives/infinitives/participles table: spec [(k, label, name, row title prefix)];
    "laudātus, -a, -um esse" becomes laudātus esse, with laudāta esse, laudātum esse and the printed text as other answers"""
    rows = []
    for key, lab, name, reflab in spec:
        cells = []
        for v in verbs:
            got = [ (r, x) for (b, r), x in col(t, VCOLS[v][0]).items() if r.startswith(reflab) ]
            if len(got) != 1:
                raise SystemExit("row %r for %s: %r" % (reflab, v, got))
            txt = got[0][1]
            alts = None
            m = re.match(r"^(\S+?)(us|ī), -(a|ae), -(um|a)( esse)?$", txt)
            if m:
                stem, end, rest = m.group(1), m.group(2), m.group(5) or ""
                f = stem + end + rest
                alts = [stem + "a" + rest, stem + "um" + rest, txt]
            elif ", " in txt:                               # laudāns, laudantis
                f = txt.split(", ")[0]
                alts = [txt]
            else:
                f = txt
            cells.append(cell(f, src, stem="", alts=alts))
        rows.append({"k": key, "label": lab, "name": name, "cells": cells})
    return rows

def whole_chart(cid, ch, title, sub, verbs, blocks, note=None):
    cols = [{"w": v, "entry": VCOLS[v][2], "gloss": VCOLS[v][3]} for v in verbs]
    c = {"id": cid, "ch": ch, "kind": "verb", "title": title, "sub": sub,
         "blocks": [{"label": bl, "cols": cols, "rows": rows} for bl, rows in blocks]}
    if note:
        c["note"] = note
    return c

PART = [("ppa", "Pres. act.", "present active participle", "Present active participle"),
        ("ppp", "Perf. pass.", "perfect passive participle", "Perfect passive participle"),
        ("fap", "Fut. act.", "future active participle", "Future active participle"),
        ("fpp", "Fut. pass.", "future passive participle", "Future passive participle")]
PART_EN = {"c23-participles-1": "laudāns, praising; laudātus, praised, having been praised; laudātūrus, about to praise; laudandus (the gerundive), to be praised, deserving to be praised. Any gender is right here.",
           "c23-participles-2": "agēns, leading; āctus, led, having been led; āctūrus, about to lead; agendus (the gerundive), to be led, deserving to be led. Any gender is right here."}
for cid, verbs, title in (("c23-participles-1", ["laudō", "moneō"], "laudō and moneō: the participles"),
                          ("c23-participles-2", ["agō", "audiō", "capiō"], "agō, audiō, capiō: the participles")):
    charts.append(whole_chart(cid, 23, title, "Present active, perfect passive, future active, future passive",
        verbs, [("Participle", forms_row(cid, ipi, verbs, PART))], note=PART_EN[cid]))
# the present participle declined: like potēns, but the ablative singular of a participle is -e
pres_m, _pres_f, pres_n = adj3("laudant", "laudāns", "laudāns", "laudāns")
for _g in (pres_m, pres_n):
    _g[("Singular", "Abl.")] = "laudante"
assert pres_m[("Singular", "Gen.")] == "laudantis" and pres_n[("Plural", "Nom.")] == "laudantia" and pres_m[("Plural", "Gen.")] == "laudantium"
charts.append(gender_chart("c23-laudans", 23, "noun", "laudāns, (gen.) laudantis", "The present participle declined: like potēns, but ablative singular -e",
    [("M. and F.", "laudāns", "praising"), ("N.", "laudāns", "praising")], {"M. and F.": pres_m, "N.": pres_n}, {"M. and F.": "laudant", "N.": "laudant"}, PAT,
    note="Like potēns, but as a participle the ablative singular is laudante (as a plain adjective, -ī). The other three participles decline like magnus."))

# chapter 24: the passive periphrastic: the gerundive with sum (built from the gerundive and sum's forms: "pattern")
ger = {r: x for (b, r), x in col(ipi, L).items() if r.startswith("Future passive participle")}
assert list(ger.values()) == ["laudandus, -a, -um"], ger
SUMF = {"present": vcol(tsum, "Present"), "imperfect": vcol(tsum, "Imperfect"), "future": vcol(tsum, "Future")}
prow = []
for key, lab, name, reflab in PERSONS:
    pl = reflab.startswith("Pl.")
    part = "laudandī" if pl else "laudandus"
    fem, neu = ("laudandae", "laudanda") if pl else ("laudanda", "laudandum")
    cells = []
    for tn in ("present", "imperfect", "future"):
        aux = SUMF[tn][reflab]
        cells.append(cell(part + " " + aux, PAT, stem=part + " ", alts=[fem + " " + aux, neu + " " + aux]))
    prow.append({"k": key, "label": lab, "name": name, "cells": cells})
charts.append({"id": "c24-periphrastic", "ch": 24, "kind": "verb", "title": "laudandus sum: the passive periphrastic",
               "sub": "The gerundive with sum: what has to be done",
               "blocks": [{"label": "Passive periphrastic", "cols": [{"w": "present", "entry": "laudandus sum", "gloss": "I must be praised"},
                                                                    {"w": "imperfect", "entry": "laudandus eram", "gloss": "I had to be praised"},
                                                                    {"w": "future", "entry": "laudandus erō", "gloss": "I shall have to be praised"}],
                           "rows": prow}],
               "note": "The gerundive agrees with the subject, like an adjective: laudanda (a woman), laudandum (a thing). The person by whom it must be done goes in the dative: mihi laudandus est."})

INF = [("ipa", "Pres. act.", "present active infinitive", "Present active infinitive"),
       ("ipp", "Pres. pass.", "present passive infinitive", "Present passive infinitive"),
       ("ifa", "Perf. act.", "perfect active infinitive", "Perfect active infinitive"),
       ("ifp", "Perf. pass.", "perfect passive infinitive", "Perfect passive infinitive"),
       ("iua", "Fut. act.", "future active infinitive", "Future active infinitive")]
INF_EN = {"c25-infinitives-1": "laudāre, to praise; laudārī, to be praised; laudāvisse, to have praised; laudātus esse, to have been praised; laudātūrus esse, to be about to praise. Rare: laudātum īrī, to be about to be praised.",
          "c25-infinitives-2": "Any gender of the participle is right. In indirect statement the present infinitive is the same time as the main verb, the perfect earlier, the future later: dīcit eum agere, ēgisse, āctūrum esse."}
for cid, verbs, title in (("c25-infinitives-1", ["laudō", "moneō"], "laudō and moneō: the infinitives"),
                          ("c25-infinitives-2", ["agō", "audiō", "capiō"], "agō, audiō, capiō: the infinitives")):
    charts.append(whole_chart(cid, 25, title, "Active: present, perfect, future. Passive: present, perfect",
        verbs, [("Infinitive", forms_row(cid, ipi, verbs, INF))], note=INF_EN[cid]))

# chapters 26 and 27: comparison (Wheelock's lists: "pattern", from general knowledge)
def cmp_chart(cid, ch, title, sub, rows_spec, note, sup_entry="-issimus, -a, -um", label="Nominative, masculine"):
    rows = []
    for spec in rows_spec:                     # (positive, comparative, superlative, gloss[, {form: other right answers}])
        pos, comp, sup, gloss = spec[:4]
        alts = spec[4] if len(spec) > 4 else {}
        rows.append({"k": re.sub(r"[^a-z]", "", pos.lower().translate(str.maketrans("āēīōū", "aeiou"))), "label": pos, "name": pos.strip("()") + " (" + gloss + ")",
                     "cells": [cell(comp, PAT, stem="", alts=alts.get(comp)), cell(sup, PAT, stem="", alts=alts.get(sup))]})
    return {"id": cid, "ch": ch, "kind": "adjective", "title": title, "sub": sub,
            "blocks": [{"label": label, "cols": [{"w": "comparative", "entry": "-ior, -ius", "gloss": "more ..., -er"},
                                                {"w": "superlative", "entry": sup_entry, "gloss": "most ..., very ..."}],
                        "rows": rows}], "note": note}
charts.append(cmp_chart("c26-comparison", 26, "Comparison of adjectives", "cārus, cārior, cārissimus and the others",
    [("cārus", "cārior", "cārissimus", "dear"), ("longus", "longior", "longissimus", "long"), ("fortis", "fortior", "fortissimus", "brave"),
     ("fēlīx", "fēlīcior", "fēlīcissimus", "lucky"), ("potēns", "potentior", "potentissimus", "powerful"), ("sapiēns", "sapientior", "sapientissimus", "wise")],
    "fortior, braver, rather brave, too brave; fortissimus, bravest, very brave. Than: quam (fortior quam ego) or the ablative alone (fortior mē). quam fortissimus: as brave as possible."))

# chapter 26: the comparative fortior, fortius (third declension, not an i-stem: "pattern", from the rule)
FORT = {"M. and F.": {}, "N.": {}}
for bl, cases in (("Singular", [("Nom.", "fortior", "fortius"), ("Gen.", "fortiōris", "fortiōris"), ("Dat.", "fortiōrī", "fortiōrī"),
                                ("Acc.", "fortiōrem", "fortius"), ("Abl.", "fortiōre", "fortiōre")]),
                  ("Plural", [("Nom.", "fortiōrēs", "fortiōra"), ("Gen.", "fortiōrum", "fortiōrum"), ("Dat.", "fortiōribus", "fortiōribus"),
                              ("Acc.", "fortiōrēs", "fortiōra"), ("Abl.", "fortiōribus", "fortiōribus")])):
    for lab, mf, n in cases:
        FORT["M. and F."][(bl, lab)] = mf
        FORT["N."][(bl, lab)] = n
charts.append(gender_chart("c26-fortior", 26, "noun", "fortior, fortius", "The comparative: third declension, but not an i-stem",
    [("M. and F.", "fortior", "braver, stronger"), ("N.", "fortius", "braver, stronger")], FORT,
    {"M. and F.": "forti", "N.": "forti"}, PAT,
    note="Not an i-stem: fortiōre, fortiōrum, fortiōra. The superlative fortissimus goes like magnus."))

# chapter 26: quīdam, with the genitive and dative its vocabulary entry prints (like c13-quisque)
charts.append(gender_chart("c26-quidam", 26, "pronoun", "quīdam, quaedam, quiddam", "A certain one, someone: the forms the chapter's word list gives",
    [("M.", "quīdam", "a certain one, someone"), ("F.", "quaedam", "a certain one, someone"), ("N.", "quiddam", "a certain thing, something")],
    {"M.": {("Singular", "Nom."): "quīdam", ("Singular", "Gen."): "cuiusdam", ("Singular", "Dat."): "cuidam"},
     "F.": {("Singular", "Nom."): "quaedam", ("Singular", "Gen."): "cuiusdam", ("Singular", "Dat."): "cuidam"},
     "N.": {("Singular", "Nom."): "quiddam", ("Singular", "Gen."): "cuiusdam", ("Singular", "Dat."): "cuidam"}},
    {"M.": "", "F.": "", "N.": ""}, PAT, alts={"quiddam": ["quoddam"]},
    note="quī, quae, quod with -dam on every form; m becomes n before d: quendam, quandam. The neuter is quiddam as a pronoun, quoddam as an adjective: quoddam dōnum, a certain gift."))

# chapter 27: irregular comparison
charts.append(cmp_chart("c27-irregular", 27, "Irregular comparison", "bonus, melior, optimus and the others",
    [("bonus", "melior", "optimus", "good"), ("magnus", "maior", "maximus", "great"), ("malus", "peior", "pessimus", "bad"),
     ("multus", "plūs", "plūrimus", "much"), ("parvus", "minor", "minimus", "small"), ("(prae, prō)", "prior", "prīmus", "in front of, before"),
     ("superus", "superior", "summus", "above", {"summus": ["suprēmus"]})],
    "Neuters: melius, maius, peius, minus, prius, superius. plūs is a neuter noun: plūs pecūniae, more money. prior (former) and prīmus have no adjective before them. summus or suprēmus.",
    sup_entry="-us, -a, -um", label="Nominative, masculine (plūs: neuter)"))
charts.append(cmp_chart("c27-errimus", 27, "-errimus and -illimus", "Adjectives in -er, and six in -lis",
    [("līber", "līberior", "līberrimus", "free"), ("pulcher", "pulchrior", "pulcherrimus", "beautiful"), ("ācer", "ācrior", "ācerrimus", "sharp"),
     ("facilis", "facilior", "facillimus", "easy"), ("difficilis", "difficilior", "difficillimus", "difficult"), ("similis", "similior", "simillimus", "like"),
     ("dissimilis", "dissimilior", "dissimillimus", "unlike"), ("gracilis", "gracilior", "gracillimus", "slender"), ("humilis", "humilior", "humillimus", "lowly")],
    "Adjectives in -er add -rimus to the nominative: pulcherrimus. These six in -lis add -limus to the base: facillimus.",
    sup_entry="-rimus, -limus"))
# chapter 27: plūs, a neuter noun in the singular and an adjective in the plural (Wheelock's paradigm: "pattern")
def case_row(key, block, vals):          # like qrow, without the module-level lab (a later loop reuses that name)
    labs = {k: (l, n) for k, l, n in CASES}
    return {"k": key + ("s" if block == "Singular" else "p"), "label": labs[key][0],
            "name": labs[key][1] + (" singular" if block == "Singular" else " plural"), "cells": [cell(v, sr, stem="") for v, sr in vals]}
charts.append({"id": "c27-plus", "ch": 27, "kind": "adjective", "title": "plūs", "sub": "more: a noun in the singular, an adjective in the plural",
               "blocks": [{"label": "Singular", "cols": [{"w": "N.", "entry": "plūs", "gloss": "more"}],
                           "rows": [case_row(k, "Singular", [(f, PAT)]) for k, f in (("nom", "plūs"), ("gen", "plūris"), ("acc", "plūs"), ("abl", "plūre"))]},
                          {"label": "Plural", "cols": [{"w": "M. and F.", "entry": "plūrēs", "gloss": "more"}, {"w": "N.", "entry": "plūra", "gloss": "more"}],
                           "rows": [case_row(k, "Plural", [(mf, PAT), (n, PAT)]) for k, mf, n in
                                    (("nom", "plūrēs", "plūra"), ("gen", "plūrium", "plūrium"), ("dat", "plūribus", "plūribus"),
                                     ("acc", "plūrēs", "plūra"), ("abl", "plūribus", "plūribus"))]}],
               "note": "The singular has no dative and is a neuter noun with the genitive: plūs pecūniae, more money. The plural goes with a noun: plūrēs puellae, more girls. Genitive plural -ium."})

# ---------------------------------------------------------------- chapters 28 to 40 (Latin III)
# chapter 28: the present subjunctive, active and passive, of the five model verbs ("We fear a liar")
psa = T("Present subjunctive active (Ch. 28)")
psp = T("Present subjunctive passive (Ch. 28)")
# one chart per voice: a column of twelve different endings would need more tiles than the number keys hold
charts.append(verb_chart("c28-subj-active-1", 28, "laudō and moneō: present subjunctive active", "We fear a liar: e in the 1st, ea in the 2nd",
                         ["laudō", "moneō"], [("Present subjunctive active", psa, PERSONS)],
                         note="Jussive: laudēmus, let us praise; laudet, let him praise. Purpose: ut laudet, so that he may praise; nē, so that ... not."))
charts.append(verb_chart("c28-subj-active-2", 28, "agō, audiō, capiō: present subjunctive active", "We fear a liar: a in the 3rd, ia in the 4th and -iō",
                         ["agō", "audiō", "capiō"], [("Present subjunctive active", psa, PERSONS)],
                         note="The 1st singular looks like the future: agam, audiam, capiam. Purpose: veniunt ut audiant, they come (in order) to hear."))
charts.append(verb_chart("c28-subj-passive-1", 28, "laudō and moneō: present subjunctive passive", "The passive endings on the same vowels: e and ea",
                         ["laudō", "moneō"], [("Present subjunctive passive", psp, PERSONS)],
                         note="Purpose: ut laudētur, so that he may be praised. Jussive: nē moneantur, let them not be warned."))
charts.append(verb_chart("c28-subj-passive-2", 28, "agō, audiō, capiō: present subjunctive passive", "The passive endings on the same vowels: a and ia",
                         ["agō", "audiō", "capiō"], [("Present subjunctive passive", psp, PERSONS)],
                         note="The 1st singular looks like the future passive: agar, audiar, capiar."))

# chapter 29: the imperfect subjunctive (the present infinitive + the endings), and sum and possum in the subjunctive
isa = T("Imperfect subjunctive active (Ch. 29)")
isp = T("Imperfect subjunctive passive (Ch. 29)")
charts.append(verb_chart("c29-impf-active-1", 29, "laudō and moneō: imperfect subjunctive active", "The present infinitive + -m, -s, -t: laudāre-m, monēre-m",
                         ["laudō", "moneō"], [("Imperfect subjunctive active", isa, PERSONS)],
                         note="Result: tam fortis erat ut omnēs eum laudārent, he was so brave that all praised him. Negative result: ut ... nōn."))
charts.append(verb_chart("c29-impf-active-2", 29, "agō, audiō, capiō: imperfect subjunctive active", "The present infinitive + the endings: agere-m, audīre-m, capere-m",
                         ["agō", "audiō", "capiō"], [("Imperfect subjunctive active", isa, PERSONS)],
                         note="After a past verb: vēnērunt ut audīrent, they came (in order) to hear. Purpose has nē, result ut ... nōn."))
charts.append(verb_chart("c29-impf-passive-1", 29, "laudō and moneō: imperfect subjunctive passive", "The present active infinitive + the passive endings: laudāre-r, monēre-r",
                         ["laudō", "moneō"], [("Imperfect subjunctive passive", isp, PERSONS)],
                         note="The e is long, except before final -r and before -ntur: laudārer, laudārēris, laudārentur."))
charts.append(verb_chart("c29-impf-passive-2", 29, "agō, audiō, capiō: imperfect subjunctive passive", "The present active infinitive + the passive endings: agere-r, audīre-r, capere-r",
                         ["agō", "audiō", "capiō"], [("Imperfect subjunctive passive", isp, PERSONS)],
                         note="Result signals ita, sīc, tam, tantus: tanta erat turba ut nōn audīrētur, the crowd was so great that he was not heard."))
for cid, t, verb, sub, (pres, impf), stems, be, note in (
        ("c29-sum", tsum, "sum", "sum, esse, fuī, futūrum, be", ("sim", "essem"), ("", "ess"), "be",
         "Present: sim, sīs, sit, with i all through. Imperfect: the infinitive esse + -m, -s, -t: essem, essēs, esset."),
        ("c29-possum", tpos, "possum", "possum, posse, potuī, be able, can", ("possim", "possem"), ("poss", "poss"), "be able, can",
         "possim is pot- + sim (t becomes s before s). possem is the infinitive posse + -m, like essem.")):
    charts.append(tense_chart(cid, 29, verb + ": present and imperfect subjunctive", sub, "Subjunctive",
        [("present subjunctive", pres, be), ("imperfect subjunctive", impf, be)],   # the verb's meaning: the English depends on the clause
        {"present subjunctive": vcol(t, "Pres. subj."), "imperfect subjunctive": vcol(t, "Impf. subj.")},
        {"present subjunctive": stems[0], "imperfect subjunctive": stems[1]}, note=note))

# chapter 30: the perfect and pluperfect subjunctive, active and passive; indirect questions; sequence of tenses
pfs = T("Perfect subjunctive active (Ch. 30)")
pls = tables["Pluperfect subjunctive active (Ch. 30): perfect infinitive plus personal endings"]   # the imperatives table below takes the same title
PERF = {"laudō": "laudāv", "moneō": "monu", "agō": "ēg", "audiō": "audīv", "capiō": "cēp"}
charts.append(verb_chart("c30-perf-active-1", 30, "laudō and moneō: perfect subjunctive active", "The perfect stem + -erim, -erīs, -erit: laudāv-erim, monu-erim",
                         ["laudō", "moneō"], [("Perfect subjunctive active", pfs, PERSONS)], stems=PERF,
                         note="Like the future perfect, but -erim in the 1st singular and a long ī: laudāverīmus. Indirect question: rogant quid laudāverim, they ask what I praised."))
charts.append(verb_chart("c30-perf-active-2", 30, "agō, audiō, capiō: perfect subjunctive active", "The perfect stem + the same endings: ēg-erim, audīv-erim, cēp-erim",
                         ["agō", "audiō", "capiō"], [("Perfect subjunctive active", pfs, PERSONS)], stems=PERF,
                         note="After a present or future main verb: present subjunctive for the same time (sciō quid agās), perfect for earlier (quid ēgerīs), āctūrus sīs for later."))
charts.append(verb_chart("c30-plupf-active-1", 30, "laudō and moneō: pluperfect subjunctive active", "The perfect active infinitive + the endings: laudāvisse-m, laudāvissē-s",
                         ["laudō", "moneō"], [("Pluperfect subjunctive active", pls, PERSONS)], stems=PERF,
                         note="After a past main verb, an earlier time: rogāvērunt quid laudāvissem, they asked what I had praised."))
charts.append(verb_chart("c30-plupf-active-2", 30, "agō, audiō, capiō: pluperfect subjunctive active", "The perfect active infinitive + the endings: ēgisse-m, audīvisse-m, cēpisse-m",
                         ["agō", "audiō", "capiō"], [("Pluperfect subjunctive active", pls, PERSONS)], stems=PERF,
                         note="After a past main verb: imperfect subjunctive for the same time (scīvī quid agerēs), pluperfect for earlier (quid ēgissēs), āctūrus essēs for later."))
# the passive: the participle with sim and essem (section 7 gives the rule in a sentence; sim and essem from sum's table)
line = [l for l in sec.split("\n") if l.startswith("Perfect and pluperfect subjunctive passive:")][0]
assert "(laudātus sim)" in line and "(laudātus essem)" in line, line
rows = []
for key, lab, name, reflab in PERSONS:
    cells = []
    for aux in (vcol(tsum, "Pres. subj.")[reflab], vcol(tsum, "Impf. subj.")[reflab]):
        part = "laudātus" if reflab.startswith("Sg.") else "laudātī"
        fem, neu = ("laudāta", "laudātum") if part == "laudātus" else ("laudātae", "laudāta")
        cells.append(cell(part + " " + aux, PAT, stem=part + " ", alts=[fem + " " + aux, neu + " " + aux]))
    rows.append({"k": key, "label": lab, "name": name, "cells": cells})
charts.append({"id": "c30-passive", "ch": 30, "kind": "verb", "title": "laudō: perfect and pluperfect subjunctive passive",
               "sub": "The participle laudātus, -a, -um with sim and with essem",
               "blocks": [{"label": "Subjunctive passive", "cols": [{"w": "perfect subjunctive passive", "entry": "laudātus sim", "gloss": "be praised"},
                                                                  {"w": "pluperfect subjunctive passive", "entry": "laudātus essem", "gloss": "be praised"}],
                           "rows": rows}],
               "note": "The participle agrees with the subject: laudāta sit, laudātum sit. Indirect question: nescit cūr laudātus sīs, he does not know why you were praised."})
# sum and possum: the perfect stem + -erim, the perfect infinitive + -m (the same endings as laudō's: read from its columns)
def perf_endings(t, stem):
    return {r: f[len(stem):] for r, f in vcol(t, L).items()}
ERIM, ISSEM = perf_endings(pfs, "laudāv"), perf_endings(pls, "laudāv")
for cid, verb, sub, stem, be, note in (
        ("c30-sum", "sum", "sum, esse, fuī, futūrum, be", "fu", "be",
         "The perfect stem fu- + -erim; the perfect infinitive fuisse + -m. Indirect question: rogat ubi fuerīs, he asks where you have been."),
        ("c30-possum", "possum", "possum, posse, potuī, be able, can", "potu", "be able, can",
         "The perfect stem potu- + -erim; the perfect infinitive potuisse + -m. rogāvit cūr nōn potuissent, he asked why they had not been able.")):
    charts.append(tense_chart(cid, 30, verb + ": perfect and pluperfect subjunctive", sub, "Subjunctive",
        [("perfect subjunctive", stem + "erim", be), ("pluperfect subjunctive", stem + "issem", be)],
        {"perfect subjunctive": {r: stem + e for r, e in ERIM.items()}, "pluperfect subjunctive": {r: stem + e for r, e in ISSEM.items()}},
        {"perfect subjunctive": stem, "pluperfect subjunctive": stem}, src=PAT, note=note))

# the sequence of tenses in an indirect question, on agō: the tense of the subjunctive follows the main verb and the time
fap_ago = [x for (b, r), x in col(ipi, A).items() if r.startswith("Future active participle")][0]   # "āctūrus, -a, -um"
assert fap_ago == "āctūrus, -a, -um", fap_ago
def after_cells(aux_col):
    out = {}
    for key, lab, name, reflab in PERSONS:
        aux = vcol(tsum, aux_col)[reflab]
        part = "āctūrus" if reflab.startswith("Sg.") else "āctūrī"
        fem, neu = ("āctūra", "āctūrum") if part == "āctūrus" else ("āctūrae", "āctūra")
        out[reflab] = cell(part + " " + aux, PAT, stem=part + " ", alts=[fem + " " + aux, neu + " " + aux])
    return out
for cid, title, sub, blabel, same, before, after, glosses, note in (
        ("c30-sequence-primary", "agō: primary sequence", "After a present or future main verb: sciunt quid agam, ēgerim, āctūrus sim", "Primary sequence",
         (psa, "ag"), (pfs, "ēg"), "Pres. subj.", ("am doing", "did", "will do"),
         "sciunt quid agās, they know what you are doing; quid ēgerīs, what you did; quid āctūrus sīs, what you will do."),
        ("c30-sequence-secondary", "agō: secondary sequence", "After a past main verb: scīvērunt quid agerem, ēgissem, āctūrus essem", "Secondary sequence",
         (isa, "ag"), (pls, "ēg"), "Impf. subj.", ("was doing", "had done", "would do"),
         "scīvērunt quid agerēs, they knew what you were doing; quid ēgissēs, what you had done; quid āctūrus essēs, what you would do.")):
    aft = after_cells(after)
    rows = []
    for key, lab, name, reflab in PERSONS:
        rows.append({"k": key, "label": lab, "name": name,
                     "cells": [cell(vcol(same[0], A)[reflab], REF, stem=same[1]), cell(vcol(before[0], A)[reflab], REF, stem=before[1]), aft[reflab]]})
    charts.append({"id": cid, "ch": 30, "kind": "verb", "title": title, "sub": sub,
                   "blocks": [{"label": blabel, "cols": [{"w": "same time", "entry": rows[0]["cells"][0]["f"], "gloss": glosses[0]},
                                                         {"w": "time before", "entry": rows[0]["cells"][1]["f"], "gloss": glosses[1]},
                                                         {"w": "time after", "entry": rows[0]["cells"][2]["f"], "gloss": glosses[2]}],
                               "rows": rows}],
                   "note": note})

# chapter 31: ferō, ferre, tulī, lātum, the whole verb (Wheelock gives every form); cum clauses in the notes. Only the
# present indicative is a section 7 table; the rest is agō's (its 3rd conjugation model) on fer-, tul- and lāt-, with
# the forms Wheelock marks irregular: fers, fert, fertis, ferris, fertur, fer, ferte, ferre, ferrī, ferrem, ferrer
PRA, IMA, FUA = T("Present (Ch. 1, 8, 10)"), T("Imperfect (Ch. 5, 8, 10)"), T("Future (Ch. 5, 8, 10)")
PRP, IMP, FUP = T("Present passive (Ch. 18, 21)"), T("Imperfect passive (Ch. 18, 21)"), T("Future passive (Ch. 18, 21)")
tirr = [t for k, t in tables.items() if t["head"] and t["head"][0].startswith("ferō, ferre, tulī, lātum")][0]
FERO = "ferō, ferre, tulī, lātum, carry"
def fer_col(t, old, new, fix=None):
    """agō's column with old (ag, ēg, ager) turned into new (fer, tul, ferr); fix: {"Sg. 2": form} for the irregulars"""
    out = {}
    for r, f in vcol(t, A).items():
        if not f.startswith(old):
            raise SystemExit("ferō from %r: %r" % (old, f))
        out[r] = new + f[len(old):]
    out.update(fix or {})
    return out
def fero_chart(cid, title, sub, blabel, cols, note):
    """cols: [(w, gloss, {reflab: form}, stem or {"sg": stem, "pl": stem}, src, alts(reflab, form) or None)]"""
    rows = []
    for key, lab, name, reflab in PERSONS:
        cells = []
        for w, g, forms, stem, src, alts in cols:
            st = stem if isinstance(stem, str) else stem["sg" if reflab.startswith("Sg.") else "pl"]
            cells.append(cell(forms[reflab], src, stem=st, alts=alts(reflab, forms[reflab]) if alts else None))
        rows.append({"k": key, "label": lab, "name": name, "cells": cells})
    c = {"id": cid, "ch": 31, "kind": "verb", "title": title, "sub": sub,
         "blocks": [{"label": blabel, "cols": [{"w": w, "entry": forms["Sg. 1"], "gloss": g} for w, g, forms, stem, src, alts in cols],
                     "rows": rows}]}
    if note:
        c["note"] = note
    return c
pres_act = vcol(tirr, "ferō, ferre, tulī, lātum")
assert list(pres_act.values()) == ["ferō", "fers", "fert", "ferimus", "fertis", "ferunt"], pres_act
pres_pas = fer_col(PRP, "ag", "fer", {"Sg. 2": "ferris", "Sg. 3": "fertur"})
def lat(aux_t, aux_col):
    forms = {}
    for r, aux in vcol(aux_t, aux_col).items():
        forms[r] = ("lātus " if r.startswith("Sg.") else "lātī ") + aux
    return forms
def lat_alts(reflab, f):
    part, aux = f.split(" ")
    return ["lāta " + aux, "lātum " + aux] if part == "lātus" else ["lātae " + aux, "lāta " + aux]
def ere(reflab, f):
    return ["tulēre"] if reflab == "Pl. 3" else None
charts.append(fero_chart("c31-fero-active", "ferō: present, imperfect, future active", "Like agō, but fers, fert, fertis: no i before s and t", "Active",
    [("present", "carry", pres_act, "fer", REF, None),
     ("imperfect", "was carrying", fer_col(IMA, "ag", "fer"), "fer", PAT, None),
     ("future", "will carry", fer_col(FUA, "ag", "fer"), "fer", PAT, None)],
    "Only the present has short forms: fers, fert, fertis, beside agis, agit, agitis. ferēbam and feram, ferēs go like agēbam and agam, agēs."))
charts.append(fero_chart("c31-fero-passive", "ferō: present, imperfect, future passive", "Like agor, but ferris, fertur: no i or e before r and t", "Passive",
    [("present", "am carried", pres_pas, "fer", PAT, None),
     ("imperfect", "was carried", fer_col(IMP, "ag", "fer"), "fer", PAT, None),
     ("future", "will be carried", fer_col(FUP, "ag", "fer"), "fer", PAT, None)],
    "Beside ageris, agitur: ferris, fertur. The rest is regular: ferimur, feriminī, feruntur; ferēbar; ferar, ferēris."))
charts.append(fero_chart("c31-fero-perfect", "ferō: perfect, pluperfect, future perfect active", "The 3rd principal part tulī gives the stem tul-", "Active",
    [("perfect", "carried", fer_col(tperf, "ēg", "tul"), "tul", PAT, ere),
     ("pluperfect", "had carried", fer_col(tplpf, "ēg", "tul"), "tul", PAT, None),
     ("future perfect", "will have carried", fer_col(tfpf, "ēg", "tul"), "tul", PAT, None)],
    "The perfect system is regular: tulī, tulistī; tuleram; tulerō, tuleris, but tulerint. tulēre is right for tulērunt too."))
charts.append(fero_chart("c31-fero-perfect-passive", "ferō: perfect, pluperfect, future perfect passive", "The participle lātus, -a, -um with sum, eram, erō", "Passive",
    [("perfect", "was carried", lat(tsum, "Present"), {"sg": "lātus ", "pl": "lātī "}, PAT, lat_alts),
     ("pluperfect", "had been carried", lat(tsum, "Imperfect"), {"sg": "lātus ", "pl": "lātī "}, PAT, lat_alts),
     ("future perfect", "will have been carried", lat(tsum, "Future"), {"sg": "lātus ", "pl": "lātī "}, PAT, lat_alts)],
    "lātus comes from the 4th principal part lātum, and agrees with the subject: lāta est (a woman), lātum est (a thing). Any of them is right here."))
charts.append(fero_chart("c31-fero-subj-1", "ferō: present and imperfect subjunctive", "Present feram, ferās (like agam, agās); imperfect ferre + -m", "Subjunctive active",
    [("present subjunctive", "carry", fer_col(psa, "ag", "fer"), "fer", PAT, None),
     ("imperfect subjunctive", "carry", fer_col(isa, "ager", "ferr"), "fer", PAT, None)],
    "Time: cum haec ferret, when he was carrying these things. Cause: cum haec ferat, since he carries these things. Concession: cum haec ferret, tamen ..., although he carried these things, still ..."))
charts.append(fero_chart("c31-fero-subj-2", "ferō: perfect and pluperfect subjunctive", "tul- + -erim; the perfect infinitive tulisse + -m", "Subjunctive active",
    [("perfect subjunctive", "carry", fer_col(pfs, "ēg", "tul"), "tul", PAT, None),
     ("pluperfect subjunctive", "carry", fer_col(pls, "ēg", "tul"), "tul", PAT, None)],
    "cum + subjunctive: when (circumstance), since, although. cum + indicative: when (the very time): cum vēnit, tulit, when he came, he brought it."))
charts.append(fero_chart("c31-fero-subj-passive-1", "ferō: present and imperfect subjunctive passive", "Present ferar, ferāris; imperfect ferre + -r: ferrer", "Subjunctive passive",
    [("present subjunctive", "be carried", fer_col(psp, "ag", "fer"), "fer", PAT, None),
     ("imperfect subjunctive", "be carried", fer_col(isp, "ager", "ferr"), "fer", PAT, None)],
    "cum auxilium ferrētur, when help was being brought. The imperfect is built on the active infinitive ferre, not on ferrī."))
charts.append(fero_chart("c31-fero-subj-passive-2", "ferō: perfect and pluperfect subjunctive passive", "The participle lātus, -a, -um with sim and with essem", "Subjunctive passive",
    [("perfect subjunctive", "be carried", lat(tsum, "Pres. subj."), {"sg": "lātus ", "pl": "lātī "}, PAT, lat_alts),
     ("pluperfect subjunctive", "be carried", lat(tsum, "Impf. subj."), {"sg": "lātus ", "pl": "lātī "}, PAT, lat_alts)],
    "cum auxilium lātum esset, when help had been brought. Any gender of lātus is right here."))
# the imperative, the infinitives and the participles: whole words (two charts: at most ten tiles a column)
def fw(f, alts=None):
    return cell(f, PAT, stem="", alts=alts)
FCOL = [{"w": "ferō", "entry": FERO.rsplit(", ", 1)[0], "gloss": "carry"}]
charts.append({"id": "c31-fero-infinitives", "ch": 31, "kind": "verb", "title": "ferō: the imperative and infinitives", "sub": "fer, ferte, ferre, ferrī: shorter than age, agite, agere, agī",
               "blocks": [{"label": "Imperative", "cols": FCOL, "rows": [
                              {"k": "imps", "label": "Sg.", "name": "imperative singular", "cells": [fw("fer")]},
                              {"k": "impp", "label": "Pl.", "name": "imperative plural", "cells": [fw("ferte")]}]},
                          {"label": "Infinitive", "cols": FCOL, "rows": [
                              {"k": "ipa", "label": "Pres. act.", "name": "present active infinitive", "cells": [fw("ferre")]},
                              {"k": "ipp", "label": "Pres. pass.", "name": "present passive infinitive", "cells": [fw("ferrī")]},
                              {"k": "ifa", "label": "Perf. act.", "name": "perfect active infinitive", "cells": [fw("tulisse")]},
                              {"k": "ifp", "label": "Perf. pass.", "name": "perfect passive infinitive", "cells": [fw("lātus esse", ["lāta esse", "lātum esse"])]},
                              {"k": "iua", "label": "Fut. act.", "name": "future active infinitive", "cells": [fw("lātūrus esse", ["lātūra esse", "lātūrum esse"])]}]}],
               "note": "fer, carry! ferte, carry! (like dīc, dūc, fac). ferre, to carry; ferrī, to be carried; tulisse, to have carried; lātus esse, to have been carried; lātūrus esse, to be about to carry."})
charts.append({"id": "c31-fero-participles", "ch": 31, "kind": "verb", "title": "ferō: the participles", "sub": "ferēns, lātus, lātūrus, ferendus",
               "blocks": [{"label": "Participle", "cols": FCOL, "rows": [
                              {"k": "ppa", "label": "Pres. act.", "name": "present active participle", "cells": [fw("ferēns", ["ferēns, ferentis"])]},
                              {"k": "ppp", "label": "Perf. pass.", "name": "perfect passive participle", "cells": [fw("lātus", ["lāta", "lātum"])]},
                              {"k": "fap", "label": "Fut. act.", "name": "future active participle", "cells": [fw("lātūrus", ["lātūra", "lātūrum"])]},
                              {"k": "fpp", "label": "Fut. pass.", "name": "future passive participle", "cells": [fw("ferendus", ["ferenda", "ferendum"])]}]}],
               "note": "ferēns, carrying (gen. ferentis); lātus, carried, having been carried; lātūrus, about to carry; ferendus (the gerundive), to be carried. Any gender is right here."})

# chapter 32: adverbs, formed and compared (Wheelock's lists, which the second source gives: "pattern"); volō, nōlō, mālō
def adv_chart(cid, title, sub, rows_spec, note, entries=("-ē, -iter", "-ius", "-issimē"), glosses=("...-ly", "more ...-ly", "most ...-ly")):
    rows = []
    for adj, adv, comp, sup, gloss, *more in rows_spec:      # more: [{form: other right answers}]
        alts = more[0] if more else {}
        rows.append({"k": re.sub(r"[^a-z]", "", adj.lower().translate(str.maketrans("āēīōū", "aeiou"))) or "pro", "label": adj,
                     "name": adj.strip("()") + " (" + gloss + ")",
                     "cells": [cell(f.strip("()"), PAT, stem="", alts=alts.get(f), given=f.startswith("(")) for f in (adv, comp, sup)]})   # (prō): shown, not asked
    return {"id": cid, "ch": 32, "kind": "adjective", "title": title, "sub": sub,
            "blocks": [{"label": "Adverb from the adjective", "cols": [{"w": "adverb", "entry": entries[0], "gloss": glosses[0]},
                                                                     {"w": "comparative", "entry": entries[1], "gloss": glosses[1]},
                                                                     {"w": "superlative", "entry": entries[2], "gloss": glosses[2]}],
                        "rows": rows}], "note": note}
charts.append(adv_chart("c32-adverbs", "Adverbs: formed and compared", "1st and 2nd declension -ē; 3rd declension -iter, -ter",
    [("longus", "longē", "longius", "longissimē", "long"), ("līber", "līberē", "līberius", "līberrimē", "free"),
     ("pulcher", "pulchrē", "pulchrius", "pulcherrimē", "beautiful"), ("fortis", "fortiter", "fortius", "fortissimē", "brave"),
     ("celer", "celeriter", "celerius", "celerrimē", "swift"), ("ācer", "ācriter", "ācrius", "ācerrimē", "sharp"),
     ("fēlīx", "fēlīciter", "fēlīcius", "fēlīcissimē", "lucky"), ("sapiēns", "sapienter", "sapientius", "sapientissimē", "wise"),
     ("facilis", "facile", "facilius", "facillimē", "easy")],
    "Comparative: the neuter of the comparative adjective, fortius. Superlative in -ē: fortissimē. Note sapienter and facile."))
charts.append(adv_chart("c32-adverbs-irregular", "Adverbs: irregular comparison", "From the adjectives with irregular comparison (chapter 27)",
    [("bonus", "bene", "melius", "optimē", "good"), ("malus", "male", "peius", "pessimē", "bad"),
     ("magnus", "magnopere", "magis", "maximē", "great"), ("parvus", "parum", "minus", "minimē", "small"),
     ("multus", "multum", "plūs", "plūrimum", "much"), ("(prō)", "(prō)", "prius", "prīmō", "before", {"prīmō": ["prīmum"]}),
     ("(diū)", "diū", "diūtius", "diūtissimē", "for a long time")],
    "multum, much; plūs, more; plūrimum, most. prīmō, at first; prīmum, first, in the first place: either is right here. quam with a superlative: quam celerrimē, as quickly as possible.",
    entries=("bene", "melius", "optimē"), glosses=("well", "better", "best")))   # the head's gloss is its entry's meaning
# volō, nōlō, mālō: the present indicative is a section 7 table; the rest from Wheelock's rules (pattern)
VNM = [("volō", "volō, velle, voluī", "wish, want"), ("nōlō", "nōlō, nōlle, nōluī", "be unwilling"), ("mālō", "mālō, mālle, māluī", "prefer")]
pres_vnm = {v: vcol(tirr, v + ",") for v, e, g in VNM}
assert list(pres_vnm["nōlō"].values()) == ["nōlō", "nōn vīs", "nōn vult", "nōlumus", "nōn vultis", "nōlunt"], pres_vnm["nōlō"]
def vnm_chart(cid, title, sub, block, forms, stems, src, note):
    return tense_chart(cid, 32, title, sub, block, [(v, e, g) for v, e, g in VNM], forms, stems, src=src, note=note)
SUBJ = ["im", "īs", "it", "īmus", "ītis", "int"]
REFS = [r for k, l, n, r in PERSONS]
charts.append(vnm_chart("c32-volo-present", "volō, nōlō, mālō: the present", "Irregular: learn the forms as words", "Present",
    pres_vnm, {"volō": "", "nōlō": "", "mālō": ""}, REF,
    "nōlō is nōn + volō: nōn vīs, nōn vult, nōn vultis are two words. mālō is magis + volō: māvīs, māvult."))
IMPF_END = [f[len("ag"):] for f in vcol(IMA, A).values()]               # agēbam: ēbam, ēbās, ēbat, ēbāmus, ēbātis, ēbant
FUT_END = [f[len("ag"):] for f in vcol(FUA, A).values()]                # agam: am, ēs, et, ēmus, ētis, ent
charts.append(vnm_chart("c32-volo-imperfect", "volō, nōlō, mālō: the imperfect", "Regular, like agēbam: volēbam, nōlēbam, mālēbam", "Imperfect",
    {v: dict(zip(REFS, [st + e for e in IMPF_END])) for v, st in (("volō", "vol"), ("nōlō", "nōl"), ("mālō", "māl"))},
    {"volō": "vol", "nōlō": "nōl", "mālō": "māl"}, PAT,
    "Only the present is irregular in the indicative: the imperfect and the future go like agō's. volēbat, he was wishing; nōlēbant, they were unwilling."))
charts.append(vnm_chart("c32-volo-future", "volō, nōlō, mālō: the future", "Like agam, agēs: volam, nōlam, mālam", "Future",
    {v: dict(zip(REFS, [st + e for e in FUT_END])) for v, st in (("volō", "vol"), ("nōlō", "nōl"), ("mālō", "māl"))},
    {"volō": "vol", "nōlō": "nōl", "mālō": "māl"}, PAT,
    "volam, I shall wish; nōlēs, you will be unwilling; mālet, he will prefer. The 1st singular ends in -am, like agam."))
# the perfect system: the perfect stem volu-, nōlu-, mālu- + the regular endings, in Wheelock's synopsis (1st sg.) and the 3rd sg.
PF_SYN = [("pf", "Perf.", "perfect", "ī", "it"), ("plpf", "Plupf.", "pluperfect", "eram", "erat"), ("fpf", "Fut. perf.", "future perfect", "erō", "erit"),
          ("pfs", "Perf. subj.", "perfect subjunctive", "erim", "erit"), ("plpfs", "Plupf. subj.", "pluperfect subjunctive", "issem", "isset")]
PF_STEM = (("volō", "volu"), ("nōlō", "nōlu"), ("mālō", "mālu"))
charts.append({"id": "c32-volo-perfect", "ch": 32, "kind": "verb", "title": "volō, nōlō, mālō: the perfect system", "sub": "volu-, nōlu-, mālu- + the regular endings",
               "blocks": [{"label": blab, "cols": [{"w": v, "entry": e, "gloss": g} for v, e, g in VNM],
                           "rows": [{"k": k + sfx, "label": lab, "name": name, "cells": [cell(st + (e1 if sfx == "1" else e3), PAT, stem=st) for v, st in PF_STEM]}
                                    for k, lab, name, e1, e3 in PF_SYN]}
                          for blab, sfx in (("1st person singular", "1"), ("3rd person singular", "3"))],
               "note": "Regular: voluī, I wished; voluerat, he had wished. The perfect subjunctive has a long ī: voluerīs, voluerīmus, voluerītis."})
charts.append(vnm_chart("c32-volo-subj", "volō, nōlō, mālō: present subjunctive", "vel-, nōl-, māl- + -im, -īs, -it, like sim, sīs, sit", "Present subjunctive",
    {v: dict(zip(REFS, [st + e for e in SUBJ])) for v, st in (("volō", "vel"), ("nōlō", "nōl"), ("mālō", "māl"))},
    {"volō": "vel", "nōlō": "nōl", "mālō": "māl"}, PAT,
    "Proviso: dum, modo or dummodo + subjunctive, provided that: ōderint dum metuant, let them hate, provided that they fear. dummodo nē, provided that ... not."))
IMPF_SUBJ_END = [f[len("ager"):] for f in vcol(isa, A).values()]     # agerem: em, ēs, et, ēmus, ētis, ent
charts.append(vnm_chart("c32-volo-impf-subj", "volō, nōlō, mālō: imperfect subjunctive", "The infinitive + -m, -s, -t: velle-m, nōlle-m, mālle-m", "Imperfect subjunctive",
    {v: dict(zip(REFS, [st + e for e in IMPF_SUBJ_END])) for v, st in (("volō", "vell"), ("nōlō", "nōll"), ("mālō", "māll"))},
    {"volō": "vel", "nōlō": "nōl", "mālō": "māl"}, PAT,
    "The ē is long before -s, -mus, -tis: vellēs, vellēmus, vellētis. cum hoc vellet, since he wanted this."))
VCOLS3 = [{"w": v, "entry": e, "gloss": g} for v, e, g in VNM]
def ww(f):
    return cell(f, PAT, stem="")
charts.append({"id": "c32-volo-infinitives", "ch": 32, "kind": "verb", "title": "volō, nōlō, mālō: infinitives, participle, nōlī", "sub": "velle, nōlle, mālle; volēns, nōlēns; nōlī, nōlīte: don't!",
               "blocks": [{"label": "Infinitive", "cols": VCOLS3, "rows": [
                              {"k": "ipa", "label": "Pres.", "name": "present infinitive", "cells": [ww("velle"), ww("nōlle"), ww("mālle")]},
                              {"k": "ifa", "label": "Perf.", "name": "perfect infinitive", "cells": [ww("voluisse"), ww("nōluisse"), ww("māluisse")]}]},
                          {"label": "Participle", "cols": VCOLS3[:2], "rows": [
                              {"k": "ppa", "label": "Pres.", "name": "present participle", "cells": [cell("volēns", PAT, stem="", alts=["volēns, volentis"]),
                                                                                                     cell("nōlēns", PAT, stem="", alts=["nōlēns, nōlentis"])]}]},
                          {"label": "Imperative", "cols": [VCOLS3[1]], "rows": [
                              {"k": "imps", "label": "Sg.", "name": "imperative singular", "cells": [ww("nōlī")]},
                              {"k": "impp", "label": "Pl.", "name": "imperative plural", "cells": [ww("nōlīte")]}]}],
               "note": "A negative command: nōlī (to one person) or nōlīte (to more) with an infinitive. nōlī discēdere, don't leave! nōlīte timēre, don't be afraid! volō and mālō have no imperative. volēns, willing (gen. volentis); nōlēns, unwilling (gen. nōlentis); mālō has no participle."})

# chapter 33: conditions. Wheelock gives no new forms: the six kinds of conditional sentence, a verb in the protasis (the
# sī clause) and one in the apodosis (the conclusion). Each form is read from the tense tables of laudō, agō, capiō and
# sum, on the stems of the sentence's own verbs (agō's ag-/ēg- become dīc-/dīx-), so every ending is the table's.
tfpf_ = tfpf
def cond_forms(model, reflab, pres, perf):
    st, pst = {L: ("laud", "laudāv"), A: ("ag", "ēg"), C: ("cap", "cēp")}[model]
    def sw(t, old, new):
        f = vcol(t, model)[reflab]
        assert f.startswith(old), (f, old)
        return new + f[len(old):]
    return {"pres": sw(PRA, st, pres), "impf": sw(IMA, st, pres), "fut": sw(FUA, st, pres), "perf": sw(tperf, pst, perf),
            "fpf": sw(tfpf_, pst, perf), "psubj": sw(psa, st, pres), "isubj": sw(isa, st, pres), "plsubj": sw(pls, pst, perf)}
SUM3 = dict(zip(["pres", "impf", "fut", "perf", "psubj", "isubj"], [c for b, r, c in tsum["rows"] if r == "Sg. 3"][0]))
SUM3["plsubj"] = "fu" + vcol(pls, L)["Sg. 3"][len("laudāv"):]
SUM3["fpf"] = "fu" + vcol(tfpf, L)["Sg. 3"][len("laudāv"):]
assert [SUM3[k] for k in ("pres", "impf", "fut", "perf", "psubj", "isubj", "plsubj", "fpf")] == ["est", "erat", "erit", "fuit", "sit", "esset", "fuisset", "fuerit"], SUM3
# (key, label, name, tense, other right answers in the protasis, in the apodosis)
CONDS = [("sp", "Simple, pres.", "simple fact, present", "pres", [], []),
         ("spa", "Simple, past", "simple fact, past", "perf", ["impf"], ["impf"]),
         ("fmv", "Fut. more vivid", "future more vivid", "fut", ["fpf"], []),
         ("flv", "Fut. less vivid", "future less vivid", "psubj", [], []),
         ("ctp", "Contrary, pres.", "contrary to fact, present", "isubj", [], []),
         ("ctpa", "Contrary, past", "contrary to fact, past", "plsubj", [], [])]
def cond_chart(cid, title, sub, prot, apod, cols, note):
    """the title's head (before the colon) is the sentence: a called box names it ("sī id facit, prūdēns est: Simple,
    past protasis?"), so the three charts' boxes are never alike. prot, apod: the forms of the two verbs, {tense: form}; cols: ((entry, gloss), (entry, gloss))"""
    rows = [{"k": k, "label": lab, "name": name,
             "cells": [cell(prot[t], PAT, stem="", alts=[prot[a] for a in pa] or None), cell(apod[t], PAT, stem="", alts=[apod[a] for a in aa] or None)]}
            for k, lab, name, t, pa, aa in CONDS]
    return {"id": cid, "ch": 33, "kind": "verb", "title": title, "sub": sub,
            "blocks": [{"label": "Conditions", "cols": [{"w": "protasis", "entry": cols[0][0], "gloss": cols[0][1]},
                                                        {"w": "apodosis", "entry": cols[1][0], "gloss": cols[1][1]}], "rows": rows}],
            "note": note}
charts.append(cond_chart("c33-conditions-1", "sī id facit, prūdēns est: the six conditions", "Protasis: the sī clause; apodosis: the conclusion",
    cond_forms(C, "Sg. 3", "fac", "fēc"), SUM3, (("sī id facit", "if he does this"), ("prūdēns est", "he is wise")),
    "Indicative: what is, was or will be (sī id faciet, prūdēns erit). Subjunctive: sī id faciat, prūdēns sit, if he should do this, he would be wise."))
charts.append(cond_chart("c33-conditions-2", "sī hoc dīcit, errat: the six conditions", "If he says this, he is mistaken",
    cond_forms(A, "Sg. 3", "dīc", "dīx"), cond_forms(L, "Sg. 3", "err", "errāv"), (("sī hoc dīcit", "if he says this"), ("errat", "he is mistaken")),
    "sī hoc dīcet, errābit: if he says this, he will be mistaken (English: a present; Latin: the future). nisi, if ... not, unless."))
charts.append(cond_chart("c33-conditions-3", "sī hoc legis, discis: the six conditions", "If you read this, you learn: the 2nd person",
    cond_forms(A, "Sg. 2", "leg", "lēg"), cond_forms(A, "Sg. 2", "disc", "didic"), (("sī hoc legis", "if you read this"), ("discis", "you learn")),
    "Contrary to fact: the imperfect subjunctive is now (sī hoc legerēs, discerēs: if you were reading this, you would learn), the pluperfect is past."))

# chapter 34: deponent verbs (passive in form, active in meaning) and semi-deponents; the ablative with ūtor, fruor,
# fungor, potior, vēscor. Section 7 has no deponent table: each form is the passive of the model verb of its conjugation
# on the deponent's stem (laudor -> hortor, moneor -> fateor, agor -> sequor, audior -> mōlior, capior -> patior), so
# "pattern"; the perfect system is the participle with sum (chapter 19), the imperative singular is the active infinitive's
# shape (hortāre), the plural the present's 2nd plural (hortāminī)
VCOLS["hortor"] = (L, "hort", "hortor, hortārī, hortātus sum", "encourage, urge")
VCOLS["fateor"] = (M, "fat", "fateor, fatērī, fassus sum", "confess, admit")
VCOLS["sequor"] = (A, "sequ", "sequor, sequī, secūtus sum", "follow")
VCOLS["mōlior"] = (AU, "mōl", "mōlior, mōlīrī, mōlītus sum", "work at, build, undertake, plan")
VCOLS["patior"] = (C, "pat", "patior, patī, passus sum", "suffer, endure; permit")
DEP = {"hortor": "laudō", "fateor": "moneō", "sequor": "agō", "mōlior": "audiō", "patior": "capiō"}
DEP_PPP = {"hortor": "hortāt", "fateor": "fass", "sequor": "secūt", "mōlior": "mōlīt", "patior": "pass"}
DEP_G1, DEP_G2 = ["hortor", "fateor"], ["sequor", "mōlior", "patior"]
def dep_form(t, dep, reflab):
    m = DEP[dep]
    f = vcol(t, VCOLS[m][0])[reflab]
    assert f.startswith(VCOLS[m][1]), (f, m)
    return VCOLS[dep][1] + f[len(VCOLS[m][1]):]
def dep_cols(deps):
    return [{"w": d, "entry": VCOLS[d][2], "gloss": VCOLS[d][3]} for d in deps]
def dep_chart(cid, title, sub, deps, blocks_spec, note):
    """blocks_spec: [(label, [(key, lab, name, table, reflab)])]: each cell the model verb's form on the deponent's stem"""
    blocks = []
    for blabel, spec in blocks_spec:
        rows = [{"k": k, "label": lab, "name": name, "cells": [cell(dep_form(t, d, reflab), PAT, stem=VCOLS[d][1]) for d in deps]}
                for k, lab, name, t, reflab in spec]
        blocks.append({"label": blabel, "cols": dep_cols(deps), "rows": rows})
    return {"id": cid, "ch": 34, "kind": "verb", "title": title, "sub": sub, "blocks": blocks, "note": note}
def persons(t):
    return [(k, lab, name, t, reflab) for k, lab, name, reflab in PERSONS]
DEP_IMPV = [("imps", "Sg.", "imperative singular", ipi, "Present active infinitive"),     # hortāre: the shape of laudāre
            ("impp", "Pl.", "imperative plural", pp, "Pl. 2")]                          # hortāminī: the present's 2nd plural
DEP_INF = [("inf", "Inf.", "present infinitive", ipi, "Present passive infinitive (Ch. 18, 21)")]
for g, deps, title, sub, note in (
        ("1", DEP_G1, "hortor and fateor: the present", "Deponents: passive forms, active meanings. hortor, I urge",
         "The imperative singular looks like an active infinitive: hortāre, urge! fatēre, confess! The infinitive: hortārī, to urge."),
        ("2", DEP_G2, "sequor, mōlior, patior: the present", "Passive forms, active meanings: sequor, I follow",
         "sequere, follow! is the imperative; the infinitive is sequī, to follow. ūtor, fruor, fungor, potior, vēscor take the ablative.")):
    charts.append(dep_chart("c34-present-" + g, title, sub, deps,
                            [("Present", persons(pp)), ("Imperative", DEP_IMPV), ("Infinitive", DEP_INF)], note))
for g, deps, title, sub, note in (
        ("1", DEP_G1, "hortor and fateor: the imperfect", "The passive endings after -bā-: hortābar, I was urging",
         "hortābātur, he was urging; fatēbāmur, we were admitting. A deponent has no passive meaning."),
        ("2", DEP_G2, "sequor, mōlior, patior: the imperfect", "-ēbā- and the passive endings: sequēbar, mōliēbar, patiēbar",
         "sequēbātur, he was following; patiēbantur, they were suffering.")):
    charts.append(dep_chart("c34-imperfect-" + g, title, sub, deps, [("Imperfect", persons(ip))], note))
for g, deps, title, sub, note in (
        ("1", DEP_G1, "hortor and fateor: the future", "-bor, -beris, -bitur: hortābor, I shall urge",
         "Watch the second singular: hortāberis, you will urge; fatēberis, you will admit."),
        ("2", DEP_G2, "sequor, mōlior, patior: the future", "-ar, -ēris, -ētur: sequar, I shall follow",
         "Future sequēris, you will follow; present sequeris, you follow: only the long ē tells them apart.")):
    charts.append(dep_chart("c34-future-" + g, title, sub, deps, [("Future", persons(fp))], note))
for g, deps, title, sub, note in (
        ("1", DEP_G1, "hortor and fateor: present subjunctive", "e in the 1st, ea in the 2nd: horter, fatear",
         "Jussive: hortēmur, let us urge. Purpose: ut fateātur, so that he may confess."),
        ("2", DEP_G2, "sequor, mōlior, patior: present subjunctive", "a in the 3rd, ia in the 4th and -iō: sequar, mōliar, patiar",
         "sequar is both present subjunctive and future. Purpose: veniunt ut sequantur, they come (in order) to follow.")):
    charts.append(dep_chart("c34-subj-" + g, title, sub, deps, [("Present subjunctive", persons(psp))], note))
for g, deps, title, sub, note in (
        ("1", DEP_G1, "hortor and fateor: imperfect subjunctive", "On hortāre-, fatēre- (the active infinitive's shape) + the passive endings",
         "ut hortārētur, so that he might urge; nē fatērēmur, so that we might not confess."),
        ("2", DEP_G2, "sequor, mōlior, patior: imperfect subjunctive", "On sequere-, mōlīre-, patere- + the passive endings",
         "Result: tam celeriter fūgērunt ut nēmō eōs sequerētur, they fled so fast that no one followed them.")):
    charts.append(dep_chart("c34-impf-subj-" + g, title, sub, deps, [("Imperfect subjunctive", persons(isp))], note))

# the perfect system: the participle with sum, eram, erō (hortor), with sim, essem (sequor); any gender is right
def part_cells(ppp, aux_of):
    out = []
    for key, lab, name, reflab in PERSONS:
        cells = []
        for aux in aux_of(reflab):
            sg = reflab.startswith("Sg.")
            part = ppp + ("us" if sg else "ī")
            fem, neu = (ppp + "a", ppp + "um") if sg else (ppp + "ae", ppp + "a")
            cells.append(cell(part + " " + aux, PAT, stem=part + " ", alts=[fem + " " + aux, neu + " " + aux]))
        out.append({"k": key, "label": lab, "name": name, "cells": cells})
    return out
charts.append({"id": "c34-hortor-perfect", "ch": 34, "kind": "verb", "title": "hortātus sum: the perfect system",
               "sub": "hortor's participle hortātus, -a, -um with sum, eram, erō",
               "blocks": [{"label": "Perfect system", "cols": [{"w": "perfect", "entry": "hortātus sum", "gloss": "I urged, I have urged"},
                                                             {"w": "pluperfect", "entry": "hortātus eram", "gloss": "I had urged"},
                                                             {"w": "future perfect", "entry": "hortātus erō", "gloss": "I shall have urged"}],
                           "rows": part_cells("hortāt", lambda r: [vcol(tsum, "Present")[r], vcol(tsum, "Imperfect")[r], vcol(tsum, "Future")[r]])}],
               "note": "Passive in form, active in meaning: hortātus sum, I urged (not I was urged). hortāta sum (a woman); plural hortātī, -ae, -a sumus."})
charts.append({"id": "c34-sequor-perfect-subj", "ch": 34, "kind": "verb", "title": "secūtus sim: perfect and pluperfect subjunctive",
               "sub": "sequor's participle secūtus, -a, -um with sim and with essem",
               "blocks": [{"label": "Subjunctive", "cols": [{"w": "perfect subjunctive", "entry": "secūtus sim", "gloss": "have followed"},
                                                          {"w": "pluperfect subjunctive", "entry": "secūtus essem", "gloss": "had followed"}],
                           "rows": part_cells("secūt", lambda r: [vcol(tsum, "Pres. subj.")[r], vcol(tsum, "Impf. subj.")[r]])}],
               "note": "Indirect question: rogat quem secūtus sīs, he asks whom you followed; rogāvit quem secūtus essēs, he asked whom you had followed."})

# participles and infinitives: active in meaning, except the gerundive (to be urged). Whole forms, any gender right
def dep_whole(dep, kind):
    st, ppp = VCOLS[dep][1], DEP_PPP[dep]
    def from_model(reflab):
        f = vcol(ipi, VCOLS[DEP[dep]][0])[reflab].split(",")[0]          # "laudāns, laudantis" -> laudāns
        return st + f[len(VCOLS[DEP[dep]][1]):]
    if kind == "ppa":
        return from_model("Present active participle (Ch. 23)"), None
    if kind == "ger":
        f = from_model("Future passive participle, the gerundive (Ch. 23, 24, 39)")
        return f, [f[:-2] + "a", f[:-2] + "um"]
    if kind == "ipr":
        return dep_form(ipi, dep, "Present passive infinitive (Ch. 18, 21)"), None
    base, rest = {"ppp": (ppp, ""), "fap": (ppp + "ūr", ""), "ipf": (ppp, " esse"), "ifu": (ppp + "ūr", " esse")}[kind]
    return base + "us" + rest, [base + "a" + rest, base + "um" + rest]
DEP_PART = [("ppa", "Present", "present participle"), ("ppp", "Perfect", "perfect participle"),
            ("fap", "Future", "future participle"), ("ger", "Gerundive", "gerundive (future passive participle)")]
DEP_INFS = [("ipr", "Present", "present infinitive"), ("ipf", "Perfect", "perfect infinitive"), ("ifu", "Future", "future infinitive")]
def dep_whole_rows(deps, spec):
    rows = []
    for k, lab, name in spec:
        cells = []
        for d in deps:
            f, alts = dep_whole(d, k)
            cells.append(cell(f, PAT, stem="", alts=alts))
        rows.append({"k": k, "label": lab, "name": name, "cells": cells})
    return rows
for g, deps, title, note in (
        ("1", DEP_G1, "hortor and fateor: participles and infinitives",
         "hortāns, urging; hortātus, having urged; hortātūrus, about to urge; hortandus, to be urged. hortārī, hortātus esse, hortātūrus esse."),
        ("2", DEP_G2, "sequor, mōlior, patior: participles and infinitives",
         "secūtus, having followed: a deponent's perfect participle is active. sequī, to follow; secūtus esse, to have followed.")):
    charts.append({"id": "c34-participles-" + g, "ch": 34, "kind": "verb", "title": title,
                   "sub": "All active in meaning, except the gerundive", "note": note,
                   "blocks": [{"label": "Participle", "cols": dep_cols(deps), "rows": dep_whole_rows(deps, DEP_PART)},
                              {"label": "Infinitive", "cols": dep_cols(deps), "rows": dep_whole_rows(deps, DEP_INFS)}]})

# loquor and morior (vocabulary of the chapter): morior's future participle is moritūrus, not mortūrus (Wheelock prints it in
# the entry). No gerundive row: both are intransitive (loquendum est, moriendum est)
LM = {"loquor": ("loqu", "locūt", "locūtūr", "loquor, loquī, locūtus sum", "say, speak, tell", A),
      "morior": ("mor", "mortu", "moritūr", "morior, morī, mortuus sum", "die", C)}
def lm_cells(k):
    out = []
    for v, (st, ppp, fut, entry, gloss, model) in LM.items():
        base_m = "ag" if model == A else "cap"
        if k == "ppa":
            f = vcol(ipi, model)["Present active participle (Ch. 23)"].split(",")[0]
            out.append(cell(st + f[len(base_m):], PAT, stem=""))
        elif k == "ipr":
            f = vcol(ipi, model)["Present passive infinitive (Ch. 18, 21)"]
            out.append(cell(st + f[len(base_m):], PAT, stem=""))
        else:
            base, rest = {"ppp": (ppp, ""), "fap": (fut, ""), "ipf": (ppp, " esse"), "ifu": (fut, " esse")}[k]
            out.append(cell(base + "us" + rest, PAT, stem="", alts=[base + "a" + rest, base + "um" + rest]))
    return out
LM_COLS = [{"w": v, "entry": e[3], "gloss": e[4]} for v, e in LM.items()]
charts.append({"id": "c34-loquor-morior", "ch": 34, "kind": "verb", "title": "loquor and morior: participles and infinitives",
               "sub": "locūtus, having spoken; mortuus, dead; moritūrus, about to die",
               "note": "morior's future participle is moritūrus (not mortūrus): avē, Imperātor, moritūrī tē salūtant. loquī, to speak; locūtus esse, to have spoken.",
               "blocks": [{"label": "Participle", "cols": LM_COLS, "rows": [{"k": k, "label": lab, "name": name, "cells": lm_cells(k)} for k, lab, name in DEP_PART if k != "ger"]},
                          {"label": "Infinitive", "cols": LM_COLS, "rows": [{"k": k, "label": lab, "name": name, "cells": lm_cells(k)} for k, lab, name in DEP_INFS]}]})
for _r in charts[-1]["blocks"][0]["rows"] + charts[-1]["blocks"][1]["rows"]:
    assert [c["f"] for c in _r["cells"]][1] in ("moriēns", "mortuus", "moritūrus", "morī", "mortuus esse", "moritūrus esse"), _r

# semi-deponents: active in the present system (moneō's endings), passive in form in the perfect system
SEMI = [("audeō", "aud", "aus", "audeō, audēre, ausus sum", "dare", M), ("gaudeō", "gaud", "gāvīs", "gaudeō, gaudēre, gāvīsus sum", "be glad, rejoice", M),
        ("fīdō", "fīd", "fīs", "fīdō, fīdere, fīsus sum", "trust", A)]
SEMI_ROWS = [("pr", "Present", "present, first person singular", PRA), ("im", "Imperfect", "imperfect, first person singular", IMA),
             ("fu", "Future", "future, first person singular", FUA), ("pf", "Perfect", "perfect, first person singular", "Present"),
             ("pl", "Pluperfect", "pluperfect, first person singular", "Imperfect"), ("fpf", "Fut. perf.", "future perfect, first person singular", "Future")]
rows = []
for k, lab, name, src in SEMI_ROWS:
    cells = []
    for w, st, ppp, entry, gloss, model in SEMI:
        if isinstance(src, str):
            aux = vcol(tsum, src)["Sg. 1"]
            cells.append(cell(ppp + "us " + aux, PAT, stem=ppp, alts=[ppp + "a " + aux]))
        else:
            f, base_m = vcol(src, model)["Sg. 1"], {M: "mon", A: "ag"}[model]
            assert f.startswith(base_m), f
            cells.append(cell(st + f[len(base_m):], PAT, stem=st))
    rows.append({"k": k, "label": lab, "name": name, "cells": cells})
charts.append({"id": "c34-semi-deponents", "ch": 34, "kind": "verb", "title": "audeō, gaudeō, fīdō: semi-deponents",
               "sub": "Active forms in the present system, passive forms in the perfect system",
               "blocks": [{"label": "First person singular", "cols": [{"w": w, "entry": e, "gloss": gl} for w, st, ppp, e, gl, model in SEMI], "rows": rows}],
               "note": "audeō, I dare; ausus sum, I dared. gaudeō, I rejoice; gāvīsus sum, I rejoiced. fīdō, I trust; fīsus sum, I trusted (+ dative)."})

# the ablative with ūtor, fruor, fungor, potior, vēscor: a column per verb with its noun in the head ("fruor (vīta)": the
# gloss is cut to one line on a phone, the entry wraps), the noun's
# ablative after the deponent against its accusative after habet (the endings from the declension tables: "pattern").
# The two rows of a column are each other's wrong choice, so a called box asks ablative or accusative of one noun
ABL = [("ūtor", "use", "liber", "libr", "ō", "um"), ("fruor", "enjoy", "vīta", "vīt", "ā", "am"),
       ("fungor", "perform", "officium", "offici", "ō", "um"), ("potior", "possess", "urbs", "urb", "e", "em"),
       ("vēscor", "eat", "cibus", "cib", "ō", "um")]
def abl_block(part):
    return {"label": "Singular", "cols": [{"w": v, "entry": v + " (" + n + ")", "gloss": gl} for v, gl, n, st, ab, ac in part],
            "rows": [{"k": "acc", "label": "Acc.", "name": "accusative, after habet", "cells": [cell(st + ac, PAT, stem=st) for v, gl, n, st, ab, ac in part]},
                     {"k": "abl", "label": "Abl.", "name": "ablative, after the verb", "cells": [cell(st + ab, PAT, stem=st) for v, gl, n, st, ab, ac in part]}]}
charts.append({"id": "c34-ablative", "ch": 34, "kind": "noun", "title": "ūtor, fruor, fungor, potior, vēscor: the ablative",
               "sub": "These five deponents take the ablative; most verbs, like habet, the accusative",
               "blocks": [abl_block(ABL[:3]), abl_block(ABL[3:])],   # two tables: five columns are too narrow for "fungor (officium)" on a phone
               "note": "ūtitur arte, he uses skill (but habet artem); fruitur pāce, he enjoys peace; fungitur mūnere, he performs a duty; potītur imperiō, he gains power; vēscitur pāne, he eats bread."})   # other nouns than the chart's: a laptop shows the note beside the boxes

# chapter 35: the dative with special verbs, with adjectives and with compound verbs. Wheelock gives no new forms, so
# each chart is a column per word that takes the dative, with a noun it governs in the head ("serviō (patria)"): the
# noun's dative against its accusative after videt, the object case English would lead a player to. The endings are
# read from the declension tables of section 7 on the noun's own base ("ref" when the table prints the noun itself,
# else "pattern"). The two rows of a column are each other's wrong choice, as in chapter 34's ablative chart. The
# notes give the rule with other nouns than the chart's, so a note on a laptop never shows a box's answer.
DAT_TABLE = {"porta": (t1, "port"), "amīcus": (t2, "amīc"), "puer": (t2, "puer"), "dōnum": (t2n, "dōn"),
             "rēx": (t3, "rēg"), "cīvis": (t3i, "cīv"), "urbs": (t3i, "urb"), "frūctus": (t4, "frūct")}
DAT_REF = {"puer", "rēx", "cīvis", "urbs"}   # amīcus and frūctus are "pattern" in their own charts (chapters 3 and 20)
def dat_acc(model, base, number):
    """the dative and accusative of a noun declined like model (a column of section 7), on base: (dat, acc, src)"""
    t, mbase = DAT_TABLE[model]
    f = col(t, model)
    out = []
    for lab in ("Dat.", "Acc."):
        v = f[(number, lab)]
        assert v.startswith(mbase), (v, mbase)
        out.append(base + v[len(mbase):])
    return out[0], out[1], (REF if (model in DAT_REF and base == mbase) else PAT)
def dat_rows(items, number, after):
    """items: (w, gloss, noun, model, base); the Dat. row before the Acc. row, in Wheelock's case order"""
    nb = number.lower()
    forms = [dat_acc(m, b, number) for w, g, n, m, b in items]
    return [{"k": "dat" + nb[0], "label": "Dat.", "name": "dative " + nb + ", " + after,
             "cells": [cell(d, src, stem=b) for (d, a, src), (w, g, n, m, b) in zip(forms, items)]},
            {"k": "acc" + nb[0], "label": "Acc.", "name": "accusative " + nb + ", after videt",
             "cells": [cell(a, src, stem=b) for (d, a, src), (w, g, n, m, b) in zip(forms, items)]}]
def dat_block(items, number, after):
    return {"label": number, "cols": [{"w": w, "entry": w + " (" + n + ")", "gloss": g} for w, g, n, m, b in items],
            "rows": dat_rows(items, number, after)}
SPECIAL_1 = [("serviō", "serve, be a slave to", "patria", "porta", "patri"), ("noceō", "harm, do harm to", "amīcus", "amīcus", "amīc"),
             ("pāreō", "obey, be obedient to", "rēx", "rēx", "rēg"), ("placeō", "please, be pleasing to", "senātus", "frūctus", "senāt"),
             ("parcō", "spare, be lenient to", "cīvis", "cīvis", "cīv"), ("nūbō", "(of a bride) marry", "vir", "amīcus", "vir")]
charts.append({"id": "c35-special-1", "ch": 35, "kind": "noun", "title": "Special verbs: the dative",
               "sub": "These verbs take the dative where English has a direct object",
               "blocks": [dat_block(SPECIAL_1[:3], "Singular", "after the verb"), dat_block(SPECIAL_1[3:], "Singular", "after the verb")],
               "note": "crēde mihi, believe me; ignōsce nōbīs, forgive us; Iūlia Pompeiō nūpsit, Julia married Pompey. But iubeō and iuvō take the accusative: iubet eōs, he orders them (compare imperat eīs, he gives orders to them)."})
SPECIAL_2 = [("imperō", "command, give orders to", "mīles", "rēx", "mīlit"), ("persuādeō", "persuade", "fēmina", "porta", "fēmin"),
             ("ignōscō", "forgive, pardon", "puer", "puer", "puer"), ("studeō", "be eager for, study", "litterae", "porta", "litter"),
             ("crēdō", "believe, trust", "verbum", "dōnum", "verb")]
charts.append({"id": "c35-special-2", "ch": 35, "kind": "noun", "title": "More special verbs: the dative plural",
               "sub": "Command, persuade, forgive, be eager for, believe: a dative in Latin",
               "blocks": [dat_block(SPECIAL_2[:3], "Plural", "after the verb"), dat_block(SPECIAL_2[3:], "Plural", "after the verb")],
               "note": "studet linguae Latīnae, he is eager for (studies) Latin; persuāsit hostibus, he persuaded the enemy; imperāvit servīs, he gave orders to the slaves."})
ADJ_DAT = [("fidēlis", "faithful, loyal (to)", "dominus", "amīcus", "domin"), ("cārus", "dear (to)", "māter", "rēx", "mātr"),
           ("iūcundus", "pleasing, pleasant (to)", "puella", "porta", "puell")]
charts.append({"id": "c35-adjectives", "ch": 35, "kind": "noun", "title": "fidēlis, cārus, iūcundus: the dative",
               "sub": "Adjectives of friendly, dear, faithful, pleasing, like, equal, useful take the dative",
               "blocks": [{"label": number, "cols": [{"w": w, "entry": w + " (" + n + ")", "gloss": g} for w, g, n, m, b in ADJ_DAT],
                           "rows": dat_rows(ADJ_DAT, number, "after the adjective")} for number in ("Singular", "Plural")],
               "note": "similis patrī, like his father; amīcus rēgī, friendly to the king; pār frātrī, equal to his brother; ūtilis cīvibus, useful to the citizens; inimīcus, unfriendly; dissimilis, unlike."})
COMPOUNDS = [("antepōnō", "put before, prefer", "pecūnia", "porta", "pecūni"), ("praepōnō", "put before, prefer", "vīta", "porta", "vīt"),
             ("invideō", "envy, be jealous of", "vīcīnus", "amīcus", "vīcīn"), ("praestō", "excel, surpass", "frāter", "rēx", "frātr"),
             ("subrīdeō", "smile (down) upon", "fīlia", "porta", "fīli")]
charts.append({"id": "c35-compounds", "ch": 35, "kind": "noun", "title": "Compound verbs: the dative",
               "sub": "ante, prae, in, sub and other prefixes: many such verbs take a dative",
               "blocks": [dat_block(COMPOUNDS[:3], "Singular", "after the compound"), dat_block(COMPOUNDS[3:], "Singular", "after the compound")],
               "note": "Some compounds of ad, ante, con, in, inter, ob, post, prae, prō, sub, super. A transitive compound takes both: virtūtem dīvitiīs antepōnit, he puts virtue before riches. praestat omnibus, he excels everyone."})
p1_, p2_ = col(tpers, "1st person"), col(tpers, "2nd person")
is_m = is_f["M."]
def pron_cells(forms_list, number, lab):
    out = []
    for forms in forms_list:
        parts = [x.strip() for x in forms[(number, lab)].split("/")]
        out.append(cell(parts[0], REF, stem="", alts=parts[1:] or None))
    return out
def pron_block(number, cols):
    fl = [p1_, p2_, is_m]
    return {"label": number, "cols": cols,
            "rows": [{"k": "dat" + number[0].lower(), "label": "Dat.", "name": "dative " + number.lower(), "cells": pron_cells(fl, number, "Dat.")},
                     {"k": "acc" + number[0].lower(), "label": "Acc.", "name": "accusative " + number.lower(), "cells": pron_cells(fl, number, "Acc.")}]}
charts.append({"id": "c35-pronouns", "ch": 35, "kind": "pronoun", "title": "ego, tū, is: the dative after special verbs",
               "sub": "Believe me, forgive us, obey him: the pronoun is a dative",
               "blocks": [pron_block("Singular", [{"w": "ego", "entry": "ego, meī", "gloss": "I"}, {"w": "tū", "entry": "tū, tuī", "gloss": "you"},
                                                  {"w": "is", "entry": "is, ea, id", "gloss": "he"}]),
                          pron_block("Plural", [{"w": "nōs", "entry": "nōs, nostrum", "gloss": "we"}, {"w": "vōs", "entry": "vōs, vestrum", "gloss": "you (pl.)"},
                                                {"w": "is", "entry": "is, ea, id", "gloss": "they"}])],
               "note": "The dative of a pronoun with a special verb: placet illī, it pleases him; huic parcit, he spares this man. The accusative is the object of most verbs: videt illum."})
set_alts(charts[-1], "Plural", "datp", 2, ["iīs"])

# chapter 36: fīō, fierī, factus sum (become, be made, happen: the passive of faciō in the present system), and the
# jussive noun clause (an indirect command: ut or nē with the subjunctive). Section 7 prints fīō's present indicative;
# the other tenses are audiō's (fīō goes like it) on f-, with the i long except in fit and before -er, and the imperfect
# subjunctive is agō's agerem on fi- (fierem): "pattern", each list checked against Wheelock's below. The stem shown is f-,
# so the i's length is part of the ending a player gives (fit against fīs). The perfect system is faciō's passive
# (factus sum, sim). The jussive chart is veniō's present and imperfect subjunctive after a primary and a secondary verb.
FIO = "fīō, fierī, factus sum"
def fio_col(t, model, old):
    """audiō's forms on f- (audiō -> fiō, audīs -> fīs), the i then made long except before -er and in fit;
    agō's on fi- (agerem -> fierem)"""
    out = {}
    for r, f in vcol(t, model).items():
        assert f.startswith(old), (f, old)
        g = ("f" if model == AU else "fi") + f[len(old):]
        if g[1] == "i" and not (g.startswith("fier") or g == "fit"):
            g = "fī" + g[2:]
        out[r] = g
    return out
fio_pres = vcol(tirr, "fīō, fierī, factus sum")
assert list(fio_pres.values()) == ["fīō", "fīs", "fit", "fīmus", "fītis", "fīunt"], fio_pres
assert list(fio_col(PRA, AU, "aud").values()) == list(fio_pres.values()), fio_col(PRA, AU, "aud")
fio_impf, fio_fut = fio_col(IMA, AU, "aud"), fio_col(FUA, AU, "aud")
fio_ps, fio_is = fio_col(psa, AU, "aud"), fio_col(isa, A, "ag")
assert list(fio_impf.values()) == ["fīēbam", "fīēbās", "fīēbat", "fīēbāmus", "fīēbātis", "fīēbant"], fio_impf
assert list(fio_fut.values()) == ["fīam", "fīēs", "fīet", "fīēmus", "fīētis", "fīent"], fio_fut
assert list(fio_ps.values()) == ["fīam", "fīās", "fīat", "fīāmus", "fīātis", "fīant"], fio_ps
assert list(fio_is.values()) == ["fierem", "fierēs", "fieret", "fierēmus", "fierētis", "fierent"], fio_is
def fio_chart(cid, title, sub, blabel, cols, note):
    c = fero_chart(cid, title, sub, blabel, cols, note)
    c["ch"] = 36
    return c
charts.append(fio_chart("c36-fio-indicative", "fīō: present, imperfect, future", "Like audiō: the passive of faciō, I am made, I become, I happen", "Indicative",
    [("present", "become", fio_pres, "f", REF, None),
     ("imperfect", "was becoming", fio_impf, "f", PAT, None),
     ("future", "will become", fio_fut, "f", PAT, None)],
    "The i is long except before -er (fierī, fierem) and in the 3rd singular present. After fīō a noun is nominative, as after sum: Cicerō cōnsul factus est, Cicero became consul."))
charts.append(fio_chart("c36-fio-subj", "fīō: present and imperfect subjunctive", "The present like audiam, audiās; the imperfect like agerem, agerēs", "Subjunctive",
    [("present subjunctive", "become", fio_ps, "f", PAT, None),
     ("imperfect subjunctive", "become", fio_is, "f", PAT, None)],
    "fierī potest ut errēs, it is possible that you are wrong. The imperfect is built on fiere- (the active infinitive's shape, like agere-m), with a short i before -er."))
def fact(aux_t, aux_col):
    return {r: ("factus " if r.startswith("Sg.") else "factī ") + aux for r, aux in vcol(aux_t, aux_col).items()}
def fact_alts(reflab, f):
    part, aux = f.split(" ")
    return ["facta " + aux, "factum " + aux] if part == "factus" else ["factae " + aux, "facta " + aux]
FST = {"sg": "factus ", "pl": "factī "}
charts.append(fio_chart("c36-fio-perfect", "factus sum: the perfect system", "fīō's perfect system is faciō's passive: factus, -a, -um with sum, eram, erō", "Indicative",
    [("perfect", "became, was made", fact(tsum, "Present"), FST, PAT, fact_alts),
     ("pluperfect", "had become", fact(tsum, "Imperfect"), FST, PAT, fact_alts),
     ("future perfect", "will have become", fact(tsum, "Future"), FST, PAT, fact_alts)],
    "factus agrees with its subject in gender and number, as laudātus does in laudātus sum. Any gender is right here."))
charts.append(fio_chart("c36-fio-perfect-subj", "factus sim: perfect and pluperfect subjunctive", "factus, -a, -um with sim and with essem", "Subjunctive",
    [("perfect subjunctive", "became", fact(tsum, "Pres. subj."), FST, PAT, fact_alts),
     ("pluperfect subjunctive", "had become", fact(tsum, "Impf. subj."), FST, PAT, fact_alts)],
    "For an action before the main verb: after a present main verb the perfect, after a past one the pluperfect: nescit quid acciderit, he does not know what happened. Any gender is right here."))
FIOCOL = [{"w": "fīō", "entry": FIO, "gloss": "become, be made"}]
charts.append({"id": "c36-fio-infinitives", "ch": 36, "kind": "verb", "title": "fīō: the imperative and infinitives", "sub": "The imperative and the present and perfect infinitives",
               "blocks": [{"label": "Imperative", "cols": FIOCOL, "rows": [
                              {"k": "imps", "label": "Sg.", "name": "imperative singular", "cells": [fw("fī")]},
                              {"k": "impp", "label": "Pl.", "name": "imperative plural", "cells": [fw("fīte")]}]},
                          {"label": "Infinitive", "cols": FIOCOL, "rows": [
                              {"k": "ipr", "label": "Present", "name": "present infinitive", "cells": [fw("fierī")]},
                              {"k": "ipf", "label": "Perfect", "name": "perfect infinitive", "cells": [fw("factus esse", ["facta esse", "factum esse"])]}]}],
               "note": "The present infinitive has a passive ending, like audīrī, though fīō means become. The perfect is faciō's passive infinitive, with any gender right here."})
# the jussive noun clause: veniō's present subjunctive after a primary main verb (imperat), its imperfect after a
# secondary one (imperāvit), read from audiō's columns (veniō goes like it): "pattern"
def ven(t):
    out = {}
    for r, f in vcol(t, AU).items():
        assert f.startswith("aud"), f
        out[r] = "ven" + f[3:]
    return out
ven_ps, ven_is = ven(psa), ven(isa)
assert list(ven_ps.values()) == ["veniam", "veniās", "veniat", "veniāmus", "veniātis", "veniant"] and ven_is["Sg. 1"] == "venīrem", (ven_ps, ven_is)
rows = [{"k": key, "label": lab, "name": name, "cells": [cell(ven_ps[reflab], PAT, stem="ven"), cell(ven_is[reflab], PAT, stem="ven")]}
        for key, lab, name, reflab in PERSONS]
charts.append({"id": "c36-jussive", "ch": 36, "kind": "verb", "title": "veniō: the jussive noun clause", "sub": "An indirect command: ut, or nē, with the subjunctive",
               "blocks": [{"label": "Jussive noun clause", "cols": [{"w": "after imperat", "entry": "imperat ut ...", "gloss": "he orders that ... come"},
                                                                    {"w": "after imperāvit", "entry": "imperāvit ut ...", "gloss": "he ordered that ... come"}],
                           "rows": rows}],
               "note": "imperō + dat., ōrō, rogō, petō ab, quaerō ab, moneō, hortor, persuādeō + dat.: ut or nē with the subjunctive. But iubeō takes the infinitive: iubet eōs venīre."})

# chapter 37: eō, īre, iī (or īvī), itum (go) and its compounds; place to which, from which and where (names of cities
# and towns, domus, rūs: no preposition; the locative) and time when, within which and how long. Section 7 prints eō's
# present indicative ("ref"); the other tenses are Wheelock's table, built here from the endings on the stems i-, ī-
# and e- ("pattern") and checked against typed lists. ii- becomes ī- before s (īstī, īsse, īssem); the uncontracted
# and īv- forms are right too (alts). The stem shown is the part every form of a column shares.
EO = "eō, īre, iī, itum"
eo_pres = vcol(tirr, EO)
assert list(eo_pres.values()) == ["eō", "īs", "it", "īmus", "ītis", "eunt"], eo_pres
def eo_forms(stem, ends):
    return {r: stem + e for (k, l, n, r), e in zip(PERSONS, ends)}
eo_impf = eo_forms("ī", [f[len("laudā"):] for f in vcol(IMA, L).values()])
eo_fut = eo_forms("ī", [f[len("laudā"):] for f in vcol(FUA, L).values()])
eo_plpf = eo_forms("i", list(vcol(tsum, "Imperfect").values()))
eo_fpf = eo_forms("i", [f[len("ēg"):] for f in vcol(tfpf, A).values()])
eo_ps = eo_forms("e", [f[len("ag"):] for f in vcol(psa, A).values()])
eo_is = eo_forms("ī", [f[len("audī"):] for f in vcol(isa, AU).values()])
eo_pfs = eo_forms("i", [f[len("ēg"):] for f in vcol(pfs, A).values()])
eo_pls = eo_forms("ī", [f[len("ēgi"):] for f in vcol(pls, A).values()])
eo_perf = {"Sg. 1": "iī", "Sg. 2": "īstī", "Sg. 3": "iit", "Pl. 1": "iimus", "Pl. 2": "īstis", "Pl. 3": "iērunt"}
for got, want in ((eo_impf, "ībam ībās ībat ībāmus ībātis ībant"), (eo_fut, "ībō ībis ībit ībimus ībitis ībunt"),
                  (eo_plpf, "ieram ierās ierat ierāmus ierātis ierant"), (eo_fpf, "ierō ieris ierit ierimus ieritis ierint"),
                  (eo_ps, "eam eās eat eāmus eātis eant"), (eo_is, "īrem īrēs īret īrēmus īrētis īrent"),
                  (eo_pfs, "ierim ierīs ierit ierīmus ierītis ierint"), (eo_pls, "īssem īssēs īsset īssēmus īssētis īssent")):
    assert " ".join(got.values()) == want, (got, want)
EO_PERF_ALTS = {"iī": ["īvī"], "īstī": ["iistī", "īvistī"], "iit": ["īvit"], "iimus": ["īvimus"], "īstis": ["iistis", "īvistis"], "iērunt": ["iēre", "īvērunt"]}
def eo_alts(reflab, f):
    if f in EO_PERF_ALTS:
        return EO_PERF_ALTS[f]
    if f.startswith("īss"):
        return ["ii" + f[1:], "īvi" + f[1:]]        # iissem, īvissem
    if f.startswith("ier"):
        return ["īv" + f[1:]]                       # īveram, īverō, īverim
    return None
def eo_chart(cid, title, sub, blabel, cols, note):
    c = fero_chart(cid, title, sub, blabel, cols, note)
    c["ch"] = 37
    return c
charts.append(eo_chart("c37-eo-indicative", "eō: present, imperfect, future", "The stem i- (ī- before a consonant, short before final -t), but e- before a, o, u", "Indicative",
    [("present", "go", eo_pres, "", REF, None),
     ("imperfect", "was going", eo_impf, "ī", PAT, None),
     ("future", "will go", eo_fut, "ī", PAT, None)],
    "The stem is e- before a, o or u: eam, euntis. The imperfect and future take -bam and -bō, like laudābam and laudābō. The compounds go the same way: abībat, he was going away."))
charts.append(eo_chart("c37-eo-perfect", "iī: perfect, pluperfect, future perfect", "The 3rd principal part iī gives the stem i- (īv- is right too)", "Indicative",
    [("perfect", "went", eo_perf, "", PAT, eo_alts),
     ("pluperfect", "had gone", eo_plpf, "i", PAT, eo_alts),
     ("future perfect", "will have gone", eo_fpf, "i", PAT, eo_alts)],
    "Before s, ii- usually contracts to ī- (one long ī), as in īsse, to have gone. The full forms on ii- and the forms on īv- are right here too."))
charts.append(eo_chart("c37-eo-subj", "eō: present and imperfect subjunctive", "The present on e-; the imperfect on the infinitive īre", "Subjunctive",
    [("present subjunctive", "go", eo_ps, "e", PAT, None),
     ("imperfect subjunctive", "go", eo_is, "ī", PAT, None)],
    "imperat ut redeant, he orders them to go back; rogāvit ut abīrem, he asked me to go away. The compounds go the same way."))
charts.append(eo_chart("c37-eo-perfect-subj", "ierim: perfect and pluperfect subjunctive", "i- + -erim; the perfect infinitive īsse + -m", "Subjunctive",
    [("perfect subjunctive", "went", eo_pfs, "i", PAT, eo_alts),
     ("pluperfect subjunctive", "had gone", eo_pls, "ī", PAT, eo_alts)],
    "nescit quō abierit, he does not know where he went; cum rediisset, when he had returned. The full forms on ii- and the forms on īv- are right here too."))
EOCOL = [{"w": "eō", "entry": "eō, īre, iī (or īvī), itum", "gloss": "go"}]
charts.append({"id": "c37-eo-infinitives", "ch": 37, "kind": "verb", "title": "eō: imperative and infinitives", "sub": "The imperative and the present, perfect and future infinitives",
               "blocks": [{"label": "Imperative", "cols": EOCOL, "rows": [
                              {"k": "imps", "label": "Sg.", "name": "imperative singular", "cells": [fw("ī")]},
                              {"k": "impp", "label": "Pl.", "name": "imperative plural", "cells": [fw("īte")]}]},
                          {"label": "Infinitive", "cols": EOCOL, "rows": [
                              {"k": "ipr", "label": "Present", "name": "present infinitive", "cells": [fw("īre")]},
                              {"k": "ipf", "label": "Perfect", "name": "perfect infinitive", "cells": [fw("īsse", ["iisse", "īvisse"])]},
                              {"k": "ifu", "label": "Future", "name": "future infinitive", "cells": [fw("itūrus esse", ["itūra esse", "itūrum esse"])]}]}],
               "note": "The compounds go the same way: redī, go back! exīre, to go out. Any gender of the future infinitive is right here."})
# the participles, the gerundive and the gerund: Wheelock gives the present participle with its genitive (e- before u, not
# *ientis), the future participle, the gerundive (eō takes no object, so it is used only in the neuter, impersonally: eundum
# est, one must go) and the gerund
charts.append({"id": "c37-eo-participles", "ch": 37, "kind": "verb", "title": "eō: participles, gerundive, gerund", "sub": "The present and future participles, the gerundive and the gerund; e- before u, as in eunt",
               "blocks": [{"label": "Participle", "cols": EOCOL, "rows": [
                              {"k": "ppr", "label": "Present", "name": "present participle", "cells": [fw("iēns", ["iēns, euntis"])]},
                              {"k": "pprg", "label": "Pres. gen.", "name": "present participle, genitive", "cells": [fw("euntis")]},
                              {"k": "pfu", "label": "Future", "name": "future participle", "cells": [fw("itūrus", ["itūra", "itūrum"])]}]},
                          {"label": "Gerundive", "cols": EOCOL, "rows": [
                              {"k": "gdv", "label": "Neuter", "name": "gerundive (neuter)", "cells": [fw("eundum")]}]},
                          {"label": "Gerund", "cols": EOCOL, "rows": [
                              {"k": "ger", "label": "Genitive", "name": "gerund (genitive)", "cells": [fw("eundī")]}]}],
               "note": "The present participle means going, the future about to go; the gerund (chapter 39) is the verb as a noun: of going. eō takes no object, so its gerundive is only neuter, with est: one must go. Any gender of the future participle is right."})
# the compounds: the third person singular of the present, imperfect, future and perfect and the present and imperfect
# subjunctive, and the third person plural of the present, on the prefix (ab-, red-, per-): "pattern"; Wheelock's
# compounds have no īv- perfect (abiī), so no alternative here
COMP_EO = [("abeō", "abeō, abīre, abiī, abitum", "go away", "ab"), ("redeō", "redeō, redīre, rediī, reditum", "go back, return", "red"),
           ("pereō", "pereō, perīre, periī, peritum", "perish", "per")]
COMP_ROWS = [("pr", "Present", "present", eo_pres), ("im", "Imperfect", "imperfect", eo_impf), ("fu", "Future", "future", eo_fut),
             ("pf", "Perfect", "perfect", eo_perf), ("ps", "Pres. subj.", "present subjunctive", eo_ps), ("is", "Impf. subj.", "imperfect subjunctive", eo_is)]
charts.append({"id": "c37-eo-compounds", "ch": 37, "kind": "verb", "title": "abeō, redeō, pereō: compounds of eō", "sub": "The prefix and then eō's own forms: exit, inībat, obiit",
               "blocks": [{"label": "Third person", "cols": [{"w": w, "entry": e, "gloss": g} for w, e, g, st in COMP_EO],   # "person" is in every row name, so naming() adds nothing
                           "rows": [{"k": k, "label": lab, "name": "third person singular, " + nm,
                                     "cells": [cell(st + forms["Sg. 3"], PAT, stem=st)
                                               for w, e, g, st in COMP_EO]}
                                    for k, lab, nm, forms in COMP_ROWS] +
                                   [{"k": "pr3p", "label": "Pres. 3rd pl.", "name": "third person plural, present",
                                     "cells": [cell(st + eo_pres["Pl. 3"], PAT, stem=st) for w, e, g, st in COMP_EO]}]}],
               "note": "red- has a d before a vowel (redīre, but re- before a consonant). The perfect has no v: exiit, he went out; adiit, he approached."})
# place to which (accusative), from which (ablative) and where (the locative) of names of cities and towns, domus and
# rūs, with no preposition: Rōma's are porta's accusative, ablative and genitive (the 1st declension's locative singular is
# its genitive); a plural name's locative is its ablative (Athēnīs); domus has domum, domō, domī; rūs, rūre, rūrī.
def case_of(model_t, model, base, mbase, number, lab):
    v = col(model_t, model)[(number, lab)]
    assert v.startswith(mbase), (v, mbase)
    return base + v[len(mbase):]
roma = [case_of(t1, "porta", "Rōm", "port", "Singular", lab) for lab in ("Acc.", "Abl.", "Gen.")]
athen = [case_of(t1, "porta", "Athēn", "port", "Plural", lab) for lab in ("Acc.", "Abl.")]
syrac = [case_of(t1, "porta", "Syrācūs", "port", "Plural", lab) for lab in ("Acc.", "Abl.")]
assert roma == ["Rōmam", "Rōmā", "Rōmae"] and athen == ["Athēnās", "Athēnīs"] and syrac == ["Syrācūsās", "Syrācūsīs"], (roma, athen, syrac)
DOMUS, RUS = ["domum", "domō", "domī"], ["rūs", "rūre", "rūrī"]
RUS_STEM = ["rūs", "rūr", "rūr"]   # like corpus, corpor-is: rūs is the whole word (no ending), then rūr- + e, ī
PLACE_ROWS = [("to", "To", "place to which (accusative)"), ("from", "From", "place from which (ablative)"), ("at", "Where", "place where (locative)")]
charts.append({"id": "c37-place", "ch": 37, "kind": "noun", "title": "Rōma, domus, rūs: place to which, from which, where",
               "sub": "Names of cities and towns, domus and rūs take no preposition",
               "blocks": [{"label": "Singular", "cols": [{"w": "Rōma", "entry": "Rōma, Rōmae, f.", "gloss": "Rome"},
                                                         {"w": "domus", "entry": "domus, domūs (domī), f.", "gloss": "home"},
                                                         {"w": "rūs", "entry": "rūs, rūris, n.", "gloss": "the country"}],
                           "rows": [{"k": k, "label": lab, "name": nm, "cells": [cell(roma[i], PAT, stem="Rōm"), cell(DOMUS[i], PAT, stem="dom"), cell(RUS[i], PAT, stem=RUS_STEM[i])]}
                                    for i, (k, lab, nm) in enumerate(PLACE_ROWS)]},
                          {"label": "Plural", "cols": [{"w": "Athēnae", "entry": "Athēnae, Athēnārum, f. pl.", "gloss": "Athens"},
                                                             {"w": "Syrācūsae", "entry": "Syrācūsae, Syrācūsārum, f. pl.", "gloss": "Syracuse"}],
                           "rows": [{"k": "to", "label": "To", "name": "place to which (accusative)", "cells": [cell(athen[0], PAT, stem="Athēn"), cell(syrac[0], PAT, stem="Syrācūs")]},
                                    {"k": "fromat", "label": "From, where", "name": "place from which or where (ablative, locative)",
                                     "cells": [cell(athen[1], PAT, stem="Athēn"), cell(syrac[1], PAT, stem="Syrācūs")]}]}],
               "note": "Other places take a preposition: in urbem, to the city; ex urbe, from the city; in urbe, in the city. Also humī, on the ground; Carthāginī, at Carthage."})
# how long (the accusative) and time when or within which (the ablative, no preposition), in Wheelock's case order, on hōra
# (porta), nox (urbs) and annus (amīcus)
TIME = [("hōra", "hōra, hōrae, f.", "hour", t1, "porta", "hōr", "port"), ("nox", "nox, noctis, f.", "night", t3i, "urbs", "noct", "urb"),
        ("annus", "annus, annī, m.", "year", t2, "amīcus", "ann", "amīc")]
charts.append({"id": "c37-time", "ch": 37, "kind": "noun", "title": "hōra, nox, annus: time when, within which, how long",
               "sub": "How long: the accusative; time when or within which: the ablative",
               "blocks": [{"label": number, "cols": [{"w": w, "entry": e, "gloss": g} for w, e, g, t, m, b, mb in TIME],
                           "rows": [{"k": "acc" + number[0].lower(), "label": "Acc.", "name": "accusative " + number.lower() + ", how long",
                                     "cells": [cell(case_of(t, m, b, mb, number, "Acc."), PAT, stem=b) for w, e, g, t, m, b, mb in TIME]},
                                    {"k": "abl" + number[0].lower(), "label": "Abl.", "name": "ablative " + number.lower() + ", time when or within which",
                                     "cells": [cell(case_of(t, m, b, mb, number, "Abl."), PAT, stem=b) for w, e, g, t, m, b, mb in TIME]}]}
                          for number in ("Singular", "Plural")],
               "note": "prīmā lūce, at dawn; paucīs diēbus, within a few days; tōtam aestātem, for the whole summer; decem mēnsēs, for ten months. No preposition."})

# chapter 38: the supine, a 4th declension noun on the stem of the 4th principal part in two cases, the accusative in -um
# (purpose, after a verb of motion) and the ablative in -ū (with an adjective: mīrābile dictū); the endings are frūctus's
# (section 7), the stems the 4th principal parts of Wheelock's entries: "pattern". Then the relative clause of
# characteristic (the subjunctive for a kind, the indicative for a fact) on crēdō, read from agō's columns, and the dative
# of reference on nouns read from the declension tables (dat_acc, as in chapter 35).
SUP_END = {lab: col(t4, "frūctus")[("Singular", lab)][len("frūct"):] for lab in ("Acc.", "Abl.")}
assert SUP_END == {"Acc.": "um", "Abl.": "ū"}, SUP_END
SUP_ROWS = [("acc", "Acc.", "supine, accusative (purpose)"), ("abl", "Abl.", "supine, ablative (with an adjective)")]
def sup_block(verbs):
    """verbs: (w, entry, gloss); the stem is the 4th principal part less its -um"""
    cols, stems = [], []
    for w, e, g in verbs:
        p4 = e.split(", ")[3]
        assert p4.endswith("um"), p4
        cols.append({"w": w, "entry": e, "gloss": g})
        stems.append(p4[:-2])
    return {"label": "Supine", "cols": cols,
            "rows": [{"k": k, "label": lab, "name": nm, "cells": [cell(st + SUP_END[lab], PAT, stem=st) for st in stems]} for k, lab, nm in SUP_ROWS]}
SUP_MODEL = [(v, VCOLS[v][2], VCOLS[v][3]) for v in ("laudō", "moneō", "agō", "audiō", "capiō")]
charts.append({"id": "c38-supines", "ch": 38, "kind": "noun", "title": "laudō, moneō, agō, audiō, capiō: the supine",
               "sub": "A 4th declension noun on the 4th principal part, in two cases only: -um and -ū",
               "blocks": [sup_block(SUP_MODEL[:3]), sup_block(SUP_MODEL[3:])],   # two tables: five columns are too narrow on a phone
               "note": "The accusative, after a verb of motion, gives purpose: vēnērunt pācem petītum, they came to seek peace. The ablative goes with an adjective: mīrābile dictū, amazing to say; facile factū, easy to do."})
SUP_IRR = [("dīcō", "dīcō, dīcere, dīxī, dictum", "say, tell"), ("faciō", "faciō, facere, fēcī, factum", "make, do"), ("videō", "videō, vidēre, vīdī, vīsum", "see")]
charts.append({"id": "c38-supines-2", "ch": 38, "kind": "noun", "title": "dīcō, faciō, videō: more supines",
               "sub": "The stem comes from the 4th principal part, however irregular",
               "blocks": [sup_block(SUP_IRR)],
               "note": "dīxī but dict-, fēcī but fact-, vīdī but vīs-. Deponents have supines too, active in form: questum, to complain (queror, questus sum)."})
# the relative clause of characteristic: crēdō in the indicative (a fact: is quī crēdit) against the subjunctive (a kind:
# nēmō est quī crēdat), present and imperfect, third person: agō's columns on crēd- ("pattern"). One head is over all four
# rows, so it names both numbers and both times (nēmō est quī crēdat, nēmō erat quī crēderet, sunt quī crēdant)
def cred(t):
    out = {}
    for r, f in vcol(t, A).items():
        assert f.startswith("ag"), f
        out[r] = "crēd" + f[2:]
    return out
CRED = {"pi": cred(PRA), "ii": cred(IMA), "ps": cred(psa), "is": cred(isa)}   # PRA, IMA: the present and imperfect (pres and impf are reused as loop names above)
assert [CRED[k]["Sg. 3"] for k in ("pi", "ps", "ii", "is")] == ["crēdit", "crēdat", "crēdēbat", "crēderet"], CRED
CHAR_ROWS = [("p3s", "Pres. 3rd sg.", "third person singular, present", "p", "Sg. 3"), ("p3p", "Pres. 3rd pl.", "third person plural, present", "p", "Pl. 3"),
             ("i3s", "Impf. 3rd sg.", "third person singular, imperfect", "i", "Sg. 3"), ("i3p", "Impf. 3rd pl.", "third person plural, imperfect", "i", "Pl. 3")]
charts.append({"id": "c38-characteristic", "ch": 38, "kind": "verb", "title": "crēdō: the relative clause of characteristic",
               "sub": "The subjunctive for the kind of person, the indicative for a plain fact",
               "blocks": [{"label": "Relative clause", "cols": [{"w": "indicative", "entry": "is (eī) quī ...", "gloss": "a fact: the one or ones who believe (believed)"},
                                                                {"w": "subjunctive", "entry": "nēmō est (erat) quī ..., sunt (erant) quī ...", "gloss": "a kind: no one, or some, who would believe"}],
                           "rows": [{"k": k, "label": lab, "name": nm, "cells": [cell(CRED[t + "i"][r], PAT, stem="crēd"), cell(CRED[t + "s"][r], PAT, stem="crēd")]}
                                    for k, lab, nm, t, r in CHAR_ROWS]}],
               "note": "After nēmō est quī, sunt quī, quis est quī and sōlus est quī the verb is subjunctive: nēmō erat quī hoc scīret, there was no one who knew this. A plain relative clause states a fact, in the indicative."})
# the dative of reference: the person for whom, or in whose eyes, a thing is so; the dative of nouns read from the
# declension tables on the noun's own base (sator like rēx)
REF_N = [("sator", "sator, satōris, m.", "sower; founder", "rēx", "satōr"), ("amīcus", "amīcus, amīcī, m.", "friend", "amīcus", "amīc"),
         ("fēmina", "fēmina, fēminae, f.", "woman", "porta", "fēmin"), ("cīvis", "cīvis, cīvis, m. and f.", "citizen", "cīvis", "cīv")]
charts.append({"id": "c38-reference", "ch": 38, "kind": "noun", "title": "sator, amīcus, fēmina, cīvis: the dative of reference",
               "sub": "The person for whom, or in whose eyes, a thing is so",
               "blocks": [{"label": number, "cols": [{"w": w, "entry": e, "gloss": g} for w, e, g, m, b in REF_N],
                           "rows": [{"k": "dat" + number[0].lower(), "label": "Dat.", "name": "dative of reference, " + number.lower(),
                                     "cells": [cell(dat_acc(m, b, number)[0], dat_acc(m, b, number)[2], stem=b) for w, e, g, m, b in REF_N]}]}
                          for number in ("Singular", "Plural")],
               "note": "līber mihi nōn erit umquam, he will never be free in my eyes (Horace). English says for, to, or in the opinion of. Its forms are the dative's."})

# chapter 39: the gerund, a verbal noun in the genitive, dative, accusative and ablative singular (the infinitive does the
# nominative's work): its genitive is section 7's "Gerund, gen. (Ch. 39)" row, the other cases that stem with dōnum's
# endings ("pattern"). Then the gerund against the gerundive phrase, case by case (pāx petenda, on rēx's and magna's
# endings), and purpose with ad and the accusative or the genitive and causā, in the three genders and both numbers (dux,
# rēs, dōnum with magnus's endings). The cells keep to 16 letters, so three-word phrases fit a phone's two columns.
GER_ROWS = [("gen", "Gen.", "gerund, genitive"), ("dat", "Dat.", "gerund, dative"), ("acc", "Acc.", "gerund, accusative"), ("abl", "Abl.", "gerund, ablative")]
DON = col(t2n, "dōnum")
GER_END = {lab: DON[("Singular", lab)][len("dōn"):] for k, lab, nm in GER_ROWS}
assert GER_END == {"Gen.": "ī", "Dat.": "ō", "Acc.": "um", "Abl.": "ō"}, GER_END
GER_GEN = {v: vcol(ipi, VCOLS[v][0])["Gerund, gen. (Ch. 39)"] for v in ("laudō", "moneō", "agō", "audiō", "capiō")}
assert GER_GEN == {"laudō": "laudandī", "moneō": "monendī", "agō": "agendī", "audiō": "audiendī", "capiō": "capiendī"}, GER_GEN
def ger_block(verbs):
    """the gerund of each verb on its VCOLS stem (laud + andī): the -and-, -end- or -iend- and the case ending to give"""
    cols, cells = [], []
    for v in verbs:
        c, stem, entry, gloss = VCOLS[v]
        base = GER_GEN[v][:-len(GER_END["Gen."])]
        cols.append({"w": v, "entry": entry, "gloss": gloss})
        cells.append([cell(base + GER_END[lab], REF if lab == "Gen." else PAT, stem=stem) for k, lab, nm in GER_ROWS])
    return {"label": "Gerund", "cols": cols,
            "rows": [{"k": k, "label": lab, "name": nm, "cells": [cs[i] for cs in cells]} for i, (k, lab, nm) in enumerate(GER_ROWS)]}
charts.append({"id": "c39-gerund", "ch": 39, "kind": "noun", "title": "laudō, moneō, agō, audiō, capiō: the gerund",
               "sub": "The verb as a noun: -nd- and dōnum's endings, in the singular only",
               "blocks": [ger_block(["laudō", "moneō", "agō"]), ger_block(["audiō", "capiō"])],   # two tables, as for the supine
               "note": "No nominative: the infinitive does that work (vidēre est crēdere, seeing is believing). ars scrībendī, the art of writing; ad discendum, for learning; legendō discimus, we learn by reading."})
# the gerund and the gerundive phrase side by side, in the four cases: petendī against pācis petendae (the gerundive
# agrees with its noun, like an adjective); the noun's forms are rēx's endings on pāc-, the gerundive's magna's on petend-
def adj_end(g, number, lab):
    v = mg[g][(number, lab)]
    assert v.startswith("magn"), v
    return v[len("magn"):]
PHR_ROWS = [("gen", "Gen.", "genitive", "Gen."), ("dat", "Dat.", "dative", "Dat."), ("acc", "ad + Acc.", "accusative after ad", "Acc."), ("abl", "Abl.", "ablative", "Abl.")]
pax = {lab: case_of(t3, "rēx", "pāc", "rēg", "Singular", lab) for k, l, n, lab in PHR_ROWS}
assert [pax[l] for l in ("Gen.", "Dat.", "Acc.", "Abl.")] == ["pācis", "pācī", "pācem", "pāce"], pax
charts.append({"id": "c39-phrases", "ch": 39, "kind": "noun", "title": "petō and pāx: the gerund and the gerundive",
               "sub": "The gerund is a verbal noun; the gerundive, a verbal adjective, agrees with its noun",
               "blocks": [{"label": "Phrase", "cols": [{"w": "gerund", "entry": "petō, petere, petīvī, petītum", "gloss": "seeking"},
                                                       {"w": "gerundive", "entry": "pāx petenda", "gloss": "peace to be sought"}],
                           "rows": [{"k": k, "label": lab, "name": nm,
                                     "cells": [cell("petend" + GER_END[cs], PAT, stem="petend"),
                                               cell(pax[cs] + " petend" + adj_end("F.", "Singular", cs), PAT, stem=pax[cs] + " petend")]}
                                    for k, lab, nm, cs in PHR_ROWS]}],
               "note": "With an object Latin prefers the gerundive, agreeing with the noun: cupidus librōrum legendōrum, eager to read books, rather than legendī librōs; after a preposition, always. The dative is rare."})
# purpose: ad with the accusative, or the genitive and then causā, of a noun and its gerundive, masculine, feminine and
# neuter, singular and plural: dux on rēx's endings, rēs and dōnum read from their own columns, the gerundives on magnus's.
# The title head names the verbs too: the boxes are blank when typed, and the head is every box's prompt
PURP = [("M.", "masculine", "dux", lambda n, lab: case_of(t3, "rēx", "duc", "rēg", n, lab), "legend"),
        ("F.", "feminine", "rēs", lambda n, lab: col(t5, "rēs")[(n, lab)], "gerend"),
        ("N.", "neuter", "dōnum", lambda n, lab: DON[(n, lab)], "dand")]
PURP_COLS = [{"w": "accusative", "entry": "ad ...", "gloss": "purpose: to, in order to", "lab": "Acc."},
             {"w": "genitive", "entry": "... causā", "gloss": "purpose: for the sake of", "lab": "Gen."}]
charts.append({"id": "c39-purpose", "ch": 39, "kind": "noun", "title": "dux, rēs, dōnum (legō, gerō, dō): purpose with ad and causā",
               "sub": "ad + accusative, or genitive + causā",
               "blocks": [{"label": number, "cols": [{k: v for k, v in c.items() if k != "lab"} for c in PURP_COLS],
                           "rows": [{"k": g[0].lower() + number[0].lower(), "label": g, "name": gname + " " + number.lower(),
                                     "cells": [cell(noun(number, c["lab"]) + " " + gb + adj_end(g, number, c["lab"]), PAT, stem=noun(number, c["lab"]) + " " + gb)
                                               for c in PURP_COLS]}
                                    for g, gname, w, noun, gb in PURP]}
                          for number in ("Singular", "Plural")],
               "note": "Both mean in order to: ad urbem capiendam or urbis capiendae causā, to take the city. With no object, the gerund: ad discendum, discendī causā, for learning."})

# chapter 40: questions with -ne (open), nōnne (expecting yes) and num (expecting no), each a whole phrase to give (stem
# ""): the verbs read from the model columns (vid- on moneō's present, crēd- on agō's, vēn- on the perfect's endings);
# then clauses of fearing, nē for "that" and ut for "that ... not" (ut is also nē nōn: accepted), present subjunctive after
# timeō and imperfect after timuī, third person plural, on crēdō (agō's columns), veniō (audiō's) and sum; then the
# genitive and ablative of description, an adjective and its noun, both read from the declension tables (the column
# head: the phrase, then the noun's own entry)
QV = [("vidēs", "you see", "vid" + vcol(PRA, M)["Sg. 2"][len("mon"):]), ("crēdit", "he believes", CRED["pi"]["Sg. 3"]),
      ("vēnērunt", "they came", "vēn" + vcol(tperf, L)["Pl. 3"][len("laudāv"):])]
assert [f for w, g, f in QV] == ["vidēs", "crēdit", "vēnērunt"], QV
Q_ROWS = [("ne", "Plain", "plain yes-or-no question", lambda f: f + "ne"),
          ("nonne", "Expects yes", "question expecting the answer yes", lambda f: "nōnne " + f),
          ("num", "Expects no", "question expecting the answer no", lambda f: "num " + f)]
charts.append({"id": "c40-questions", "ch": 40, "kind": "verb", "phrase": True, "title": "vidēs, crēdit, vēnērunt: questions with -ne, nōnne and num",
               "sub": "Each column's verb, asked three ways",
               "blocks": [{"label": "Question", "cols": [{"w": w, "entry": w, "gloss": g} for w, g, f in QV],
                           "rows": [{"k": k, "label": lab, "name": nm, "cells": [cell(mk(f), PAT, stem="") for w, g, f in QV]}
                                    for k, lab, nm, mk in Q_ROWS]}],
               "note": "-ne goes on the first word and asks plainly: audīsne mē? do you hear me? nōnne expects yes: you hear me, don't you? num expects no: you don't hear me, do you?"})
FEAR_V = [("crēdō", "crēdō, crēdere, crēdidī, crēditum", "believe, trust", CRED["ps"]["Pl. 3"], CRED["is"]["Pl. 3"]),
          ("veniō", "veniō, venīre, vēnī, ventum", "come", "ven" + vcol(psa, AU)["Pl. 3"][len("aud"):], "ven" + vcol(isa, AU)["Pl. 3"][len("aud"):]),
          ("sum", "sum, esse, fuī, futūrum", "be", vcol(tsum, "Pres. subj.")["Pl. 3"], vcol(tsum, "Impf. subj.")["Pl. 3"])]
assert [(p, i) for w, e, g, p, i in FEAR_V] == [("crēdant", "crēderent"), ("veniant", "venīrent"), ("sint", "essent")], FEAR_V
FEAR_ROWS = [("pn", "timeō: that", "third person plural, after timeō, that", 3, "nē "),
             ("pu", "timeō: that not", "third person plural, after timeō, that ... not", 3, "ut "),
             ("sn", "timuī: that", "third person plural, after timuī, that", 4, "nē "),
             ("su", "timuī: that not", "third person plural, after timuī, that ... not", 4, "ut ")]
charts.append({"id": "c40-fear", "ch": 40, "kind": "verb", "phrase": True, "title": "timeō nē, timeō ut: clauses of fearing",
               "sub": "nē for that, ut for that ... not: the subjunctive, in sequence",
               "blocks": [{"label": "Third person plural", "cols": [{"w": v[0], "entry": v[1], "gloss": v[2]} for v in FEAR_V],
                           "rows": [{"k": k, "label": lab, "name": nm,
                                     "cells": [cell(cj + v[t], PAT, stem="", alts=(["nē nōn " + v[t]] if cj == "ut " else None)) for v in FEAR_V]}
                                    for k, lab, nm, t, cj in FEAR_ROWS]}],
               "note": "timeō nē cadat, I fear that he will fall; timuī ut audīret, I feared that he would not hear: the reverse of purpose. For a fear of what may happen, the present subjunctive after a present or future verb of fearing, the imperfect after a past one; metuō and vereor too."})
ingens = adj3("ingent", "ingēns", "ingēns", "ingēns")[0]
DESC = [("magna virtūs", "virtūs, virtūtis, f.", "great courage", lambda lab: mg["F."][("Singular", lab)] + " " + col(t3, "virtūs")[("Singular", lab)]),
        ("summum ingenium", "ingenium, ingeniī, n.", "the highest talent", lambda lab: "summ" + adj_end("N.", "Singular", lab) + " ingeni" + DON[("Singular", lab)][len("dōn"):]),
        ("ingēns nāsus", "nāsus, nāsī, m.", "a huge nose", lambda lab: ingens[("Singular", lab)] + " nās" + col(t2, "amīcus")[("Singular", lab)][len("amīc"):]),
        ("laetus vultus", "vultus, vultūs, m.", "a happy face", lambda lab: "laet" + adj_end("M.", "Singular", lab) + " vult" + col(t4, "frūctus")[("Singular", lab)][len("frūct"):])]
assert [d(l) for w, e, g, d in DESC for l in ("Gen.", "Abl.")] == ["magnae virtūtis", "magnā virtūte", "summī ingeniī", "summō ingeniō",
                                                               "ingentis nāsī", "ingentī nāsō", "laetī vultūs", "laetō vultū"], DESC
DESC_ROWS = [("gen", "Gen.", "genitive of description", "Gen."), ("abl", "Abl.", "ablative of description", "Abl.")]
charts.append({"id": "c40-description", "ch": 40, "kind": "noun", "phrase": True, "title": "virtūs, ingenium, nāsus, vultus: the genitive and ablative of description",
               "sub": "A noun and its adjective tell what kind of person or thing",
               "blocks": [{"label": "Description", "cols": [{"w": w, "entry": e, "gloss": g, "la": True} for w, e, g, d in half],   # two tables: two words a box, two boxes a row on a phone; "la": the head word is Latin
                           "rows": [{"k": k, "label": lab, "name": nm, "cells": [cell(d(cs), PAT, stem="") for w, e, g, d in half]} for k, lab, nm, cs in DESC_ROWS]}
                          for half in (DESC[:2], DESC[2:])],
               "note": "Never the noun alone: vir summae sapientiae or summā sapientiā, a man of the greatest wisdom. The ablative is usual for the body and looks, the genitive for measure and number: fossa decem pedum, a ditch ten feet wide."})

# ---------------------------------------------------------------- the chapters published
# The parent's rule (2026-12-01): chapters are finished in book order, each with all of its new forms, before the
# next one goes up. Charts of later chapters may be drafted above; only these chapters are written out.
PUBLISHED = set(range(1, 41))
charts = [c for c in charts if c["ch"] in PUBLISHED]

# ---------------------------------------------------------------- checks
problems = 0
count = 0
for c in charts:
    for b in c["blocks"]:
        for r in b["rows"]:
            if len(r["cells"]) != len(b["cols"]):
                print("row width", c["id"], r["k"]); problems += 1
            for ce in r["cells"]:
                count += 1
                if not ce["f"] or "(" in ce["f"] or "-" in ce["f"]:
                    print("odd form", c["id"], r["k"], ce); problems += 1
                if "s" in ce and ce["s"] + ce["e"] != ce["f"]:
                    print("split", c["id"], ce); problems += 1
# vocative rule: equal to nominative except -us (voc -e) and -ius (voc -ī)
for c in charts:
    if c["kind"] != "noun":
        continue
    for b in c["blocks"]:
        rows = {r["k"][:-1]: r for r in b["rows"]}
        if "voc" in rows:
            for k, (n, v) in enumerate(zip(rows["nom"]["cells"], rows["voc"]["cells"])):
                nf, vf = n["f"], v["f"]
                cw = b["cols"][k]
                second = cw["w"] in ("amīcus", "magnus") or (cw["w"] == "M." and cw["entry"].endswith("us"))   # second declension in -us
                if cw["w"] == "meus" and b["label"] == "Singular":   # meus: vocative mī
                    second = False
                    nf = "mī" if vf == "mī" else nf + "?"
                ius = cw["w"].endswith("ius")                                                   # fīlius, fīlī
                want = (nf[:-3] + "ī" if ius else nf[:-2] + "e") if (b["label"] == "Singular" and (second or ius)) else nf
                if vf != want:
                    print("vocative", c["id"], b["label"], nf, vf); problems += 1
print("charts:", len(charts), "cells:", count, "problems:", problems, file=sys.stderr)
if problems:
    sys.exit(1)

js = ("/* The charts of Row the Endings, in Wheelock's layout and order. Built by latin-common/tools/build_charts.py\n"
      " * from section 7 of the project's Hillsdale Latin curriculum reference (forms checked against the\n"
      " * Wheelock GrammarQuick card and the 7th-edition exercise pages). Do not edit by hand.\n"
      " * cell: f = the form, s + e = f (s shown at the first step, e is the ending to give), given = shown at\n"
      " * every step but the last, alts = other right answers, src = ref (read from the reference) or pattern. */\n"
      "window.LATIN_CHARTS = " + json.dumps({"charts": charts}, ensure_ascii=False, separators=(",", ":")) + ";\n")
js = js.replace('},{"id":"c', '},\n{"id":"c')
open(OUT, "w", encoding="utf-8").write(js)
