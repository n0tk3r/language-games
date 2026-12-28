/*!
 * Case Detective: the "Every verb" drill (window.CD_VERB_DRILL).
 *
 * A plain script, the twin of js/noundrill.js: it sets window.CD_VERB_DRILL and has no other effect (no DOM, no
 * storage, no requests). It reads the verb table, window.CD_VERBS (js/verbs.js), each time it is called, so the
 * two files may be loaded in either order.
 *
 * The forms are made here from each verb's principal parts, the way the book teaches them: the present stem
 * from the infinitive (laudā-re, monē-re, da-re), then the tense sign and the personal ending. sum comes from a
 * table, and possum from sum's table with pot- in front (pos- before an s: pos-sum; pot- before a vowel: pot-es,
 * pot-eram, pot-erō) and its own infinitive posse. (2.9) The 3rd conjugation from its root, the infinitive less -ere
 * (ag-ere), and the endings of the book's chart: agō, agis ... agunt; agēbam ...; agam, agēs, aget ...; age, agite,
 * agere (dūcō's short order dūc from the verb table). (2.13) The 4th conjugation from its stem, the infinitive less -re
 * (audī-re): audiō, audīs ... audiunt; audiēbam ...; audiam, audiēs ...; audī, audīte, audīre; the -iō verbs of the
 * 3rd from their root (cap-ere): capiō, capis ... capiunt; capiēbam ...; capiam, capiēs ...; cape, capite, capere
 * (faciō's short order fac and dīcō's dīc from the verb table). The forms of every ready chapter are held by the tests against the charts of the reference and a
 * reviewed list of every form a file may ask, so no form reaches a player that was not read.
 *
 * A file of chapter N asks the verbs of chapters 1 to N, in the cells the book has taught by chapter N:
 *   from chapter 1: the present, the infinitive and the imperative (singular and plural) of the 1st and 2nd
 *   conjugations; from chapter 4: the present and the infinitive of sum; from chapter 5: the imperfect and the
 *   future of the 1st and 2nd conjugations; from chapter 6 (2.7): the imperfect and the future of sum, and possum
 *   (present, imperfect, future and the infinitive posse; no imperative of sum or possum, and no "versions" kind
 *   for them: their English has one version, “I can / am able”); (2.9) from chapter 7: audeō, a semi-deponent verb
 *   whose present system goes like moneō's (its perfect, ausus sum, is never asked: no file asks a perfect); from
 *   chapter 8: the present system of the 3rd conjugation (agō, agere: present, imperfect, future, the imperative
 *   singular and plural, the infinitive; dūcō's short order dūc), and the chapter's dēmōnstrō and doceō as their
 *   families; (2.13) from chapter 10: the present system of the 4th conjugation (audiō, veniō, inveniō) and of the
 *   -iō verbs of the 3rd (capiō, faciō, fugiō), and the chapter's dīcō and vīvō as verbs of the 3rd conjugation (dīc,
 *   fac and dūc the short orders). Chapter 9 teaches no verb and no verb form: a round of it is a round of chapter 8,
 *   and it has no file. (2.14) Chapter 11 teaches three verbs and no new form: intellegō and mittō of the 3rd
 *   conjugation (like agō), sentiō of the 4th (like audiō), each in the cells of its family, from chapter 11 by its
 *   own chapter. (2.15) From chapter 12: the perfect, the pluperfect and the future perfect of every verb whose third
 *   principal part is a perfect in -ī (sum's fuī and possum's potuī too), whatever the verb's own chapter, built as the
 *   book builds them: the third part without -ī (laudāv-, ēg-, fu-, potu-) and -ī, -istī, -it, -imus, -istis, -ērunt;
 *   -eram, -erās ...; -erō, -eris ... -erint. audeō (its perfect is ausus sum) and salveō have none. A class on chapter
 *   11 or earlier sees nothing of them. The chapter's verbs āmittō, cadō (3rd conjugation) and creō (1st) come in by
 *   their own chapter. (2.16) Chapter 13 teaches four verbs and no new form: alō, dīligō and iungō of the 3rd
 *   conjugation (like agō), stō of the 1st (like laudō, but its third part is stetī), each in the cells of its family
 *   and in the six tenses, from chapter 13 by its own chapter. (2.17) Chapter 14 teaches five verbs and no new form:
 *   appellō, mūtō and vītō of the 1st conjugation (like laudō), teneō of the 2nd (like moneō, third part tenuī), currō
 *   of the 3rd (like agō, third part cucurrī), each in the cells of its family and in the six tenses, from chapter 14 by
 *   its own chapter. (2.18) Chapter 15 teaches five verbs and no new form: exspectō of the 1st conjugation (like
 *   laudō), timeō of the 2nd (like moneō, third part timuī; it has no fourth part, and no form is made from one),
 *   committō of the 3rd (like agō, third part commīsī), iaciō and ēiciō of the -iō kind of the 3rd (like capiō, third
 *   parts iēcī and ēiēcī), each in the cells of its family and in the six tenses, from chapter 15 by its own chapter.
 *   (2.19) Chapter 16 teaches one verb and no new form: regō of the 3rd conjugation (like agō, third part rēxī, as dīcō
 *   has dīxī), in the cells of its family and in the six tenses, from chapter 16 by its own chapter.
 *   (2.20) Chapter 17 teaches eight verbs and no new form: dēsīderō, nāvigō and recitō of the 1st conjugation (like
 *   laudō), dēleō of the 2nd (like moneō, third part dēlēvī), admittō and neglegō of the 3rd (like agō, third parts
 *   admīsī and neglēxī), cupiō and incipiō of the -iō kind of the 3rd (like capiō, third parts cupīvī and incēpī), each
 *   in the cells of its family and in the six tenses, from chapter 17 by its own chapter.
 *   (2.21) Chapter 18 brings four verbs: misceō and moveō of the 2nd conjugation (like moneō, third parts miscuī and
 *   mōvī), fluō and legō of the 3rd (like agō, third parts flūxī and lēgī), each in the cells of its family and in the
 *   six tenses, from chapter 18 by its own chapter. And the passive of the present system: from chapter 18 the present,
 *   the imperfect and the future passive, six persons each, of the drilled verbs of the 1st and 2nd conjugations that
 *   take it (voice active, no mark "passive:no"), built on the present stem as the book's laudō and moneō: laudor,
 *   laudāris, laudātur, laudāmur, laudāminī, laudantur; laudābar ... laudābantur; laudābor, laudāberis, laudābitur ...
 *   laudābuntur (moneor keeps its e, short). They are asked only in the kinds en, chart and voice (below), never in
 *   an older kind; no passive infinitive (the case files ask it) and no other second singular (no -re).
 *   (2.24) Chapter 21 brings seven verbs: labōrō (like laudō), contineō and iubeō (like moneō), relinquō and tangō (like
 *   agō), sciō (like audiō), rapiō (like capiō). And the same three passive tenses of the 3rd conjugation, the 4th and
 *   the -iō verbs that take them, from chapter 21 (PASS_FROM_OF), as the book's agō, audiō and capiō: agor, ageris,
 *   agitur, agimur, agiminī, aguntur; agēbar ... agēbantur; agar, agēris, agētur ... agentur (no -bi-); audior, audīris,
 *   audītur ... audiuntur; capior, caperis, capitur ... capiuntur.
 *   Ready chapters: 1 to 18. Verbs never drilled: salveō (a greeting, in the Notebook only), necō
 *   (chapter 7) and the other harsh verbs of later chapters; (2.20) and coepī (chapter 17: it has only the perfect
 *   system, and the drill builds every verb from its present system; the case files teach it beside incipiō); (2.21)
 *   and videor (chapter 18: a passive entry, videō's passive, with no active present system to build from; the case
 *   files teach it, “seem”, and “is seen” beside ā or ab and a person).
 *   (2.21) "passive:no" (dō, dēbeō, habeō, videō, the verbs that take no object, and those whose 1st and 2nd persons
 *   read badly: cōgitō, recitō, tolerō, misceō, dēleō, creō): the verb's passive is never asked. "no-ing" is about the
 *   active only: the passive's "-ing" is "being", which reads plainly ("I was being loved").
 *   Two marks of the verb table narrow the English: "imp:no" (dēbeō, habeō, satiō, cēnō, valeō): the imperative
 *   is never asked, as its order would be odd ("owe!") or would mislead (valē is “good-bye” in the book);
 *   "no-ing" (amō, dēbeō, habeō, valeō): the "-ing" English reads oddly, so the imperfect is "used to ___"
 *   alone ("I used to love") and the versions kind never asks the verb. (2.15) "perf:has" (sum, possum, habeō,
 *   dēbeō, valeō): the plain English past ("was", "could", "had", "owed") fits the imperfect and the perfect alike, so
 *   the perfect's English is "has been", "has been able", "has had", "has owed", "has been strong" alone, and no
 *   question where English decides sets the imperfect of such a verb against its perfect.
 *   (2.15) The English of the three new tenses: the perfect "he / she / it praised" and "he / she / it has praised"
 *   (two versions of one form, never one against the other on the cards of a question), the pluperfect "had praised",
 *   the future perfect "will have praised", from the table's en.past and en.pp.
 *   (2.21) The English of the passive, from en.pp: the present "I am praised" and "I am being praised", the imperfect
 *   "I was being praised" and "I used to be praised" (two versions of one form, never one against the other; never a
 *   plain "was praised", the English of chapter 19's perfect passive), the future "I will be praised".
 *
 * Cell keys: "pres.1s" ... "pres.3p", "impf.*", "fut.*", (2.15) "perf.*", "plup.*", "futp.*", "imp.sg", "imp.pl",
 * "inf.pres"; (2.21) the passive's "prespass.1s" ... "prespass.3p", "impfpass.*", "futpass.*" (the case files' chart
 * tenses).
 * Question ids: "v-<verb id>-<kind>-<cell>", for example "v-ch01-laudo-en-impf.3p"; for the kinds that turn one
 * form into another, "<from>><to>": "v-ch01-laudo-tense-pres.3p>impf.3p"; (2.21) "v-ch01-laudo-voice-pres.3s>prespass.3s". (The noun drill's ids start "n-".)
 *
 * Kinds (every one a question of type 'choice' in the shape of CD_DATA, data.js):
 *   en        the form from English: "Which form of laudō, laudāre means “they were praising”?" (Latin cards)
 *   name      name the form: "What form of laudō, laudāre is laudābitis?" (English cards: label, sub, short)
 *             (2.6: the headword's own form: "Which form is laudō?")
 *   tense     change the tense (from chapter 5): "Put laudant into the imperfect." (Latin cards; chapter 6: est into
 *             the future, potest into the imperfect)
 *   number    change the number (chapters 1 to 4): "Make laudat plural." (Latin cards)
 *   versions  one form, several English versions: "One way to say vocat is “he / she / it calls”." (English cards)
 *   mood      the infinitive and the imperative: "Which form is the infinitive of moneō?" (Latin cards)
 *   chart     the one-gap chart: the six forms of one verb in one tense, in Wheelock's layout, one row empty;
 *             four Latin cards. The question has the optional field chart (see below). From chapter 5 a chart is
 *             of a tense new in the chapter: the imperfect or the future; in chapter 6 also possum's present;
 *             (2.9) in chapter 8 also the present of a verb of the 3rd conjugation; (2.13) in chapter 10 also the
 *             present of a verb of the 4th conjugation or an -iō verb; (2.15) from chapter 12 also the perfect, the
 *             pluperfect and the future perfect.
 *   (2.15) From chapter 12:
 *   third     the third principal part: "dō, dare, ___, datum: which is the third part?" (Latin cards: the third part;
 *             a look-alike third part of another verb, key "perf.1s/<verb>" (vīcī, vīxī, vīdī); the verb's own future
 *             or imperfect in "I"); cell "perf.1s"
 *   entry     the verb of a form: "cecidit: which verb is it from?" (entry cards "cadō, cadere": the right verb, key
 *             the cell; another verb, key "<cell>/<verb>", a look-alike first); cell: the form's cell
 *   synopsis  one person of one verb through the six tenses in the book's order, one row empty; four Latin cards (the
 *             right form, the same person in another tense, the same tense in other persons); cell: the empty row's
 *   (<verb> in a key is the verb's id less its chapter: "perf.1s/vivo", the third part of vīvō.)
 *   (2.21) From chapter 18, the passive, in three kinds only:
 *   en        on a passive cell: "Which form of servō, servāre means “they are saved”?" (Latin cards: the passive,
 *             its active, the passive of another tense and of the other number)
 *   chart     on a passive cell: the six forms of one passive tense, one row empty (chart.tense "prespass", "impfpass"
 *             or "futpass"); never of laudō or moneō, whose passive charts are in the Notebook; (2.24) nor of agō, audiō
 *             or capiō, the same
 *   voice     the active into the passive, the same tense and person: "Put terret into the passive." (Latin cards: the
 *             passive, the active it starts from, the passive of the other number and of another tense)
 *   No passive question asks laudō: file(18)'s recap shows laudātur, and a recap's example is never a question's
 *   answer. So the passive's questions take twenty verbs (the chart nineteen). (2.24) Nor agō: file(21) shows agitur and
 *   agētur. ageris and agēris (one long mark apart) stand on the cards of one question only where one of them is the
 *   answer, in the kinds en and chart, and the why-not says which is the present and which the future (pairSay).
 *   (2.22) From chapter 19:
 *   fourth    the fourth principal part: "agō, agere, ēgī, ___: which is the fourth part?" (Latin cards: the fourth
 *             part, key "part4"; look-alike fourth parts of other verbs, at least two, key "part4/<verb>" (ductum,
 *             doctum, dictum); where there are only two, the verb's own present in "you (pl.)", key its cell);
 *             cell "part4". Never a verb with no true fourth part (no-4th, fut-part-4th), never laudō (file(19)'s
 *             example)
 *   (2.26.1) From chapter 23, a verb's four participles, each in the nominative masculine singular, in two kinds:
 *   ptc       the participle by its name: "videō, vidēre, vīdī, vīsum: which is the future active participle?" (Latin
 *             cards: the verb's four participles, vidēns, vīsus, vīsūrus, videndus)
 *   ptcen     its English: "videō, vidēre, vīdī, vīsum: what does vīsūrus mean?" (English cards: seeing, having been
 *             seen, about to see, to be seen)
 *             cell "ptc.ppa", "ptc.ppp", "ptc.fap" or "ptc.fpp" (present active, perfect passive, future active, future
 *             passive), which is its card's key too. For a verb with a true fourth part that takes an object (ptcOK):
 *             never a verb with no passive participle (veniō, maneō, currō), never laudō (file(23)'s example)
 *   (2.28.1) From chapter 25, a verb's four other infinitives (the entry's second part is the present active), in two
 *   kinds:
 *   inf       the infinitive by its name: "videō, vidēre, vīdī, vīsum: which is the perfect active infinitive?" (Latin
 *             cards: the verb's four, vidērī, vīdisse, vīsus esse, vīsūrus esse)
 *   infen     its English: "videō, vidēre, vīdī, vīsum: what does vīsūrus esse mean?" (English cards: to be seen, to
 *             have seen, to have been seen, to be about to see)
 *             cell "inf.pass", "inf.perf", "inf.perfpass" or "inf.fut" (present passive, perfect active, perfect
 *             passive, future active), which is its card's key too. For a verb the participles' kinds ask whose
 *             passive infinitive is made by rule (infOK: never faciō or patefaciō), never laudō (file(25)'s example);
 *             infen never asks the present passive of a verb whose third part looks the same (dēfendī)
 *   (2.31.1) From chapter 28, the present subjunctive (the active, and the passive of a verb that takes the passive),
 *   in two kinds:
 *   subj      the indicative into the subjunctive, the same tense, person and number: "Put terret into the
 *             subjunctive." (Latin cards: the subjunctive, the indicative it starts from, the subjunctive of the other
 *             number, and the future of the same person, or the imperfect where the future is the same form: dūcam);
 *             cell "pres.3s>subj.3s" or "prespass.3s>subjpass.3s"
 *   subjname  the mood and tense of a form: "Which mood and tense of terreō, terrēre is terreat?" (four cards, the
 *             same in every question: Present subjunctive, Present indicative, Future indicative, Imperfect
 *             indicative; a card's key is the cell of that mood and tense in the form's person and voice); cell: the
 *             form's, one of those four. Never the headword, never a form that is two of the four (dūcam)
 *   Neither kind asks laudō, moneō, agō, audiō or capiō: the Notebook's charts of the present subjunctive show them.
 *   No card and no text gives a subjunctive an English: it has none of its own.
 * New in a round (about half of it): chapter 1 every question; chapter 4 its verbs sum and iuvō; from chapter 5 the
 * cells first taught in the chapter (chapter 5 the imperfect and future; chapter 6 sum's imperfect and future and
 * every form of possum). (2.9) Chapter 7 teaches a new verb and no new form: its verb audeō is new, in three questions
 * of ten (FRESH_VERB_ONLY: one verb that goes like moneō needs no half of every round). Chapter 8: the cells of the
 * 3rd conjugation and every question on a verb of the chapter (dēmōnstrō and doceō too), half the round. (2.13)
 * Chapter 10: the cells of the 4th conjugation and the -iō verbs and every question on a verb of the chapter (dīcō and
 * vīvō too), half the round. (2.14) Chapter 11: every question on one of its three verbs, half the round (three verbs
 * need more than FRESH_VERB_ONLY), at most two on one of them. (2.16) Chapter 13: every question on one of its four
 * verbs, FRESH_VERB_ONLY of ten (two families the class knows need no half of every round), at most two on one of
 * them; the rest keeps chapter 12's six tenses and kinds fresh. (2.17) Chapter 14 the same: FRESH_VERB_ONLY of ten on
 * its five verbs, at most two on one of them. (2.18) Chapter 15 the same: FRESH_VERB_ONLY of ten on its five verbs, at
 * most two on one of them. (2.19) Chapter 16 has one new verb, regō: FRESH_ONE_VERB (two) of ten on it, as no new verb
 * of chapters 13 to 15 has more than two, the rest keeping chapter 12's six tenses and kinds fresh. (2.20) Chapter 17
 * as 13 to 15: FRESH_VERB_ONLY of ten on its eight verbs, at most two on one of them. (2.21) Chapter 18 the same:
 * FRESH_VERB_ONLY of ten on its four verbs, at most two on one of them, and PASS_ROUND (three) on the passive: one en,
 * one chart and one voice question, each on its own verb, none on a verb another question of the round asks.
 * (2.22) Chapter 19: FRESH_VERB_ONLY of ten on its three verbs (dēlectō, līberō, parō), at most two on one of them,
 * two of the kind fourth (each on its own verb; on a new verb it is one of the three) and PASS_ROUND_19 (two) on the
 * passive (chapter 19's verbs have none), the rest as chapter 18's. (2.23) Chapter 20: FRESH_VERB_ONLY of ten on its
 * five drilled verbs (careō, dēfendō, discēdō, prohibeō, prōnūntiō; ōdī is never drilled), at most two on one of
 * them, two of the kind fourth and two on the passive, as 19's, in 19's order; the passive asks only older verbs
 * (prohibeō's passive is asked from chapter 21's round). (2.24) Chapter 21: PASS_ROUND_21 (four) of ten on the passive,
 * drawn first (passDraw21), at least one of each kind, each on its own verb and cell, in two tenses at least: one verb of
 * the third conjugation, one of the fourth or the -iō verbs, one of any of these, and a fourth of these too or, in half
 * of the rounds, of the second (iubeō or prohibeō as often as the others together), so that iubētur (the present) and
 * mittētur (the future) stand in one round; FRESH_VERB_ONLY of ten on its seven verbs, a passive question on iubeō,
 * relinquō or tangō counted, at most two on one of them; one of the kind fourth; the rest chart, synopsis, third, entry
 * and en. (2.26.1) Chapter 23: PASS_ROUND_23 (three) of ten on the passive, one of each kind, the third of them in half
 * of the rounds on the verb of the second conjugation; two on the participles, one of each kind, on two verbs no other
 * question of the round asks and on two different participles; FRESH_VERB_ONLY of ten on its nine verbs; the rest
 * chart, synopsis, third, fourth and en (the kind entry leaves the round of ten). (2.27) Chapter 24: as chapter 23's,
 * with FRESH_VERB_ONLY of ten on its eight verbs. (2.28) Chapter 25: as chapter 24's, on its nine verbs (none takes
 * the passive; ait is never drilled). (2.28.1) From chapter 25: PASS_ROUND_25 (two) of ten on the passive, the second
 * of them in half of the rounds on the verb of the second conjugation; two on the participles, as before; two on the
 * infinitives, one of each kind, on two verbs no other question of the round asks and on two different infinitives;
 * the rest chart, synopsis, third and fourth (the kind en leaves the round of ten: the passive's two still ask it).
 * (2.29) Chapter 26: as chapter 25's, with both of its two verbs (invītō, praepōnō) in every round: two of ten on them,
 * and three where one of them has two of the kinds chart, synopsis, third and fourth (at most two on one verb).
 * (2.30) Chapter 27: as chapter 26's, with its two verbs (pōnō, probō). From 27 posuī stands beside potuī of possum
 * and praeposuī of praepōnō on the cards of the kinds third and entry.
 * (2.31) Chapter 28: as chapter 25's, on its six verbs (cēdō, dēdicō, egeō, expleō, praestō, taceō): three of ten on
 * them. dēdicō alone takes the passive; the participles and the infinitives are asked of dēdicō and expleō. From 28
 * cessī stands beside discessī of discēdō on the cards of the kinds third and entry. Its file names no Notebook chart:
 * the charts of the passive, the participles and the infinitives are Latin II's, and the Notebook of a class on
 * chapter 28 holds Latin III's alone.
 * (2.31.1) Chapter 28 asks its present subjunctive too: a round of ten has one question of each of the two kinds,
 * two on the passive, one on a participle and one on an infinitive (one kind of each pair), a chart, a synopsis, a
 * third and a fourth part; three of the ten are on the six new verbs. The file's third beat is the subjunctive's, and
 * the file names the Notebook's chart of laudō and moneō in the present subjunctive (c28-subj-active-1), which is
 * Latin III's own.
 * (2.32) Chapter 29: as chapter 28's, on its six verbs (condō, contendō, molliō, pugnō, respondeō, surgō): three of ten
 * on them. molliō alone takes the passive; the participles and the infinitives are asked of condō and molliō. From 29
 * condidī stands beside crēdidī of crēdō, and surrēxī beside rēxī of regō, on the cards of the kinds third and entry.
 * Chapter 29 asks its imperfect subjunctive too, of every verb that has the present subjunctive here, and both
 * tenses of sum and possum (sim, essem; possim, possem): the kind subj also from the imperfect indicative (dūcēbat to
 * dūceret), the kind subjname with a fifth name, "Imperfect subjunctive", on four cards still. Of a round's two
 * questions on the subjunctive one is on the imperfect, one on the present. The file's third beat is theirs, and the
 * file names the Notebook's chart of laudō and moneō in the imperfect subjunctive (c29-impf-active-1).
 * (2.33) Chapter 30: as chapter 29's, on its eight verbs (bibō, cognōscō, comprehendō, cōnsūmō, dubitō, expōnō, minuō,
 * rogō): three of ten on them. cognōscō, comprehendō and rogō take the passive; the participles and the infinitives are
 * asked of six (not bibō, which has no fourth part, nor dubitō). nōscō, the simple verb of cognōscō, is in the table
 * and never drilled (drill:no): the book gives both the same meanings.
 * (2.34) Chapter 31: as chapter 30's, on its nine verbs (doleō, dormiō, ferō, adferō, cōnferō, offerō, referō, invideō,
 * occidō): three of ten on them. ferō and the four verbs made from it (the table marks them no-vowel) go like agō but
 * for the forms that have lost their short vowel. ferō, cōnferō and referō take the passive; the participles and the
 * infinitives are asked of the five of ferō's family.
 * Chapter 30 asks its two tenses of the subjunctive too, in the active, of every verb that has the other subjunctives
 * here and a third part in -ī, and of sum and possum (fuerim, fuissem): the kind subj also from the perfect and the
 * pluperfect indicative (dūxit to dūxerit, dūxerat to dūxisset), the kind subjname with five more names on four cards
 * still. Of a round's two questions on the subjunctive one is on these tenses, one on the present or the imperfect.
 * The file's third beat is theirs, and the file names the Notebook's chart of laudō and moneō in the perfect
 * subjunctive (c30-perf-active-1). Their passive, two words, stands in the Notebook alone.
 * The cards of a question are the right one and only real forms of the same verb (or their English) that a file
 * of that chapter may ask. Option keys: every card's key is the cell it stands for ("impf.3p"; for the versions
 * kind the cell and the version, "pres.3s/ing"), a Latin card's label is the form (latin: true). A key is never
 * the form itself, which can look like a case key (dō: dat), and never a case or job key. answer, the keys of
 * whyNot and a clue's eliminates are such keys.
 *
 * The chart field (kind chart only), drawn by the engine as evidence above the cards:
 *   chart: { title, caption, tense, verb, rows: [ { p, who, label, form, gap? } x 6 ] }
 *   title: the heading, which may hold <i> (Latin) like a prompt: "The <b>imperfect</b> of <i>laudō</i>";
 *   caption: the same as plain text, for a screen reader; tense: "pres" | "impf" | "fut"; verb: the verb's id;
 *   rows: Wheelock's six rows (1st, 2nd, 3rd singular, then plural): p the person key, who the English pronoun
 *   ("I", "you (sg.)", "he / she / it", "we", "you (pl.)", "they"), label its name ("3rd person singular"),
 *   form the Latin form (plain text); exactly one row has gap: true. Its form is the right card's label: it is
 *   shown as an empty slot until the question is answered, then the right form drops in (as words with gap: true).
 *   (2.15) The synopsis (kind synopsis): chart: { title, caption, verb, synopsis, rows: [ { p, who, label, form, gap? }
 *   x 6 ] }: synopsis the person key ("3s"); rows the six tenses in the book's order, p the tense key (pres, fut, impf,
 *   perf, futp, plup), who the tense's name ("present", "future", "imperfect", "perfect", "future perfect",
 *   "pluperfect"), label its name for a screen reader ("present tense"), form; exactly one row has gap: true.
 *
 * API (a verb is an item of CD_VERBS.verbs, or its id):
 *   verbs(chapterMax)               the drilled verbs of chapters 1 to chapterMax, in book order
 *   cells(verb, chapter)            the cells a file of that chapter may ask of the verb (book order)
 *   passCells(verb, chapter)        (2.21) the passive cells a file of that chapter may ask of the verb (from 18)
 *   ptcCells(verb, chapter)         (2.26.1) the participle cells a file of that chapter may ask of the verb (from 23)
 *   participle(verb, cell)          (2.26.1) { f, en } a participle of the verb and its English, or null
 *   infCells(verb, chapter)         (2.28.1) the infinitive cells a file of that chapter may ask of the verb (from 25)
 *   infinitive(verb, cell)          (2.28.1) { f, en } an infinitive of the verb and its English, or null
 *   supCells(verb, chapter)         (2.41) the two supines a file of that chapter may ask of the verb (from 38)
 *   supine(verb, cell)              (2.41) { f, en } a supine of the verb and its English, or null
 *   gerCells(verb, chapter)         (2.42) the cases of the gerund a file of that chapter may ask of the verb (from 39)
 *   gerund(verb, cell)              (2.42) { f, en } the verb's gerund in a case and its English, or null
 *   form(verb, cell)                { f, stem, sign, end, ... } the form and its parts, or null
 *   english(verb, cell)             the English of a cell, every version: "they praise, are praising, do praise"
 *   versions(verb, cell)            the English versions one by one, with the pronoun
 *   question(verb, kind, cell, chapter)  one Question, or null
 *   draw(chapter, count, rng)       count (default 10) questions for the "Every verb" file of that chapter
 *   file(chapter, grade, n)         that file in the shape of CD_DATA.files (questions: [], verbDrill), or null;
 *                                   (2.26) from chapter 23 with notebook, the chart its last beat points at
 *   table(verb, chapter)            every form a file of that chapter may ask, by tense, with its English
 *   groups(chapterMax)              every verb up to that chapter for a Notebook list, by chapter, latest first
 *   label(cell)                     the English name of a cell: "3rd person plural, imperfect"
 *   ready                           the chapters whose forms are all checked: draw() works for them
 *   files                           the chapters that have an "Every verb" file in this release
 *
 * Texts follow the rules of data.js: inline tags <b>, <i>, <u> only; Latin in <i>, exactly as the forms are
 * made; endings and signs in <b>-…</b>; curly quotes and apostrophes; no em-dash; “you (sg.)”, “you (pl.)”,
 * “he / she / it”. Option labels and subs, and recap items, are plain text (the game escapes them).
 */
(function (root) {
  "use strict";

  var P = ["1s", "2s", "3s", "1p", "2p", "3p"];
  /* (2.15) six tenses: the present system (pres, impf, fut) and the perfect system (perf, plup, futp, from chapter 12) */
  var TENSES = ["pres", "impf", "fut", "perf", "plup", "futp"];
  var TENSE = { pres: "present", impf: "imperfect", fut: "future", perf: "perfect", plup: "pluperfect", futp: "future perfect" };
  /* (2.15) the perfect system: the three tenses made from the third principal part, and the chapter that teaches them */
  var PERF_T = ["perf", "plup", "futp"];
  var PERF_FROM = 12;
  /* (2.21) the passive of the present system (present, imperfect, future; six persons each), from chapter 18, for the
     drilled verbs of the first and second conjugations that take it (voice active, no mark passive:no). Its keys are
     the unit's chart tenses ("prespass.3s", "impfpass.3s", "futpass.3s"). They stay OUT of TENSES and ALL_CELLS, which
     every older kind reads (name, tense, number, versions, mood, synopsis, entry, third); only the kinds en, chart and
     voice ask them. No passive infinitive here: the case files ask it */
  var PASS_T = ["prespass", "impfpass", "futpass"];
  var PASS_OF = { prespass: "pres", impfpass: "impf", futpass: "fut" };
  var PASS_TENSE = { prespass: "present passive", impfpass: "imperfect passive", futpass: "future passive" };
  var PASS_FROM = 18;
  /* (2.31.1) the present subjunctive, from chapter 28 (the first of Latin III), active and passive: twelve cells
     ("subj.3s", "subjpass.3s") that stay OUT of TENSES and ALL_CELLS, as the passive's do; only the kinds subj and
     subjname ask them. sum and possum have none here yet (sim, possim: chapter 29) */
  var SUBJ_T = ["subj", "subjpass"];
  var SUBJ_FROM = 28;
  /* (2.32) the imperfect subjunctive, from chapter 29, active and passive: twelve cells ("isubj.3s", "isubjpass.3s"),
     kept apart as the present subjunctive's are; only the kinds subj and subjname ask them. And from chapter 29 sum
     and possum have both tenses in their active cells (sim, essem; possim, possem) */
  var ISUBJ_T = ["isubj", "isubjpass"];
  var ISUBJ_FROM = 29;
  /* (2.33) the perfect and the pluperfect subjunctive, from chapter 30, in the active alone: twelve cells
     ("pfsubj.3s", "plsubj.3s"), kept apart as the other subjunctives' are; only the kinds subj and subjname ask
     them. Their passive is two words (laudātus sim, laudātus essem) and stands in the Notebook's chart, as the
     perfect passive's does. sum and possum have both tenses (fuerim, fuissem; potuerim, potuissem) */
  var PFSUBJ_T = ["pfsubj", "plsubj"];
  var PFSUBJ_FROM = 30;
  /* (2.21) the last chapter whose verbs' passive is reviewed: each later chapter's step reviews its verbs (passive:no) and raises it, as PAST_TO */
  /* (2.22) 19: chapter 19's three verbs have passive:no in the table (līberō: its first and second persons read of a
     captive, the plan of chapter 19, D9; dēlectō and parō: their present and future passive read first as a state, T1
     and D6), so the passive's takers stay twenty-one */
  /* (2.23) 20: prohibeō takes it (twenty-two); careō and discēdō have passive:no (no object), prōnūntiō too (its first
     and second persons read oddly: I am announced), and dēfendō is of the third conjugation, whose present system
     passive is chapter 21's. A round of 20 asks the passive of the older verbs only (passDraw, PASS_NEW_OUT_FROM) */
  /* (2.24) 21: the passive opens to the third, the fourth and the -iō conjugations, from chapter 21 (PASS_FROM_OF), for
     agō, dūcō, trahō, mittō, intellegō, alō, dīligō, regō, admittō, legō, dēfendō, relinquō, tangō; audiō, inveniō;
     capiō, ēiciō; and iubeō takes it as moneō does. The other verbs of these families have passive:no in the table, each
     with its reason (no object; faciō, whose passive is fīō; first and second persons that read badly) */
  /* (2.25) 22: ēripiō and tollō take it (I am rescued, I am lifted); cernō has passive:no (I am perceived reads badly) */
  /* (2.26) 23: ēducō, ostendō, petō, premō, opprimō, vertō and āvertō take it; gaudeō is semi-deponent (its present
     system alone is drilled, as audeō's) and revertō has passive:no (its passive forms are the deponent's, “I turn back”) */
  /* (2.27) 24: accipiō, excipiō, recipiō, pellō, expellō and quaerō take it; rīdeō has passive:no (with no object in
     this game: “laugh”), and so has nārrō (“I am told” is English for mihi nārrātur, not for nārror) */
  /* (2.28) 25: none of its nine drilled verbs takes it, each with passive:no in the table. crēdō (the person believed is
     a dative: “I am believed” is mihi crēditur), negō (“I am denied” is English for mihi negātur), nesciō (“be
     ignorant” here), iaceō (no object), patefaciō (its passive is patefīō, a later chapter's); nūntiō as prōnūntiō,
     putō (“I am supposed” says a duty in English), spērō as cupiō and suscipiō as incipiō (first and second persons
     that read badly: news, a hope and a task have a passive, a person has not) */
  /* (2.29) 26: both of its verbs take it, invītō (invītor, “I am invited”) and praepōnō (praepōnor, “I am preferred”): a
     person is invited, and a person is preferred. A round's passive question may be on praepōnō, and it then counts
     among the round's three on the new verbs (as chapter 24's six); none is on invītō, as none is on ēducō: from
     chapter 21 a round's passive is of the third and fourth conjugations, the -iō verbs and the second (passDraw21) */
  /* (2.30) 27: both of its verbs take it, pōnō (pōnor, “I am placed”) and probō (probor, “I am approved”): a person is
     placed at the head of a line, and a person is approved for a task. A round's passive question may be on pōnō,
     and it then counts among the round's questions on the new verbs (as chapter 26's praepōnō); none is on probō,
     as none is on invītō (passDraw21) */
  /* (2.31) 28: of its six verbs dēdicō alone takes it (dēdicor, “I am dedicated”). No round's passive question is on
     it, as none is on probō or invītō (passDraw21: a round's passive is the third, the fourth and the -iō
     conjugations' and, in half of the rounds, the second's). cēdō and praestō take no object in this game, egeō takes
     an ablative, taceō is “be silent”, and expleō's first and second persons would read badly (“I am filled”), as
     misceō's: the table marks the five passive:no */
  /* (2.32) 29: of its six verbs molliō alone takes it (mollior, “I am softened”), a verb of the fourth conjugation,
     so a round's passive question may be on it; it then counts among the round's three on the new verbs, as a new
     verb's did in chapters 21 to 27. contendō, pugnō and surgō take no object in this game, the one whom respondeō
     answers stands in the dative, and condō's first and second persons would read badly (“I am established”, said of
     a city), as expleō's: the table marks the five passive:no */
  /* (2.33) 30: of its eight verbs three take it: rogō (rogor, “I am asked”), cognōscō (cognōscor, “I am
     recognized”) and comprehendō (comprehendor, “I am arrested”), verbs of the first and the third conjugations; a
     round's passive question on one of them counts among the round's three on the new verbs. bibō has no passive in
     this game, dubitō takes no person as its object, and cōnsūmō, expōnō and minuō would read badly in the first
     and second persons (“I am consumed”, “I am explained”, “I am lessened”), as expleō's: the table marks the five
     passive:no */
  /* (2.34) 31: of its nine verbs three take it: ferō (feror, “I am brought”), cōnferō (cōnferor, “I am compared”) and
     referō (referor, “I am brought back”). doleō, dormiō and occidō take no object, the one whom invideō envies stands
     in the dative, “I am brought to” (adferō) leaves its “to” hanging, and “you are offered” (offerō) reads as an offer
     made to you: the table marks the six passive:no */
  /* (2.35) 32: none of its six verbs takes it, each with passive:no in the table. volō, nōlō and mālō have no passive,
     pateō is “be open”, and “you are provided” (praebeō) and “you are promised” (prōmittō) read as something given or
     promised to you, as offerō's “you are offered” */
  /* (2.36) 33: both of its verbs take it, recūsō (recūsor, “I am refused”) and trādō (trādor, “I am handed over”): a
     person is refused, and a person is handed over. A round's passive questions leave new verbs out, as before */
  /* (2.37) 34: of its three active verbs one takes it, spectō (spector, “I am looked at”); crēscō and sedeō take no
     object (passive:no in the table). The chapter's deponents have questions of their own (DEP_FROM) */
  /* (2.38) 35: of its fourteen active verbs one takes it, foveō (foveor, “I am comforted”). The person a special verb is
     about stands in the dative, so no person “is obeyed” in the first or second person's form (passive:no in the table);
     antepōnō, sapiō and subrīdeō have none either */
  /* (2.39) 36: of its fourteen regular verbs six take it, those that can be said of a person: cōgō (cōgor, “I am forced”),
     contemnō, cūrō, ērudiō, oblectō and recreō. The other eight have none (passive:no in the table) */
  /* (2.40) 37: none of its verbs takes it (passive:no in the table): eō and its compounds and requiēscō have no object in
     this game; peregrīnor and soleō are the deponents' kinds' */
  /* (2.41) 38: impediō and suspendō take it; metuō, recognōscō and vēndō do not (passive:no in the table); queror is the
     deponents' kinds' */
  /* (2.42) 39: ōrnō alone takes it; ambulō, pernoctō and trānseō have no object here, lībō and oppugnō read badly in it
     (passive:no in the table); experior is the deponents' kinds' */
  /* (2.43) 40, the last chapter: fatīgō and reperiō take it, explicō not (passive:no in the table); opīnor and vereor are the
     deponents' kinds' */
  var PASS_TO = 40;
  /* (2.24) the chapter from which a file may ask the passive of a verb, by its conjugation: nothing of the third, the
     fourth or the -iō verbs before chapter 21 */
  var PASS_FROM_OF = { "1": PASS_FROM, "2": PASS_FROM, "3": 21, "4": 21, "3-io": 21 };
  /* (2.22) the kind fourth (the plan of chapter 19, D1, D12, T8, G7): "agō, agere, ēgī, ___: which is the fourth
     part?", the sister of the kind third, from chapter 19. Its key: FOURTH_KEY for the right card (the verb's fourth
     part, parts[3]), "part4/<verb>" for another verb's fourth part, a cell for the verb's own form. FOURTH_EXAMPLE, the
     example of file(19)'s beat, is never asked by the kind and stands on no card (a beat's example is never a
     question's answer) */
  var FOURTH_FROM = 19;
  var FOURTH_KEY = "part4";
  var FOURTH_EXAMPLE = "ch01-laudo";
  /* (2.26.1) the participles, from chapter 23, in two kinds (ptc: the participle by its name, Latin cards; ptcen: its
     English, English cards) on four cells: a verb's four participles, each in the nominative masculine singular. They
     are made by rule from the verb's entry, as the book makes them: on the present stem (the infinitive less its last
     three letters) -āns, -ēns, -iēns and -andus, -endus, -iendus; on the fourth part less -um, -us and -ūrus. The four
     cells stay OUT of every list an older kind reads (TENSES, ALL_CELLS, PASS_CELLS): only the two kinds ask them */
  var PTC_FROM = 23;
  var PTC_CELLS = ["ptc.ppa", "ptc.ppp", "ptc.fap", "ptc.fpp"];
  var PTC_NAME = { "ptc.ppa": "present active", "ptc.ppp": "perfect passive", "ptc.fap": "future active", "ptc.fpp": "future passive" };
  /* the example of file(23)'s lesson is never asked (a lesson's example is never a question's answer) */
  var PTC_EXAMPLE = "ch01-laudo";
  /* the verbs the two kinds leave out though their fourth part ends in -um. Thirteen take no object, so they have no
     passive participle: veniō, currō, maneō, remaneō, stō, vīvō, discēdō, errō, cēnō, labōrō, nāvigō, fluō, revertō.
     And five whose four cards would not read well or would not be sure: habeō ("having" beside "having been had"),
     cōgitō ("having been thought"), tolerō ("borne" reads like "born"), iuvō (its future active participle is
     iuvātūrus, not made on iūtum) and alō (altus is the class's word for "high"). (2.27) And chapter 24's rīdeō, which
     takes no object in this game (passive:no): the fourteenth of the first list. (2.28) And two of chapter 25, the
     last of the second list: nesciō, whose English in this game is "be ignorant" (nothing to say for nescītus and
     nesciendus), and spērō, "hope" ("having been hoped" wants a "for" that its other forms do not). (2.31) And three
     of chapter 28, on a line of their own between the two lists. Two as the first list's, which take no object in
     this game: cēdō, "yield" (what one yields to stands in the dative), as its own compound discēdō, and praestō,
     "excel", as stō. And one as the second list's: taceō, whose English in this game is "be silent" (nothing to say
     for tacendus), as nesciō. egeō has no fourth part, so it has no participle to ask. The chapter's other two,
     dēdicō and expleō, are asked. (2.32) And four of chapter 29, on the line after chapter 28's, all as the first
     list's: contendō, "strive", pugnō, "fight", and surgō, "get up", take no object in this game, and the one whom
     respondeō answers stands in the dative (no person is "having been answered"). The chapter's other two, condō
     and molliō, are asked. (2.33) And one of chapter 30, on the line after chapter 29's, as the first list's:
     dubitō, "doubt", stands alone or with a clause in this game and takes no object. bibō has no fourth part, so it
     has no participle to ask. The chapter's other six (cognōscō, comprehendō, cōnsūmō, expōnō, minuō, rogō) are
     asked. (2.34) And three of chapter 31, on the line after chapter 30's, all as the first list's: dormiō, "sleep", and
     occidō, "fall down", take no object, and the one whom invideō envies stands in the dative. doleō's fourth part is a
     future participle, so it has none to ask. The chapter's other five, ferō and its family, are asked. (2.37) And two
     of chapter 34, on the line after chapter 31's, as the first list's: crēscō, "increase", and sedeō, "sit", take no
     object in this game. spectō is asked. (2.38) And eight of chapter 35, on the line after chapter 34's: the person of
     the seven special verbs with a fourth part of their own and of subrīdeō stands in the dative, so nobody is "having
     been harmed" there. parcō's fourth part is a future participle, as doleō's; pāreō, sapiō and studeō have none.
     antepōnō and foveō are asked. (2.39) And one of chapter 36, on the line after chapter 35's: accēdō, "approach", takes
     ad and no object, as its own family's cēdō and discēdō take none. The chapter's other thirteen regular verbs are asked;
     fīō has no such participles (its third part is a phrase). (2.40) And seven of chapter 37, on the line after chapter
     36's: requiēscō, "rest", takes no object; eō and its compounds take none here, and iēns, euntis and eundum are not
     made by the rule of any family, so the chapter's case files teach them, not the drill */
  var PTC_OUT = ["ch10-venio", "ch14-curro", "ch05-maneo", "ch05-remaneo", "ch13-sto", "ch10-vivo", "ch20-discedo", "ch01-erro", "ch05-ceno", "ch21-laboro", "ch17-navigo", "ch18-fluo", "ch23-reverto", "ch24-rideo",
    "ch28-cedo", "ch28-praesto", "ch28-taceo",
    "ch29-contendo", "ch29-pugno", "ch29-respondeo", "ch29-surgo",
    "ch30-dubito",
    "ch31-dormio", "ch31-invideo", "ch31-occido",
    "ch34-cresco", "ch34-sedeo",
    "ch35-ignosco", "ch35-impero", "ch35-noceo", "ch35-nubo", "ch35-persuadeo", "ch35-placeo", "ch35-servio", "ch35-subrideo",
    "ch36-accedo",
    "ch37-eo", "ch37-abeo", "ch37-exeo", "ch37-ineo", "ch37-obeo", "ch37-redeo", "ch37-requiesco",
    "ch39-ambulo", "ch39-pernocto", "ch39-transeo",   /* (2.42) */
    "ch03-habeo", "ch01-cogito", "ch06-tolero", "ch04-iuvo", "ch13-alo", "ch25-nescio", "ch25-spero"];
  /* (2.28.1) the infinitives, from chapter 25, in two kinds (inf: the infinitive by its name, Latin cards; infen: its
     English, English cards) on four cells, the four infinitives the chapter adds to the entry's second part: the
     present passive (laudārī; agī), the perfect active (laudāvisse), the perfect passive (laudātus esse) and the
     future active (laudātūrus esse), the last two with their participle in the nominative masculine singular, as
     the Notebook's charts print them. They are made by rule from the verb's entry, as the book makes them. The four
     cells stay OUT of every list an older kind reads (TENSES, ALL_CELLS, PASS_CELLS): only the two kinds ask them,
     and the present active infinitive ("inf.pres") stays the older kinds' */
  var INF_FROM = 25;
  var INF_CELLS = ["inf.pass", "inf.perf", "inf.perfpass", "inf.fut"];
  var INF_NAME = { "inf.pass": "present passive", "inf.perf": "perfect active", "inf.perfpass": "perfect passive", "inf.fut": "future active" };
  /* the example of file(25)'s lesson is never asked (a lesson's example is never a question's answer) */
  var INF_EXAMPLE = "ch01-laudo";
  /* the verbs the two kinds leave out though the participles' kinds ask them: faciō and patefaciō, whose passive
     infinitives (fierī, patefierī) are a later chapter's */
  /* (2.41) and vēndō: the Romans had another verb for “be sold”, so nobody asks for its present passive infinitive */
  var INF_OUT = ["ch10-facio", "ch25-patefacio", "ch38-vendo"];
  /* (2.41) chapter 38 brings the supine, a noun on the fourth part with two cases only: "sup.um" (laudātum, after a verb of
     going, the aim) and "sup.u" (laudātū, beside an adjective). The two cells stay OUT of every list an older kind reads, as
     the infinitives' do: only the kind sup asks them */
  var SUP_FROM = 38;
  var SUP_CELLS = ["sup.um", "sup.u"];
  /* the example of file(38)'s lesson is never asked */
  var SUP_EXAMPLE = "ch01-laudo";
  /* (2.42) chapter 39 brings the gerund, a noun made of the present stem with -nd- and the endings of dōnum: "ger.gen"
     (laudandī, "of praising"), "ger.ad" (laudandum, after ad) and "ger.abl" (laudandō, "by praising"). Its dative is
     rare and looks like the ablative, and it has no nominative: neither is asked. These cells too stay OUT of every
     list an older kind reads: only the kind ger asks them */
  var GER_FROM = 39;
  var GER_CELLS = ["ger.gen", "ger.ad", "ger.abl"];
  var GER_END = { "ger.gen": "ī", "ger.ad": "um", "ger.abl": "ō" }, GER_SAYS = { "ger.gen": "of ", "ger.ad": "for ", "ger.abl": "by " };
  /* the example of file(39)'s lesson is never asked */
  var GER_EXAMPLE = "ch01-laudo";
  /* (2.22) the look-alike fourth parts of each verb, in the order its cards take them (the first three; D12: at least two
     real fourth parts of other verbs of the pool that look like it, never a made-up form). T8's groups: ductum, doctum,
     dictum; missum, āmissum, commissum, admissum; āctum, captum, factum, iactum; lēctum, dīlēctum, neglēctum,
     intellēctum; vīsum, victum (never vīctum of vīvō beside victum: they differ only in a long mark). The rest are
     added in 2.22: the third conjugation's by their letters, the second's -itum together and
     its ones to learn beside moneō's -itum, the fourth's beside each other and tentum, the first's not in -ātum (dō,
     stō, iuvō) together and its -ātum verbs by their look; vocō and appellō, cupiō and dēsīderō never together (APART) */
  var LOOK4 = {
    "ch08-ago": ["ch10-capio", "ch10-facio", "ch15-iacio"], "ch10-capio": ["ch08-ago", "ch10-facio", "ch15-iacio"],
    "ch10-facio": ["ch08-ago", "ch10-capio", "ch15-iacio"], "ch15-iacio": ["ch08-ago", "ch10-capio", "ch10-facio"],
    "ch15-eicio": ["ch15-iacio", "ch17-incipio", "ch10-capio"], "ch17-incipio": ["ch10-capio", "ch15-eicio", "ch15-iacio"],
    "ch08-duco": ["ch08-doceo", "ch10-dico", "ch08-traho"], "ch10-dico": ["ch08-duco", "ch08-doceo", "ch08-vinco"],
    "ch08-doceo": ["ch08-duco", "ch10-dico", "ch01-moneo"], "ch08-traho": ["ch10-facio", "ch15-iacio", "ch08-duco"],
    "ch08-gero": ["ch08-traho", "ch08-ago", "ch08-scribo"], "ch08-scribo": ["ch10-capio", "ch17-incipio", "ch08-gero"],
    "ch08-vinco": ["ch01-video", "ch10-dico", "ch08-duco"], "ch10-vivo": ["ch08-duco", "ch10-dico", "ch08-traho"],
    "ch11-mitto": ["ch12-amitto", "ch15-committo", "ch17-admitto"], "ch12-amitto": ["ch11-mitto", "ch15-committo", "ch17-admitto"],
    "ch15-committo": ["ch11-mitto", "ch12-amitto", "ch17-admitto"], "ch17-admitto": ["ch11-mitto", "ch12-amitto", "ch15-committo"],
    "ch18-lego": ["ch13-diligo", "ch17-neglego", "ch11-intellego"], "ch13-diligo": ["ch18-lego", "ch17-neglego", "ch11-intellego"],
    "ch17-neglego": ["ch18-lego", "ch13-diligo", "ch11-intellego"], "ch11-intellego": ["ch18-lego", "ch13-diligo", "ch17-neglego"],
    "ch16-rego": ["ch18-lego", "ch17-neglego", "ch10-dico"], "ch13-alo": ["ch08-ago", "ch10-capio", "ch10-facio"],
    "ch13-iungo": ["ch04-iuvo", "ch08-duco", "ch10-dico"], "ch14-curro": ["ch11-mitto", "ch05-maneo", "ch11-sentio"],
    "ch18-fluo": ["ch08-duco", "ch16-rego"],
    "ch01-moneo": ["ch01-terreo", "ch03-habeo", "ch01-debeo"], "ch01-terreo": ["ch01-moneo", "ch03-habeo", "ch01-debeo"],
    "ch03-habeo": ["ch01-moneo", "ch01-terreo", "ch01-debeo"], "ch01-debeo": ["ch03-habeo", "ch17-deleo", "ch01-moneo"],
    "ch01-video": ["ch08-vinco", "ch05-maneo", "ch11-sentio"], "ch14-teneo": ["ch10-venio", "ch10-invenio", "ch01-moneo"],
    "ch18-misceo": ["ch08-doceo", "ch01-moneo", "ch18-moveo"], "ch18-moveo": ["ch01-moneo", "ch01-video", "ch18-misceo"],
    "ch17-deleo": ["ch01-debeo", "ch01-moneo", "ch03-habeo"], "ch05-maneo": ["ch05-remaneo", "ch11-mitto", "ch01-moneo"],
    "ch05-remaneo": ["ch05-maneo", "ch11-mitto", "ch12-amitto"],
    "ch10-audio": ["ch17-cupio", "ch01-moneo", "ch10-venio"], "ch17-cupio": ["ch10-audio", "ch01-moneo", "ch10-capio"],
    "ch10-venio": ["ch10-invenio", "ch14-teneo", "ch10-audio"], "ch10-invenio": ["ch10-venio", "ch14-teneo", "ch10-audio"],
    "ch11-sentio": ["ch01-video", "ch05-maneo", "ch14-curro"],
    "ch01-do": ["ch13-sto", "ch04-iuvo", "ch01-amo"], "ch13-sto": ["ch01-do", "ch04-iuvo", "ch12-creo"], "ch04-iuvo": ["ch01-do", "ch13-sto", "ch13-iungo"],
    "ch05-supero": ["ch06-tolero", "ch19-libero", "ch17-desidero"], "ch06-tolero": ["ch05-supero", "ch19-libero", "ch17-desidero"],
    "ch19-libero": ["ch05-supero", "ch06-tolero", "ch17-desidero"], "ch17-desidero": ["ch05-supero", "ch06-tolero", "ch19-libero"],
    "ch01-cogito": ["ch17-recito", "ch14-vito"], "ch17-recito": ["ch01-cogito", "ch14-vito"], "ch14-vito": ["ch01-cogito", "ch17-recito", "ch14-muto"],
    "ch19-delecto": ["ch15-exspecto", "ch08-demonstro"], "ch15-exspecto": ["ch19-delecto", "ch08-demonstro"], "ch08-demonstro": ["ch19-delecto", "ch15-exspecto"],
    "ch01-servo": ["ch01-conservo", "ch05-supero"], "ch01-conservo": ["ch01-servo", "ch05-supero"],
    "ch01-amo": ["ch19-paro", "ch05-ceno", "ch12-creo"], "ch19-paro": ["ch01-amo", "ch05-ceno", "ch12-creo"],
    "ch05-ceno": ["ch01-amo", "ch19-paro", "ch12-creo"], "ch12-creo": ["ch01-amo", "ch19-paro", "ch05-ceno"],
    "ch01-erro": ["ch17-navigo", "ch01-voco"], "ch17-navigo": ["ch01-erro", "ch01-voco"], "ch01-voco": ["ch01-erro", "ch17-navigo"],
    "ch05-culpo": ["ch14-muto", "ch14-appello", "ch03-satio"], "ch14-muto": ["ch05-culpo", "ch14-appello", "ch03-satio"],
    "ch14-appello": ["ch05-culpo", "ch14-muto", "ch03-satio"], "ch03-satio": ["ch05-culpo", "ch14-muto", "ch14-appello"],
    /* (2.23) chapter 20's four (the plan of chapter 20, T16): dēfēnsum beside sēnsum, mānsum and discessum (-nsum,
       -ssum); discessum beside āmissum, missum and admissum (-ssum); prohibitum beside habitum, dēbitum and monitum
       (-itum); prōnūntiātum beside satiātum, dēmōnstrātum and appellātum (long -ātum parts). careō's caritūrum is no
       fourth part (fut-part-4th). No list of an earlier verb names them, so the cards of chapters 1 to 19 stay */
    "ch20-defendo": ["ch11-sentio", "ch05-maneo", "ch20-discedo"], "ch20-discedo": ["ch12-amitto", "ch11-mitto", "ch17-admitto"],
    "ch20-prohibeo": ["ch03-habeo", "ch01-debeo", "ch01-moneo"], "ch20-pronuntio": ["ch03-satio", "ch08-demonstro", "ch14-appello"],
    /* (2.24) chapter 21's seven (the plan of chapter 21, T15): contentum beside tentum, ventum and inventum (-ntum);
       iussum beside missum, discessum and commissum (-ssum); labōrātum beside superātum, tolerātum and līberātum
       (-rātum); raptum beside captum, inceptum and scrīptum (-ptum); relictum beside victum, dictum and dīlēctum
       (-ctum); scītum beside audītum, cupītum and scrīptum; tāctum beside āctum, factum and tractum. No list of an
       earlier verb names them, so the cards of chapters 19 and 20 stay */
    "ch21-contineo": ["ch14-teneo", "ch10-venio", "ch10-invenio"], "ch21-iubeo": ["ch11-mitto", "ch20-discedo", "ch15-committo"],
    "ch21-laboro": ["ch05-supero", "ch06-tolero", "ch19-libero"], "ch21-rapio": ["ch10-capio", "ch17-incipio", "ch08-scribo"],
    "ch21-relinquo": ["ch08-vinco", "ch10-dico", "ch13-diligo"], "ch21-scio": ["ch10-audio", "ch17-cupio", "ch08-scribo"],
    "ch21-tango": ["ch08-ago", "ch10-facio", "ch08-traho"],
    /* (2.25) chapter 22's three (the plan of chapter 22, T14): crētum beside creātum (creō), dēlētum and scītum; ēreptum
       beside raptum (its own verb, rapiō), captum and inceptum (-ptum); sublātum beside superātum, tolerātum and
       līberātum (-ātum, though tollō is no verb of the first conjugation). No list of an earlier verb names them, so the
       cards of chapters 19 to 21 stay */
    "ch22-cerno": ["ch12-creo", "ch17-deleo", "ch21-scio"], "ch22-eripio": ["ch21-rapio", "ch10-capio", "ch17-incipio"],
    "ch22-tollo": ["ch05-supero", "ch06-tolero", "ch19-libero"],
    /* (2.26) chapter 23's eight (the plan of chapter 23, section 6.1): ēducātum beside ductum (dūcō, the verb it looks
       like), vocātum and doctum; ostentum beside tentum, contentum and ventum (-ntum); petītum beside audītum, cupītum
       and scītum (-ītum); pressum beside oppressum (its own compound), missum and iussum (-ssum); oppressum beside
       pressum, commissum and discessum; versum beside vīsum, cursum and āversum; āversum beside versum, reversum and
       vīsum; reversum beside versum, āversum and remānsum. gaudeō has no fourth part. No list of an earlier verb names
       them, so the cards of chapters 19 to 22 stay */
    "ch23-educo": ["ch08-duco", "ch01-voco", "ch08-doceo"], "ch23-ostendo": ["ch14-teneo", "ch21-contineo", "ch10-venio"],
    "ch23-peto": ["ch10-audio", "ch17-cupio", "ch21-scio"], "ch23-premo": ["ch23-opprimo", "ch11-mitto", "ch21-iubeo"],
    "ch23-opprimo": ["ch23-premo", "ch15-committo", "ch20-discedo"], "ch23-verto": ["ch01-video", "ch14-curro", "ch23-averto"],
    "ch23-averto": ["ch23-verto", "ch23-reverto", "ch01-video"], "ch23-reverto": ["ch23-verto", "ch23-averto", "ch05-remaneo"],
    /* (2.27) chapter 24's eight: acceptum, exceptum and receptum beside each other (capiō with ac-, ex-, re- in front)
       and beside captum or inceptum; pulsum beside expulsum (its own compound), cursum and versum (-rsum, -lsum);
       expulsum beside pulsum, exceptum (another verb with ex-) and oppressum; nārrātum beside errātum, nāvigātum and
       parātum; quaesītum beside petītum, audītum and cupītum (-ītum); rīsum beside vīsum, missum and iussum. No list of
       an earlier verb names them, so the cards of chapters 19 to 23 stay */
    "ch24-accipio": ["ch24-excipio", "ch24-recipio", "ch10-capio"], "ch24-excipio": ["ch24-accipio", "ch24-recipio", "ch17-incipio"],
    "ch24-recipio": ["ch24-accipio", "ch24-excipio", "ch10-capio"], "ch24-pello": ["ch24-expello", "ch14-curro", "ch23-verto"],
    "ch24-expello": ["ch24-pello", "ch24-excipio", "ch23-opprimo"], "ch24-narro": ["ch01-erro", "ch17-navigo", "ch19-paro"],
    "ch24-quaero": ["ch23-peto", "ch10-audio", "ch17-cupio"], "ch24-rideo": ["ch01-video", "ch11-mitto", "ch21-iubeo"],
    /* (2.28) chapter 25's eight (iaceō has no fourth part): crēditum beside crētum and creātum (three verbs in cre-:
       crēdō, cernō, creō) and dēbitum (-itum); negātum beside nārrātum, neglēctum and nāvigātum (verbs in n-);
       nescītum beside scītum (sciō with ne- in front), audītum and petītum (-ītum); nūntiātum beside prōnūntiātum (its
       own compound), nārrātum and mūtātum; patefactum beside factum (faciō with pate- in front), iactum and tāctum
       (-actum); putātum beside parātum, mūtātum and petītum (p, a vowel, t); spērātum beside superātum, servātum
       and parātum; susceptum beside acceptum, receptum and inceptum (capiō with a piece in front). No list of an
       earlier verb names them, so the cards of chapters 19 to 24 stay */
    "ch25-credo": ["ch22-cerno", "ch12-creo", "ch01-debeo"], "ch25-nego": ["ch24-narro", "ch17-neglego", "ch17-navigo"],
    "ch25-nescio": ["ch21-scio", "ch10-audio", "ch23-peto"], "ch25-nuntio": ["ch20-pronuntio", "ch24-narro", "ch14-muto"],
    "ch25-patefacio": ["ch10-facio", "ch15-iacio", "ch21-tango"], "ch25-puto": ["ch19-paro", "ch14-muto", "ch23-peto"],
    "ch25-spero": ["ch05-supero", "ch01-servo", "ch19-paro"], "ch25-suscipio": ["ch24-accipio", "ch24-recipio", "ch17-incipio"],
    /* (2.29) chapter 26's two: invītātum beside vītātum (vītō, “avoid”, is no relative of invītō: the slip to teach),
       inventum (another verb in inv-) and vocātum (“call” beside “invite”); praepositum beside prohibitum (pr- and
       -itum), quaesītum and petītum (a long ī before -tum, where praepositum has a short i). No list of an earlier
       verb names them, so the cards of chapters 19 to 25 stay */
    "ch26-invito": ["ch14-vito", "ch10-invenio", "ch01-voco"], "ch26-praepono": ["ch20-prohibeo", "ch24-quaero", "ch23-peto"],
    /* (2.30) chapter 27's two: positum beside praepositum (its own verb with prae- in front: the slip to teach),
       prohibitum (p- and -itum) and petītum (a long ī before -tum, where positum has a short i); probātum beside
       parātum and putātum (p- and -ātum) and prohibitum (pro-). No list of an earlier verb names them, so the cards
       of chapters 19 to 26 stay */
    "ch27-pono": ["ch26-praepono", "ch20-prohibeo", "ch23-peto"], "ch27-probo": ["ch19-paro", "ch25-puto", "ch20-prohibeo"],
    /* (2.31) chapter 28's five (egeō has no fourth part): cessum beside discessum (its own verb with dis- in front:
       the slip to teach), pressum and missum (-ssum); dēdicātum beside dictum (dīcō is no relative of dēdicō, whose
       fourth part is the first conjugation's -ātum: the slip to teach), dēlectātum and dēmōnstrātum (dē- and
       -ātum); explētum beside dēlētum (the same -ētum), expulsum and exceptum (ex-); praestitum beside statum (stō
       with prae- in front, its a an i), praepositum (prae- and -itum) and prohibitum (pr- and -itum); tacitum beside
       tāctum (tangō: one letter fewer, the slip to teach), iactum (-actum) and habitum (-itum). No list of an
       earlier verb names them, so the cards of chapters 19 to 27 stay */
    "ch28-cedo": ["ch20-discedo", "ch23-premo", "ch11-mitto"], "ch28-dedico": ["ch10-dico", "ch19-delecto", "ch08-demonstro"],
    "ch28-expleo": ["ch17-deleo", "ch24-expello", "ch24-excipio"], "ch28-praesto": ["ch13-sto", "ch26-praepono", "ch20-prohibeo"],
    "ch28-taceo": ["ch21-tango", "ch15-iacio", "ch03-habeo"],
    /* (2.32) chapter 29's six: conditum beside contentum (the chapter's other verb in con-: the slip to teach),
       crēditum (the same -ditum) and positum (-itum); contentum beside ostentum (the same -tentum), dēfēnsum (a verb
       in -ndō whose fourth part has -sum: the slip to teach) and tentum (teneō: contentum without con-); mollītum
       beside audītum and scītum (the same -ītum) and monitum (the second conjugation's short -itum: the slip to
       teach); pugnātum beside putātum (pu- and -ātum), pulsum (pu-) and probātum (-ātum); respōnsum beside dēfēnsum
       and sēnsum (-ēnsum) and mānsum (the second conjugation's other fourth part in -nsum); surrēctum beside rēctum
       (regō with sur- in front: the slip to teach), intellēctum and neglēctum (-ēctum). No list of an earlier verb
       names them, so the cards of chapters 19 to 28 stay. contentum is the fourth part of chapter 21's contineō too;
       neither verb's list names the other, and a card with the answer's own letters is never dealt. contendō's list
       does not name condō: a question shows the fourth parts on its cards to the round (fourthShows), and condō is
       one of the chapter's two verbs a round's question on a participle or an infinitive can be on; with conditum on
       a card of contendō's question, and molliō asked by another kind, two rounds in three hundred had two questions
       on the new verbs where the lesson says three. condō's own question shows contentum, which blocks nothing
       (contendō has no participle to ask) */
    "ch29-condo": ["ch29-contendo", "ch25-credo", "ch27-pono"], "ch29-contendo": ["ch23-ostendo", "ch20-defendo", "ch14-teneo"],
    "ch29-mollio": ["ch10-audio", "ch21-scio", "ch01-moneo"], "ch29-pugno": ["ch25-puto", "ch24-pello", "ch27-probo"],
    "ch29-respondeo": ["ch20-defendo", "ch11-sentio", "ch05-maneo"], "ch29-surgo": ["ch16-rego", "ch11-intellego", "ch17-neglego"],
    /* (2.33) chapter 30's seven (bibō has no fourth part): cognitum beside conditum (co- and -itum), monitum (the
       same -nitum) and positum (-itum); comprehēnsum beside dēfēnsum and sēnsum (-ēnsum) and ostentum (a verb in
       -ndō whose fourth part has -tum: the slip to teach); cōnsūmptum beside scrīptum, susceptum and captum (-ptum);
       dubitātum beside cōgitātum and recitātum (the same -itātum) and putātum (-tātum); expositum beside positum
       (pōnō with ex- in front: the slip to teach), praepositum (pōnō's other compound) and expulsum (another verb
       with ex-); minūtum beside iūtum (the same -ūtum), monitum (m, n and -tum: the slip to teach) and mūtātum;
       rogātum beside negātum and nāvigātum (the same -gātum) and rēctum (regō, the verb it looks like). No list of
       an earlier verb names them, so the cards of chapters 19 to 29 stay. Every list names older verbs alone: a
       question shows the fourth parts on its cards to the round (fourthShows), and six of the chapter's verbs have
       participles and infinitives a round's other questions can be on (chapter 29's contendō and condō) */
    "ch30-cognosco": ["ch29-condo", "ch01-moneo", "ch27-pono"], "ch30-comprehendo": ["ch20-defendo", "ch11-sentio", "ch23-ostendo"],
    "ch30-consumo": ["ch08-scribo", "ch25-suscipio", "ch10-capio"], "ch30-dubito": ["ch01-cogito", "ch17-recito", "ch25-puto"],
    "ch30-expono": ["ch27-pono", "ch26-praepono", "ch24-expello"], "ch30-minuo": ["ch04-iuvo", "ch01-moneo", "ch14-muto"],
    "ch30-rogo": ["ch25-nego", "ch17-navigo", "ch16-rego"],
    /* (2.34) chapter 31's eight (doleō's fourth part is a future participle): lātum beside sublātum (tollō's, which is
       lātum with sub- in front), statum and datum (short words in -atum: the slip to teach); allātum beside sublātum,
       appellātum (-llātum) and acceptum (ac-); collātum beside sublātum, cōnservātum (con- and -ātum) and
       cōgitātum (co- and -ātum); oblātum beside sublātum, oppressum and ostentum (o-); relātum beside sublātum,
       relictum and receptum (re-); dormītum beside audītum, mollītum and scītum (-ītum); invīsum beside vīsum (videō
       with in- in front: the slip to teach), inventum and invītātum (inv-); occāsum beside cessum, missum and
       oppressum (-sum). No list of an earlier verb names them, so the cards of chapters 19 to 30 stay. Every list
       names older verbs alone, as chapter 30's */
    "ch31-fero": ["ch22-tollo", "ch13-sto", "ch01-do"], "ch31-adfero": ["ch22-tollo", "ch14-appello", "ch24-accipio"],
    "ch31-confero": ["ch22-tollo", "ch01-conservo", "ch01-cogito"], "ch31-offero": ["ch22-tollo", "ch23-opprimo", "ch23-ostendo"],
    "ch31-refero": ["ch22-tollo", "ch21-relinquo", "ch24-recipio"], "ch31-dormio": ["ch10-audio", "ch29-mollio", "ch21-scio"],
    "ch31-invideo": ["ch01-video", "ch10-invenio", "ch26-invito"], "ch31-occido": ["ch28-cedo", "ch11-mitto", "ch23-opprimo"],
    /* (2.35) chapter 32's two (volō, nōlō, mālō and pateō have no fourth part): praebitum beside habitum (praebeō is
       habeō with prae- in front, made short), prohibitum and dēbitum (habeō's other two compounds); prōmissum beside
       missum (its own verb with prō- in front: the slip to teach), āmissum and prōnūntiātum (prō-). No list of an
       earlier verb names them, so the cards of chapters 19 to 31 stay. Every list names older verbs alone, as chapter
       31's */
    "ch32-praebeo": ["ch03-habeo", "ch20-prohibeo", "ch01-debeo"], "ch32-promitto": ["ch11-mitto", "ch12-amitto", "ch20-pronuntio"],
    /* (2.36) chapter 33's two: recūsātum beside recitātum (rec- and -ātum: the slip to teach), receptum (rec-) and
       mūtātum (a long ū before -ātum's t); trāditum beside datum (trādō is dō with trāns- in front, and its a is an i
       here: the slip to teach), crēditum and conditum (the same -ditum). No list of an earlier verb names them, so the
       cards of chapters 19 to 32 stay. Every list names older verbs alone, as chapter 32's */
    "ch33-recuso": ["ch17-recito", "ch24-recipio", "ch14-muto"], "ch33-trado": ["ch01-do", "ch25-credo", "ch29-condo"],
    /* (2.37) chapter 34's three: crētum beside dēlētum (the same -ētum), creātum and crēditum (cre-, crē-); sessum
       beside cessum (one letter apart), vīsum (videō, whose vīdī is made as sēdī is) and missum (-ssum); spectātum
       beside exspectātum (spectō with ex- in front), dēlectātum (-ectātum) and dēmōnstrātum. No list of an earlier
       verb names them, so the cards of chapters 19 to 33 stay. Every list names older verbs alone, as chapter 33's */
    "ch34-cresco": ["ch17-deleo", "ch12-creo", "ch25-credo"], "ch34-sedeo": ["ch28-cedo", "ch01-video", "ch11-mitto"],
    "ch34-specto": ["ch15-exspecto", "ch19-delecto", "ch08-demonstro"],
    /* (2.38) chapter 35's ten: antepositum beside positum and expositum (pōnō and its other compound) and conditum;
       fōtum beside mōtum (foveō goes like moveō), datum and statum; ignōtum beside cognitum (the other -gnōscō), mōtum
       and crētum; imperātum beside parātum (the look-alike verb), superātum and tolerātum; nocitum beside tacitum,
       monitum and doctum; nūptum beside scrīptum, cōnsūmptum and captum (-ptum); persuāsum beside rīsum, mānsum and
       respōnsum (-sum); placitum beside tacitum, habitum and monitum; servītum beside servātum (servō: the slip to teach),
       audītum and cōnservātum; subrīsum beside rīsum, vīsum and mānsum. No list of an earlier verb names them, so the
       cards of chapters 19 to 34 stay. Every list names older verbs alone, as chapter 34's */
    "ch35-antepono": ["ch27-pono", "ch30-expono", "ch29-condo"], "ch35-foveo": ["ch18-moveo", "ch01-do", "ch13-sto"],
    "ch35-ignosco": ["ch30-cognosco", "ch18-moveo", "ch34-cresco"], "ch35-impero": ["ch19-paro", "ch05-supero", "ch06-tolero"],
    "ch35-noceo": ["ch28-taceo", "ch01-moneo", "ch08-doceo"], "ch35-nubo": ["ch08-scribo", "ch30-consumo", "ch10-capio"],
    "ch35-persuadeo": ["ch24-rideo", "ch05-maneo", "ch29-respondeo"], "ch35-placeo": ["ch28-taceo", "ch03-habeo", "ch01-moneo"],
    "ch35-servio": ["ch01-servo", "ch10-audio", "ch01-conservo"], "ch35-subrideo": ["ch24-rideo", "ch01-video", "ch05-maneo"],
    /* (2.39) chapter 36's fourteen: accessum beside cessum and discessum (cēdō and its other compound) and oppressum;
       carptum beside captum (one letter apart), scrīptum and nūptum; coāctum beside āctum (agō with co- in front), factum
       and tāctum; contemptum beside contentum (one letter apart), cōnsūmptum and captum; contūsum beside contentum,
       expulsum and rīsum; cūrātum beside parātum, superātum and tolerātum; dēcrētum beside crētum (cernō with dē- in
       front), dēlētum and explētum; ērudītum beside audītum, servītum and petītum; exāctum beside āctum (agō with ex- in
       front), factum and tāctum; oblectātum beside exspectātum, spectātum and dēmōnstrātum; ōrātum beside parātum,
       superātum and nārrātum; recreātum beside creātum (creō with re- in front), recitātum and līberātum; requīsītum
       beside quaesītum (quaerō with re- in front), cupītum and positum; serēnātum beside servātum, cēnātum and tolerātum.
       No list of an earlier verb names them, so the cards of chapters 19 to 35 stay. Every list names older verbs alone,
       as chapter 35's */
    "ch36-accedo": ["ch28-cedo", "ch20-discedo", "ch23-opprimo"], "ch36-carpo": ["ch10-capio", "ch08-scribo", "ch35-nubo"],
    "ch36-cogo": ["ch08-ago", "ch10-facio", "ch21-tango"], "ch36-contemno": ["ch29-contendo", "ch30-consumo", "ch10-capio"],
    "ch36-contundo": ["ch29-contendo", "ch24-expello", "ch24-rideo"], "ch36-curo": ["ch19-paro", "ch05-supero", "ch06-tolero"],
    "ch36-decerno": ["ch22-cerno", "ch17-deleo", "ch28-expleo"], "ch36-erudio": ["ch10-audio", "ch35-servio", "ch23-peto"],
    "ch36-exigo": ["ch08-ago", "ch10-facio", "ch21-tango"], "ch36-oblecto": ["ch15-exspecto", "ch34-specto", "ch08-demonstro"],
    "ch36-oro": ["ch19-paro", "ch05-supero", "ch24-narro"], "ch36-recreo": ["ch12-creo", "ch17-recito", "ch19-libero"],
    "ch36-requiro": ["ch24-quaero", "ch17-cupio", "ch27-pono"], "ch36-sereno": ["ch01-servo", "ch05-ceno", "ch06-tolero"],
    /* (2.40) chapter 37's seven: itum beside datum (the other short one), petītum and statum; abitum beside habitum (one
       letter apart), dēbitum and prohibitum; exitum beside exāctum, exceptum and expositum; initum beside inventum,
       invītātum and invīsum (never inceptum: ineō is “begin” too, APART); obitum beside oblātum, oblectātum and habitum;
       reditum beside crēditum, trāditum and receptum; requiētum beside requīsītum, dēlētum and dēcrētum. No list of an
       earlier verb names them, so the cards of chapters 19 to 36 stay. Every list names older verbs alone, as chapter 36's */
    "ch37-eo": ["ch01-do", "ch23-peto", "ch13-sto"], "ch37-abeo": ["ch03-habeo", "ch01-debeo", "ch20-prohibeo"],
    "ch37-exeo": ["ch36-exigo", "ch24-excipio", "ch30-expono"], "ch37-ineo": ["ch10-invenio", "ch26-invito", "ch31-invideo"],
    "ch37-obeo": ["ch31-offero", "ch36-oblecto", "ch03-habeo"], "ch37-redeo": ["ch25-credo", "ch33-trado", "ch24-recipio"],
    "ch37-requiesco": ["ch36-requiro", "ch17-deleo", "ch36-decerno"],
    /* (2.41) chapter 38's four: impedītum beside mollītum, audītum and petītum; recognitum beside receptum, relictum and
       requīsītum (never cognitum: both entries say “recognize”, APART); suspēnsum beside dēfēnsum, susceptum and ostentum;
       vēnditum beside crēditum, trāditum and inventum. No list of an earlier verb names them, so the cards of chapters 19 to
       37 stay */
    "ch38-impedio": ["ch29-mollio", "ch10-audio", "ch23-peto"], "ch38-recognosco": ["ch24-recipio", "ch21-relinquo", "ch36-requiro"],
    "ch38-suspendo": ["ch20-defendo", "ch25-suscipio", "ch23-ostendo"], "ch38-vendo": ["ch25-credo", "ch33-trado", "ch10-invenio"],
    /* (2.42) chapter 39's six: ambulātum beside sublātum, allātum and appellātum; lībātum beside līberātum, vītātum and
       habitum; oppugnātum beside oppressum, appellātum and nāvigātum (never pugnātum: both entries say “fight”, APART);
       ōrnātum beside ōrātum (one letter apart), creātum and parātum; pernoctātum beside spectātum, probātum and recitātum;
       trānsitum beside trāditum, tractum and tāctum. No list of an earlier verb names them, so the cards of chapters 19 to
       38 stay */
    "ch39-ambulo": ["ch22-tollo", "ch31-adfero", "ch14-appello"], "ch39-libo": ["ch19-libero", "ch14-vito", "ch03-habeo"],
    "ch39-oppugno": ["ch23-opprimo", "ch14-appello", "ch17-navigo"], "ch39-orno": ["ch36-oro", "ch12-creo", "ch19-paro"],
    "ch39-pernocto": ["ch34-specto", "ch27-probo", "ch17-recito"], "ch39-transeo": ["ch33-trado", "ch08-traho", "ch21-tango"],
    /* (2.43) chapter 40's three: explicātum beside dēdicātum, explētum and vocātum; fatīgātum beside nāvigātum, rogātum and
       negātum; repertum beside receptum, relictum and reditum (never inventum: both entries say “find”, APART). No list of
       an earlier verb names them, so the cards of chapters 19 to 39 stay */
    "ch40-explico": ["ch28-dedico", "ch28-expleo", "ch01-voco"], "ch40-fatigo": ["ch17-navigo", "ch30-rogo", "ch25-nego"],
    "ch40-reperio": ["ch24-recipio", "ch21-relinquo", "ch37-redeo"] };
  /* (2.22) the verb's own forms that may fill the cards where it has two look-alikes only, in this order: none is in the
     prompt (the first three parts), none ends in -um */
  var FOURTH_OWN = ["pres.2p", "perf.3s", "fut.1s"];
  /* (2.15) the endings on the perfect stem (the book's: -ērunt in the perfect, -erint in the future perfect) */
  var PERF_END = {
    perf: ["ī", "istī", "it", "imus", "istis", "ērunt"],
    plup: ["eram", "erās", "erat", "erāmus", "erātis", "erant"],
    futp: ["erō", "eris", "erit", "erimus", "eritis", "erint"]
  };
  /* (2.15) a synopsis: one person through the six tenses in the book's order */
  var SYN_ORDER = ["pres", "fut", "impf", "perf", "futp", "plup"];
  /* (2.15) a tense's nearest neighbors: the only other tenses a question of chapter 12 shows beside it (the perfect with
     the imperfect and the present; the pluperfect with the perfect and the imperfect; the future perfect with the
     future, the pluperfect and the perfect; and the other way round) */
  var NEAR = { perf: ["impf", "pres"], plup: ["perf", "impf"], futp: ["fut", "plup", "perf"], pres: ["impf", "fut", "perf"], impf: ["pres", "fut", "perf", "plup"], fut: ["pres", "impf", "futp"] };
  /* (2.15) the look-alike third parts (vīcī, vīxī, vīdī; dīxī, dūxī, didicī, docuī; mīsī, mānsī, monuī, āmīsī; cecidī,
     cēpī; dedī, didicī): the wrong cards of the kinds third and entry */
  /* (2.16) dīlēxī (dīligō) and dīxī (dīcō): a group of its own, first, so that each stands beside the other as a wrong card
     from chapter 13 (dīligō is in no pool before 13, so the look-alikes of chapters 1 to 12 stay as they were) */
  var LOOKALIKE = [["ch13-diligo", "ch10-dico"], ["ch08-vinco", "ch10-vivo", "ch01-video"], ["ch10-dico", "ch08-duco", "ch08-disco", "ch08-doceo"],
    ["ch11-mitto", "ch05-maneo", "ch01-moneo", "ch12-amitto"], ["ch12-cado", "ch10-capio"], ["ch01-do", "ch08-disco"]];
  /* (2.17) the look-alikes of chapter 14's verbs: cucurrī (currō) beside the thirds that double a syllable (dedī, stetī,
     cecidī); tenuī (teneō) beside the -uī thirds of the second conjugation (monuī, habuī, docuī). A group here counts
     only where its first verb is in the pool (from chapter 14), so that the look-alikes of chapters 1 to 13 stay as
     they were */
  var LOOKALIKE_LATER = [["ch14-curro", "ch01-do", "ch13-sto", "ch12-cado"], ["ch14-teneo", "ch01-moneo", "ch03-habeo", "ch08-doceo"],
    /* (2.18) the look-alikes of chapter 15's verbs (the plan's T16): timuī beside monuī and tenuī; commīsī beside mīsī and
       āmīsī (committō, mittō and āmittō may stand on the cards of one question: the slip to teach, T14); iēcī beside
       cēpī and fēcī (a long ē in the stem), ēiēcī beside iēcī (iaciō and ēiciō may stand together too). Each group
       counts only from chapter 15, where its first verb is in the pool */
    ["ch15-timeo", "ch01-moneo", "ch14-teneo"], ["ch15-committo", "ch11-mitto", "ch12-amitto"], ["ch15-iacio", "ch10-capio", "ch10-facio", "ch15-eicio"],
    ["ch15-eicio", "ch15-iacio", "ch10-capio", "ch10-facio"],
    /* (2.19) the look-alikes of chapter 16's regō (the plan's section 6): rēxī beside dīxī and dūxī, known third parts with
       an x before the -ī; on its entry questions rēxit beside dīxit, dūxit, trāxit and vīxit (entryQuestion). The group
       counts only from chapter 16, where its first verb is in the pool */
    ["ch16-rego", "ch10-dico", "ch08-duco", "ch08-traho", "ch10-vivo"],
    /* (2.20) the look-alikes of chapter 17's verbs (the plan's section 6 and T15): neglēxī beside intellēxī, dīlēxī and
       rēxī; incēpī beside cēpī, fēcī and iēcī; admīsī beside mīsī, āmīsī and commīsī; cupīvī beside audīvī; dēlēvī (no
       model) beside monuī and mānsī. Each group counts only from chapter 17, where its first verb is in the pool */
    ["ch17-neglego", "ch11-intellego", "ch13-diligo", "ch16-rego"], ["ch17-incipio", "ch10-capio", "ch10-facio", "ch15-iacio"],
    ["ch17-admitto", "ch11-mitto", "ch12-amitto", "ch15-committo"], ["ch17-cupio", "ch10-audio"], ["ch17-deleo", "ch01-moneo", "ch05-maneo"],
    /* (2.21) the look-alikes of chapter 18's verbs (the plan's section 6 and T15): flūxī beside dūxī, rēxī and dīxī (an x
       before the -ī); lēgī beside ēgī and vēnī (a long ē in the stem: never legī, a form of a later chapter); miscuī
       beside monuī and docuī; mōvī beside vīdī (a long vowel in the stem) and monuī. Each group counts only from
       chapter 18, where its first verb is in the pool */
    ["ch18-fluo", "ch08-duco", "ch16-rego", "ch10-dico"], ["ch18-lego", "ch08-ago", "ch10-venio"], ["ch18-misceo", "ch01-moneo", "ch08-doceo"],
    ["ch18-moveo", "ch01-video", "ch01-moneo"],
    /* (2.24) the look-alikes of chapter 21's verbs (the plan's T15): continuī beside tenuī and timuī; iussī beside mīsī
       and iūnxī; rapuī beside cēpī and aluī; relīquī beside rēxī and vīcī; scīvī beside scrīpsī and sēnsī; tetigī
       beside tenuī and timuī (cecidī is named in its note). labōrō has none: its third part is the family's -āvī. Each
       group counts only from chapter 21, where its first verb is in the pool */
    ["ch21-contineo", "ch14-teneo", "ch15-timeo"], ["ch21-iubeo", "ch11-mitto", "ch13-iungo"], ["ch21-rapio", "ch10-capio", "ch13-alo"],
    ["ch21-relinquo", "ch16-rego", "ch08-vinco"], ["ch21-scio", "ch08-scribo", "ch11-sentio"], ["ch21-tango", "ch14-teneo", "ch15-timeo"],
    /* (2.25) the look-alikes of chapter 22's verbs (the plan's T14): crēvī beside creāvī (creō) and dēlēvī; ēripuī beside
       rapuī and ēiēcī (another verb with ē- in front); sustulī beside tetigī and cecidī (thirds that look like another
       verb's). Each group counts only from chapter 22, where its first verb is in the pool */
    ["ch22-cerno", "ch12-creo", "ch17-deleo"], ["ch22-eripio", "ch21-rapio", "ch15-eicio"], ["ch22-tollo", "ch21-tango", "ch12-cado"],
    /* (2.26) the look-alikes of chapter 23's verbs (the plan's section 6.1): pressī and oppressī beside each other (one
       verb with and without a piece in front) and iussī (-ssī); vertī, āvertī and revertī beside each other; petīvī
       beside audīvī and cupīvī (-īvī, though petō goes like agō); ostendī beside dēfendī (thirds whose stem is the
       present's). ēducō has none: its third part is the family's -āvī. Each group counts only from chapter 23, where
       its first verb is in the pool */
    ["ch23-premo", "ch23-opprimo", "ch21-iubeo"], ["ch23-verto", "ch23-averto", "ch23-reverto"], ["ch23-peto", "ch10-audio", "ch17-cupio"],
    ["ch23-ostendo", "ch20-defendo"],
    /* (2.27) the look-alikes of chapter 24's verbs: accēpī, excēpī and recēpī beside each other and cēpī (capiō with a
       piece in front); pepulī, expulī and sustulī beside each other (-ulī: pellō, its own compound, which does not
       double its first sound, and tollō), then the thirds that double a sound as pepulī does, cecidī and tetigī (a
       third question shows a verb's first two look-alikes, an entry question three of them all: so cecidī, the model
       of pepulī's note, is no card of its third question); quaesīvī beside petīvī, audīvī and cupīvī
       (-īvī, though quaerō goes like agō); rīsī beside mīsī, mānsī and iussī (-sī). nārrō has none: its third part is
       the family's -āvī. Each group counts only from chapter 24, where its first verb is in the pool */
    ["ch24-accipio", "ch24-excipio", "ch24-recipio", "ch10-capio"], ["ch24-pello", "ch24-expello", "ch22-tollo", "ch12-cado", "ch21-tango"],
    ["ch24-quaero", "ch23-peto", "ch10-audio", "ch17-cupio"],
    ["ch24-rideo", "ch11-mitto", "ch05-maneo", "ch21-iubeo"],
    /* (2.28) the look-alikes of chapter 25's verbs: crēdidī beside crēvī and creāvī (crēdō, cernō and creō: the slip to
       teach) and dedī, as whose third part it is made; iacuī beside iēcī (iaceō and iaciō: the slip to teach) and
       the -uī thirds tenuī and docuī; nescīvī beside scīvī (sciō with ne- in front), audīvī and petīvī (-īvī);
       patefēcī beside fēcī (faciō with pate- in front), iēcī and cēpī (a long ē in the stem); suscēpī beside accēpī,
       recēpī and cēpī (capiō with a piece in front). negō, nūntiō, putō and spērō have none: their third part is the
       family's -āvī. Each group counts only from chapter 25, where its first verb is in the pool */
    ["ch25-credo", "ch22-cerno", "ch12-creo", "ch01-do"], ["ch25-iaceo", "ch15-iacio", "ch14-teneo", "ch08-doceo"],
    ["ch25-nescio", "ch21-scio", "ch10-audio", "ch23-peto"], ["ch25-patefacio", "ch10-facio", "ch15-iacio", "ch10-capio"],
    ["ch25-suscipio", "ch24-accipio", "ch24-recipio", "ch10-capio"],
    /* (2.29) the look-alikes of chapter 26's praepōnō: praeposuī beside aluī and rapuī, third parts in -uī outside
       moneō's family, as this one. (potuī of possum looks most like it; but possum and prohibeō have no look-alikes
       of their own, and in a group here their own questions would change from chapter 26: alō and rapiō each have
       two already, so theirs stay.) invītō has none: its third part is the family's -āvī. The group counts only
       from chapter 26, where its first verb is in the pool */
    ["ch26-praepono", "ch13-alo", "ch21-rapio"],
    /* (2.30) the look-alikes of chapter 27's pōnō, two groups: posuī beside potuī (possum: one letter apart, the
       slip to teach), and posuī beside praeposuī (its own verb with prae- in front). possum had no look-alike of its
       own: from chapter 27 its third part stands beside posuī, and its entry questions show pōnō. praepōnō keeps
       aluī and rapuī on its third part (its first two); its entry questions show pōnō, alō and rapiō. probō has
       none: its third part is the family's -āvī. Each group counts only from chapter 27, where its first verb is in
       the pool, so the cards of chapters 1 to 26 stay */
    ["ch27-pono", "ch06-possum"], ["ch27-pono", "ch26-praepono"],
    /* (2.31) the look-alikes of chapter 28's verbs, each group a pair, in the order the cards take them: cessī
       beside discessī (its own verb with dis- in front) and cecidī (cadō, “fall”: one vowel away in the present, the
       slip to teach); eguī beside ēgī (agō: one letter fewer); explēvī beside dēlēvī (the same -ēvī) and expulī
       (expellō); praestitī beside stetī (stō with prae- in front, its e an i) and praeposuī (the other verb in
       prae-); tacuī beside iacuī (iaceō: one letter away) and tenuī. dēdicō has none: its third part is the family's
       -āvī. discēdō had no look-alike of its own: from chapter 28 its third part stands beside cessī. The other
       older verbs of these pairs have two look-alikes already, so their third parts keep their cards; the entry
       questions of those from chapter 16 on (discēdō, dēleō, expellō, iaceō, praepōnō) may show the new verb. Each
       pair counts only from chapter 28, where its first verb is in the pool, so the cards of chapters 1 to 27 stay */
    ["ch28-cedo", "ch20-discedo"], ["ch28-cedo", "ch12-cado"], ["ch28-egeo", "ch08-ago"],
    ["ch28-expleo", "ch17-deleo"], ["ch28-expleo", "ch24-expello"], ["ch28-praesto", "ch13-sto"], ["ch28-praesto", "ch26-praepono"],
    ["ch28-taceo", "ch25-iaceo"], ["ch28-taceo", "ch14-teneo"],
    /* (2.32) the look-alikes of chapter 29's verbs, each group a pair, in the order the cards take them: condidī
       beside contendī (the chapter's other verb in con-: the slip to teach) and crēdidī (the same -didī); contendī
       beside condidī (the first pair) and ostendī (the same -tendī); respondī beside dēfendī and contendī (third
       parts in -ndī that add nothing to the stem); surrēxī beside rēxī (regō with sur- in front) and intellēxī (the
       same -ēxī). molliō and pugnō have none: their third parts are their families' -īvī and -āvī. Each pair counts
       only from chapter 29, where its first verb is in the pool, so the cards of chapters 1 to 28 stay; an older
       verb of these pairs with two look-alikes already keeps its cards in chapter 29 too */
    ["ch29-condo", "ch29-contendo"], ["ch29-condo", "ch25-credo"], ["ch29-contendo", "ch23-ostendo"],
    ["ch29-respondeo", "ch20-defendo"], ["ch29-respondeo", "ch29-contendo"], ["ch29-surgo", "ch16-rego"], ["ch29-surgo", "ch11-intellego"],
    /* (2.33) the look-alikes of chapter 30's verbs, each group a pair, in the order the cards take them: bibī beside
       dedī and didicī (short third parts with a sound said twice; bibō's present has it already); cognōvī beside
       mōvī (the same -ōvī) and crēvī (cernō loses letters before its -vī too); comprehendī beside dēfendī and
       contendī (third parts in -ndī that add nothing to the stem); cōnsūmpsī beside scrīpsī (the same -psī) and
       mānsī (-nsī); exposuī beside posuī (pōnō with ex- in front) and praeposuī (pōnō's other compound); minuī
       beside monuī and timuī (their -uī is an ending, minuī's u is the stem's: the slip to teach). dubitō and rogō
       have none: their third parts are their family's -āvī. With a look-alike on its cards the third part of bibō
       and of minuō never stands beside its own bibit or minuit, a form that is the present too. Each pair counts
       only from chapter 30, where its first verb is in the pool, so the cards of chapters 1 to 29 stay; an older
       verb of these pairs with two look-alikes already keeps its cards in chapter 30 too */
    ["ch30-bibo", "ch01-do"], ["ch30-bibo", "ch08-disco"], ["ch30-cognosco", "ch18-moveo"], ["ch30-cognosco", "ch22-cerno"],
    ["ch30-comprehendo", "ch20-defendo"], ["ch30-comprehendo", "ch29-contendo"], ["ch30-consumo", "ch08-scribo"], ["ch30-consumo", "ch05-maneo"],
    ["ch30-expono", "ch27-pono"], ["ch30-expono", "ch26-praepono"], ["ch30-minuo", "ch01-moneo"], ["ch30-minuo", "ch15-timeo"],
    /* (2.34) the look-alikes of chapter 31's verbs, each group a pair, in the order the cards take them: tulī beside
       sustulī (tollō's, which is tulī with sus- in front) and attulī (its own adferō); attulī, contulī, obtulī and
       rettulī beside tulī and one another (the letters in front are the thing to learn); doluī beside docuī and valuī
       (the family's -uī); dormīvī beside mollīvī and scīvī (-īvī); invīdī beside vīdī (videō with in- in front) and
       invēnī (inv-); occidī beside cecidī (cadō, with its sound said twice) and condidī (-idī). Each pair counts only
       from chapter 31, where its first verb is in the pool, so the cards of chapters 1 to 30 stay; an older verb of
       these pairs with two look-alikes already keeps its cards in chapter 31 too */
    ["ch31-fero", "ch22-tollo"], ["ch31-fero", "ch31-adfero"], ["ch31-adfero", "ch31-fero"], ["ch31-adfero", "ch31-refero"],
    ["ch31-confero", "ch31-fero"], ["ch31-confero", "ch31-offero"], ["ch31-offero", "ch31-fero"], ["ch31-offero", "ch31-confero"],
    ["ch31-refero", "ch31-fero"], ["ch31-refero", "ch31-adfero"], ["ch31-doleo", "ch08-doceo"], ["ch31-doleo", "ch01-valeo"],
    ["ch31-dormio", "ch29-mollio"], ["ch31-dormio", "ch21-scio"], ["ch31-invideo", "ch01-video"], ["ch31-invideo", "ch10-invenio"],
    ["ch31-occido", "ch12-cado"], ["ch31-occido", "ch29-condo"],
    /* (2.35) the look-alikes of chapter 32's verbs: voluī, nōluī and māluī beside one another (one group: only the first
       letters tell them apart); then pairs, in the order the cards take them: patuī beside patefēcī (patefaciō, “open”,
       is the verb of the same family) and tacuī (taceō: one letter away); praebuī beside habuī (habeō with prae- in
       front, made short) and prohibuī (habeō's other compound in pr-); prōmīsī beside mīsī (mittō with prō- in front)
       and āmīsī. prohibeō had no look-alike of its own: from chapter 32 its third part stands beside praebuī. The other
       older verbs of these pairs have two look-alikes already, so their third parts keep their cards. Each group counts
       only from chapter 32, where its first verb is in the pool, so the cards of chapters 1 to 31 stay */
    ["ch32-volo", "ch32-nolo", "ch32-malo"], ["ch32-pateo", "ch25-patefacio"], ["ch32-pateo", "ch28-taceo"],
    ["ch32-praebeo", "ch03-habeo"], ["ch32-praebeo", "ch20-prohibeo"], ["ch32-promitto", "ch11-mitto"], ["ch32-promitto", "ch12-amitto"],
    /* (2.36) the look-alikes of chapter 33's trādō, two pairs: trādidī beside dedī (dō with trāns- in front: its e is an
       i here) and crēdidī (crēdō, made of dō as well). recūsō has none: its third part is the family's -āvī. Each pair
       counts only from chapter 33, where trādō is in the pool, so the cards of chapters 1 to 32 stay */
    ["ch33-trado", "ch01-do"], ["ch33-trado", "ch25-credo"],
    /* (2.37) the look-alikes of chapter 34's crēscō and sedeō, two pairs each: crēvī beside cognōvī (cognōscō, the other
       verb whose -sc- drops) and creāvī; sēdī beside vīdī (the vowel made long) and cessī (c and s sound alike).
       spectō has none: its third part is the family's -āvī. Each pair counts only from chapter 34, so the cards of
       chapters 1 to 33 stay */
    ["ch34-cresco", "ch30-cognosco"], ["ch34-cresco", "ch12-creo"], ["ch34-sedeo", "ch01-video"], ["ch34-sedeo", "ch28-cedo"],
    /* (2.38) the look-alikes of chapter 35's verbs, in pairs: anteposuī beside posuī and exposuī; fōvī beside mōvī and
       fūgī; ignōvī beside cognōvī and mōvī; nocuī beside docuī (one letter apart); nūpsī beside scrīpsī and cōnsūmpsī;
       pepercī beside pepulī and cecidī (each doubles its first sound); pāruī beside parāvī (the look-alike verb);
       persuāsī beside rīsī and mānsī; placuī beside tacuī; sapīvī beside cupīvī and rapuī; servīvī beside servāvī (the
       look-alike verb); studuī beside timuī; subrīsī beside rīsī and mānsī. imperō has none: its third part is the
       family's -āvī. Each pair counts only from chapter 35, so the cards of chapters 1 to 34 stay */
    ["ch35-antepono", "ch27-pono"], ["ch35-antepono", "ch30-expono"], ["ch35-foveo", "ch18-moveo"], ["ch35-foveo", "ch10-fugio"],
    ["ch35-ignosco", "ch30-cognosco"], ["ch35-ignosco", "ch18-moveo"], ["ch35-noceo", "ch08-doceo"], ["ch35-nubo", "ch08-scribo"], ["ch35-nubo", "ch30-consumo"],
    ["ch35-parco", "ch24-pello"], ["ch35-parco", "ch12-cado"], ["ch35-pareo", "ch19-paro"], ["ch35-persuadeo", "ch24-rideo"], ["ch35-persuadeo", "ch05-maneo"],
    ["ch35-placeo", "ch28-taceo"], ["ch35-sapio", "ch17-cupio"], ["ch35-sapio", "ch21-rapio"], ["ch35-servio", "ch01-servo"], ["ch35-studeo", "ch15-timeo"],
    ["ch35-subrideo", "ch24-rideo"], ["ch35-subrideo", "ch05-maneo"],
    /* (2.39) the look-alikes of chapter 36's verbs, in pairs: accessī beside cessī and discessī; carpsī beside scrīpsī and
       nūpsī; coēgī beside ēgī and cōgitāvī (cōgitō, “think”: the look-alike verb); contempsī beside cōnsūmpsī and contendī;
       contudī beside contendī and condidī; cūrāvī beside cucurrī (currō, “run”: the look-alike verb); dēcrēvī beside crēvī
       (cernō's) and dēlēvī; exēgī beside ēgī and coēgī (agō's other compound); requīsīvī beside quaesīvī and cupīvī.
       ērudiō, oblectō, ōrō, recreō and serēnō have none: their third parts are their families' -īvī and -āvī. Each pair
       counts only from chapter 36, so the cards of chapters 1 to 35 stay */
    ["ch36-accedo", "ch28-cedo"], ["ch36-accedo", "ch20-discedo"], ["ch36-carpo", "ch08-scribo"], ["ch36-carpo", "ch35-nubo"],
    ["ch36-cogo", "ch08-ago"], ["ch36-cogo", "ch01-cogito"], ["ch36-contemno", "ch30-consumo"], ["ch36-contemno", "ch29-contendo"],
    ["ch36-contundo", "ch29-contendo"], ["ch36-contundo", "ch29-condo"], ["ch36-curo", "ch14-curro"], ["ch36-decerno", "ch22-cerno"], ["ch36-decerno", "ch17-deleo"],
    ["ch36-exigo", "ch08-ago"], ["ch36-exigo", "ch36-cogo"], ["ch36-requiro", "ch24-quaero"], ["ch36-requiro", "ch17-cupio"],
    /* (2.40) the look-alikes of chapter 37's verbs, in pairs: iī beside audīvī (audiō, audīre: the infinitive in -īre) and
       ēgī; abiī beside habuī (one letter more) and āmīsī; exiī beside exēgī and excēpī; iniī beside invēnī and invīdī;
       obiī beside obtulī and occidī; rediī beside dedī (one letter apart) and crēdidī; requiēvī beside requīsīvī and
       crēvī (crēscō's). Each pair counts only from chapter 37, so the cards of chapters 1 to 36 stay */
    ["ch37-eo", "ch10-audio"], ["ch37-eo", "ch08-ago"], ["ch37-abeo", "ch03-habeo"], ["ch37-abeo", "ch12-amitto"],
    ["ch37-exeo", "ch36-exigo"], ["ch37-exeo", "ch24-excipio"], ["ch37-ineo", "ch10-invenio"], ["ch37-ineo", "ch31-invideo"],
    ["ch37-obeo", "ch31-offero"], ["ch37-obeo", "ch31-occido"], ["ch37-redeo", "ch01-do"], ["ch37-redeo", "ch25-credo"],
    ["ch37-requiesco", "ch36-requiro"], ["ch37-requiesco", "ch34-cresco"],
    /* (2.41) the look-alikes of chapter 38's verbs, in pairs: impedīvī beside petīvī and audīvī; metuī beside monuī and docuī;
       recognōvī beside relīquī and recēpī; suspendī beside ostendī and dēfendī; vēndidī beside crēdidī and trādidī. Each pair
       counts only from chapter 38, so the cards of chapters 1 to 37 stay */
    ["ch38-impedio", "ch23-peto"], ["ch38-impedio", "ch10-audio"], ["ch38-metuo", "ch01-moneo"], ["ch38-metuo", "ch08-doceo"],
    ["ch38-recognosco", "ch21-relinquo"], ["ch38-recognosco", "ch24-recipio"], ["ch38-suspendo", "ch23-ostendo"],
    ["ch38-suspendo", "ch20-defendo"], ["ch38-vendo", "ch25-credo"], ["ch38-vendo", "ch33-trado"],
    /* (2.42) the look-alikes of chapter 39's verbs, in pairs: ambulāvī beside appellāvī; lībāvī beside līberāvī; oppugnāvī
       beside oppressī; ōrnāvī beside ōrāvī; pernoctāvī beside spectāvī; trānsiī beside trādidī and trāxī. Each pair counts
       only from chapter 39, so the cards of chapters 1 to 38 stay */
    ["ch39-ambulo", "ch14-appello"], ["ch39-libo", "ch19-libero"], ["ch39-oppugno", "ch23-opprimo"], ["ch39-orno", "ch36-oro"],
    ["ch39-pernocto", "ch34-specto"], ["ch39-transeo", "ch33-trado"], ["ch39-transeo", "ch08-traho"],
    /* (2.43) the look-alikes of chapter 40's verbs, in pairs: explicāvī beside dēdicāvī and explēvī; fatīgāvī beside nāvigāvī
       and rogāvī; repperī beside recēpī and pepercī. Each pair counts only from chapter 40, so the cards of chapters 1 to 39
       stay */
    ["ch40-explico", "ch28-dedico"], ["ch40-explico", "ch28-expleo"], ["ch40-fatigo", "ch17-navigo"], ["ch40-fatigo", "ch30-rogo"],
    ["ch40-reperio", "ch24-recipio"], ["ch40-reperio", "ch35-parco"]];
  /* (2.17) verbs that never stand on the cards of one question: appellō names, vocō calls (the plan of chapter 14, T15).
     appellō is in no pool before chapter 14, so the cards of chapters 1 to 13 stay as they were. (2.20) Nor cupiō and
     dēsīderō, whose entries both say “desire, long for” (the plan of chapter 17, T16); both are of chapter 17 */
  /* (2.35) Nor three pairs of chapter 32, each with an older verb whose entry has the same English word: volō and cupiō
     (“wish”), mālō and praepōnō (“prefer”), praebeō and offerō (“offer”) */
  var APART = [["ch14-appello", "ch01-voco"], ["ch17-cupio", "ch17-desidero"], ["ch32-volo", "ch17-cupio"], ["ch32-malo", "ch26-praepono"], ["ch32-praebeo", "ch31-offero"],
    /* (2.36) nor trādō and doceō, whose entries both say “teach” */
    ["ch33-trado", "ch08-doceo"],
    /* (2.37) nor spectō and videō, whose entries both say “see” */
    ["ch34-specto", "ch01-video"],
    /* (2.38) nor six pairs of chapter 35 whose entries share an English verb: antepōnō with praepōnō (“put before,
       prefer” both) and with mālō (“prefer”), foveō and alō (“cherish”), imperō and iubeō (“command”), placeō with iuvō
       and with dēlectō (“please”) */
    ["ch35-antepono", "ch26-praepono"], ["ch35-antepono", "ch32-malo"], ["ch35-foveo", "ch13-alo"], ["ch35-impero", "ch21-iubeo"],
    ["ch35-placeo", "ch04-iuvo"], ["ch35-placeo", "ch19-delecto"],
    /* (2.39) nor twelve pairs of chapter 36, where the English one verb has in this drill stands in the entry of the other:
       accēdō and veniō (“come”), contundō and dēleō (“destroy”), ērudiō with doceō (“teach”) and with ēducō (“educate”),
       exigō with expellō (“drive out”) and with expleō (“complete”), oblectō with dēlectō (“delight”) and with placeō
       (“please”), ōrō and petō (“beg”), requīrō with dēsīderō (“miss”), with egeō (“need”) and with petō (“seek”) */
    ["ch36-accedo", "ch10-venio"], ["ch36-contundo", "ch17-deleo"], ["ch36-erudio", "ch08-doceo"], ["ch36-erudio", "ch23-educo"],
    ["ch36-exigo", "ch24-expello"], ["ch36-exigo", "ch28-expleo"], ["ch36-oblecto", "ch19-delecto"], ["ch36-oblecto", "ch35-placeo"],
    ["ch36-oro", "ch23-peto"], ["ch36-requiro", "ch17-desidero"], ["ch36-requiro", "ch28-egeo"], ["ch36-requiro", "ch23-peto"],
    /* (2.40) nor seven pairs of chapter 37, where the English one verb has in this drill stands in the entry of the other or
       says the same: eō and cēdō (“go”), abeō with discēdō (“go away”) and with relinquō (“leave”), exeō and ēgredior (“go
       out”), ineō and incipiō (“begin”), redeō and revertō (“turn back”, “go back”), peregrīnor and errō (“wander”) */
    ["ch37-eo", "ch28-cedo"], ["ch37-abeo", "ch20-discedo"], ["ch37-abeo", "ch21-relinquo"], ["ch37-exeo", "ch34-egredior"],
    ["ch37-ineo", "ch17-incipio"], ["ch37-redeo", "ch23-reverto"], ["ch37-peregrinor", "ch01-erro"],
    /* (2.41) nor three pairs of chapter 38: impediō and prohibeō (“prevent”), metuō and timeō (“fear”), recognōscō and
       cognōscō (“recognize”) */
    ["ch38-impedio", "ch20-prohibeo"], ["ch38-metuo", "ch15-timeo"], ["ch38-recognosco", "ch30-cognosco"],
    /* (2.42) nor three pairs of chapter 39: experior and cōnor (“try”), oppugnō and pugnō (“fight”), ōrnō and praestō
       (“furnish”) */
    ["ch39-experior", "ch34-conor"], ["ch39-oppugno", "ch29-pugno"], ["ch39-orno", "ch28-praesto"],
    /* (2.43) nor five pairs of chapter 40: explicō and expōnō (“explain”), reperiō and inveniō (“find, discover”), opīnor and
       putō (“suppose”), vereor with timeō and metuō (“fear”) */
    ["ch40-explico", "ch30-expono"], ["ch40-reperio", "ch10-invenio"], ["ch40-opinor", "ch25-puto"], ["ch40-vereor", "ch15-timeo"],
    ["ch40-vereor", "ch38-metuo"]];
  /* (2.17) a third part that doubles a syllable, set beside an earlier one in its note (thirdNote): cucurrī as cecidī */
  /* (2.24) and tetigī (tangō) as cecidī */
  /* (2.27) and pepulī (pellō) as cecidī */
  /* (2.38) and pepercī (parcō) as pepulī (pellō): both begin with pe- */
  var DOUBLED_LIKE = { "ch14-curro": "ch12-cado", "ch21-tango": "ch12-cado", "ch24-pello": "ch12-cado", "ch35-parco": "ch24-pello" };
  /* (2.18) three verbs of chapter 15 whose third part is a known verb's, set beside it in their note (thirdNote):
     commīsī as mīsī, iēcī as cēpī, ēiēcī as iēcī; (2.19) and chapter 16's rēxī as dīxī (the plan's section 6) */
  /* (2.20) and chapter 17's admīsī as mīsī, neglēxī as intellēxī, incēpī as cēpī, cupīvī as audīvī (the plan's section 6) */
  /* (2.21) and chapter 18's flūxī as dūxī, lēgī as ēgī, mōvī as vīdī (the plan's section 6 and T15) */
  var KNOWN_LIKE = { "ch15-committo": "ch11-mitto", "ch15-iacio": "ch10-capio", "ch15-eicio": "ch15-iacio", "ch16-rego": "ch10-dico",
    "ch17-admitto": "ch11-mitto", "ch17-neglego": "ch11-intellego", "ch17-incipio": "ch10-capio", "ch17-cupio": "ch10-audio",
    "ch18-fluo": "ch08-duco", "ch18-lego": "ch08-ago", "ch18-moveo": "ch01-video",
    /* (2.24) and chapter 21's relīquī as vīcī (the n drops, the i is long) */
    "ch21-relinquo": "ch08-vinco",
    /* (2.25) and chapter 22's ēripuī as rapuī (rapiō with ē- in front) */
    "ch22-eripio": "ch21-rapio",
    /* (2.26) and chapter 23's: oppressī as pressī (premō with op- in front), āvertī and revertī as vertī (vertō with ā-,
       with re- in front), petīvī as audīvī (its -īvī), ostendī as dēfendī (only the ending changes) */
    "ch23-opprimo": "ch23-premo", "ch23-averto": "ch23-verto", "ch23-reverto": "ch23-verto", "ch23-peto": "ch10-audio", "ch23-ostendo": "ch20-defendo",
    /* (2.27) and chapter 24's: accēpī, excēpī and recēpī as cēpī (capiō with ac-, ex-, re- in front), expulī beside
       pepulī (pellō with ex- in front, its first sound not doubled), quaesīvī as petīvī (its -īvī) */
    "ch24-accipio": "ch10-capio", "ch24-excipio": "ch10-capio", "ch24-recipio": "ch10-capio", "ch24-expello": "ch24-pello", "ch24-quaero": "ch23-peto",
    /* (2.28) and chapter 25's: crēdidī as dedī (crēd- takes -id- as d- takes -ed-), patefēcī as fēcī (faciō with
       pate- in front), suscēpī as cēpī (capiō with sus- in front). nescīvī is the fourth conjugation's own rule */
    "ch25-credo": "ch01-do", "ch25-patefacio": "ch10-facio", "ch25-suscipio": "ch10-capio",
    /* (2.30) and chapter 26's praepōnō from chapter 27, where its verb pōnō is in the pool: praeposuī is posuī with
       prae- in front (in a file of chapter 26 pōnō is not known yet, and praepōnō keeps its own note there) */
    "ch26-praepono": "ch27-pono",
    /* (2.31) and two for chapter 28. discēdō (chapter 20) from chapter 28, where its verb cēdō is in the pool:
       discessī is cessī with dis- in front (in a file of chapters 20 to 27 cēdō is not known yet, and discēdō keeps
       its own note there). And explēvī as dēlēvī: the stem keeps its ē and adds -vī (dēleō's own note) */
    "ch20-discedo": "ch28-cedo", "ch28-expleo": "ch17-deleo",
    /* (2.32) and four for chapter 29: condidī as crēdidī (cond- takes -id- as crēd- does), contendī as ostendī (only
       the ending changes), respondī beside dēfendī (nothing is added to respond-, where the family's rule would add
       -uī), surrēxī as rēxī (surgō is sur- and regō, made short) */
    "ch29-condo": "ch25-credo", "ch29-contendo": "ch23-ostendo", "ch29-respondeo": "ch20-defendo", "ch29-surgo": "ch16-rego",
    /* (2.33) and three for chapter 30: comprehendī as dēfendī (only the ending changes), cōnsūmpsī beside scrīpsī
       (-ps- in both), exposuī as posuī (pōnō with ex- in front) */
    "ch30-comprehendo": "ch20-defendo", "ch30-consumo": "ch08-scribo", "ch30-expono": "ch27-pono",
    /* (2.34) and five for chapter 31: attulī, contulī, obtulī and rettulī are tulī with letters in front, invīdī is vīdī
       with in- in front */
    "ch31-adfero": "ch31-fero", "ch31-confero": "ch31-fero", "ch31-offero": "ch31-fero", "ch31-refero": "ch31-fero", "ch31-invideo": "ch01-video",
    /* (2.35) and four for chapter 32: voluī as monuī (its -uī), nōluī and māluī as voluī, prōmīsī is mīsī with prō- in
       front. patuī and praebuī are the second conjugation's own rule */
    "ch32-volo": "ch01-moneo", "ch32-nolo": "ch32-volo", "ch32-malo": "ch32-volo", "ch32-promitto": "ch11-mitto",
    /* (2.36) and one for chapter 33: trādidī as dedī (trādō is dō with trāns- in front), in the words of crēdidī's note.
       recūsāvī is the first conjugation's own rule */
    "ch33-trado": "ch01-do",
    /* (2.37) and two for chapter 34: crēvī as cognōvī (the -sc- of the present drops), in the words of crēdidī's note;
       sēdī as vīdī (the vowel of the stem made long), in the words of mōvī's. spectāvī is the first conjugation's own
       rule */
    "ch34-cresco": "ch30-cognosco", "ch34-sedeo": "ch01-video",
    /* (2.38) and seven for chapter 35: anteposuī is posuī with ante- in front, subrīsī is rīsī with sub- in front (the
       words of exposuī's note); fōvī as mōvī, in the words of mōvī's own; ignōvī as cognōvī, nūpsī as scrīpsī, persuāsī
       as rīsī and sapīvī as cupīvī, in the words of crēdidī's. nocuī, pāruī, placuī and studuī are the second
       conjugation's own rule, imperāvī the first's, servīvī the fourth's; pepercī stands in DOUBLED_LIKE */
    "ch35-antepono": "ch27-pono", "ch35-subrideo": "ch24-rideo", "ch35-foveo": "ch18-moveo", "ch35-ignosco": "ch30-cognosco",
    "ch35-nubo": "ch08-scribo", "ch35-persuadeo": "ch24-rideo", "ch35-sapio": "ch17-cupio",
    /* (2.39) and seven for chapter 36: accessī is cessī with ac- in front, dēcrēvī is cernō's crēvī with dē- in front and
       exēgī is ēgī with ex- in front (the words of exposuī's note); coēgī is ēgī with co- in front, in the words of
       surrēxī's, since cōgō is co- and agō, made short; carpsī as scrīpsī, contempsī as cōnsūmpsī and requīsīvī as
       quaesīvī, in the words of crēdidī's. contudī has the note of a stem that changes (contund- to contud-); cūrāvī,
       oblectāvī, ōrāvī, recreāvī and serēnāvī are the first conjugation's own rule, ērudīvī the fourth's */
    "ch36-accedo": "ch28-cedo", "ch36-decerno": "ch22-cerno", "ch36-exigo": "ch08-ago", "ch36-cogo": "ch08-ago",
    "ch36-carpo": "ch08-scribo", "ch36-contemno": "ch30-consumo", "ch36-requiro": "ch24-quaero",
    /* (2.40) and six for chapter 37: abiī, exiī, iniī, obiī and rediī are iī of eō with ab-, ex-, in-, ob- and red- in front
       (the words of exposuī's note); requiēvī as crēvī of crēscō (the -sc- of the present drops), in the words of
       crēdidī's. iī has a note of its own (thirdNote) */
    "ch37-abeo": "ch37-eo", "ch37-exeo": "ch37-eo", "ch37-ineo": "ch37-eo", "ch37-obeo": "ch37-eo", "ch37-redeo": "ch37-eo",
    "ch37-requiesco": "ch34-cresco",
    /* (2.41) and two for chapter 38: recognōvī is cognōvī of cognōscō with re- in front (the words of recēpī's note), vēndidī as
       crēdidī of crēdō (the words of trādidī's) */
    "ch38-recognosco": "ch30-cognosco", "ch38-vendo": "ch25-credo",
    /* (2.42) and one for chapter 39: trānsiī is iī of eō with trāns- in front, in the words of abiī's */
    "ch39-transeo": "ch37-eo" };
  function apart(v, w) { return APART.some(function (g) { return (g[0] === v.id && g[1] === w.id) || (g[1] === v.id && g[0] === w.id); }); }
  var PERSON = { "1s": "1st person singular", "2s": "2nd person singular", "3s": "3rd person singular", "1p": "1st person plural", "2p": "2nd person plural", "3p": "3rd person plural" };
  var PSHORT = { "1s": "1st sg.", "2s": "2nd sg.", "3s": "3rd sg.", "1p": "1st pl.", "2p": "2nd pl.", "3p": "3rd pl." };
  var WHO = { "1s": "I", "2s": "you (sg.)", "3s": "he / she / it", "1p": "we", "2p": "you (pl.)", "3p": "they" };
  var COUNT = 10;
  /* (2.9) a chapter from 5 on whose only new thing is a verb, not a form (chapter 7: audeō), asks it in this many
     questions of a round: one verb that goes like a model verb needs no half of every round, and the other questions
     keep the tenses of chapters 5 and 6 fresh */
  var FRESH_VERB_ONLY = 3;
  /* (2.19) from chapter 16, a chapter after 12 whose only new thing is ONE verb (16: regō) asks it in this many questions
     of a round: no new verb of chapters 13 to 15 comes up more than twice in a round, and FRESH_VERB_ONLY is for several
     new verbs (chapter 7's audeō, alone, keeps FRESH_VERB_ONLY) */
  var FRESH_ONE_VERB = 2;
  /* the chapters whose every form is held against a frozen list of checked forms (a chapter is ready only if every one
     before it is; (2.9) 7 and 8, with their golden lists; (2.13) 9, which teaches no verb form, and 10 with its golden
     list; (2.14) 11, its three verbs held against their golden list; (2.15) 12, the perfect system of every verb held
     against its golden list; (2.16) 13, its four verbs in the six tenses held against their golden list; (2.17) 14, its
     five verbs in the six tenses held against their golden list; (2.18) 15, its five verbs in the six tenses held against
     their golden list; (2.19) 16, its one verb, regō, in the six tenses held against its golden list; (2.20) 17, its eight
     verbs in the six tenses held against their golden list; (2.21) 18, its four active verbs in the six tenses held against
     their golden list (videor is never drilled)) */
  /* (2.22) and 19, its three active verbs in the six tenses (none of them takes the passive: passive:no) held against
     their golden list, with the fourth parts the kind fourth asks */
  /* (2.23) and 20, its five drilled verbs in the six tenses (prohibeō with the present system's passive)
     held against their golden list, with the fourth parts the kind fourth asks (ōdī is never drilled) */
  /* (2.24) and 21, its seven verbs in the six tenses and the present system's passive of the third, the fourth and the
     -iō conjugations (seventeen verbs, and iubeō) held against their golden list */
  /* (2.25) and 22, its three verbs (cernō, ēripiō, tollō) in the six tenses, the passive of ēripiō and tollō, and their
     fourth parts held against their golden list (inquit, one form alone, is never drilled) */
  /* (2.26) and 23, its nine verbs (ēducō, gaudeō, ostendō, petō, premō, opprimō, vertō, āvertō, revertō): eight in the
     six tenses, gaudeō in its present system; the passive of seven; eight fourth parts, held against their golden list.
     The chapter's participles are its case files' and the Notebook's */
  /* (2.27) and 24, its eight verbs (accipiō, excipiō, recipiō, pellō, expellō, nārrō, quaerō, rīdeō) in the six tenses,
     the passive of six (not nārrō's or rīdeō's), the participles of seven (not rīdeō's), and eight fourth parts, held
     against their golden lists.
     The chapter's -ndus with sum is its case files' and the Notebook's */
  /* (2.28) and 25, its nine drilled verbs (crēdō, iaceō, negō, nesciō, nūntiō, patefaciō, putō, spērō, suscipiō) in the
     six tenses, the passive of none, the participles of six (not iaceō's, which has no fourth part, nesciō's or
     spērō's), and eight fourth parts, held against their golden lists (ait, two forms alone, is never drilled).
     The chapter's infinitives are its case files' and the Notebook's */
  /* (2.29) and 26, its two verbs (invītō, praepōnō) in the six tenses, the passive, the participles, the infinitives
     and both fourth parts, held against their golden lists. The chapter's comparison of adjectives is its case
     files' and the Notebook's */
  /* (2.30) and 27, its two verbs (pōnō, probō) in the six tenses, the passive, the participles, the infinitives and
     both fourth parts, held against their golden lists. The chapter's irregular comparison is its case files' and
     the Notebook's */
  /* (2.31) and 28, its six verbs (cēdō, dēdicō, egeō, expleō, praestō, taceō) in the six tenses, the passive of one
     (dēdicō), the participles and the infinitives of two (dēdicō, expleō) and five fourth parts (egeō has none), held
     against their golden lists. The chapter's subjunctive is its case files' and the Notebook's */
  /* (2.32) and 29, its six verbs (condō, contendō, molliō, pugnō, respondeō, surgō) in the six tenses and the
     present subjunctive, the passive of one (molliō), the participles and the infinitives of two (condō, molliō) and
     all six fourth parts, held against their golden lists */
  /* (2.33) and 30, its eight verbs (bibō, cognōscō, comprehendō, cōnsūmō, dubitō, expōnō, minuō, rogō; nōscō, the
     simple verb of cognōscō, is in the table and never drilled) in the six tenses and the subjunctive, the passive of
     three (cognōscō, comprehendō, rogō), the participles and the infinitives of six (not bibō, not dubitō) and seven
     fourth parts (bibō has none), held against their golden lists */
  /* (2.34) and 31, its nine verbs (doleō, dormiō, ferō, adferō, cōnferō, offerō, referō, invideō, occidō) in the six
     tenses and the subjunctive, the passive of three (ferō, cōnferō, referō), the participles and the infinitives of
     five (ferō and its family) and eight fourth parts (doleō's is a future participle), held against their golden lists */
  /* (2.35) and 32, its six verbs (volō, nōlō, mālō, pateō, praebeō, prōmittō) in the six tenses and the subjunctive, the
     passive of none, the participles, the infinitives and the fourth parts of two (praebeō, prōmittō), held against
     their golden lists. The chapter's adverbs, the orders nōlī and nōlīte and the participles volēns and nōlēns are its
     case files' and the Notebook's */
  /* (2.36) and 33, its two verbs (recūsō, trādō) in the six tenses and the four of the subjunctive, their passive, the
     participles, the infinitives and the fourth parts, held against their golden lists. The chapter's conditions are its
     case files' and the Notebook's */
  /* (2.37) and 34, its three active verbs (crēscō, sedeō, spectō) as every verb before them, and its deponents in the
     four kinds of their own, held against their golden lists */
  var READY = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40];
  var LAST = READY[READY.length - 1];
  /* the chapters with an "Every verb" file in this release (chapters 2 and 3 add no verb grammar; (2.9) chapter 7 has
     one for its new verb audeō, chapter 8 for the 3rd conjugation; (2.13) chapter 9 has none: it teaches no verb;
     chapter 10 has one for the 4th conjugation and the -iō verbs; (2.14) chapter 11 one for its three new verbs; (2.15)
     chapter 12 one for the three tenses of the perfect system; (2.16) chapter 13 one for its four new verbs; (2.17) chapter 14 one for its five new verbs; (2.18) chapter 15 one for its five new verbs; (2.19) chapter 16 one for its one new verb; (2.20) chapter 17 one for its eight new verbs) */
  /* (2.21) and chapter 18 one for its four new verbs (no new form in the drill) */
  /* (2.22) and chapter 19 one for its three new verbs and the fourth part (the kind fourth) */
  /* (2.23) and chapter 20 one for its five new verbs */
  /* (2.27) and chapter 24 one for its eight new verbs (no new form in the drill) */
  /* (2.28) and chapter 25 one for its nine new verbs (no new form in the drill) */
  /* (2.29) and chapter 26 one for its two new verbs (no new form in the drill) */
  /* (2.30) and chapter 27 one for its two new verbs (no new form in the drill) */
  /* (2.31) and chapter 28 one for its six new verbs (no new form in the drill) */
  /* (2.32) and chapter 29 one for its six new verbs */
  /* (2.33) and chapter 30 one for its eight new verbs */
  /* (2.34) and chapter 31 one for its nine new verbs */
  /* (2.35) and chapter 32 one for its six new verbs */
  /* (2.36) and chapter 33 one for its two new verbs (no new form in the drill) */
  /* (2.37) and chapter 34 one for its deponents and its three new active verbs */
  /* (2.38) and chapter 35 one for its fourteen active verbs and the deponent mīror */
  /* (2.39) and chapter 36 one for fīō and its fourteen regular verbs */
  /* (2.40) and chapter 37 one for eō, its five drilled compounds, requiēscō, peregrīnor and soleō */
  /* (2.41) and chapter 38 one for impediō, metuō, queror, recognōscō, suspendō and vēndō, with the two supines of every verb */
  /* (2.42) and chapter 39 one for ambulō, experior, lībō, oppugnō, ōrnō, pernoctō and trānseō, with the gerund of every verb */
  /* (2.43) and chapter 40 one for explicō, fatīgō, reperiō, opīnor and vereor (no new form in the drill); for, fārī has only a
     few forms and is asked by the chapter's case files */
  var FILES = [1, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40];
  /* the book's model verbs: the chart question draws them twice as often ((2.9) agō, the book's model of the 3rd
     conjugation; (2.13) audiō and capiō, the book's models of the 4th conjugation and the -iō verbs) */
  var MODELS = { "ch01-laudo": 1, "ch01-moneo": 1, "ch08-ago": 1, "ch10-audio": 1, "ch10-capio": 1 };
  /* (2.15) from chapter 12 sum and possum come up twice as often too, in charts and synopses (weights12) */
  var NUM_WORDS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen"];
  var GRADE_WORDS = { 6: "6th", 7: "7th", 8: "8th", 9: "9th" };

  /* ------------------------------------------------------------ helpers */
  function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
  function ends(s, p) { return typeof p === "string" && p.length > 0 && String(s).slice(-p.length) === p; }
  /* (2.8) the first letter capitalized, after any tags the text begins with: a sentence that starts with a Latin word
     starts with its capital too ("<i>tolerō</i> goes like ..." gives "<i>Tolerō</i> goes like ...") */
  function cap(s) { var t = /^(?:<[^>]*>)*/.exec(s)[0]; return t + s.charAt(t.length).toUpperCase() + s.slice(t.length + 1); }
  function numWord(x) { return NUM_WORDS[x] || String(x); }
  function la(s) { return "<i>" + s + "</i>"; }
  function end(e) { return "<b>-" + e + "</b>"; }
  function sign(s) { return "<b>-" + s + "-</b>"; }
  function q(s) { return "“" + s + "”"; }
  /* (2.6) a quoted meaning at the end of a sentence: the period goes inside the closing quote, and none follows an
     order that ends in "!" (“warn!”) */
  function qEnd(s) { return q(s) + (/[!?]$/.test(s) ? "" : "."); }
  function has(list, x) { return list.indexOf(x) >= 0; }
  function special(v, s) { return !!v.special && has(v.special, s); }
  function joinWords(list, conj) {
    if (list.length < 2) { return list[0] || ""; }
    return list.slice(0, -1).join(", ") + " " + conj + " " + list[list.length - 1];
  }
  function tenseOf(cell) { return String(cell).split(".")[0]; }
  function personOf(cell) { return String(cell).split(".")[1]; }
  function finite(cell) { return has(TENSES, tenseOf(cell)); }
  /* "s", "p", or "" for a cell with no number (the infinitive) */
  function numberOf(cell) {
    if (finite(cell)) { return personOf(cell).charAt(1); }
    if (cell === "imp.sg") { return "s"; }
    if (cell === "imp.pl") { return "p"; }
    return "";
  }
  function otherNumber(p) { return p.charAt(0) + (p.charAt(1) === "s" ? "p" : "s"); }

  /* ------------------------------------------------------------ the table */
  function table() { var V = root.CD_VERBS; return V && Array.isArray(V.verbs) ? V.verbs : []; }
  function byId(id) {
    var list = table();
    for (var i = 0; i < list.length; i++) { if (list[i].id === id) { return list[i]; } }
    return null;
  }
  function verbOf(x) { return typeof x === "string" ? byId(x) : (x && typeof x === "object" && x.parts ? x : null); }
  /* (2.9) a semi-deponent verb (audeō) is active in its present system: its present, imperfect, future, infinitive
     and imperative are drilled; its perfect (ausus sum) is never built (no cell of ALL_CELLS is a perfect) */
  function presentActive(v) { return v.voice === "active" || v.voice === "semi-deponent"; }
  function drilled(v) { return !!v && !special(v, "drill:no") && !special(v, "check-sense"); }
  function isSum(v) { return v.headword === "sum" && v.conj === "irregular"; }
  /* (2.7) possum: pot- plus the forms of sum (pos- before an s), with its own infinitive posse */
  function isPossum(v) { return v.headword === "possum" && v.conj === "irregular"; }
  function irr(v) { return isSum(v) || isPossum(v); }
  /* a verb whose English is "be ..." has one English version in each tense */
  function beVerb(v) { return v.gloss === "be" || /^be /.test(v.gloss); }
  /* no-ing: a verb whose "-ing" English reads oddly (amō, dēbeō, habeō, valeō): its imperfect is "used to ___"
     alone, and the versions kind never asks it */
  function noIng(v) { return special(v, "no-ing"); }
  /* (2.13) the two kinds of verbs of chapter 10: the 4th conjugation (audiō) and the -iō verbs of the 3rd (capiō) */
  function newKind(v) { return !!v && (v.conj === "4" || v.conj === "3-io"); }
  /* (2.15) the perfect stem: the third part without its -ī (laudāvī: laudāv-; fuī: fu-), or null where the third part is
     no active perfect in -ī (audeō's ausus sum; salveō has no third part) */
  function perfStem(v) { var t3 = (v && v.parts && v.parts[2]) || ""; return v.voice === "active" && ends(t3, "ī") && t3.indexOf(" ") < 0 ? t3.slice(0, -1) : null; }
  /* (2.15) perf:has: the perfect's English is "has ___" alone (sum, possum, habeō, dēbeō, valeō) */
  function perfHas(v) { return special(v, "perf:has"); }
  /* (2.15) a verb as a key names it: its id less the chapter ("vivo") */
  function shortId(v) { return v.id.replace(/^ch[0-9][0-9]-/, ""); }
  function stripMarks(s) { return String(s).replace(/[āēīōū]/g, function (c) { return LONG[c]; }); }

  /* ------------------------------------------------------------ scope */
  function readyChapter(c) { var x = +c; return x === Math.floor(x) && has(READY, x) ? x : 0; }
  /* (2.13) the chapter whose questions and rounds a ready chapter gives: chapter 9 teaches no verb and no verb form (its
     pool is chapter 8's), so its questions and its rounds are chapter 8's */
  function askChapter(c) { var x = readyChapter(c); return x === 9 ? 8 : x; }
  /* the chapter from which a file may ask a cell of a verb (0: never in this release) */
  function cellFrom(v, cell) {
    /* (2.21) a passive cell: chapter 18 for a verb that takes the passive here (passFrom), else 0 */
    if (has(PASS_CELLS, cell)) { return passFrom(v); }
    /* (2.31.1) a cell of the present subjunctive: chapter 28 for a verb that has it here (subjFrom), else 0 */
    if (has(SUBJ_CELLS, cell) || has(ISUBJ_CELLS, cell) || has(PFSUBJ_CELLS, cell)) { return subjFrom(v, cell); }
    if (!drilled(v) || !presentActive(v)) { return 0; }
    /* imp:no: an order that makes no sense or misleads ("owe!"; valē is "good-bye" in the book): never asked. (2.9)
       Tested once, here, for every family (the 3rd conjugation's too), so that no family can lose it alone */
    if ((cell === "imp.sg" || cell === "imp.pl") && special(v, "imp:no")) { return 0; }
    var t = tenseOf(cell);
    /* (2.15) the perfect, the pluperfect and the future perfect: from chapter 12 for every verb whose third part is a
       perfect in -ī, whatever the verb's own chapter (sum's fuī and possum's potuī too); none for audeō (ausus sum) */
    if (has(PERF_T, t)) { return has(P, personOf(cell)) && perfStem(v) !== null ? PERF_FROM : 0; }
    if (isSum(v)) {
      if (t === "pres" && has(P, personOf(cell))) { return 4; }
      if (cell === "inf.pres") { return 4; }
      /* (2.7) the imperfect and the future of sum: chapter 6 */
      if ((t === "impf" || t === "fut") && has(P, personOf(cell))) { return 6; }
      return 0;
    }
    if (isPossum(v)) {
      if (has(TENSES, t) && has(P, personOf(cell))) { return 6; }
      if (cell === "inf.pres") { return 6; }
      return 0;
    }
    /* (2.13) the present system of the 4th conjugation (audiō, audīre) and of the -iō verbs (capiō, capere): every cell
       from chapter 10, the chapter that teaches them. (2.14) A verb of a later chapter (sentiō, chapter 11) comes in by
       its own chapter: cells() asks no verb before it, as the 3rd conjugation's intellegō and mittō below */
    if (newKind(v)) {
      if (has(TENSES, t) && has(P, personOf(cell))) { return 10; }
      if (cell === "imp.sg" || cell === "imp.pl" || cell === "inf.pres") { return 10; }
      return 0;
    }
    /* (2.9) the present system of the 3rd conjugation (agō, agere): every cell from chapter 8, the chapter that teaches
       it */
    if (v.conj === "3") {
      if (has(TENSES, t) && has(P, personOf(cell))) { return 8; }
      if (cell === "imp.sg" || cell === "imp.pl" || cell === "inf.pres") { return 8; }
      return 0;
    }
    if (v.conj !== "1" && v.conj !== "2") { return 0; }
    if (t === "pres" && has(P, personOf(cell))) { return 1; }
    if (cell === "imp.sg" || cell === "imp.pl" || cell === "inf.pres") { return 1; }
    if ((t === "impf" || t === "fut") && has(P, personOf(cell))) { return 5; }
    return 0;
  }
  var ALL_CELLS = (function () {
    var out = [];
    TENSES.forEach(function (t) { P.forEach(function (p) { out.push(t + "." + p); }); });
    return out.concat(["imp.sg", "imp.pl", "inf.pres"]);
  })();
  /* The two lists below (a verb's cells, the verbs a chapter drills) follow from the table and the chapter
     alone, and a draw asks for them hundreds of times: each is worked out once for the table in hand and kept
     (a new table array starts them afresh). Both are small. */
  var CELLS = { t: null, by: {} };
  function cells(verb, chapter) {
    var v = verbOf(verb), C = readyChapter(chapter);
    if (!v || !C || v.chapter > C) { return []; }
    var t = table(), key = C + " " + v.id;
    if (CELLS.t !== t) { CELLS = { t: t, by: {} }; }
    if (!own(CELLS.by, key) || CELLS.by[key].v !== v) { CELLS.by[key] = { v: v, list: ALL_CELLS.filter(function (c) { var f = cellFrom(v, c); return f > 0 && f <= C && form(v, c) !== null; }) }; }
    return CELLS.by[key].list.slice();
  }
  function verbs(chapterMax) {
    var C = chapterMax === undefined || chapterMax === null ? Infinity : +chapterMax;
    return table().filter(function (v) { return v.chapter <= C && drilled(v) && ALL_CELLS.some(function (c) { return cellFrom(v, c) > 0; }); });
  }
  var DRILLABLE = { t: null, by: {} };
  function drillable(C) {
    var t = table();
    if (DRILLABLE.t !== t) { DRILLABLE = { t: t, by: {} }; }
    if (!own(DRILLABLE.by, C)) { DRILLABLE.by[C] = t.filter(function (v) { return v.chapter <= C && cells(v, C).length > 0; }); }
    return DRILLABLE.by[C].slice();
  }
  /* (2.21) the passive's eighteen cells, in a list of their own beside ALL_CELLS (never in it) */
  var PASS_CELLS = (function () {
    var out = [];
    PASS_T.forEach(function (t) { P.forEach(function (p) { out.push(t + "." + p); }); });
    return out;
  })();
  /* (2.31.1) the present subjunctive's twelve cells, in a list of their own too */
  var SUBJ_CELLS = (function () {
    var out = [];
    SUBJ_T.forEach(function (t) { P.forEach(function (p) { out.push(t + "." + p); }); });
    return out;
  })();
  /* (2.32) the imperfect subjunctive's twelve cells */
  var ISUBJ_CELLS = (function () {
    var out = [];
    ISUBJ_T.forEach(function (t) { P.forEach(function (p) { out.push(t + "." + p); }); });
    return out;
  })();
  /* (2.33) the twelve cells of the perfect and the pluperfect subjunctive */
  var PFSUBJ_CELLS = (function () {
    var out = [];
    PFSUBJ_T.forEach(function (t) { P.forEach(function (p) { out.push(t + "." + p); }); });
    return out;
  })();
  /* (2.21) a verb takes the passive here: drilled, of the first or second conjugation, its voice active (audeō,
     semi-deponent, has none; videor is drill:no), of a chapter up to PASS_TO, not impersonal, with no mark passive:no
     (the verbs with no object, dō, videō, habeō, dēbeō, and those whose first and second persons read badly). Its
     passive cells come from chapter 18. (2.24) And of the third, the fourth or the -iō conjugation, from chapter 21 */
  function takesPassive(v) {
    return !!v && drilled(v) && v.chapter <= PASS_TO && v.voice === "active" && own(PASS_FROM_OF, v.conj) && !special(v, "passive:no") && !special(v, "impersonal") && (v.conj === "1" || v.conj === "2" ? presStem(v) : root3(v)) !== null;
  }
  function passFrom(v) { return takesPassive(v) ? PASS_FROM_OF[v.conj] : 0; }
  /* (2.21) the passive cells a file of a ready chapter may ask of a verb (none before chapter 18) */
  function passCells(verb, chapter) {
    var v = verbOf(verb), C = readyChapter(chapter);
    if (!v || !C || v.chapter > C) { return []; }
    return PASS_CELLS.filter(function (c) { var fr = cellFrom(v, c); return fr > 0 && fr <= C && form(v, c) !== null; });
  }
  /* (2.31.1) a verb has the present subjunctive here: drilled, of one of the four conjugations or an -iō verb, with a
     present system of its own (audeō and gaudeō too), no impersonal verb; not sum or possum (chapter 29's sim and
     possim). Its passive only where the verb takes the passive here (takesPassive). From chapter 28 */
  function takesSubj(v) {
    return !!v && drilled(v) && presentActive(v) && !irr(v) && !special(v, "impersonal") && (v.conj === "1" || v.conj === "2" ? presStem(v) : pass3(v) ? root3(v) : null) !== null;
  }
  /* (2.32) the imperfect subjunctive of the same verbs from chapter 29 (ISUBJ_FROM), its passive where the verb takes
     the passive; and from chapter 29 both tenses of sum and possum, in the active cells alone */
  function subjFrom(v, cell) {
    var t = tenseOf(cell);
    /* (2.33) the perfect and the pluperfect subjunctive: from chapter 30 (PFSUBJ_FROM) for every verb that has the
       other subjunctives here and a third part in -ī, and for sum and possum (fuī, potuī) */
    if (has(PFSUBJ_T, t)) { return (irr(v) ? drilled(v) : takesSubj(v)) && perfStem(v) !== null ? PFSUBJ_FROM : 0; }
    if (irr(v)) { return drilled(v) && (t === "subj" || t === "isubj") ? ISUBJ_FROM : 0; }
    if (!takesSubj(v) || ((t === "subjpass" || t === "isubjpass") && !takesPassive(v))) { return 0; }
    return has(ISUBJ_T, t) ? ISUBJ_FROM : SUBJ_FROM;
  }
  /* (2.31.1) the cells of the present subjunctive a file of a ready chapter may ask of a verb (none before chapter 28) */
  function subjCells(verb, chapter) {
    var v = verbOf(verb), C = readyChapter(chapter);
    if (!v || !C || v.chapter > C) { return []; }
    return SUBJ_CELLS.filter(function (c) { var fr = cellFrom(v, c); return fr > 0 && fr <= C && form(v, c) !== null; });
  }
  /* (2.32) the cells of the imperfect subjunctive a file of a ready chapter may ask of a verb (none before chapter 29) */
  function isubjCells(verb, chapter) {
    var v = verbOf(verb), C = readyChapter(chapter);
    if (!v || !C || v.chapter > C) { return []; }
    return ISUBJ_CELLS.filter(function (c) { var fr = cellFrom(v, c); return fr > 0 && fr <= C && form(v, c) !== null; });
  }
  /* (2.33) the cells of the perfect and the pluperfect subjunctive a file of a ready chapter may ask of a verb (none
     before chapter 30) */
  function pfsubjCells(verb, chapter) {
    var v = verbOf(verb), C = readyChapter(chapter);
    if (!v || !C || v.chapter > C) { return []; }
    return PFSUBJ_CELLS.filter(function (c) { var fr = cellFrom(v, c); return fr > 0 && fr <= C && form(v, c) !== null; });
  }

  /* ------------------------------------------------------------ the forms */
  var PERS_END = { pres: ["ō", "s", "t", "mus", "tis", "nt"], impf: ["m", "s", "t", "mus", "tis", "nt"], fut: ["ō", "s", "t", "mus", "tis", "nt"] };
  var SUM = {
    pres: ["sum", "es", "est", "sumus", "estis", "sunt"],
    impf: ["eram", "erās", "erat", "erāmus", "erātis", "erant"],
    fut: ["erō", "eris", "erit", "erimus", "eritis", "erunt"]
  };
  /* the personal endings of sum's forms (the future's 1st singular is erō) */
  var SUM_END = { pres: ["m", "s", "t", "mus", "tis", "nt"], impf: ["m", "s", "t", "mus", "tis", "nt"], fut: ["ō", "s", "t", "mus", "tis", "nt"] };
  var LONG = { "ā": "a", "ē": "e", "ī": "i", "ō": "o", "ū": "u" };
  function shortLast(s) { var c = s.slice(-1); return own(LONG, c) ? s.slice(0, -1) + LONG[c] : s; }
  /* the present stem of the 1st and 2nd conjugations: the infinitive less -re (laudā-, monē-, da-) */
  function presStem(v) {
    var inf = v.parts[1] || "";
    if (v.conj === "1" && (ends(inf, "āre") || ends(inf, "are"))) { return inf.slice(0, -2); }
    if (v.conj === "2" && (ends(inf, "ēre") || (isGo(v) && ends(inf, "īre")))) { return inf.slice(0, -2); }   /* (2.40) ī-, abī- */
    return null;
  }
  function root3(v) { var inf = v.parts[1] || ""; return isBecome(v) ? "f" : isVelle(v) ? v.headword.slice(0, -1) : noVowel(v) ? (ends(inf, "re") ? inf.slice(0, -2) : null) : ends(inf, "ere") ? inf.slice(0, -3) : (ends(inf, "īre") ? inf.slice(0, -3) : null); }
  /* (2.34) ferō and the verbs made from it (adferō, cōnferō, offerō, referō), the table's mark no-vowel: they go like agō,
     but the short vowel is gone before -s, -t and -tis (fers, fert, fertis), before the -te of an order and the -re of the
     infinitive (ferte, ferre), before -ris and -tur (ferris, fertur), and an order to one person is the stem alone (fer).
     Every other form has agō's letters (ferimus, ferunt, ferēbam, ferēs, feram). lost: is the cell one of those eight?
     The present passive infinitive has -rī for -re (ferrī, infBuild), and the imperfect subjunctive stands on ferre */
  var LOST = ["pres.2s", "pres.3s", "pres.2p", "imp.sg", "imp.pl", "inf.pres", "prespass.2s", "prespass.3s"];
  function noVowel(v) { return special(v, "no-vowel"); }
  function lost(v, cell) { return noVowel(v) && has(LOST, cell); }
  /* (2.35) volō, nōlō and mālō, the table's mark own-present: their present is typed, as sum's. volō has an u where agō
     has an i (volumus) and three odd forms with no vol- (vīs, vult, vultis); nōlō is nōn and volō, in two words before
     the three odd forms (nōn vīs), run together before the others (nōlumus); mālō is magis and volō, always one word
     (māvīs, mālumus). The infinitive is the second part (velle), the present subjunctive has vel- (nōl-, māl-) and the i
     of sim (buildSubj); every other form is agō's (volēbam, volam, volēs) or stands on the third part. nōlō alone has
     orders (nōlī, nōlīte), which the table keeps from the drill (imp:no). oddPres: is the cell one of the three odd
     forms? */
  var OWN_PRES = {
    "volō": ["volō", "vīs", "vult", "volumus", "vultis", "volunt"],
    "nōlō": ["nōlō", "nōn vīs", "nōn vult", "nōlumus", "nōn vultis", "nōlunt"],
    "mālō": ["mālō", "māvīs", "māvult", "mālumus", "māvultis", "mālunt"]
  };
  function isVelle(v) { return special(v, "own-present") && own(OWN_PRES, v.headword); }
  function oddPres(v, cell) { return isVelle(v) && has(["pres.2s", "pres.3s", "pres.2p"], cell); }
  /* (2.39) fīō, "become", the table's mark become: it goes like audiō (its infinitive less -erī is fī-), but its ī stays
     long before another vowel (fīō, fīunt, fīēbam, fīam, fīet), where audiō's is short; short is only fit. The
     infinitive is the second part (fierī), the imperfect subjunctive stands on fiere- (fierem), both with a short i; the
     orders are not asked (imp:no). It has no perfect of its own: factus sum is the perfect passive of faciō, and the
     table's voice is “semi-deponent”, so its perfect system is asked by the deponents' kinds, from chapter 36 */
  function isBecome(v) { return special(v, "become"); }
  /* (2.40) eō, "go", and its compounds, the table's mark go: the stem is one long vowel, ī- (the infinitive less -re), and
     it goes like moneō: īs, ībam, ībō, ībit, an order ī, īte; the ī is short in it alone. Before a, o and u the stem is e-:
     eō, eunt, eam (goAway: the letters in front, ab-, ex-, in-, ob-, red-). The third part is iī, its stem i-; before the
     endings that begin with -is- (-istī, -istis, and -isse of the infinitive, on which the pluperfect subjunctive stands)
     the two i's run together into one long one: īstī, īstis, īsse, īssem. The long third part īvī and rediit's short
     redīt are not asked and stand on no card */
  function isGo(v) { return special(v, "go"); }
  function goAway(v) { return v.parts[1].slice(0, -3); }
  function goRun(ps, tail) { return ps.slice(0, -1) + "ī" + tail.slice(1); }
  /* (2.35) a verb whose present is asked in a chart long after chapter 8, since it is not its family's: ferō and the four
     made from it, volō, nōlō and mālō; (2.39) and fīō; (2.40) and eō and the five made from it */
  function ownChart(v) { return noVowel(v) || isVelle(v) || isBecome(v) || isGo(v); }
  /* the parts of a form: { f, stem, sign, end, drop?, short?, keep?, over? }
     drop: the stem's vowel drops out before -ō (laudō); keep: the 2nd conjugation keeps its e, short (moneō);
     short: a long vowel is short before -m, -t, -nt (laudat, laudābam); over: the cell is one of the verb's own
     forms (dō: dās, dā). */
  function build(v, cell) {
    /* (2.21) a passive cell */
    if (has(PASS_CELLS, cell)) { return buildPass(v, cell); }
    /* (2.31.1) a cell of the present subjunctive */
    if (has(SUBJ_CELLS, cell)) { return buildSubj(v, cell); }
    /* (2.32) a cell of the imperfect subjunctive */
    if (has(ISUBJ_CELLS, cell)) { return buildISubj(v, cell); }
    /* (2.33) a cell of the perfect or the pluperfect subjunctive */
    if (has(PFSUBJ_CELLS, cell)) { return buildPfSubj(v, cell); }
    var t = tenseOf(cell), p = personOf(cell), i = P.indexOf(p), d = null;
    /* (2.15) the perfect system, as the book builds it: the third part without -ī (laudāv-, ēg-, fu-, potu-) and the
       endings, for every verb alike. sign: the letters that show the tense (-era- or -erā- the pluperfect, -eri- or -er-
       before -ō the future perfect; none in the perfect); end: what follows them (the perfect's whole ending, -it,
       -ērunt); whole3: the whole ending on the stem (-erat) */
    if (has(PERF_T, t)) {
      var ps12 = perfStem(v);
      if (ps12 === null || i < 0) { return null; }
      var pe12 = PERF_END[t][i], sg12 = t === "perf" ? "" : t === "plup" ? pe12.slice(0, 3) : (i === 0 ? "er" : "eri");
      if (isGo(v) && pe12.slice(0, 2) === "is") { return { f: goRun(ps12, pe12), stem: ps12, sign: sg12, end: pe12.slice(sg12.length), whole3: pe12, perf: true, run: true }; }   /* (2.40) īstī, īstis */
      return { f: ps12 + pe12, stem: ps12, sign: sg12, end: pe12.slice(sg12.length), whole3: pe12, perf: true };
    }
    if (isSum(v)) {
      if (own(SUM, t) && i >= 0) { return { f: SUM[t][i], stem: "", sign: "", end: SUM_END[t][i], whole: true }; }
      if (cell === "inf.pres") { return { f: "esse", stem: "", sign: "", end: "", whole: true }; }
      return null;
    }
    /* possum: pot- plus the form of sum in the same cell; pos- before an s (pos-sum, pos-sumus, pos-sunt).
       pre: pot- or pos-; of: the form of sum it is built on */
    if (isPossum(v)) {
      if (own(SUM, t) && i >= 0) { var of = SUM[t][i], pre = of.charAt(0) === "s" ? "pos" : "pot"; return { f: pre + of, stem: "", sign: "", end: SUM_END[t][i], whole: true, pre: pre, of: of }; }
      if (cell === "inf.pres") { return { f: "posse", stem: "", sign: "", end: "", whole: true }; }
      return null;
    }
    var st = v.conj === "1" || v.conj === "2" ? presStem(v) : null;
    if (st !== null) {
      var longStem = own(LONG, st.slice(-1));
      if (t === "pres" && i >= 0) {
        var e = PERS_END.pres[i];
        if (i === 0) {
          d = v.conj === "1" ? { f: st.slice(0, -1) + "ō", stem: st, sign: "", end: "ō", drop: true } : { f: shortLast(st) + "ō", stem: st, sign: "", end: "ō", keep: true };
        } else if (e === "t" || e === "nt") {
          d = { f: shortLast(st) + e, stem: st, sign: "", end: e, short: longStem };
        } else {
          d = { f: st + e, stem: st, sign: "", end: e };
        }
        /* (2.40) eō and eunt: e- before o and u */
        if (isGo(v) && (i === 0 || i === 5)) { d = { f: goAway(v) + (i === 0 ? "eō" : "eunt"), stem: st, sign: "", end: e, go: true }; }
      } else if (t === "impf" && i >= 0) {
        var ei = PERS_END.impf[i], sh = ei === "m" || ei === "t" || ei === "nt";
        d = { f: st + (sh ? "ba" : "bā") + ei, stem: st, sign: "bā", end: ei, short: sh };
      } else if (t === "fut" && i >= 0) {
        var ef = PERS_END.fut[i];
        d = { f: st + (i === 0 ? "b" : i === 5 ? "bu" : "bi") + ef, stem: st, sign: "bi", end: ef, drop: i === 0, toU: i === 5 };
      } else if (cell === "imp.sg") {
        d = { f: st, stem: st, sign: "", end: "" };
      } else if (cell === "imp.pl") {
        d = { f: st + "te", stem: st, sign: "", end: "te" };
      } else if (cell === "inf.pres") {
        d = { f: st + "re", stem: st, sign: "", end: "re" };
      }
    } else if (v.conj === "3" || v.conj === "3-io" || v.conj === "4") {
      /* the present system of the 3rd, 3rd -iō and 4th conjugations (not asked before chapters 8 and 10) */
      var r = root3(v);
      if (r === null) { return null; }
      var io = v.conj !== "3", i4 = v.conj === "4" ? "ī" : "i";
      var T3 = {
        pres: v.conj === "3" ? ["ō", "is", "it", "imus", "itis", "unt"] : ["iō", i4 + "s", "it", i4 + "mus", i4 + "tis", "iunt"],
        impf: (io ? ["iēbam", "iēbās", "iēbat", "iēbāmus", "iēbātis", "iēbant"] : ["ēbam", "ēbās", "ēbat", "ēbāmus", "ēbātis", "ēbant"]),
        fut: (io ? ["iam", "iēs", "iet", "iēmus", "iētis", "ient"] : ["am", "ēs", "et", "ēmus", "ētis", "ent"])
      };
      if (noVowel(v)) { T3.pres = ["ō", "s", "t", "imus", "tis", "unt"]; }   /* (2.34) */
      /* (2.39) fīō: audiō's letters with a long ī, but in fit; the infinitive is typed, and it has no orders here */
      if (isBecome(v)) {
        if (i < 0) { return cell === "inf.pres" ? { f: v.parts[1], stem: "", sign: "", end: "", whole: true, own: true } : null; }
        T3 = { pres: ["īō", "īs", "it", "īmus", "ītis", "īunt"], impf: ["īēbam", "īēbās", "īēbat", "īēbāmus", "īēbātis", "īēbant"], fut: ["īam", "īēs", "īet", "īēmus", "īētis", "īent"] };
      }
      /* (2.35) volō, nōlō and mālō: the infinitive (and nōlō's orders) typed; the present typed, own: true */
      if (isVelle(v) && i < 0) {
        if (cell === "inf.pres") { return { f: v.parts[1], stem: "", sign: "", end: "", whole: true, own: true }; }
        return v.headword === "nōlō" ? { f: cell === "imp.sg" ? "nōlī" : "nōlīte", stem: "", sign: "", end: cell === "imp.pl" ? "te" : "", whole: true, own: true } : null;
      }
      if (own(T3, t) && i >= 0) { d = { f: r + T3[t][i], stem: r, sign: "", end: T3[t][i] }; }
      if (isVelle(v) && t === "pres" && i >= 0) { d.f = OWN_PRES[v.headword][i]; d.own = true; }
      else if (cell === "imp.sg") { d = { f: r + (v.conj === "4" ? "ī" : noVowel(v) ? "" : "e"), stem: r, sign: "", end: "" }; }
      else if (cell === "imp.pl") { d = { f: r + (noVowel(v) ? "" : i4) + "te", stem: r, sign: "", end: "te" }; }
      else if (cell === "inf.pres") { d = { f: r + (v.conj === "4" ? "īre" : noVowel(v) ? "re" : "ere"), stem: r, sign: "", end: "re" }; }
      /* (2.9) the 3rd conjugation's parts, for the texts (the forms stay as above): vow, the vowel before the personal
         ending (present i, u before -nt; future a in the 1st singular, else ē, short before -t and -nt), sign -ēbā- in
         the imperfect (its ā short before -m, -t, -nt), end, the personal ending (-t, not -it: the person clue names it) */
      if (d && v.conj === "3" && i >= 0) {
        var pe = (t === "impf" || (t === "fut" && i === 0)) ? PERS_END.impf[i] : PERS_END[t][i];
        d.end = pe;
        d.vow = t === "pres" ? (i === 0 || lost(v, cell) || oddPres(v, cell) ? "" : i === 5 || isVelle(v) ? "u" : "i") : t === "fut" ? (i === 0 ? "a" : (pe === "t" || pe === "nt") ? "e" : "ē") : "";
        if (t === "impf") { d.sign = "ēbā"; d.short = pe === "m" || pe === "t" || pe === "nt"; }
      }
      /* (2.13) the parts of a form of the 4th conjugation and of an -iō verb, for the texts (the forms stay as above).
         The 4th: stem, the infinitive less -re (audī-); its ī is short before another vowel and before -t (shortI); vow,
         a vowel between the stem and the ending (u before -nt in the present; the future's a, ē, or e before -t and
         -nt). The -iō verbs: stem, the root (cap-); vow, the letters between the root and the ending (i, iu before
         -nt; in the future ia, iē, ie; i before the imperfect's -ēbā-). Both: sign -ēbā- in the imperfect (shortA: its
         ā is short before -m, -t, -nt); end, the personal ending */
      if (d && newKind(v) && i >= 0) {
        var pe4 = t === "pres" ? PERS_END.pres[i] : PERS_END.impf[i], fv = t === "fut" ? (i === 0 ? "a" : (pe4 === "t" || pe4 === "nt") ? "e" : "ē") : "";
        d.end = pe4;
        if (v.conj === "4") {
          d.stem = r + "ī";
          d.vow = t === "pres" ? (i === 5 ? "u" : "") : fv;
          d.shortI = isBecome(v) ? t === "pres" && i === 2 : t !== "pres" || i === 0 || i === 2 || i === 5;   /* (2.39) */
        } else {
          d.vow = t === "pres" ? (i === 5 ? "iu" : "i") : "i" + fv;
        }
        if (t === "impf") { d.sign = "ēbā"; d.shortA = pe4 === "m" || pe4 === "t" || pe4 === "nt"; }
      }
      if (d && v.conj === "4" && i < 0) { d.stem = r + "ī"; d.end = cell === "imp.pl" ? "te" : cell === "inf.pres" ? "re" : ""; }
      if (d && cell === "imp.sg") {
        (v.special || []).forEach(function (s) { if (/^imp-sg:/.test(s)) { d.f = s.slice(7); d.over = true; } });
      }
    }
    if (d && lost(v, cell)) { d.lost = true; }   /* (2.34) for the texts: no vowel before this ending */
    if (d && v.forms && own(v.forms, cell)) { d.f = v.forms[cell]; d.over = true; }
    return d;
  }
  /* (2.21) the passive of the present system, built on the present stem as Row the Endings' laudō and moneō charts
     build it: the endings -or (-r after a tense sign), -ris, -tur, -mur, -minī, -ntur; the stem's long vowel stays long
     before -ris, -tur, -mur, -minī and is short before -ntur (laudantur, monentur); the first singular's -or takes the
     place of the first conjugation's ā (laudor) and keeps the second's e, short (moneor); the imperfect's sign -bā-, its
     a short in -bar and -bantur; the future's sign -bi-, which is -bo- in -bor, -be- in -beris and -bu- in -buntur. No
     other second singular (no -re). The parts, for the texts: stem; sign "bā" or "bi" (the tense sign by its name);
     as, the sign as the form writes it (ba, bā; bo, be, bi, bu); end, the passive ending; drop, keep and short as
     build()'s; pass: true. null for a verb that takes no passive here (never a made-up form: no dō, no videō) */
  var PASS_END = ["r", "ris", "tur", "mur", "minī", "ntur"];
  function buildPass(v, cell) {
    var pt = tenseOf(cell), i = P.indexOf(personOf(cell));
    if (!has(PASS_T, pt) || i < 0 || !takesPassive(v)) { return null; }
    if (v.conj !== "1" && v.conj !== "2") { return buildPass3(v, i, PASS_OF[pt]); }
    var st = presStem(v), e = PASS_END[i], t = PASS_OF[pt];
    if (t === "pres") {
      if (i === 0) {
        return v.conj === "1" ? { f: st.slice(0, -1) + "or", stem: st, sign: "", as: "", end: "or", drop: true, pass: true } : { f: shortLast(st) + "or", stem: st, sign: "", as: "", end: "or", keep: true, pass: true };
      }
      if (i === 5) { return { f: shortLast(st) + e, stem: st, sign: "", as: "", end: e, short: true, pass: true }; }
      return { f: st + e, stem: st, sign: "", as: "", end: e, pass: true };
    }
    if (t === "impf") {
      var sh = i === 0 || i === 5;
      return { f: st + (sh ? "ba" : "bā") + e, stem: st, sign: "bā", as: sh ? "ba" : "bā", end: e, short: sh, pass: true };
    }
    var sg = i === 0 ? "bo" : i === 1 ? "be" : i === 5 ? "bu" : "bi";
    return { f: st + sg + e, stem: st, sign: "bi", as: sg, end: e, pass: true };
  }
  /* (2.24) the passive of the third, the fourth and the -iō conjugations, built as Row the Endings' charts of agō, audiō
     and capiō build it: the passive endings on the active's own letters. The present: the third's vowel is e before -ris
     (ageris; the active's agis has an i), i before -tur, -mur and -minī (agitur), u before -ntur (aguntur), and nothing
     stands before -or (agor); the -iō verbs' the same after an i where the active keeps it (capior, caperis, capitur,
     capiuntur); the fourth keeps the ī of its stem, long before -ris, -tur, -mur and -minī (audīris, audītur) and short
     before another vowel (audior, audiuntur). The imperfect: the sign -ēbā-, its a short before -r and -ntur (agēbar,
     agēbantur; audiēbar, capiēbar). The future has no -bi-: a before the -r of the first singular (agar, audiar,
     capiar), then ē (agēris, agētur), short before -ntur (agentur). In the third only the long mark tells ageris (the
     present) from agēris (the future). The parts, for the texts, in the words of the active's: stem (ag-, cap-, audī-);
     vow, the letters between the stem and the ending, the tense sign apart ("e", "i", "u", "iu"; the future's "a", "ē",
     "e", after the -iō verbs' i "ia", "iē", "ie"; "i" before the -iō verbs' -ēbā-); sign "ēbā" and as ("ēba", "ēbā");
     shortI, the fourth's ī before another vowel; pass and fam (3, 4 or 3-io): true of these three families only */
  function buildPass3(v, i, t) {
    var r = root3(v), e = PASS_END[i], four = v.conj === "4", io = v.conj === "3-io";
    var d = { f: "", stem: four ? r + "ī" : r, sign: "", as: "", vow: "", end: e, pass: true, fam: v.conj };
    if (t === "pres") {
      d.end = i === 0 ? "or" : e;
      if (four) { d.vow = i === 5 ? "u" : ""; d.shortI = i === 0 || i === 5; }
      else { d.vow = i === 0 ? (io ? "i" : "") : i === 1 ? "e" : i === 5 ? (io ? "iu" : "u") : "i"; }
      if (lost(v, "prespass." + P[i])) { d.vow = ""; d.lost = true; }   /* (2.34) ferris, fertur */
    } else if (t === "impf") {
      d.short = i === 0 || i === 5;
      d.sign = "ēbā";
      d.as = d.short ? "ēba" : "ēbā";
      d.vow = io ? "i" : "";
      d.shortI = four;
    } else {
      d.vow = (io ? "i" : "") + (i === 0 ? "a" : i === 5 ? "e" : "ē");
      d.shortI = four;
    }
    d.f = (four ? r + (d.shortI ? "i" : "ī") : r) + d.vow + d.as + d.end;
    return d;
  }
  /* (2.31.1) the present subjunctive, built as the book builds it, by the vowels of "we fear a liar": the first
     conjugation has e in place of its stem's ā (laudem, laudēs, laudet), the second a after its stem's e (moneam),
     the third a (agam), the fourth and the -iō verbs ia (audiam, capiam); then the personal endings, -m in the first
     person singular, and in the passive -r, -ris, -tur, -mur, -minī, -ntur. The vowel is long but before -m, -t, -nt,
     -r and -ntur. The parts, for the texts: stem (laudā-, monē-, ag-, audī-, cap-); vow, the letters of the mnemonic
     ("e", "ea", "a", "ia"); as, those letters as the form writes them ("ē", "eā", "ā", "iā" where the vowel is long);
     end, the personal ending; short, the mood's vowel is short in this form; subj: true; pass: true of the passive.
     null for a verb with no subjunctive here and for the passive of a verb that takes no passive (never a made-up
     form) */
  var SUBJ_END = ["m", "s", "t", "mus", "tis", "nt"];
  /* (2.32) sum's present subjunctive, with the vowel i (long but before -m, -t and -nt); possum's is pos- and sum's
     (possim, possīs, possit). From chapter 29, in the active cells: stem "s" or "poss", vow "i", as "i" or "ī" */
  var SUM_SUBJ = ["sim", "sīs", "sit", "sīmus", "sītis", "sint"];
  function buildSubj(v, cell) {
    var t = tenseOf(cell), i = P.indexOf(personOf(cell)), pass = t === "subjpass";
    if (irr(v)) {
      if (t !== "subj" || i < 0 || !drilled(v)) { return null; }
      var sh0 = i === 0 || i === 2 || i === 5, pos = isPossum(v) ? "pos" : "";
      return { f: pos + SUM_SUBJ[i], stem: pos + "s", sign: "", vow: "i", as: sh0 ? "i" : "ī", end: SUBJ_END[i], short: sh0, subj: true, irr: true };
    }
    if (!has(SUBJ_T, t) || i < 0 || !takesSubj(v) || (pass && !takesPassive(v))) { return null; }
    /* (2.35) velim, nōlim, mālim: the i of sim on vel-, nōl-, māl- */
    if (isVelle(v)) {
      var shV = i === 0 || i === 2 || i === 5, stV = v.headword === "volō" ? "vel" : root3(v);
      return { f: stV + (shV ? "i" : "ī") + SUBJ_END[i], stem: stV, sign: "", vow: "i", as: shV ? "i" : "ī", end: SUBJ_END[i], short: shV, subj: true, velle: true };
    }
    var one = v.conj === "1", two = v.conj === "2", st = one || two ? presStem(v) : null, r = st === null ? root3(v) : null;
    /* the letters before the mood's vowel: laud-, mone-, ag-, audi-, capi-; (2.39) and fī-, its ī long */
    var iS = isBecome(v) ? "ī" : "i";
    var base = one ? st.slice(0, -1) : isGo(v) ? goAway(v) + "e" : two ? shortLast(st) : v.conj === "3" ? r : r + iS;   /* (2.40) e-am */
    var e = pass ? PASS_END[i] : SUBJ_END[i], sh = pass ? (i === 0 || i === 5) : (i === 0 || i === 2 || i === 5);
    var mv = one ? (sh ? "e" : "ē") : (sh ? "a" : "ā");
    var d = { f: base + mv + e, stem: one || two ? st : v.conj === "4" ? r + "ī" : r, sign: "", vow: one ? "e" : two ? "ea" : v.conj === "3" ? "a" : "ia", as: one || v.conj === "3" ? mv : two ? "e" + mv : iS + mv, end: e, short: sh, subj: true };
    if (pass) { d.pass = true; }
    if (v.forms && own(v.forms, cell)) { d.f = v.forms[cell]; d.over = true; }
    return d;
  }
  /* (2.32) the imperfect subjunctive, built as the book builds it: the present active infinitive and the personal
     endings (laudāre: laudārem, laudārēs, laudāret), in the passive -r, -ris, -tur, -mur, -minī, -ntur (laudārer,
     laudārēris). The infinitive's last e is long but before -m, -t, -nt, -r and -ntur. The same for every verb, sum
     and possum too (essem, possem). The parts, for the texts: inf, the infinitive; stem, the infinitive without its
     last e; as, that e as the form writes it ("e", "ē"); end, the personal ending; short; subj and isubj: true; pass:
     true of the passive. null for a verb with no subjunctive here and for the passive of a verb that takes none
     (never a made-up form) */
  function buildISubj(v, cell) {
    var t = tenseOf(cell), i = P.indexOf(personOf(cell)), pass = t === "isubjpass", inf = isBecome(v) ? "fiere" : (v.parts && v.parts[1]) || "";   /* (2.39) fierem stands on fiere- */
    if (!has(ISUBJ_T, t) || i < 0 || !ends(inf, "e")) { return null; }
    if (irr(v) ? (pass || !drilled(v)) : (!takesSubj(v) || (pass && !takesPassive(v)))) { return null; }
    var e = pass ? PASS_END[i] : SUBJ_END[i], sh = pass ? (i === 0 || i === 5) : (i === 0 || i === 2 || i === 5), st = inf.slice(0, -1);
    var d = { f: st + (sh ? "e" : "ē") + e, inf: inf, stem: st, sign: "", vow: "e", as: sh ? "e" : "ē", end: e, short: sh, subj: true, isubj: true };
    if (pass) { d.pass = true; }
    if (irr(v)) { d.irr = true; }
    if (isBecome(v)) { d.fio = true; }   /* (2.39) for the texts: no infinitive inside, but fiere- */
    if (v.forms && own(v.forms, cell)) { d.f = v.forms[cell]; d.over = true; }
    return d;
  }
  /* (2.33) the perfect and the pluperfect subjunctive active, built as the book builds them. The perfect: the third
     part without its -ī and -erim, -erīs, -erit, -erīmus, -erītis, -erint (the i long as the book writes it, before
     -s, -mus and -tis). The pluperfect: the perfect active infinitive and the personal endings (laudāvisse:
     laudāvissem, laudāvissēs, laudāvisset), its last e long but before -m, -t and -nt. The same for every verb with
     a third part in -ī, sum and possum too (fuerim, fuissem). The parts, for the texts: stem, the perfect stem;
     third, the third part; tail, the letters after the stem (erim, issem); inf (the pluperfect's), the perfect
     infinitive; as, the vowel before the ending as the form writes it; end, the personal ending; short; subj: true;
     pfsubj or plsubj: true. null for a verb with no subjunctive here or no third part in -ī (never a made-up form) */
  var PFSUBJ_TAIL = ["erim", "erīs", "erit", "erīmus", "erītis", "erint"];
  function buildPfSubj(v, cell) {
    var t = tenseOf(cell), i = P.indexOf(personOf(cell)), ps = perfStem(v);
    if (!has(PFSUBJ_T, t) || i < 0 || ps === null) { return null; }
    if (irr(v) ? !drilled(v) : !takesSubj(v)) { return null; }
    var e = SUBJ_END[i], sh = i === 0 || i === 2 || i === 5, d;
    if (t === "pfsubj") {
      d = { f: ps + PFSUBJ_TAIL[i], stem: ps, third: v.parts[2], tail: PFSUBJ_TAIL[i], sign: "", vow: "i", as: sh ? "i" : "ī", end: e, short: sh, subj: true, pfsubj: true };
    } else {
      d = { f: ps + "iss" + (sh ? "e" : "ē") + e, stem: ps, third: v.parts[2], inf: ps + "isse", tail: "iss" + (sh ? "e" : "ē") + e, sign: "", vow: "e", as: sh ? "e" : "ē", end: e, short: sh, subj: true, plsubj: true };
      if (isGo(v)) { d.f = goRun(ps, d.tail); d.inf = goRun(ps, "isse"); d.run = true; }   /* (2.40) īssem on īsse */
    }
    if (irr(v)) { d.irr = true; }
    if (v.forms && own(v.forms, cell)) { d.f = v.forms[cell]; d.over = true; }
    return d;
  }
  function form(verb, cell) {
    var v = verbOf(verb);
    /* (2.21) a passive cell: only of a verb that takes the passive here */
    if (has(PASS_CELLS, cell)) { return v ? buildPass(v, cell) : null; }
    /* (2.31.1) a cell of the present subjunctive: only of a verb that has it here */
    if (has(SUBJ_CELLS, cell)) { return v ? buildSubj(v, cell) : null; }
    /* (2.32) a cell of the imperfect subjunctive: only of a verb that has it here */
    if (has(ISUBJ_CELLS, cell)) { return v ? buildISubj(v, cell) : null; }
    /* (2.33) a cell of the perfect or the pluperfect subjunctive: only of a verb that has it here */
    if (has(PFSUBJ_CELLS, cell)) { return v ? buildPfSubj(v, cell) : null; }
    /* (2.28.1) one of the four infinitives of chapter 25: the perfect active of any verb with a perfect in -ī (sum's
       fuisse, veniō's vēnisse); the other three of a verb whose four the drill makes by rule (infMade) */
    if (has(INF_CELLS, cell)) { return v && (cell === "inf.perf" ? perfStem(v) !== null : infMade(v)) ? infBuild(v, cell) : null; }
    /* (2.41) one of the two supines of chapter 38 */
    if (has(SUP_CELLS, cell)) { return v && supMade(v) ? supBuild(v, cell) : null; }
    /* (2.42) a case of the gerund of chapter 39 */
    if (has(GER_CELLS, cell)) { return v && gerStem(v) !== null ? gerBuild(v, cell) : null; }
    return v && has(ALL_CELLS, cell) && presentActive(v) ? build(v, cell) : null;
  }
  function f(v, cell) { var d = build(v, cell); return d ? d.f : null; }

  /* ------------------------------------------------------------ English */
  function versions(verb, cell) {
    var v = verbOf(verb);
    if (!v) { return []; }
    var e = v.en, t = tenseOf(cell), p = personOf(cell);
    if (cell === "inf.pres") { return ["to " + e.v]; }
    /* (2.28.1) one of the four infinitives of chapter 25, of a verb that has them by rule */
    if (has(INF_CELLS, cell)) { return infMade(v) ? [infEnglish(v, cell)] : []; }
    /* (2.41) a supine says what the infinitive says: "to praise" */
    if (has(SUP_CELLS, cell)) { return supMade(v) ? ["to " + e.v] : []; }
    /* (2.42) a gerund is the noun in -ing with "of", "for" or "by": "of praising" */
    if (has(GER_CELLS, cell)) { return gerStem(v) !== null ? [GER_SAYS[cell] + e.ing] : []; }
    if (cell === "imp.sg" || cell === "imp.pl") { return [e.v + "!"]; }
    /* (2.21) the passive, from the past participle (en.pp): the present "I am praised" and "I am being praised" (two
       versions of one form, never one against the other); the imperfect "I was being praised" and "I used to be
       praised" (never a plain "was praised", the English of chapter 19's perfect passive); the future "I will be
       praised" (never "shall"). The mark no-ing is about the active only ("I was loving" reads oddly): the passive's
       "-ing" is "being", which reads plainly, so amō, timeō and dēsīderō have both versions here too */
    if (has(PASS_T, t)) {
      if (!has(P, p) || !e.pp || !takesPassive(v)) { return []; }
      var pw = WHO[p], pbe = p === "1s" ? "am" : p === "3s" ? "is" : "are", pt = PASS_OF[t];
      if (pt === "pres") { return [pw + " " + pbe + " " + e.pp, pw + " " + pbe + " being " + e.pp]; }
      if (pt === "impf") { return [pw + " " + (p === "1s" || p === "3s" ? "was" : "were") + " being " + e.pp, pw + " used to be " + e.pp]; }
      return [pw + " will be " + e.pp];
    }
    if (!has(TENSES, t) || !has(P, p)) { return []; }
    var w = WHO[p], sg3 = p === "3s", one = p === "1s" || p === "3s";
    /* (2.15) the perfect "he / she / it praised" and "he / she / it has praised" (perf:has: the one version "has been",
       as the plain past fits the imperfect too), the pluperfect "had praised", the future perfect "will have praised" */
    if (has(PERF_T, t)) {
      if (!e.pp) { return []; }
      if (t === "plup") { return [w + " had " + e.pp]; }
      if (t === "futp") { return [w + " will have " + e.pp]; }
      var hv = w + " " + (sg3 ? "has " : "have ") + e.pp;
      if (perfHas(v)) { return [hv]; }
      var pst = String(e.past).split(" / ");
      return [w + " " + (pst.length > 1 && !one ? pst[1] : pst[0]), hv];
    }
    /* (2.7) possum: one version in each tense, both of its English verbs: “I can / am able”, “I could / was able” */
    if (isPossum(v)) {
      if (t === "pres") { return [w + " can / " + (p === "1s" ? "am" : sg3 ? "is" : "are") + " able"]; }
      if (t === "impf") { return [w + " could / " + (one ? "was" : "were") + " able"]; }
      return [w + " will be able"];
    }
    if (beVerb(v)) {
      var rest = e.v.slice(2).replace(/^ /, ""), tail = rest ? " " + rest : "";
      if (t === "pres") { return [w + " " + (p === "1s" ? "am" : sg3 ? "is" : "are") + tail]; }
      if (t === "impf") { return [w + (noIng(v) ? " used to " + e.v : " " + (one ? "was" : "were") + tail)]; }
      return [w + " will be" + tail];
    }
    if (t === "pres") { return [w + " " + (sg3 ? e.s : e.v), w + " " + (p === "1s" ? "am" : sg3 ? "is" : "are") + " " + e.ing, w + " " + (sg3 ? "does" : "do") + " " + e.v]; }
    if (t === "impf") { return noIng(v) ? [w + " used to " + e.v] : [w + " " + (one ? "was" : "were") + " " + e.ing, w + " used to " + e.v]; }
    return [w + " will " + e.v];
  }
  /* every version in one line, the pronoun once: "I praise, am praising, do praise" */
  function english(verb, cell) {
    var list = versions(verb, cell), p = personOf(cell);
    if (!list.length) { return ""; }
    if (!finite(cell) && !has(PASS_CELLS, cell)) { return list[0]; }
    var w = WHO[p] + " ";
    return list[0] + list.slice(1).map(function (s) { return ", " + s.slice(w.length); }).join("");
  }
  /* the short version of the English for a card or a prompt: one version only */
  function en1(v, cell) { return versions(v, cell)[0] || ""; }

  /* ------------------------------------------------------------ names */
  function oneTense(C) { return C < 5; }
  /* the name of a cell in a sentence: "the 3rd person plural of the imperfect" */
  function cellName(cell) {
    if (cell === "imp.sg") { return "imperative singular"; }
    if (cell === "imp.pl") { return "imperative plural"; }
    if (cell === "inf.pres") { return "infinitive"; }
    return PERSON[personOf(cell)] + " of the " + TENSE[tenseOf(cell)];
  }
  /* the label of an English card: the tense only where the file knows more than one */
  function label(cell, chapter) {
    if (cell === "imp.sg") { return "Imperative singular"; }
    if (cell === "imp.pl") { return "Imperative plural"; }
    if (cell === "inf.pres") { return "Infinitive"; }
    if (!finite(cell)) { return ""; }
    var C = +chapter;
    /* (2.15) a cell of the perfect system has a name only from chapter 12 (before it, as before 2.15, none) */
    if (has(PERF_T, tenseOf(cell)) && !(C >= PERF_FROM)) { return ""; }
    return PERSON[personOf(cell)] + (C && oneTense(C) ? "" : ", " + TENSE[tenseOf(cell)]);
  }
  function shortLabel(cell, chapter) {
    if (cell === "imp.sg") { return "Imp. sg."; }
    if (cell === "imp.pl") { return "Imp. pl."; }
    if (cell === "inf.pres") { return "Inf."; }
    var C = +chapter;
    return PSHORT[personOf(cell)] + (C && oneTense(C) ? "" : " " + TENSE[tenseOf(cell)]);
  }
  /* the verb as the prompt names it: the first two parts, or the headword alone where the second part (the
     infinitive) or the first (the 1st person singular) is the very form asked */
  function named(v, hide) {
    return la(hide ? v.headword : v.parts[0] + ", " + v.parts[1]);
  }

  /* ------------------------------------------------------------ texts from the forms */
  function vowelOf(st) { return st.slice(-1); }
  /* how a form is built, from its own parts: "the stem laudā- plus the ending -nt; the ā is short before -nt" */
  function howBuilt(v, cell) {
    var d = build(v, cell), st = d.stem, t = tenseOf(cell);
    if (d.whole) { return ""; }
    if (v.conj === "3") { return howBuilt3(v, cell, d); }
    if (newKind(v)) { return howBuiltNew(v, cell, d); }
    if (v.conj !== "1" && v.conj !== "2") { return ""; }
    var s = "", V = vowelOf(st), note = "";
    if (t === "pres") {
      s = "the stem " + la(st + "-") + " plus the ending " + end(d.end);
      if (d.drop) { note = "the " + la(V) + " of the stem drops out before " + end("ō"); }
      if (d.keep) { note = "the stem keeps its " + la(LONG[V] || V) + ", short, before " + end("ō"); }
      if (d.short) { note = "the " + la(V) + " is short before " + end(d.end); }
      /* (2.40) eō, eunt */
      if (d.go) { s = "the stem " + la(st + "-") + ", which is " + la(goAway(v) + "e-") + " before " + la(d.end === "ō" ? "o" : "u") + ", " + (d.end === "ō" ? "and the ending " : "the vowel " + la("u") + " and the ending ") + end(d.end); }
    } else if (t === "impf") {
      s = "the stem " + la(st + "-") + ", the sign " + sign("bā") + " and the ending " + end(d.end);
      if (d.short) { note = "the " + la("ā") + " of " + sign("bā") + " is short before " + end(d.end); }
    } else if (t === "fut") {
      s = "the stem " + la(st + "-") + ", the sign " + sign("bi") + " and the ending " + end(d.end);
      if (d.drop) { note = "before " + end("ō") + " the " + la("i") + " of " + sign("bi") + " drops out"; }
      if (d.toU) { note = "before " + end("nt") + " the " + la("i") + " of " + sign("bi") + " becomes " + la("u"); }
    } else if (cell === "imp.sg") {
      s = d.over ? "" : "the stem " + la(st + "-") + " alone, with no ending";
    } else if (cell === "imp.pl") {
      s = "the stem " + la(st + "-") + " plus " + end("te");
    } else if (cell === "inf.pres") {
      s = "the stem " + la(st + "-") + " plus " + end("re");
    }
    if (d.over) { s = ""; note = ""; }
    return s + (note ? "; " + note : "");
  }
  /* (2.9) how a 3rd-conjugation form is built, in the book's words: "the stem ag-, the vowel ē and the ending -s" (no
     tense sign: the vowel tells the present from the future; the imperfect has -ēbā-) */
  function howBuilt3(v, cell, d) {
    var st = la(d.stem + "-"), t = tenseOf(cell);
    if (d.own) { return velleBuilt(v, cell, d); }   /* (2.35) */
    /* (2.34) ferō's family: the ending stands right on the stem (fer-s, fer-tis, fer-re) */
    if (d.lost && cell !== "imp.sg") { return "the stem " + st + " plus the ending " + end(d.end) + ", with no vowel between them"; }
    if (t === "pres") {
      if (!d.vow) { return "the stem " + st + " plus " + end("ō"); }
      return "the stem " + st + ", the vowel " + la(d.vow) + " and the ending " + end(d.end) + (d.vow === "u" ? "; before " + end("nt") + " the " + la("i") + " becomes " + la("u") : "");
    }
    if (t === "impf") { return "the stem " + st + ", the sign " + sign("ēbā") + " and the ending " + end(d.end) + (d.short ? "; the " + la("ā") + " is short before " + end(d.end) : ""); }
    if (t === "fut") {
      if (d.vow === "a") { return "the stem " + st + ", the vowel " + la("a") + " and the ending " + end("m") + ": in this future the 1st person singular has an " + la("a"); }
      return "the stem " + st + ", the vowel " + la(d.vow) + " and the ending " + end(d.end) + (d.vow === "e" ? "; the " + la("ē") + " of the future is short before " + end(d.end) : "");
    }
    if (cell === "imp.sg") { return d.over ? "" : "the stem " + st + " plus " + la("e"); }
    if (cell === "imp.pl") { return "the stem " + st + " plus " + end("ite"); }
    if (cell === "inf.pres") { return "the stem " + st + " plus " + end("ere") + ", with a short " + la("e"); }
    return "";
  }
  /* (2.35) how a present of volō, nōlō and mālō is made: volō's by its stem and the vowel u, or an odd form to learn;
     nōlō's as nōn and volō's form, mālō's as magis and volō's form ("magis, “more”, and vult, run together") */
  function velleBuilt(v, cell, d) {
    var w = la(OWN_PRES["volō"][P.indexOf(personOf(cell))]);
    if (v.headword === "nōlō") { return la("nōn") + " and " + w + (oddPres(v, cell) ? ", in two words" : ", run together"); }
    if (v.headword === "mālō") { return la("magis") + ", " + q("more") + ", and " + w + ", run together"; }
    if (oddPres(v, cell)) { return "an odd form to learn, with no " + la("vol-"); }
    return "the stem " + la("vol-") + (d.vow ? ", the vowel " + la("u") + " and the ending " + end(d.end) : " plus " + end("ō"));
  }
  /* (2.13) how a form of the 4th conjugation or of an -iō verb is built, in the book's words. The 4th: "the stem audī-
     plus the ending -t; the ī is short before -t"; "the stem audī-, the vowel u and the ending -nt" (a u comes in
     before -nt); the future the vowel a, ē or e, the imperfect the sign -ēbā-, both with the ī short before another
     vowel. An -iō verb: the root and the letters before the ending ("the stem cap-, the vowel i and the ending -s"),
     and where it goes like audiō (two vowels together: capiō, capiunt, the future, the imperfect) or like agō (capis,
     capit, capimus, capitis, cape, capite, capere), the model's form of the same cell */
  function howBuiltNew(v, cell, d) {
    var st = la(d.stem + "-"), t = tenseOf(cell), notes = [], s = "";
    if (v.conj === "4") {
      var shortI = isBecome(v) ? "here the " + la("ī") + " stays long before another vowel" : "the " + la("ī") + " is short before another vowel";   /* (2.39) */
      if (t === "pres") {
        if (d.vow) { s = "the stem " + st + ", the vowel " + la(d.vow) + " and the ending " + end(d.end); notes.push("a " + la("u") + " comes in before " + end("nt") + ", and " + shortI); }
        else {
          s = "the stem " + st + " plus the ending " + end(d.end);
          if (d.shortI || (isBecome(v) && d.end === "ō")) { notes.push(d.end === "t" ? "the " + la("ī") + " is short before " + end("t") : shortI); }
        }
      } else if (t === "impf") {
        s = "the stem " + st + ", the sign " + sign("ēbā") + " and the ending " + end(d.end);
        notes.push(shortI + (d.shortA ? ", and the " + la("ā") + " is short before " + end(d.end) : ""));
      } else if (t === "fut") {
        s = "the stem " + st + ", the vowel " + la(d.vow) + " and the ending " + end(d.end);
        notes.push(shortI + (d.vow === "e" ? ", and the " + la("ē") + " of the future is short before " + end(d.end) : ""));
        if (d.vow === "a") { notes.push("in this future the 1st person singular has an " + la("a")); }
      } else if (cell === "imp.sg") { s = d.over ? "" : "the stem " + st + " alone, with no ending"; }
      else if (cell === "imp.pl") { s = "the stem " + st + " plus " + end("te"); }
      else if (cell === "inf.pres") { s = "the stem " + st + " plus " + end("re"); }
    } else {
      /* (2.18) an -iō verb of chapter 15 or later (iaciō, ēiciō) is named beside capiō, the model of its own family,
         where two vowels meet ("like capiam"); the -iō verbs of chapter 10 keep audiō */
      var audio = byId(v.chapter >= 15 ? "ch10-capio" : "ch10-audio"), ago = byId("ch08-ago"), i = P.indexOf(personOf(cell));
      /* the model this cell goes like: audiō where two vowels come together (capiō, capiunt, the future, the
         imperfect), agō in capis, capit, capimus, capitis and in the orders and the infinitive */
      var likeAudio = finite(cell) && (t !== "pres" || i === 0 || i === 5), model = likeAudio ? audio : ago;
      var like = model && f(model, cell) ? "like " + la(f(model, cell)) : "";
      if (finite(cell)) {
        s = "the stem " + st + ", the " + (d.vow.length > 1 ? "vowels " : "vowel ") + la(d.vow) + (t === "impf" ? ", the sign " + sign("ēbā") : "") + " and the ending " + end(d.end);
        if (t === "impf" && d.shortA) { notes.push("the " + la("ā") + " is short before " + end(d.end)); }
        if (t === "fut" && /e$/.test(d.vow)) { notes.push("the " + la("ē") + " of the future is short before " + end(d.end)); }
        if (t === "pres" && i > 0 && i < 5) { like = like ? "a short " + la("i") + ", " + like : ""; }
      } else if (cell === "imp.sg") { s = d.over ? "" : "the stem " + st + " plus " + la("e"); }
      else if (cell === "imp.pl") { s = "the stem " + st + " plus " + end("ite"); }
      else if (cell === "inf.pres") { s = "the stem " + st + " plus " + end("ere") + ", with a short " + la("e"); }
      if (s && like) { notes.push(like); }
    }
    if (!s) { return ""; }
    return s + (notes.length ? "; " + notes.join("; ") : "");
  }
  /* dō: the short a, said with the forms the chapter knows */
  function doNote(v, C) {
    if (!special(v, "short-a")) { return ""; }
    var shortOnes = ["inf.pres", "pres.1p", "pres.2p"].concat(C >= 5 ? ["impf.1s", "fut.1s"] : []).map(function (c) { return la(f(v, c)); });
    var longOnes = ["pres.2s", "imp.sg"].map(function (c) { return la(f(v, c)); });
    return la(v.headword) + " has a short " + la("a") + ": " + joinWords(shortOnes, "and") + ". Only " + joinWords(longOnes, "and") + " have a long " + la("ā") + ".";
  }
  /* (2.7) sum and possum in chapter 6: the letter after er- tells the imperfect from the future, and possum's pot- turns
     into pos- before an s; said with the verb's own forms of the same person */
  function erNote(v, cell, C) {
    if (!irr(v) || !finite(cell) || C < 6) { return ""; }
    var t = tenseOf(cell), p = personOf(cell), a = f(v, "impf." + p), b = f(v, "fut." + p), out = [];
    if (t !== "pres") { out.push("In the imperfect an " + la("a") + " or " + la("ā") + " comes after " + la("er-") + " (" + la(a) + "); in the future " + la("ō") + ", " + la("i") + " or " + la("u") + " (" + la(b) + ")."); }
    /* (2.15) from chapter 12 the pluperfect and the future perfect have er- too (fuerat, fuerit): the scope */
    if (t !== "pres" && C >= PERF_FROM) { out.push("Neither has " + la(perfStem(v) + "-") + "."); }
    if (isPossum(v) && t === "pres") { out.push(build(v, cell).pre === "pos" ? "Before an " + la("s") + ", " + la("pot-") + " turns into " + la("pos-") + "." : "Before a vowel it stays " + la("pot-") + "."); }
    return out.join(" ");
  }
  function conjNote(v, cell) {
    if (cell !== "inf.pres" || irr(v)) { return ""; }
    var d = build(v, cell), V = vowelOf(d.stem);
    if (v.conj === "1" && V === "ā") { return "Its " + end("āre") + " shows the first conjugation."; }
    if (v.conj === "2" && V === "ē") { return "Its " + end("ēre") + " shows the second conjugation."; }
    if (noVowel(v)) { return "It has no " + la("e") + " before " + end("re") + ": it is irregular, but most of its forms go like " + la("agō") + "."; }   /* (2.34) */
    if (isVelle(v)) { return "It ends in " + end("lle") + ", not in " + end("re") + ": it is irregular."; }   /* (2.35) */
    if (isBecome(v)) { return "It ends in " + end("erī") + ", not in " + end("īre") + ": it is irregular."; }   /* (2.39) */
    if (v.conj === "3") { return "Its " + end("ere") + ", with a short " + la("e") + ", shows the third conjugation."; }
    /* (2.13) the two new kinds: the 4th by its -īre; an -iō verb by its -ere and its first form in -iō */
    if (v.conj === "4") { return "Its " + end("īre") + " shows the fourth conjugation."; }
    if (v.conj === "3-io") { return "Its " + end("ere") + ", with a short " + la("e") + ", shows the third conjugation. Its first form ends in " + end("iō") + ", so it has an " + la("i") + " before " + end("ō") + " and " + end("unt") + ", and in the imperfect and the future."; }
    return "";
  }
  /* (2.15) how a form of the perfect system is built: "the stem cecid-, from cecidī, the third part of cadō, and the
     ending -it" */
  function howBuiltPerf(v, cell, d) {
    return "the stem " + la(d.stem + "-") + ", from " + la(v.parts[2]) + ", the third part of " + la(v.headword) + ", and the ending " + end(d.whole3) + (d.run ? ", run together with one long " + la("ī") : "");
  }
  /* (2.15) the letters that show a tense of the perfect system: the perfect's ending (-it, -ērunt), -era- or -erā- the
     pluperfect, -eri- the future perfect (-erō in its 1st person singular) */
  function perfLetters(v, cell) {
    var d = build(v, cell), t = tenseOf(cell);
    if (t === "perf") { return end(d.whole3); }
    if (t === "plup") { return sign(d.sign); }
    return d.sign === "er" ? end("erō") : sign("eri");
  }
  /* (2.15) the why of a form of the perfect system: how it is built (the step: the third part less -ī, then the
     ending), the rule with its scope (on that stem the ending is this person in this tense), its English. bare, as in
     whyForm (2.13.3): no English where the question or the note of a change of tense has given it; "short": its
     first English version only (a chart's, a synopsis's note). perf:has: why its English is “has ___” (only where the
     note gives the English in full) */
  /* (2.15) shorter: "the stem laudāv- of laudāvī and -it" (the third part is named in the kinds third
     and entry); perf:has: no "the act is done" (“has been” is no act that is done), the English to say, and the plain
     past that fits the imperfect of the same person too ("Say “has been”: a plain “was” fits the imperfect erat too.") */
  function whyPerf(v, cell, C, bare) {
    var d = build(v, cell), t = tenseOf(cell), out = [];
    out.push(la(d.f) + " is the <b>" + cellName(cell) + "</b>: the stem " + la(d.stem + "-") + " of " + la(v.parts[2]) + " and " + end(d.whole3) + (d.run ? ", run together with one long " + la("ī") : "") + ".");   /* (2.40) run: īstī, īstis */
    out.push("On that stem " + end(d.whole3) + (t === "perf" ? " is " + q(WHO[personOf(cell)]) + " in the perfect" + (perfHas(v) ? "." : ": the act is done.") : t === "plup" ? " says “had”." : " says “will have”."));
    if (bare === "short") { out.push("It means " + qEnd(en1(v, cell))); }
    else if (!bare) { out.push("It means " + qEnd(english(v, cell))); }
    if (t === "perf" && perfHas(v) && !bare) { out.push(plainPast(v, cell)); }
    return out.join(" ");
  }
  /* (2.15) a verb marked perf:has: its perfect's English without the subject (“has been”, “have had”)
     and the plain past of that person, which fits its imperfect too: the table's past (“was / were” by the person;
     possum's imperfect “could / was able”, never “could” alone; valeō's “was strong” is no English the game gives, so
     there the bare “was” or “were”, as sum's) */
  /* (2.15) valeō: a bare “was” is no English of valēbat, and “was strong” is odd English; so the plain past
     is named by the verb's own English, as the drill's prompts name it: "Say “has been strong”: the plain past of “be
     strong” fits the imperfect valēbat too." (sum, possum, habeō, dēbeō as before) */
  function plainPast(v, cell) {
    var p = personOf(cell), say = english(v, cell).slice(WHO[p].length + 1), past = v.en && v.en.past ? v.en.past.split(" / ") : [""];
    var plain = isPossum(v) ? "could / " + (p === "1s" || p === "3s" ? "was" : "were") + " able" : past[past.length > 1 && !(p === "1s" || p === "3s") ? 1 : 0];
    var named = !irr(v) && /^(was|were) /.test(plain) ? "the plain past of " + q(v.en.v) : "a plain " + q(plain);
    return "Say " + q(say) + ": " + named + " fits the imperfect " + la(f(v, "impf." + p)) + " too.";
  }
  /* (2.15) the person of an answer of the perfect system, said with its stem: its ending alone may look like a present's
     (-it, -imus: agit, agimus) or say nothing (-ī): "<b>-imus</b> on the stem <i>vīx-</i>". Any other answer: its ending */
  function personSay(v, target) {
    if (has(PERF_T, tenseOf(target))) { var d = build(v, target); return end(d.whole3) + " on the stem " + la(d.stem + "-"); }
    return end(personEnd(f(v, target), target));
  }
  /* (2.15) a card or an answer of the perfect system, of another tense than the other */
  function perfApart(cell, target) {
    return finite(cell) && finite(target) && tenseOf(cell) !== tenseOf(target) && (has(PERF_T, tenseOf(cell)) || has(PERF_T, tenseOf(target)));
  }
  /* (2.15) a card of another tense than the answer, where one of the two is of the perfect system, names the letters
     that show its tense; a card that differs from the answer only in its long marks (venit, vēnit) names the long
     vowel */
  function stemOf12(v) {
    if (v.conj === "1" || v.conj === "2") { return presStem(v); }
    if (v.conj === "3" || v.conj === "3-io") { return root3(v); }
    if (v.conj === "4") { return root3(v) + "ī"; }
    return null;
  }
  function longMarks(v, cell, target) {
    var x = f(v, cell), y = f(v, target);
    if (x === y || stripMarks(x) !== stripMarks(y)) { return ""; }
    var pc = has(PERF_T, tenseOf(cell)) ? cell : target, pf = f(v, pc), qf = f(v, pc === cell ? target : cell), k = 0;
    while (k < pf.length && pf.charAt(k) === qf.charAt(k)) { k++; }
    var lv = own(LONG, pf.charAt(k)) ? pf.charAt(k) : qf.charAt(k), ps = la(perfStem(v) + "-");
    if (pc === cell) { return " Its long " + la(lv) + " marks the third part’s stem " + ps + "."; }
    return " Its " + la(LONG[lv] || lv) + " is short; the third part’s stem " + ps + " has a long " + la(lv) + ".";
  }
  /* (2.15) the letters that show the tense of a card, where it or the answer is of the perfect system (one sentence,
     after the card's tense and English): a card of the perfect system against another of its system by its own
     ending (-erat, -erit, -ērunt; the perfect's -it, -imus with the stem: alone they look like a present's), against
     the present system by the third part's stem; a card of the present system by its present stem (laudā-, dūc-),
     its -bā-, its future's ending, and sum and possum by their er- with no stem of the third part (erat, poterat;
     fuerat, potuerat have er- too) */
  /* (2.15) every letter named with its scope: a card of the perfect system against another of its
     system by its ending on its stem ("On the stem laudāv-, -erat shows the pluperfect.": erat, poterat end in -erat
     too); a future of the first, second and third conjugation by its ending on the present stem ("On the present stem
     dūc-, -ēs shows the future.": monēs, scrībit are presents); an imperfect by its own letters from the vowel before
     the b ("Its -ābat", "-iēbant", dō's "-abat": scrībam ends in -bam); a present by the stem it is not made on; sum's
     and possum's future by its own vowel after er- */
  /* (2.43.1) dēfendō, ostendō, vertō, bibō, respondeō ...: the third part's stem stands at the head of the present system's
     forms too (dēfend-ēbat, dēfend-it), so naming the stem tells such forms apart from nothing: the letters after it do */
  function sameStem(v, cell) {   /* all of dēfendō's forms; of alō and volō only alunt and volunt (alu-nt) */
    var ps = perfStem(v); if (ps === null || irr(v) || isGo(v) || (isVelle(v) && cell !== "pres.3p")) { return false; }
    var x = f(v, cell);
    return typeof x === "string" && x.indexOf(ps) === 0;
  }
  function afterStem(v, cell) {
    var t = tenseOf(cell), x = f(v, cell), ps = perfStem(v);
    return "n the stem " + la(ps + "-") + ", " + end(x.slice(ps.length)) + " shows the " + (t === "pres" && x === f(v, "perf." + personOf(cell)) ? "present or the perfect" : TENSE[t]) + ".";
  }
  function tenseLetters12(v, cell, target) {
    var t = tenseOf(cell), lm = longMarks(v, cell, target), x = f(v, cell), ps = la(perfStem(v) + "-");
    if (lm) { return lm; }
    if (has(PERF_T, t)) {
      if (isVelle(v) && target === "pres.1p" && cell === "perf.1p") { return " It is " + ps + " and " + end("imus") + "; the present is " + la(root3(v) + "-") + " and " + end("umus") + "."; }   /* (2.35) voluimus beside volumus */
      /* (2.40) eō: iit is i- and -it, where it is ī- and -t: the ending with the stem */
      if (isGo(v) && !has(PERF_T, tenseOf(target))) { var dG = build(v, cell); return " It is the third part’s stem " + ps + " and " + end(dG.whole3) + (dG.run ? ", run together." : "."); }
      if (!has(PERF_T, tenseOf(target)) && !sameStem(v, target)) { return " It has the third part’s stem " + ps + "."; }
      return " On the stem " + ps + ", " + end(build(v, cell).whole3) + " shows the " + TENSE[t] + ".";
    }
    if (irr(v)) {
      var k = x.indexOf("er");
      if (k < 0) { return " It is not made on the stem " + ps + "."; }
      if (t === "impf") { return " It has " + la("er-") + " but no stem " + ps + "."; }
      /* the letter that follows er- in this form: ō, i or u */
      return " Without " + ps + ", its " + la("er-") + " and " + la(x.charAt(k + 2)) + " show the future.";
    }
    /* (2.35) volumus, nōlumus, mālumus look made on volu-, nōlu-, mālu-, the third part's stem: named by their own two pieces */
    if (isVelle(v) && cell === "pres.1p") { return " It is " + la(root3(v) + "-") + " and " + end("umus") + "; the perfect is " + la(f(v, "perf.1p")) + "."; }
    if (t === "impf") {
      var b = x.lastIndexOf("b"), from = isGo(v) ? b : newKind(v) && x.charAt(b - 2) === "i" ? b - 2 : b - 1;   /* (2.40) ībam: its -bam */
      return " Its " + end(x.slice(from)) + " shows the imperfect.";
    }
    var st = stemOf12(v);
    if (t === "fut") {
      if (newKind(v)) { return " Its " + end(x.slice(root3(v).length)) + " shows the future."; }
      return " On the present stem " + la(st + "-") + ", " + end(x.slice(st.length)) + " shows the future.";
    }
    if (isGo(v) && t === "pres") { return " It has only " + end(PERS_END.pres[P.indexOf(personOf(cell))]) + ", the present’s ending."; }   /* (2.40) */
    if (t === "pres" && sameStem(v, cell)) { return " O" + afterStem(v, cell); }   /* (2.43.1) */
    return " It is not made on the third part’s stem " + ps + ".";
  }
  /* the why of a form: what it is, how it is built, and its English */
  /* (2.13.3) bare: without the form's English (the note of a change of tense or number has given it, a question
     on the English gives it in its prompt); bare "short": its first English version only (a chart's note) */
  /* (2.15) tell: a sentence (shortTell) right after the sentence that builds the form */
  function whyForm(v, cell, C, bare, tell) {
    /* (2.15) a form of the perfect system has its own why */
    if (has(PERF_T, tenseOf(cell))) { return whyPerf(v, cell, C, bare); }
    var d = build(v, cell), s = la(d.f) + " is the <b>" + cellName(cell) + "</b>";
    if (isSum(v)) {
      s += " of " + la("sum") + (cell === "inf.pres" ? ", the second form of its dictionary entry." : ", which is irregular: learn its forms as words.");
    } else if (isPossum(v)) {
      s += " of " + la("possum") + (cell === "inf.pres" ? ", the second form of its dictionary entry." : ": " + la(d.pre + "-") + " plus " + la(d.of) + ", the same form of " + la("sum") + ".");
    } else if ((isVelle(v) || isBecome(v)) && cell === "inf.pres") {   /* (2.39) fierī too */
      s += " of " + la(v.headword) + ", the second form of its dictionary entry.";   /* (2.35) in the words of esse's and posse's */
    } else {
      var how = howBuilt(v, cell);
      s += how ? ": " + how + "." : ".";
    }
    var meaning = finite(cell) ? english(v, cell) : en1(v, cell);
    var out = [s];
    if (tell) { out.push(tell); }
    if (cell === "imp.sg") { out.push("It gives an order to one person: " + qEnd(meaning)); }
    else if (cell === "imp.pl") { out.push("It gives an order to more than one person: " + qEnd(meaning)); }
    else if (bare === "short") { out.push("It means " + qEnd(en1(v, cell))); }
    else if (!bare) { out.push("It means " + qEnd(meaning)); }
    var en = erNote(v, cell, C);
    if (en) { out.push(en); }
    var cn = conjNote(v, cell);
    /* (2.16) where the note has already said "with a short e" (the build of the infinitive), the family
       note does not say it again: "That -ere shows the third conjugation." */
    if (cn && out.join(" ").indexOf(", with a short " + la("e")) >= 0) { cn = cn.replace("Its " + end("ere") + ", with a short " + la("e") + ", shows", "That " + end("ere") + " shows"); }
    if (cn) { out.push(cn); }
    /* (2.9) dūc: one of the book's four short orders, with no -e (the only one of them a chapter 8 file asks); (2.13)
       dīc and fac too, from chapter 10 */
    if (cell === "imp.sg" && (v.conj === "3" || v.conj === "3-io") && build(v, cell).over) { out.push(la(f(v, "imp.sg")) + " is a short order with no " + la("e") + ". The plural " + (noVowel(v) ? "has no vowel before " + end("te") : "is regular") + ": " + la(f(v, "imp.pl")) + "."); }   /* (2.34) ferte */
    var dn = doNote(v, C);
    if (dn) { out.push(dn); }
    return out.join(" ");
  }
  /* what a wrong Latin card is: "laudābunt is the 3rd person plural of the future: “they will praise”." */
  function whatLatin(v, cell, target) {
    var d = build(v, cell);
    if (cell === "imp.sg") { return la(d.f) + " is the imperative singular, an order to one person: " + qEnd(en1(v, cell)); }
    if (cell === "imp.pl") { return la(d.f) + " is the imperative plural, an order to more than one person: " + qEnd(en1(v, cell)); }
    return la(d.f) + " is the " + cellName(cell) + ": " + qEnd(en1(v, cell)) + tenseLetters(v, cell, target);
  }
  /* (2.13) a wrong Latin card of another tense than the answer, of the 4th conjugation or an -iō verb, names the
     letters that show its tense: -iēbā- the imperfect; the future's ending with its i (-iet, -iam); the present's
     ending, with no e after the i (-it, -iunt); the present's 1st person singular just its -iō, and against the future
     audiam its -iam (audiam has no e after the i either) */
  /* (2.15) the imperfect card too by its own letters after the root, as the new path says them
     ("Its -iēbam shows the imperfect.": veniēbam, audiēbat, capiēbant have a short a); a clue, a line about the tense,
     still names the sign -iēbā- (chapters 10 and 11 change with this, on purpose) */
  function tenseLetters(v, cell, target) {
    /* (2.15) a card or an answer of the perfect system */
    if (target && finite(target) && finite(cell) && tenseOf(cell) !== tenseOf(target) && (has(PERF_T, tenseOf(cell)) || has(PERF_T, tenseOf(target)))) { return tenseLetters12(v, cell, target); }
    /* (2.16) a verb of the third conjugation (agō, alō; not the -iō verbs, not the 4th), a card of the
       present against an answer of the future or the other way: only the vowel before the person's ending tells them
       apart, so the card's own vowel is named (the letter before its person's ending, by the cell: mittis has -s, not
       -tis), with its long mark, and the card's person in the asked tense ("Its e
       shows it; the present is alit."; alēs: ē, alunt: u); not the 1st person singular (alō, alam differ enough) */
    if (v.conj === "3" && target && finite(cell) && finite(target) && personOf(cell) !== "1s" && tenseOf(cell) !== tenseOf(target) && has(["pres", "fut"], tenseOf(cell)) && has(["pres", "fut"], tenseOf(target))) {
      var x3 = f(v, cell), pe3 = { "2s": "s", "3s": "t", "1p": "mus", "2p": "tis", "3p": "nt" }[personOf(cell)];
      /* (2.34) fert, fertis: no vowel to name in the present; its future is named by its own vowel, as agō's */
      if (lost(v, cell)) { return " It has no vowel before " + end(pe3) + "; the " + TENSE[tenseOf(target)] + " is " + la(f(v, tenseOf(target) + "." + personOf(cell))) + "."; }
      /* (2.35) vīs, vult, vultis (nōn vīs, māvīs): no letter to name; what they lack is the stem of every other tense */
      if (oddPres(v, cell)) { return " It has no " + la(root3(v) + "-") + "; the " + TENSE[tenseOf(target)] + " is " + la(f(v, tenseOf(target) + "." + personOf(cell))) + "."; }
      /* (2.18) the place named: "Its i before -t shows it" (the card's own person's ending) */
      return " Its " + la(x3.charAt(x3.length - pe3.length - 1)) + " before " + end(pe3) + " shows it; the " + TENSE[tenseOf(target)] + " is " + la(f(v, tenseOf(target) + "." + personOf(cell))) + ".";
    }
    if (!newKind(v) || !target || !finite(cell) || !finite(target) || tenseOf(cell) === tenseOf(target)) { return ""; }
    var t = tenseOf(cell), x = f(v, cell).slice(root3(v).length);
    if (t === "impf") { return " Its " + end(x) + " shows the imperfect."; }
    if (t === "fut") { return " Its " + end(x) + " shows the future."; }
    if (cell === "pres.1s") { return " Its " + end(x) + " shows the present" + (tenseOf(target) === "fut" ? "; the future has " + end(isBecome(v) ? "īam" : "iam") + "." : "."); }
    return " Its " + end(x) + ", with no " + la("e") + " after the " + la("i") + ", shows the present.";
  }

  /* (2.13.3) A wrong card's text also says, in one short sentence, what the question asks that the card does not
     have. The person's ending is read off the asked form itself: -mus, -tis, -nt, -t, -s, -m or -ō. */
  /* (2.15) the ending of the asked cell's own person first: mittis and āmittis end in -s, though their letters end
     in -tis too (read off the letters alone, the text said that “you (sg.)” ends in -tis) */
  function personEnd(form, cell) {
    var list = ["mus", "tis", "nt", "t", "s", "m", "ō"], i;
    var own = { "1s": ["m", "ō"], "2s": ["s"], "3s": ["t"], "1p": ["mus"], "2p": ["tis"], "3p": ["nt"] }[cell ? String(personOf(cell)).slice(0, 2) : ""] || [];
    for (i = 0; i < own.length; i++) { if (ends(form, own[i])) { return own[i]; } }
    for (i = 0; i < list.length; i++) { if (ends(form, list[i])) { return list[i]; } }
    return "";
  }
  /* what a question with Latin cards asks, held against the wrong card: the asked tense where the card is of another
     tense (tense: true; that sentence comes first, so that the letters of the card's own tense still end the text),
     else the asked person with its ending; a question on the infinitive or an order says which of them it asks */
  function asks(v, cell, target, kind) {
    var right = f(v, target);
    /* (2.17) appellō’s English is “name”: its infinitive alibi says “has no person” */
    if (target === "inf.pres") { return { tense: false, say: (v.id === "ch14-appello" ? "The infinitive has no person" : "The infinitive names no one") + (ends(right, "re") ? ": here it ends in " + end("re") : "") + "." }; }
    if (!finite(target)) { return { tense: false, say: "The question asks for an order to " + (target === "imp.sg" ? "one person" : "more than one person") + "." }; }
    /* (2.15) an answer of the perfect system: its person is its ending on the stem of the third part ("“we” is -imus on
       the stem vīx-"); in an en question its tense by the English with no pronoun (“Had praised” is the pluperfect.) */
    var tt = tenseOf(target), pt = personOf(target), who = q(WHO[pt]), p12 = has(PERF_T, tt), e = personSay(v, target);
    if (finite(cell) && tenseOf(cell) !== tt) {
      if (kind === "synopsis") { return { tense: true, say: "The empty row is the " + TENSE[tt] + "." }; }
      /* (2.15) an answer of the present system keeps its pronoun on every card, as the old cards say it
         (“He / she / it was praising” is the imperfect.) */
      var bareEn = p12;
      return { tense: true, say: kind === "en" ? q(cap(bareEn ? en1(v, target).slice(WHO[pt].length + 1) : en1(v, target))) + " is the " + TENSE[tt] + "." : kind === "chart" ? "This chart is of the " + TENSE[tt] + "." : "The question asks for the " + TENSE[tt] + "." };
    }
    if (kind === "synopsis") { return { tense: false, say: "Every row is " + who + ": here " + e + "." }; }
    if (kind === "chart") { return { tense: false, say: "The empty row is " + who + ": " + e + "." }; }
    if (p12 && kind === "en") { return { tense: false, say: "Here " + who + " is " + e + "." }; }
    if (kind === "number" && finite(cell) && numberOf(cell) !== numberOf(target)) {
      return { tense: false, say: "The question asks for the " + (numberOf(target) === "p" ? "plural" : "singular") + ": " + who + ", " + e + "." };
    }
    if (kind === "tense" || kind === "number") {
      /* what the card did not keep: the person (laudās for laudat), the number (laudant for laudat), or both */
      var sameP = finite(cell) && personOf(cell).charAt(0) === pt.charAt(0), sameN = finite(cell) && numberOf(cell) === numberOf(target);
      return { tense: false, say: "Keep " + (sameP && !sameN ? "the number" : sameN || !finite(cell) ? "the person" : "the person and the number") + ": " + who + ", " + e + "." };
    }
    return { tense: false, say: "Here " + who + " ends in " + e + "." };
  }
  /* a wrong Latin card said shortly, by what sets it apart from the asked form: a form of another tense by its tense
     alone ("laudābat is the imperfect: “he / she / it was praising”."), a form of the same tense by its English
     ("laudant is “they praise”."), an order or the infinitive by its name */
  function cardShort(v, cell, target) {
    var d = build(v, cell);
    if (!finite(cell)) { return la(d.f) + " is the " + cellName(cell) + ": " + qEnd(en1(v, cell)); }
    if (finite(target) && tenseOf(cell) !== tenseOf(target)) { return la(d.f) + " is the " + TENSE[tenseOf(cell)] + ": " + qEnd(en1(v, cell)) + tenseLetters(v, cell, target); }
    return la(d.f) + " is " + qEnd(en1(v, cell));
  }
  /* the kinds en and chart say the card shortly (in en an order or the infinitive keeps its whole sentence, which
     explains the name); a change of tense or number and a question on an order keep the card's whole name */
  function whyNotLatin(v, cell, target, kind) {
    var a = asks(v, cell, target, kind);
    /* (2.15) a synopsis keeps one person, and a change of tense keeps it too: a card of another tense where it or the
       answer is of the perfect system is said by its tense alone */
    var what = kind === "chart" || kind === "synopsis" || (kind === "en" && finite(cell)) || (kind === "tense" && perfApart(cell, target)) ? cardShort(v, cell, target) : whatLatin(v, cell, target);
    return a.tense ? a.say + " " + what : what + " " + a.say;
  }
  /* what sets a form apart from another of its tense: "plural" (the same person in the other number), "3rd person"
     (another person of the same number), "3rd person plural" (both) */
  function apartName(cell, target) {
    var pc = personOf(cell), pt = personOf(target);
    if (pc.charAt(0) === pt.charAt(0)) { return pc.charAt(1) === "p" ? "plural" : "singular"; }
    if (pc.charAt(1) === pt.charAt(1)) { return PERSON[pc].split(" ").slice(0, 2).join(" "); }
    return PERSON[pc];
  }
  /* a wrong card of the kind name: the form the card names, said by what sets it apart from the form in the prompt:
     "The imperfect would be servābant." (another tense), "The singular would be servābit." (the same tense: the
     other number, another person, or both); the whole name where tense and person both differ, and for an order
     or the infinitive */
  function nameCard(v, cell, target) {
    var form = la(f(v, cell));
    if (finite(cell) && finite(target)) {
      var sameT = tenseOf(cell) === tenseOf(target), sameP = personOf(cell) === personOf(target);
      if (sameP && !sameT) { return "The " + TENSE[tenseOf(cell)] + " would be " + form + "."; }
      if (sameT && !sameP) { return "The " + apartName(cell, target) + " would be " + form + "."; }
    }
    return "The " + cellName(cell) + " is " + form + ".";
  }
  /* the same for a card of the kind versions, after "“We will praise” is laudābimus": ", the future." (another tense),
     "." (another person: the card's English shows it), the whole name where both differ */
  function versionCard(cell, target) {
    var sameT = tenseOf(cell) === tenseOf(target), sameP = personOf(cell) === personOf(target);
    if (sameP && !sameT) { return ", the " + TENSE[tenseOf(cell)] + "."; }
    if (sameT && !sameP) { return "."; }
    return ", the " + cellName(cell) + ".";
  }
  /* (2.15) the kind name, a card that differs from the form in the prompt only in its long marks
     (venit, vēnit; venīmus, vēnimus): both said with the vowel that tells them, the first that differs (the stem's) */
  /* (2.18) the kinds name and versions, a verb of the third conjugation (not the -iō verbs, not the 4th), a card of the
     present against an answer of the future or the other way, the same person, not the 1st person singular (the
     condition of tenseLetters' third-conjugation branch): each form's own letter before its person's ending, with its
     long mark ("committet, with e. But committit has i"; committēs: ē, committunt: u). null for any other card */
  function letters3(v, cell, target) {
    if (!(v.conj === "3" && target && finite(cell) && finite(target) && personOf(cell) !== "1s" && personOf(cell) === personOf(target) && tenseOf(cell) !== tenseOf(target) && has(["pres", "fut"], tenseOf(cell)) && has(["pres", "fut"], tenseOf(target)))) { return null; }
    var pe = { "2s": "s", "3s": "t", "1p": "mus", "2p": "tis", "3p": "nt" }[personOf(cell)], x = f(v, cell), y = f(v, target);
    if (!pe) { return null; }
    /* (2.34) in the words of the text: the vowel, or for ferō's family in the present (fers, fert, fertis) "no vowel
       before -t" */
    /* (2.35) vīs, vult, vultis: "no ē before -s" (the future's own letter there) */
    var say = function (c, y) { return lost(v, c) ? "no vowel before " + end(pe) : oddPres(v, c) ? "no " + la(pe === "t" ? "e" : "ē") + " before " + end(pe) : la(y.charAt(y.length - pe.length - 1)); };
    return { card: say(cell, x), right: say(target, y) };
  }
  function nameLong(v, cell, target) {
    if (!perfApart(cell, target) || personOf(cell) !== personOf(target)) { return ""; }
    var x = f(v, cell), y = f(v, target), k = 0;
    if (x === y || stripMarks(x) !== stripMarks(y)) { return ""; }
    while (k < x.length && x.charAt(k) === y.charAt(k)) { k++; }
    var len = function (c) { return own(LONG, c) ? "long" : "short"; };
    return "The " + TENSE[tenseOf(cell)] + " would be " + la(x) + ", with a " + len(x.charAt(k)) + " " + la(x.charAt(k)) + ". But " + la(y) + " has a " + len(y.charAt(k)) + " " + la(y.charAt(k)) + ": the " + TENSE[tenseOf(target)] + ".";
  }
  /* (2.15) the note of an answer of the present system whose question has among its wrong cards the perfect
     that differs from it only in its long marks (fugit, fūgit; venīmus, vēnimus): one sentence after the sentence that
     builds the form, with the vowel that tells them, the first that differs (as nameLong): "Its short u tells it from
     the perfect fūgit." "" for any other question */
  function shortTell(v, target, wrong) {
    if (!finite(target) || has(PERF_T, tenseOf(target))) { return ""; }
    var y = f(v, target), out = "";
    (wrong || []).forEach(function (c) {
      if (out || !finite(c) || tenseOf(c) !== "perf") { return; }
      var x = f(v, c), k = 0;
      if (x === y || stripMarks(x) !== stripMarks(y)) { return; }
      while (k < y.length && y.charAt(k) === x.charAt(k)) { k++; }
      if (own(LONG, y.charAt(k))) { return; }
      out = "Its short " + la(y.charAt(k)) + " tells it from the perfect " + la(x) + ".";
    });
    return out;
  }
  /* the same for an English card (the kinds name and versions): what the form in the prompt is; (2.15)
     in the kind name a card of another tense of the perfect system: the prompt's form by its ending on its stem */
  function butForm(v, cell, target, kind) {
    var right = f(v, target);
    if (!finite(target)) { return " But " + la(right) + " is the " + cellName(target) + "."; }
    /* (2.15) and a card of the present system too (“The future would be vocābitis.”): every card of another
       tense than an answer of the perfect system (the card that differs only in its long marks has nameLong) */
    if (kind === "name" && finite(cell) && tenseOf(cell) !== tenseOf(target) && has(PERF_T, tenseOf(target))) { return " But " + la(right) + " has " + personSay(v, target) + ": the " + TENSE[tenseOf(target)] + "."; }
    if (finite(cell) && tenseOf(cell) !== tenseOf(target)) { return " But " + la(right) + " is the " + TENSE[tenseOf(target)] + "."; }
    /* (2.15) the same tense of the perfect system: the person is its ending on the stem of the third part */
    if (has(PERF_T, tenseOf(target))) { return " But " + la(right) + " is " + personSay(v, target) + ": " + q(WHO[personOf(target)]) + "."; }
    return " But " + la(right) + " ends in " + end(personEnd(right, target)) + ": " + q(WHO[personOf(target)]) + ".";
  }

  /* ------------------------------------------------------------ cards and clues
     A card: { cell, k, label, sub?, short?, latin?, f, version? }. The candidates of a question are cells of
     the verb in the file's scope; score() ranks them, best first: the same person in another tense (the book's
     traps, -bant against -bunt, -bat against -bit, first), then the same tense in the other number, then the
     same tense in another person. */
  /* (2.15) chapter 12: the cards of a question where the answer or the card is of the perfect system. The same person in
     a near tense first, the traps before the others: T1 the present beside the perfect (venit, vēnit; agit, ēgit), T5
     the imperfect beside the perfect, T4 the future and the pluperfect beside the future perfect (-erit, -erat), T2 the
     three "they" forms together (-ērunt, -erant, -erint); then the same tense in the other number, then the rest. A card
     of the perfect system on a question of the present system comes after the present system's own (9). null: the old
     score */
  function score12(target, c, v) {
    if (!finite(target) || !finite(c)) { return null; }
    var tt = tenseOf(target), tc = tenseOf(c), pt = personOf(target), pc = personOf(c);
    if (!has(PERF_T, tt) && !has(PERF_T, tc)) { return null; }
    if (pt === pc && tt !== tc) {
      if (!has(PERF_T, tt)) { return 9; }
      var bonus = 0;
      if (pt === "3p" && has(PERF_T, tc)) { bonus = 4; }
      else if (tt === "perf") { bonus = tc === "pres" ? 3 : tc === "impf" ? 2 : 0; }
      else if (tt === "plup") { bonus = tc === "perf" ? 2 : tc === "impf" ? 1 : 0; }
      else if (tt === "futp") { bonus = tc === "fut" ? 3 : tc === "plup" ? 2 : tc === "perf" ? 1 : 0; }
      return 10 + bonus;
    }
    if (tt === tc && pc === otherNumber(pt)) { return 8; }
    if (tt === tc) { return 6 - Math.abs(P.indexOf(pt) - P.indexOf(pc)) * 0.1; }
    return pc === otherNumber(pt) ? 4 : 3;
  }
  /* (2.15) chapter 12: which cards may stand beside the answer at all. An order or the infinitive never beside a form of
     the perfect system; another tense only a near one (NEAR), but the three "they" forms of the perfect system may stand
     together (T2) */
  function near12(target, c) {
    if (!finite(target)) { return !has(PERF_T, tenseOf(c)); }
    var tt = tenseOf(target), tc = tenseOf(c);
    if (!finite(c)) { return !has(PERF_T, tt); }
    if (tt === tc || (!has(PERF_T, tt) && !has(PERF_T, tc))) { return true; }
    if (personOf(target) === "3p" && personOf(c) === "3p" && has(PERF_T, tt) && has(PERF_T, tc)) { return true; }
    return has(NEAR[tt], tc);
  }
  /* (2.15) chapter 12, by the kind of question: English cards (name, versions) show only the near tenses (no T2
     exception), and for a verb marked perf:has no question where English decides sets its imperfect against its perfect
     (an en question on “he / she / it was” shows no perfect; no English card “was” beside “has been”) */
  function okCard12(v, target, c, mode) {
    if (!finite(target) || !finite(c)) { return true; }
    var tt = tenseOf(target), tc = tenseOf(c), eng = mode === "name" || mode === "versions";
    if (eng && tt !== tc && (has(PERF_T, tt) || has(PERF_T, tc)) && !has(NEAR[tt], tc)) { return false; }
    if (perfHas(v) && eng && ((tt === "perf" && tc === "impf") || (tt === "impf" && tc === "perf"))) { return false; }
    if (perfHas(v) && mode === "en" && tt === "impf" && tc === "perf") { return false; }
    return true;
  }
  function score(target, c, C, v) {
    /* (2.15) chapter 12 */
    if (C >= PERF_FROM) { var s12 = score12(target, c, v); if (s12 !== null) { return s12; } }
    var tt = tenseOf(target), tc = tenseOf(c), s = 0;
    /* (2.9) the traps of the 3rd conjugation come first: agit against aget (the present and the future of one person),
       and agam (future) against agō and agēbam; the 1st and 2nd conjugations keep theirs (-bat against -bit) */
    var pair3 = !!v && v.conj === "3" && ((tt === "pres" && tc === "fut") || (tt === "fut" && tc === "pres"));
    /* (2.13) the traps of the 4th conjugation and the -iō verbs: the present against the future (capit, capiet) and
       the imperfect against the future (audiēbat, audiet) */
    var pairNew = newKind(v) && ((tt === "pres" && tc === "fut") || (tt === "fut" && tc === "pres") || (tt === "impf" && tc === "fut"));
    if (finite(target) && finite(c)) {
      var pt = personOf(target), pc = personOf(c);
      if (pt === pc && tt !== tc) { s = 10 + (v && v.conj === "3" ? (pair3 ? 2 : 0) : newKind(v) ? (pairNew ? 2 : 0) : ((tt === "impf" && tc === "fut") || (tt === "fut" && tc === "impf") ? 2 : 0)); }
      else if (tt === tc && pc === otherNumber(pt)) { s = 8; }
      else if (tt === tc) { s = 6 - Math.abs(P.indexOf(pt) - P.indexOf(pc)) * 0.1; }
      else if (pc === otherNumber(pt)) { s = 4 + ((tt === "impf" && tc === "fut") || (tt === "fut" && tc === "impf") ? 1 : 0); }
      else { s = 3; }
      return s;
    }
    /* an order or the infinitive against a statement */
    if (!finite(target) && !finite(c)) { return 8; }
    if (!finite(target)) {
      if (tc === "pres" && personOf(c) === "3s") { return 6; }
      if (tc === "pres" && (personOf(c) === "2s" || personOf(c) === "2p")) { return target === "imp.sg" && personOf(c) === "2s" || target === "imp.pl" && personOf(c) === "2p" ? 7 : 5; }
      return tc === "pres" ? 3 : 1;
    }
    /* a statement against an order or the infinitive */
    if (tt === "pres" && (personOf(target) === "2s" && c === "imp.sg" || personOf(target) === "2p" && c === "imp.pl")) { return 5; }
    return 2;
  }
  function ranked(v, target, C, exclude) {
    var right = f(v, target), seen = {};
    seen[right] = true;
    return cells(v, C).filter(function (c) {
      if (c === target || has(exclude || [], c)) { return false; }
      if (C >= PERF_FROM && !near12(target, c)) { return false; }
      var x = f(v, c);
      if (own(seen, x)) { return false; }
      seen[x] = true;
      return true;
    }).map(function (c, i) { return { c: c, s: score(target, c, C, v), i: i }; })
      .sort(function (a, b) { return b.s - a.s || a.i - b.i; }).map(function (x) { return x.c; });
  }
  /* The clues a question may give. Each says something true of the right answer that one or more wrong cards
     fail; out(cell) is true for a card that the clue rules out. */
  function clueCandidates(v, target, C, mode, cards, ver) {
    var list = [], d = build(v, target), tt = tenseOf(target), pt = personOf(target), tenses = TENSES.filter(function (t) { return cellFrom(v, t + ".1s") > 0 && cellFrom(v, t + ".1s") <= C; });
    if (finite(target) && tenses.length > 1) {
      var s, sImpf = "";
      /* (2.13.7) a tense sign is said of the verb in hand ("Here the imperfect has the sign -bā-"): sum has no
         sign, and each conjugation has its own */
      if (irr(v)) {
        /* (2.7) sum and possum have no tense sign: the letters after er- tell the tense (possum: pot- plus sum) */
        var of = isPossum(v) ? la("possum") + " is " + la("pot-") + (tt === "pres" ? " or " + la("pos-") : "") + " plus the " + TENSE[tt] + " of " + la("sum") + ": " : la("sum") + " has ";
        if (tt === "pres") { s = "The present of " + of + (isPossum(v) ? "no " + la("er-") + " in it." : "no " + la("er-") + " in its forms."); }
        else if (tt === "impf") { s = "The imperfect of " + of + la("er-") + " and then " + la("a") + " or " + la("ā") + "."; }
        else { s = "The future of " + of + la("er-") + " and then " + la("ō") + ", " + la("i") + " or " + la("u") + "."; }
      } else if (v.conj === "3") {
        /* (2.9) the third conjugation has no -bā- or -bi-: the vowel before the ending tells the present from the future */
        if (tt === "pres" && pt === "1s") { s = "The present’s 1st person singular ends in " + end("ō") + ": " + la(f(v, "pres.1s")) + ". The future’s ends in " + end("am") + ": " + la(f(v, "fut.1s")) + "."; sImpf = "The present has no " + sign("ēbā") + ": its 1st person singular is just the stem plus " + end("ō") + ": " + la(f(v, "pres.1s")) + "."; }
        /* (2.14.1) the present's clue names the letters of the form in hand, "Here the present has i before -t" (u
           before -nt), as 2.13.7's "Here the imperfect has ...": true of this verb, and short enough for a versions
           question with a clue out on the smallest phone */
        else if (tt === "pres" && d && d.lost) { s = "Here the present has no vowel before " + end(d.end) + ", and no " + sign("ēbā") + "."; }   /* (2.34) */
        else if (tt === "pres" && oddPres(v, target)) { s = "Here the present has no " + la(root3(v) + "-") + ", the stem of the other tenses."; }   /* (2.35) */
        else if (tt === "pres" && d && d.vow && d.end) { s = "Here the present has " + la(d.vow) + " before " + end(d.end) + ", and no " + sign("ēbā") + "."; }
        else if (tt === "pres") { s = "The present of " + la(v.headword) + " has " + la("i") + " before the ending (" + la("u") + " before " + end("nt") + "), and no " + sign("ēbā") + "."; }
        else if (tt === "impf") { s = "Here the imperfect has " + sign("ēbā") + " between stem and ending."; }
        /* (2.18) the future's clue says "Here": a 1st person singular in -am has no ē */
        else { s = "Here the future has " + la("ē") + " before the ending (" + la("e") + " before " + end("t") + " and " + end("nt") + ").";
          /* (2.9) the 1st person singular has no e: its clue says what it ends in, as the present’s does, -am against -ō
             (short enough for a chart question with a clue out on the smallest phone) */
          if (pt === "1s") { s = "The future’s 1st person singular ends in " + end("am") + ": " + la(f(v, "fut.1s")) + ". The present’s ends in " + end("ō") + ": " + la(f(v, "pres.1s")) + "."; }
          /* (2.9) a clue that rules out an imperfect card names what the imperfect has, -ēbā-: agēs and agam alone
             would not tell a child why agēbās and agēbam are wrong (they have an ē and an -am too) */
          /* (2.18) every person but the 1st singular: "Here the future has no -ēbā-" */
          sImpf = (pt === "1s" ? "The future of the third conjugation has no " + sign("ēbā") + ": its 1st person singular is the stem plus " + la("a") + " and " + end("m") + ": " + la(f(v, "fut.1s")) + "." : "Here the future has no " + sign("ēbā") + ": just " + la("ē") + " before the ending (" + la("e") + " before " + end("t") + " and " + end("nt") + ")."); }
      } else if (newKind(v)) {
        /* (2.13) the 4th conjugation and the -iō verbs: an e (ē) after the i is the future (audiet, audiēs), -iam its 1st
           person singular; none is the present (audīs, audiunt), -iō its 1st person singular; -iēbā- the imperfect. One
           clue for the other tense of the pair, one for the imperfect, which names -iēbā- (before the ending: with the
           stem audī- the sign is -ēbā-, so -iēbā- does not stand between the stem and the ending) */
        /* (2.39) fīō's letters have a long ī (-īēbā-, -īō, -īam), but for fit */
        var fp = f(v, "fut." + pt), pp = f(v, "pres." + pt), lt = fp ? fp.charAt(root3(v).length + 1) : "", iL = isBecome(v) ? "ī" : "i", iP = pt === "3s" ? "i" : iL;
        if (tt === "impf") { s = "The imperfect has " + sign(iL + "ēbā") + " before the ending."; }
        else if (pt === "1s") {
          s = tt === "pres" ? "The present’s 1st person singular ends in " + end(iL + "ō") + ": " + la(pp) + ". The future’s ends in " + end(iL + "am") + ": " + la(fp) + "." :
            "The future’s 1st person singular ends in " + end(iL + "am") + ": " + la(fp) + ". The present’s ends in " + end(iL + "ō") + ": " + la(pp) + ".";
          sImpf = tt === "pres" ? "The present has no " + sign(iL + "ēbā") + ", the mark of the imperfect." : "The future has no " + sign(iL + "ēbā") + ": its 1st person singular ends in " + end(iL + "am") + ": " + la(fp) + ".";
        } else if (tt === "pres") {
          s = "Now or later? The present has no " + la("e") + " after the " + la(iP) + ": " + la(pp) + ". The future has one: " + la(fp) + ".";
          sImpf = "The present has no " + sign(iL + "ēbā") + ", the mark of the imperfect.";
        } else {
          s = "Now or later? The future has an " + la(lt) + " after the " + la(iL) + ": " + la(fp) + ". The present has none: " + la(pp) + ".";
          sImpf = "The future has no " + sign(iL + "ēbā") + ": just " + la(lt) + " after the " + la(iL) + ", then the ending.";
        }
      } else if (tt === "pres") { s = "The present has no tense sign: no " + sign("bā") + " and no " + sign("bi") + "."; }
      else if (tt === "impf") { s = "Here the imperfect has the sign " + sign("bā") + " between stem and ending."; }
      else {
        s = "Here the future has the sign " + sign("bi") + " between stem and ending.";
        if (pt === "1s") { s += " Before " + end("ō") + " its " + la("i") + " drops out: " + end("bō") + "."; }
        if (pt === "3p") { s += " Before " + end("nt") + " its " + la("i") + " becomes " + la("u") + ": " + end("bunt") + "."; }
      }
      if (mode === "en") { s = q(cap(en1(v, target))) + " is the " + TENSE[tt] + ". " + s; if (sImpf) { sImpf = q(cap(en1(v, target))) + " is the " + TENSE[tt] + ". " + sImpf; } }
      if (sImpf) {
        /* (2.9) the third conjugation's future (and agō's 1st person singular present): one clue for the other tense of
           the pair agit / aget, one for the imperfect, which names -ēbā-; (2.13) the same for the present and the future
           of the 4th conjugation and the -iō verbs, with -iēbā- */
        list.push({ say: s, out: function (c) { return finite(c) && tenseOf(c) === (tt === "pres" ? "fut" : "pres"); } });
        list.push({ say: sImpf, out: function (c) { return finite(c) && tenseOf(c) === "impf"; } });
      } else {
        list.push({ say: s, out: tt === "pres" ? function (c) { return finite(c) && tenseOf(c) !== "pres"; } : function (c) { return tenseOf(c) !== tt; } });
      }
    }
    /* (2.15) chapter 12: the clues of the tense */
    if (finite(target) && C >= PERF_FROM && tenses.length > 1) { list = tenseClues12(v, target, mode, list); }
    if (finite(target)) {
      /* (2.17) the -ī of the perfect’s “I” is “I” here, not in every form: its clue says “Here” */
      var ps = (d.end === "ī" ? "Here the ending " : "The ending ") + end(d.end) + " is the " + PERSON[pt] + ": " + q(WHO[pt]) + ".";
      if (mode === "chart") { ps = "The empty row is the " + PERSON[pt] + ", " + q(WHO[pt]) + ": its ending is " + end(d.end) + "."; }
      /* (2.15) a synopsis keeps one person in every row */
      if (mode === "synopsis") { ps = "Every row is the " + PERSON[pt] + ", " + q(WHO[pt]) + ": the empty row’s ending is " + end(d.end) + "."; }
      list.push({ say: ps, out: function (c) { return !finite(c) || personOf(c) !== pt; } });
      var many = pt.charAt(1) === "p";
      var ns = q(cap(WHO[pt])) + (many ? " means more than one person: the form is plural." : " means one person: the form is singular.");
      list.push({ say: ns, out: function (c) { return numberOf(c) !== pt.charAt(1); } });
    } else if (target === "inf.pres") {
      /* (2.18) a regular verb's infinitive clue says "Here": esse and posse do not end in -re */
      list.push({ say: irr(v) || isVelle(v) || isBecome(v) ? "The infinitive is the second form of the dictionary entry." : "Here the infinitive ends in " + end("re") + ": " + qEnd(en1(v, target)), out: function (c) { return c !== "inf.pres"; } });
    } else if (target === "imp.sg") {
      /* (2.13) an -iō verb's order goes like agō's (cape; fac short), the 4th conjugation's like laudā (audī); (2.17) the
         clue is true of this verb's family only: it says “Here” */
      list.push({ say: v.conj === "3" || v.conj === "3-io" ? (d.over ? "Some orders to one person are short, with no " + la("e") + " and no ending." : "Here an order to one person is the stem plus " + la("e") + ", with no other ending.") : "Here an order to one person has no ending" + (d.over ? "." : ": it is the stem alone."), out: function (c) { return c !== "imp.sg"; } });
    } else if (target === "imp.pl") {
      /* (2.17) -ite only in the third conjugation and the -iō verbs: “Here”; -te of the others holds for every verb */
      list.push({ say: (noVowel(v) ? "Here an order to more than one person ends in " + end("te") + ", with no vowel before it" : v.conj === "3" || v.conj === "3-io" ? "Here an order to more than one person ends in " + end("ite") : "An order to more than one person ends in " + end("te")) + ".", out: function (c) { return c !== "imp.pl"; } });
    }
    /* last: a clue on one card, which says what that card is */
    cards.forEach(function (c) {
      var x = f(v, c), say;
      if (mode === "name") { say = "The " + cellName(c) + " is " + la(x) + "."; }
      else if (mode === "versions") { say = q(cap(cardEnglish(v, c, ver))) + " is " + la(x) + "."; }
      else { say = whatLatin(v, c); }
      list.push({ say: say, out: function (y) { return y === c; }, one: true });
    });
    return list;
  }
  /* (2.15) chapter 12: the clues of the tense. A clue of a tense of the present system says nothing of the perfect
     system (fuit has no er- either, laudāvit no -bā-): it rules out no card of the three new tenses, which a clue of
     their own does ("is not built on the third part’s stem"). An answer of the perfect system has two clues of its own
     in place of the old ones: its stem (against the present system) and its letters (against the other two tenses of
     the perfect system; -ērunt against -erant and -erint) */
  function tenseClues12(v, target, mode, list) {
    var t = tenseOf(target), ps = perfStem(v), st = ps === null ? "" : la(ps + "-");
    var pre = mode === "en" ? q(cap(en1(v, target))) + " is the " + TENSE[t] + ". " : mode === "synopsis" ? "The empty row is the " + TENSE[t] + ". " : "";
    var isP = function (c) { return finite(c) && has(PERF_T, tenseOf(c)); };
    if (!has(PERF_T, t)) {
      list.forEach(function (x) { var o = x.out; x.out = function (c) { return o(c) && !isP(c); }; });
      /* (2.35) volumus looks made on volu-, the third part's stem: told from voluimus by the ends of the two forms */
      if (isVelle(v) && target === "pres.1p") { list.push({ say: "Here the present ends in " + end("umus") + ", the perfect in " + end("uimus") + ".", out: function (c) { return c === "perf.1p"; } }); }
      /* (2.40) eō: a clue for each card of the perfect system, with its ending: iit is i- and -it */
      else if (isGo(v)) { PERF_T.forEach(function (T) { P.forEach(function (p) { list.push({ say: "The " + TENSE[t] + " is not built on the third part’s stem " + st + " and " + end(build(v, T + "." + p).whole3) + ".", out: function (c) { return c === T + "." + p; } }); }); }); }
      /* (2.43.1) dēfendō ...: a clue for each card of the perfect system, by the letters after the stem */
      else if (sameStem(v, target)) { PERF_T.forEach(function (T) { P.forEach(function (p) { list.push({ say: "O" + afterStem(v, T + "." + p), out: function (c) { return c === T + "." + p; } }); }); }); }
      else if (ps !== null) { list.push({ say: "The " + TENSE[t] + " is not built on the third part’s stem " + st + ".", out: isP }); }
      return list;
    }
    var d = build(v, target), pt = personOf(target), say2;
    if (t === "perf") { say2 = pt === "3p" ? "The perfect’s “they” ends in " + end("ērunt") + ", with a long " + la("ē") + ": " + end("erant") + " is the pluperfect, " + end("erint") + " the future perfect." : "The perfect’s ending follows the stem with no " + sign("er") + ": here " + end(d.whole3) + "."; }
    else if (t === "plup") { say2 = "The pluperfect has " + perfLetters(v, target) + " after the stem: “had”."; }
    else { say2 = "The future perfect has " + perfLetters(v, target) + " after the stem: “will have”." + (pt === "3p" ? " Its “they” ends in " + end("erint") + "." : ""); }
    /* (2.35) and voluimus told from volumus, which looks made on volu- */
    var near = isVelle(v) && target === "perf.1p" ? [{ say: pre + "Here the perfect ends in " + end("uimus") + ", the present in " + end("umus") + ".", out: function (c) { return c === "pres.1p"; } }] : [];
    /* (2.40) and iit told from it, īstī from īs: by the ending, not by the stem (its ī is long in īstī too); beside the pluperfect and the future perfect, whose cards are an imperfect and a future (ībās, ībitis), by the short i- of the third part's stem */
    if (isGo(v) && t === "perf") {
      return [{ say: pre + "The perfect has an ending of its own, not " + end(PERS_END.pres[P.indexOf(pt)]) + " alone.", out: function (c) { return c === "pres." + pt; } },
        { say: say2, out: function (c) { return isP(c) && tenseOf(c) !== t; } }];
    }
    /* (2.43.1) a clue for each card of the present system that begins with the same stem, by the letters after it: all of
       dēfendō's, and alunt, volunt */
    var all = sameStem(v, "impf.1s"), own = [], cells = all ? [] : sameStem(v, "pres.3p") ? ["pres.3p"] : [];
    if (all) { ["impf", "fut", "pres"].forEach(function (T) { P.forEach(function (p) { cells.push(T + "." + p); }); }); }
    cells.forEach(function (k) { own.push({ say: pre + "O" + afterStem(v, k), out: function (c) { return c === k; } }); });
    if (all) { return own.concat([{ say: say2, out: function (c) { return isP(c) && tenseOf(c) !== t; } }]); }
    return near.concat(own, [
      { say: pre + "The " + TENSE[t] + " is built on the third part’s stem " + st + (isGo(v) ? ", with a short " + la("i") : "") + ".", out: function (c) { return !isP(c) && !(near.length && c === "pres.1p") && !(own.length && c === "pres.3p"); } },
      { say: say2, out: function (c) { return isP(c) && tenseOf(c) !== t; } }
    ]);
  }
  /* two clues that rule out two different wrong cards; null where the cards do not allow it */
  function pickClues(cands, wrong) {
    for (var a = 0; a < cands.length; a++) {
      var outA = wrong.filter(cands[a].out);
      if (!outA.length) { continue; }
      for (var b = a + 1; b < cands.length; b++) {
        var outB = wrong.filter(cands[b].out);
        for (var i = 0; i < outA.length; i++) {
          for (var j = 0; j < outB.length; j++) {
            if (outA[i] !== outB[j]) { return [{ c: cands[a], out: outA[i] }, { c: cands[b], out: outB[j] }]; }
          }
        }
      }
    }
    return null;
  }
  function cardEnglish(v, c, version) {
    var list = versions(v, c);
    return list[Math.min(version || 0, list.length - 1)] || "";
  }

  /* ------------------------------------------------------------ questions */
  /* (2.15) third, entry and synopsis: from chapter 12. (2.21) voice: from chapter 18, the passive's own turn */
  /* (2.22) fourth: from chapter 19, the fourth part (FOURTH_FROM) */
  /* (2.26.1) ptc and ptcen: from chapter 23, the participles (PTC_FROM) */
  /* (2.28.1) inf and infen: from chapter 25, the infinitives (INF_FROM) */
  /* (2.31.1) subj and subjname: from chapter 28, the present subjunctive (SUBJ_FROM) */
  var KINDS = ["en", "name", "tense", "number", "versions", "mood", "chart", "third", "entry", "synopsis", "voice", "fourth", "ptc", "ptcen", "inf", "infen"];
  KINDS = KINDS.concat(["subj", "subjname"]);   /* (2.31.1) */
  KINDS = KINDS.concat(["sup"]);   /* (2.41) from chapter 38, the two supines (SUP_FROM) */
  KINDS = KINDS.concat(["ger"]);   /* (2.42) from chapter 39, the gerund (GER_FROM) */
  function idOf(v, kind, cell) { return "v-" + v.id + "-" + kind + "-" + cell; }
  /* a small stable number from a text: the versions kind turns it into the version the prompt gives */
  function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) { h = (h * 31 + s.charCodeAt(i)) % 1000003; } return h; }
  /* a Latin card's key is its cell, never its form: a form can look like a case key (dō: dat) */
  function latinCards(list, v) { return list.map(function (c) { return { k: c, label: f(v, c), latin: true }; }); }
  function englishCard(v, c, C) {
    var o = { k: c, label: label(c, C), sub: en1(v, c) }, sh = shortLabel(c, C);
    if (sh && sh !== o.label) { o["short"] = sh; }
    return o;
  }
  /* the question's cards and clues: three wrong cards (two where only two are left) and two clues */
  function choose(v, target, C, mode, exclude, prefer, ver) {
    var pool = ranked(v, target, C, exclude);
    /* (2.15) chapter 12: the cards the kind of question allows (okCard12) */
    if (C >= PERF_FROM) { pool = pool.filter(function (c) { return okCard12(v, target, c, mode); }); }
    if (prefer) { pool = prefer(pool); }
    var size = Math.min(3, pool.length);
    if (size < 2) { return null; }
    for (var start = 0; start + size <= pool.length; start++) {
      /* the best cards first; if no two clues can rule out two of them, the last place goes to the next one */
      var pick = pool.slice(0, size - 1).concat([pool[size - 1 + start]]);
      var cl = pickClues(clueCandidates(v, target, C, mode, pick, ver), pick);
      if (cl) { return { wrong: pick, clues: cl }; }
    }
    return null;
  }
  function thatRulesOut(text) { return " That rules out " + text + "."; }
  function finish(o, v, cards, clues, outText) {
    o.clues = clues.map(function (x) { return { say: x.c.say + thatRulesOut(outText(x.out)), eliminates: cards[x.out] }; });
    return o;
  }
  /* ------------------------------------------------------------ (2.21) the passive's questions */
  /* (2.21) the passive's three kinds, apart from every older kind: en (the form from English), chart (one passive tense
     in six persons, one row empty) and voice (the active into the passive, the same tense and person: laudat to
     laudātur). question() sends a passive cell, and the kind voice, here; no older kind ever takes a passive cell, and
     no active question goes through here. The chart never asks laudō or moneō: the Notebook's passive charts show them.
     The texts: the tense signs in italic (-bā-, -bi-), the endings in bold; "here" where a statement holds only for
     the 1st and 2nd conjugations (the futures of chapter 21 have no -bi-); the slips laudāris (present) against
     laudāberis (future), -be- before -ris, -bu- only in the 3rd person plural, the active for the passive */
  var PASS_KINDS = ["en", "chart", "voice"];
  /* (2.24) nor agō, audiō or capiō: chapter 21's passive charts in the Notebook show them */
  var PASS_SHOWN = { "ch01-laudo": 1, "ch01-moneo": 1, "ch08-ago": 1, "ch10-audio": 1, "ch10-capio": 1 };
  /* (2.21) no passive question of any kind asks laudō: file(18)'s recap shows laudātur (its passive row), and a recap's
     example is never a question's answer */
  /* (2.24) nor agō: file(21)'s beat 2 and its recap show agitur and agētur */
  var PASS_RECAP = { "ch01-laudo": 1, "ch08-ago": 1 };
  /* the form of a cell, active or passive */
  function pf(v, c) { var d = form(v, c); return d ? d.f : null; }
  function activeOf(cell) { return PASS_OF[tenseOf(cell)] + "." + personOf(cell); }
  /* "3rd person singular of the present passive" */
  function passName(cell) { return PERSON[personOf(cell)] + " of the " + PASS_TENSE[tenseOf(cell)]; }
  /* the passive tense a card of the en kind takes: the present against the future (laudāris, laudāberis), the
     imperfect against the future (-bā- and -bi-), the future against the present in the 2nd person singular, else
     against the imperfect; the voice kind's, as the plan's laudātur: laudābātur: the present against the imperfect,
     the imperfect against the future, the future against the present */
  /* (2.24) in the third conjugation one long mark alone tells the 2nd person singular of the present passive from the
     future's: ageris, agēris. The two stand side by side only there, only in the kinds en and chart, and the why-not
     says which is which (pairSay); the kind voice takes the third tense in place of the pair (agēbāris beside agēris).
     No other two cards of a question differ in a long mark alone */
  function pass3(v) { return v.conj === "3" || v.conj === "4" || v.conj === "3-io"; }
  function longPair(v, a, b) {
    var ta = tenseOf(a), tb = tenseOf(b);
    return v.conj === "3" && !noVowel(v) && personOf(a) === "2s" && personOf(b) === "2s" && ((ta === "prespass" && tb === "futpass") || (ta === "futpass" && tb === "prespass"));   /* (2.34) ferris and ferēris differ by a vowel */
  }
  function pairSay(v, cell, card) { return !longPair(v, cell, card) ? "" : tenseOf(card) === "prespass" ? " Short " + la("-e-") + ": the present." : " Long " + la("-ē-") + ": the future."; }
  function passOther(cell, kind, v) {
    var t = tenseOf(cell), p = personOf(cell);
    if (kind === "voice" && longPair(v, cell, "prespass." + p)) { return "impfpass." + p; }
    if (kind === "voice") { return (t === "prespass" ? "impfpass" : t === "impfpass" ? "futpass" : "prespass") + "." + p; }
    return (t === "prespass" || t === "impfpass" ? "futpass" : p === "2s" ? "prespass" : "impfpass") + "." + p;
  }
  /* how a passive form is built, in its own letters */
  function passBuilt(v, cell) {
    if (pass3(v)) { return passBuilt3(v, cell); }
    var d = buildPass(v, cell), t = PASS_OF[tenseOf(cell)], p = personOf(cell), st = d.stem, vw = vowelOf(st);
    var stem = "the stem " + la(st + "-"), endB = "the ending " + end(d.end);
    if (d.drop) { return endB + " on " + la(st.slice(0, -1) + "-") + " (the stem’s " + la(vw) + " drops, as in " + la(v.headword) + ")."; }
    if (d.keep) { return stem + " and " + endB + " (the " + la(shortLast(vw)) + " stays, short, as in " + la(v.headword) + ")."; }
    if (t === "pres") {
      if (d.short) { return stem + " and " + endB + ", with a short " + la(shortLast(vw)) + " before it."; }
      return stem + " and " + endB + "." + (p === "2s" ? " No tense sign: the present. The future is " + la(pf(v, "futpass.2s")) + "." : "");
    }
    var sg = "the tense sign " + la("-" + d.as + "-");
    if (t === "impf") { return stem + ", " + sg + (d.short ? " (short before " + end(d.end) + ")" : "") + " and " + endB + "."; }
    var why = stem + ", " + sg + " and " + endB + ".";
    if (p === "1s" || p === "2s") { why += " Here the future’s " + la("-bi-") + " becomes " + la("-" + d.as + "-") + " before " + end(d.end) + "."; }
    if (p === "3p") { why += " Here only the 3rd person plural has " + la("-bu-") + "."; }
    return why;
  }
  /* (2.24) the same for the third, the fourth and the -iō conjugations: the stem, the vowel before the ending, the
     imperfect's sign -ēbā-, the ending. "Here" where a statement holds only for these families. No -bi- in the future */
  function passBuilt3(v, cell) {
    var d = buildPass(v, cell), t = PASS_OF[tenseOf(cell)], p = personOf(cell), four = d.fam === "4";
    var say = "the stem " + la(d.stem + "-") + (d.vow ? ", the vowel" + (d.vow.length > 1 ? "s " : " ") + la(d.vow) : "") + (d.as ? ", the tense sign " + la("-" + d.as + "-") : "") + " and the ending " + end(d.end);
    var notes = [];
    if (d.shortI) { notes.push("the " + la("ī") + " is short before another vowel"); }
    if (d.short) { notes.push("the " + la("a") + (d.shortI ? "" : " is short") + " before " + end(d.end)); }
    say += (notes.length ? " (" + notes.join(", ") + ")" : "") + ".";
    if (d.lost) { return say + " No vowel before " + end(d.end) + ": the present. The future is " + la(pf(v, "futpass." + p)) + "."; }   /* (2.34) ferris, fertur */
    if (t === "pres") {
      if (p === "2s") { say += (four ? " No tense sign: the present." : " Short " + la("-e-") + ": the present.") + " The future is " + la(pf(v, "futpass.2s")) + "."; }
      if (p === "3s" && four && !v.dep) { say += " Its " + la("ī") + " is long here, short in " + la(pf(v, "pres.3s")) + "."; }
      if (p === "3p") { say += " Here only the 3rd person plural has " + la("-u-") + "."; }
    } else if (t === "fut") {
      say += p === "1s" ? " Here only the 1st person singular of the future has " + la("-a-") + "." : p === "2s" ? " Long " + la("-ē-") + ": the future. The present is " + la(pf(v, "prespass.2s")) + "." :   /* (2.34) of ferō's family too: ferēris, ferris */
        p === "3p" ? " Here the future’s " + la("-ē-") + " is short before " + end(d.end) + "." : " Here the long " + la("-ē-") + " is the future’s.";
    }
    return say;
  }
  /* the why of a passive form; with its English, every version on one line (en, chart): "is praised, is being praised" */
  function passWhy(v, cell, withEn) { return la(pf(v, cell)) + " is the <b>" + passName(cell) + "</b>" + (withEn ? ", " + q(english(v, cell)) : "") + ": " + passBuilt(v, cell); }
  /* a clue on the tense: the present has no tense sign; the imperfect -bā-, (2.21) and where the answer d has -ba- (the
     1st person singular, the 3rd person plural) its own letters, in the words of its why: "the tense sign -ba- (short
     before -ntur)"; here the future -bi- */
  /* (2.24) of the third, the fourth and the -iō conjugations (d.fam) the letters before the ending, true of this form and
     false of the card the clue rules out: the present "-i- before -tur", "a short -e- before -ris"; the imperfect its
     -ēbā-; the future "a long -ē- before -tur", its first singular "-a- before -r and no tense sign" (agēbar has the sign) */
  function passSign3(cell, d) {
    var t = PASS_OF[tenseOf(cell)], p = personOf(cell), at = " before " + end(d.end);
    if (t === "impf") { return "the tense sign " + la("-" + d.as + "-") + (d.short ? " (short " + la("a") + at + ")" : ""); }
    if (t === "fut") { return p === "1s" ? la("-a-") + at + " and no tense sign" : (p === "3p" ? "a short " + la("-e-") : "a long " + la("-ē-")) + at; }
    if (d.lost) { return "no vowel" + at; }   /* (2.34) */
    return p === "1s" ? "the ending " + end(d.end) : p === "3p" ? la("-u-") + at : d.fam === "4" ? "a long " + la("-ī-") + at : (p === "2s" ? "a short " + la("-e-") : la("-i-")) + at;
  }
  function passSign(cell, d) {
    if (d && d.fam) { return passSign3(cell, d); }
    var t = PASS_OF[tenseOf(cell)];
    return t === "pres" ? "no tense sign" : t === "impf" ? (d && d.short ? "the tense sign " + la("-" + d.as + "-") + " (short before " + end(d.end) + ")" : "the tense sign " + la("-bā-")) : "the tense sign " + la("-bi-") + " (" + la("-bo-") + ", " + la("-be-") + ", " + la("-bu-") + ")";
  }
  function passTenseSay(lead, cell, d) { return lead + " the " + PASS_TENSE[tenseOf(cell)] + (PASS_OF[tenseOf(cell)] === "fut" || (d && d.fam) ? ": here it has " : ": it has ") + passSign(cell, d) + "."; }
  function numberWord(p) { return p.charAt(1) === "s" ? "singular" : "plural"; }
  function passQuestion(v, kind, cell, C) {
    if (!has(PASS_KINDS, kind) || own(PASS_RECAP, v.id)) { return null; }
    var pcs = passCells(v, C), acs = cells(v, C), src = null, target = cell;
    if (!pcs.length) { return null; }
    if (kind === "voice") {
      var m = /^([a-z]+\.[0-9a-z]+)>([a-z]+\.[0-9a-z]+)$/.exec(String(cell));
      if (!m) { return null; }
      src = m[1]; target = m[2];
      if (!has(PASS_T, tenseOf(target)) || src !== activeOf(target) || !has(acs, src)) { return null; }
      /* (2.24) nor a start form that is another cell's too: dēfendit, dēfendimus are the present and the perfect */
      if (pass3(v) && twin(v, src, C)) { return null; }
    }
    if (!has(pcs, target)) { return null; }
    if (kind === "chart" && own(PASS_SHOWN, v.id)) { return null; }
    /* (2.24) nor the imperfect's 2nd person singular of the third conjugation in the chart kind: ageris and agēris would
       both be wrong cards there; the two stand together only where one of them is the answer */
    if (kind === "chart" && v.conj === "3" && target === "impfpass.2s") { return null; }
    var T = tenseOf(target), p = personOf(target), d = buildPass(v, target), right = d.f, id = idOf(v, kind, cell);
    var act = activeOf(target), num = T + "." + otherNumber(p), oth = passOther(target, kind, v);
    /* the chart's cards are outside it: the active of the empty row and the two other passive tenses of its person */
    var wrong = kind === "chart" ? [act].concat(PASS_T.filter(function (t) { return t !== T; }).map(function (t) { return t + "." + p; })) : [act, num, oth];
    if (!has(acs, act) || wrong.slice(1).some(function (c) { return !has(pcs, c); })) { return null; }
    var cards = [target].concat(wrong).map(function (c) { return { k: c, label: pf(v, c), latin: true }; });
    var o = { id: id, type: "choice", shuffle: true, prompt: "", options: cards, answer: target, why: "", whyNot: {} }, keyOf = {}, clues;
    var en0 = cap(en1(v, target));
    if (kind === "en") {
      o.prompt = "Which form of " + named(v) + " means " + q(en1(v, target)) + "?";
      o.why = passWhy(v, target, true);
      o.whyNot[act] = q(en0) + " is the passive: the subject receives the action. " + la(pf(v, act)) + " is the active: " + q(en1(v, act)) + ".";
      /* (2.21) "Here": the ending holds for this form only (the active's "you (pl.)" has -tis, the imperfect's "I" -r) */
      o.whyNot[num] = la(pf(v, num)) + " is the " + PERSON[personOf(num)] + ": " + q(en1(v, num)) + ". Here " + q(WHO[p]) + " has " + end(d.end) + ".";
      o.whyNot[oth] = q(en0) + " is the " + PASS_TENSE[T] + ". " + la(pf(v, oth)) + " is the " + PASS_TENSE[tenseOf(oth)] + ": " + q(en1(v, oth)) + "." + pairSay(v, target, oth);
      clues = [{ say: q(cap(WHO[p])) + " is " + numberWord(p) + ".", out: num }, { say: passTenseSay(q(en0) + " is", target, d), out: oth }];
    } else if (kind === "voice") {
      var from = pf(v, src);
      o.prompt = "Put " + la(from) + " into the <b>passive</b>. Keep the tense, the person and the number.";
      o.why = "Same tense, person and number, now passive: " + la(from) + ", " + q(en1(v, src)) + ", becomes " + la(right) + ", " + q(english(v, target)) + ". " + passWhy(v, target);
      /* (2.21) "Its passive": this form's passive, not the passive as a whole (six endings, and none in chapter 19's perfect) */
      o.whyNot[act] = la(from) + " is the form you started from, the active: " + q(en1(v, act)) + ". Its passive has " + end(d.end) + ".";
      o.whyNot[num] = la(pf(v, num)) + " is the " + PERSON[personOf(num)] + ": " + q(en1(v, num)) + ". Keep the number: " + q(WHO[p]) + ", " + end(d.end) + ".";
      o.whyNot[oth] = la(pf(v, oth)) + " is the " + PASS_TENSE[tenseOf(oth)] + ": " + q(en1(v, oth)) + ". Keep the tense: the " + TENSE[PASS_OF[T]] + ".";
      clues = [{ say: "Keep the number: " + la(from) + " is " + numberWord(p) + ".", out: num }, { say: "Keep the tense: the " + PASS_TENSE[T] + (PASS_OF[T] === "fut" || d.fam ? " here has " : " has ") + passSign(target, d) + ".", out: oth }];
    } else {
      o.prompt = "Which form fills the empty row of this chart of " + named(v) + ", " + q(v.en.v) + "?";
      o.chart = { title: "The <b>" + PASS_TENSE[T] + "</b> of " + la(v.headword), caption: "The " + PASS_TENSE[T] + " of " + v.headword, tense: T, verb: v.id,
        rows: P.map(function (x) { var r = { p: x, who: WHO[x], label: PERSON[x], form: pf(v, T + "." + x) }; if (T + "." + x === target) { r.gap = true; } return r; }) };
      o.why = passWhy(v, target, true);
      wrong.forEach(function (c) {
        o.whyNot[c] = c === act ? la(pf(v, c)) + " is the active: " + q(en1(v, c)) + ". The chart is of the " + PASS_TENSE[T] + "." :
          la(pf(v, c)) + " is the " + PASS_TENSE[tenseOf(c)] + ": " + q(en1(v, c)) + "." + pairSay(v, target, c) + " The chart is of the " + PASS_TENSE[T] + ".";
      });
      clues = [{ say: "Every row of this chart is passive.", out: act }, { say: passTenseSay("The chart is of", target, d), out: wrong[2] }];
    }
    wrong.forEach(function (c) { keyOf[c] = c; });
    return finish(o, v, keyOf, clues.map(function (x) { return { c: { say: x.say }, out: x.out }; }), function (c) { return la(pf(v, c)); });
  }
  /* ------------------------------------------------------------ (2.31.1) the present subjunctive's questions */
  /* (2.31.1) the subjunctive's two kinds, apart from every older kind, from chapter 28 (SUBJ_FROM). subj: the
     indicative into the subjunctive, the same tense, person, number and voice (terret to terreat, dūcitur to
     dūcātur), on Latin cards: the answer, the form the question starts from, the answer's other number, and the
     future of the same person and voice (in the third, the fourth and the -iō conjugations one vowel apart: dūcet,
     dūcat), or the imperfect where the future is the same form (dūcam, dūcar: the first person singular of those
     three). subjname: the form into its name ("Which mood and tense of dūcō, dūcere is dūcat?"), on four cards that
     are the same in every question (MOOD_LABEL); the form asked is any of the four in one person and voice, never
     the headword, a form that is two of the four (dūcam) or an indicative that stands in another cell of its verb
     (dēfendit). question() sends both kinds here; no older kind takes a cell of the subjunctive. No text gives a
     subjunctive an English: it has none of its own. Neither kind asks laudō, moneō, agō, audiō or capiō
     (SUBJ_SHOWN): the Notebook's charts of the present subjunctive show them, and file(28)'s third beat four of them.
     A round of ten has one question of each kind (SUBJ_ROUND: mix) */
  var SUBJ_KINDS = ["subj", "subjname"];
  var SUBJ_ROUND = 2;
  var SUBJ_SHOWN = { "ch01-laudo": 1, "ch01-moneo": 1, "ch08-ago": 1, "ch10-audio": 1, "ch10-capio": 1 };
  /* the four names of the kind subjname, by what a cell is (moodOf) */
  var MOODS = ["subj", "pres", "fut", "impf"];
  var MOOD_LABEL = { subj: "Present subjunctive", pres: "Present indicative", fut: "Future indicative", impf: "Imperfect indicative", isubj: "Imperfect subjunctive",
    /* (2.33) and five of the perfect system, from chapter 30 */
    pfsubj: "Perfect subjunctive", plsubj: "Pluperfect subjunctive", perf: "Perfect indicative", plup: "Pluperfect indicative", futp: "Future perfect indicative" };
  var MOOD_LOW = { subj: "present subjunctive", pres: "present indicative", fut: "future indicative", impf: "imperfect indicative", isubj: "imperfect subjunctive",
    pfsubj: "perfect subjunctive", plsubj: "pluperfect subjunctive", perf: "perfect indicative", plup: "pluperfect indicative", futp: "future perfect indicative" };
  /* what a cell is among the four ("subj", "pres", "fut", "impf"; a passive cell by its tense); whether it is passive;
     and the cell of one of the four in a person and a voice */
  /* (2.32) and a fifth, "isubj", the imperfect subjunctive, from chapter 29 */
  function moodOf(cell) { var t = tenseOf(cell); return has(ISUBJ_T, t) ? "isubj" : has(SUBJ_T, t) ? "subj" : own(PASS_OF, t) ? PASS_OF[t] : t; }
  function passiveCell(cell) { var t = tenseOf(cell); return t === "subjpass" || t === "isubjpass" || own(PASS_OF, t); }
  function moodCell(m, p, pass) { return (m === "subj" ? (pass ? "subjpass" : "subj") : m === "isubj" ? (pass ? "isubjpass" : "isubj") : pass ? m + "pass" : m) + "." + p; }
  /* how a form of the present subjunctive is built, in the words of the older texts: the stem, the vowel as the form
     writes it, and the ending; then what becomes of the stem's own vowel (the first conjugation's drops out, the
     second keeps its e, short; the fourth's ī is short before another vowel); an -iō verb goes like audiō */
  function subjBuilt(v, cell, d) {
    /* (2.32) sum: the stem s-, the vowel i, the ending; possum: pos- and that form of sum */
    if (d.irr) {
      return isPossum(v) ? la("pos-") + " and " + la(SUM_SUBJ[P.indexOf(personOf(cell))]) + ", the present subjunctive of " + la("sum") + "." :
        "the stem " + la("s-") + ", the vowel " + la(d.as) + " and the ending " + end(d.end) + ".";
    }
    /* (2.35) velim, nōlim, mālim: beside sum's form of the same person */
    if (d.velle) { return "the stem " + la(d.stem + "-") + ", the vowel " + la(d.as) + " and the ending " + end(d.end) + ", like " + la(SUM_SUBJ[P.indexOf(personOf(cell))]) + " of " + la("sum") + "."; }
    var a = v.conj === "1" ? (d.short ? "e" : "ē") : (d.short ? "a" : "ā"), audio = byId("ch10-audio"), like = audio && audio !== v ? pf(audio, cell) : null;
    var s = "the stem " + la(d.stem + "-") + (v.conj === "3-io" ? ", the vowels " + la("i" + a) : ", the vowel " + la(a)) + " and the ending " + end(d.end);
    if (v.conj === "1") { return s + "; the " + la(d.stem.slice(-1)) + " of the stem drops out before the " + la(a) + "."; }
    if (isGo(v)) { return "the stem " + la(d.stem + "-") + ", which is " + la(goAway(v) + "e-") + " before " + la("a") + ", the vowel " + la(a) + " and the ending " + end(d.end) + "."; }   /* (2.40) */
    if (v.conj === "2") { return s + "; the stem keeps its " + la("e") + ", short, before the " + la(a) + "."; }
    if (isBecome(v)) { return s + "; here the " + la("ī") + " stays long before another vowel."; }   /* (2.39) */
    if (v.conj === "4") { return s + "; the " + la("ī") + " is short before another vowel."; }
    if (v.conj === "3-io") { return s + (like ? "; like " + la(like) + "." : "."); }
    return s + ".";
  }
  function subjWhy(v, cell, d) { return la(d.f) + " is the <b>" + PERSON[personOf(cell)] + " of the present subjunctive" + (d.pass ? " passive" : "") + "</b>: " + subjBuilt(v, cell, d); }
  /* (2.32) how a form of the imperfect subjunctive is built, in the words of the Notebook's chart: the infinitive and
     the ending; and where the infinitive's last e is long, that too */
  /* (2.39) fierem has no infinitive inside (that is fierī), but fiere- */
  function isubjBuilt(d) { return (d.fio ? la("fiere-") : "the infinitive " + la(d.inf)) + " and the ending " + end(d.end) + (d.short ? "." : "; the last " + la("e") + (d.fio ? "" : " of the infinitive") + " is long before it."); }
  function isubjWhy(v, cell, d) { return la(d.f) + " is the <b>" + PERSON[personOf(cell)] + " of the imperfect subjunctive" + (d.pass ? " passive" : "") + "</b>: " + isubjBuilt(d); }
  /* (2.32) the kind subj on the imperfect, from chapter 29: the imperfect indicative into the imperfect subjunctive,
     the same person, number and voice (dūcēbat to dūceret, dūcēbātur to dūcerētur), on Latin cards: the answer, the
     form the question starts from, the answer's other number, and the present subjunctive of the same person and
     voice (the tense to keep). The prompt is the present's, word for word */
  function isubjQuestion(v, src, target, C, scs, ics, known, id) {
    var p = personOf(target), pass = passiveCell(target), keyOf = {};
    if (!has(ics, target) || src !== moodCell("impf", p, pass) || !known(src)) { return null; }
    var d = buildISubj(v, target), right = d.f, from = pf(v, src), num = moodCell("isubj", otherNumber(p), pass), oth = moodCell("subj", p, pass);
    if (!has(ics, num) || !has(scs, oth)) { return null; }
    var wrong = [src, num, oth], labels = [target].concat(wrong).map(function (c) { return pf(v, c); });
    if (labels.some(function (x, k) { return x === null || labels.indexOf(x) !== k; })) { return null; }
    var o = { id: id, type: "choice", shuffle: true, prompt: "", options: [target].concat(wrong).map(function (x) { return { k: x, label: pf(v, x), latin: true }; }), answer: target, why: "", whyNot: {} };
    var en0 = q(en1(v, src));
    o.prompt = "Put " + la(from) + " into the <b>subjunctive</b>. Keep the tense, the person and the number.";
    o.why = "Same tense, person and number, now subjunctive: " + la(from) + ", " + en0 + ", becomes " + la(right) + ". " + isubjWhy(v, target, d);
    /* the start form's why-not without its English: the why beside it gives that, and with it the longest forms of
       the passive made a text longer than any of the older kinds */
    o.whyNot[src] = la(from) + " is the form you started from, the indicative. Its subjunctive is " + (d.fio ? la("fiere-") : "the infinitive " + la(d.inf)) + " and " + end(d.end) + ".";
    o.whyNot[num] = la(pf(v, num)) + " is the " + PERSON[personOf(num)] + ". Keep the number: " + q(WHO[p]) + ", " + end(d.end) + ".";
    o.whyNot[oth] = la(pf(v, oth)) + " is the present subjunctive. Keep the tense: the imperfect has " + (d.fio ? la("fiere-") + " inside." : "the whole infinitive, " + la(d.inf) + ", inside.");
    var clues = [{ say: "Keep the number: " + la(from) + " is " + numberWord(p) + ".", out: num },
      { say: d.fio ? "Keep the tense: the imperfect subjunctive has a short " + la("i") + " here." : "Keep the tense: the imperfect subjunctive has the whole infinitive inside.", out: oth }];
    wrong.forEach(function (c) { keyOf[c] = c; });
    return finish(o, v, keyOf, clues.map(function (x) { return { c: { say: x.say }, out: x.out }; }), function (c) { return la(pf(v, c)); });
  }
  /* (2.33) how a form of the perfect or of the pluperfect subjunctive is built, in the words of the Notebook's
     charts: the third part without its -ī, and -erim; the perfect infinitive and the ending (and where that
     infinitive's last e is long, that too) */
  function pfsubjBuilt(d) {
    return d.plsubj ? "the perfect infinitive " + la(d.inf) + " and the ending " + end(d.end) + (d.short ? "." : "; the last " + la("e") + " of the infinitive is long before it.") :
      "the third part " + la(d.third) + " without its " + end("ī") + ", and " + end(d.tail) + ".";
  }
  function pfsubjWhy(v, cell, d) { return la(d.f) + " is the <b>" + PERSON[personOf(cell)] + " of the " + (d.plsubj ? "pluperfect" : "perfect") + " subjunctive</b>: " + pfsubjBuilt(d); }
  /* (2.33) is a question of the two kinds on the perfect system (dūxit to dūxerit, dūxerat to dūxisset; the name of
     dūxit, dūxerim, dūxerat or dūxisset)? */
  function perfQ(x) { var m = moodOf(String(x.cell).split(">").pop()); return m === "pfsubj" || m === "plsubj" || m === "perf" || m === "plup"; }
  /* (2.33) the kind subj on the perfect and the pluperfect, from chapter 30: the indicative into the subjunctive of
     the same tense, person and number (dūxit to dūxerit, dūxerat to dūxisset), on Latin cards: the answer, the form
     the question starts from, the answer's other number, and the other of the two tenses in the same person (the
     tense to keep). Never from a start form that is another cell's too (dēfendit: the present and the perfect).
     No card is the future perfect: dūxerit is that too. The prompt is the present's, word for word */
  function pfsubjQuestion(v, src, target, C, xcs, known, id) {
    var p = personOf(target), T = tenseOf(target), keyOf = {};
    if (!has(xcs, target) || src !== (T === "pfsubj" ? "perf" : "plup") + "." + p || !known(src) || twin(v, src, C)) { return null; }
    var d = buildPfSubj(v, target), right = d.f, from = pf(v, src), num = T + "." + otherNumber(p), oth = (T === "pfsubj" ? "plsubj" : "pfsubj") + "." + p;
    if (!has(xcs, num) || !has(xcs, oth)) { return null; }
    var wrong = [src, num, oth], labels = [target].concat(wrong).map(function (c) { return pf(v, c); });
    if (labels.some(function (x, k) { return x === null || labels.indexOf(x) !== k; })) { return null; }
    var o = { id: id, type: "choice", shuffle: true, prompt: "", options: [target].concat(wrong).map(function (x) { return { k: x, label: pf(v, x), latin: true }; }), answer: target, why: "", whyNot: {} };
    var en0 = q(en1(v, src));
    o.prompt = "Put " + la(from) + " into the <b>subjunctive</b>. Keep the tense, the person and the number.";
    o.why = "Same tense, person and number, now subjunctive: " + la(from) + ", " + en0 + ", becomes " + la(right) + ". " + pfsubjWhy(v, target, d);
    /* the start form's why-not without its English, as the imperfect's */
    o.whyNot[src] = la(from) + " is the form you started from, the indicative. Its subjunctive is " + (d.plsubj ? "the perfect infinitive " + la(d.inf) + " and " + end(d.end) : "the stem " + la(d.stem + "-") + " and " + end(d.tail)) + ".";
    o.whyNot[num] = la(pf(v, num)) + " is the " + PERSON[personOf(num)] + ". Keep the number: " + q(WHO[p]) + ", " + end(d.end) + ".";
    o.whyNot[oth] = la(pf(v, oth)) + " is the " + (d.plsubj ? "perfect" : "pluperfect") + " subjunctive. Keep the tense: the " +
      (d.plsubj ? "pluperfect has the whole perfect infinitive, " + la(d.inf) + ", inside." : "perfect has " + end(d.tail) + " after the stem " + la(d.stem + "-") + ".");
    var clues = [{ say: "Keep the number: " + la(from) + " is " + numberWord(p) + ".", out: num },
      { say: d.plsubj ? "Keep the tense: the pluperfect subjunctive has the perfect infinitive inside." : "Keep the tense: the perfect subjunctive has " + sign("eri") + " after the stem.", out: oth }];
    wrong.forEach(function (c) { keyOf[c] = c; });
    return finish(o, v, keyOf, clues.map(function (x) { return { c: { say: x.say }, out: x.out }; }), function (c) { return la(pf(v, c)); });
  }
  function subjQuestion(v, kind, cell, C) {
    if (!has(SUBJ_KINDS, kind) || !(C >= SUBJ_FROM) || own(SUBJ_SHOWN, v.id)) { return null; }
    var scs = subjCells(v, C), acs = cells(v, C), pcs = passCells(v, C), ics = isubjCells(v, C), xcs = pfsubjCells(v, C);   /* (2.32) ics; (2.33) xcs */
    if (!scs.length) { return null; }
    var known = function (c) { return has(scs, c) || has(ics, c) || has(xcs, c) || has(acs, c) || has(pcs, c); };
    var o, keyOf = {}, clues, p, pass, id = idOf(v, kind, cell);
    if (kind === "subj") {
      var m = /^([a-z]+\.[0-9a-z]+)>([a-z]+\.[0-9a-z]+)$/.exec(String(cell));
      if (!m) { return null; }
      var src = m[1], target = m[2];
      /* (2.32) a cell of the imperfect subjunctive: its own question */
      if (has(ISUBJ_T, tenseOf(target))) { return isubjQuestion(v, src, target, C, scs, ics, known, id); }
      /* (2.33) a cell of the perfect or the pluperfect subjunctive: its own question */
      if (has(PFSUBJ_T, tenseOf(target))) { return pfsubjQuestion(v, src, target, C, xcs, known, id); }
      p = personOf(target); pass = passiveCell(target);
      /* from the present of the same person and voice; never a start form that is another cell's too (dēfendit) */
      if (!has(scs, target) || src !== moodCell("pres", p, pass) || !known(src) || twin(v, src, C)) { return null; }
      var d = buildSubj(v, target), right = d.f, from = pf(v, src), num = moodCell("subj", otherNumber(p), pass), fut = moodCell("fut", p, pass);
      /* the fourth card: the future of the same person, or the imperfect where the future is the same form (dūcam) */
      var oth = pf(v, fut) === right ? moodCell("impf", p, pass) : fut, isFut = oth === fut, near = isFut && pass3(v);
      if (!has(scs, num) || !known(oth)) { return null; }
      var wrong = [src, num, oth], labels = [target].concat(wrong).map(function (c) { return pf(v, c); });
      if (labels.some(function (x, k) { return x === null || labels.indexOf(x) !== k; })) { return null; }
      o = { id: id, type: "choice", shuffle: true, prompt: "", options: [target].concat(wrong).map(function (x) { return { k: x, label: pf(v, x), latin: true }; }), answer: target, why: "", whyNot: {} };
      var en0 = q(en1(v, src)), at = " before " + end(d.end), othName = pass ? PASS_TENSE[tenseOf(oth)] : TENSE[tenseOf(oth)], dF = near ? form(v, fut) : null;
      o.prompt = "Put " + la(from) + " into the <b>subjunctive</b>. Keep the tense, the person and the number.";
      o.why = "Same tense, person and number, now subjunctive: " + la(from) + ", " + en0 + ", becomes " + la(right) + ". " + subjWhy(v, target, d) + (isFut ? "" : " It is the future too: " + q(en1(v, fut)) + ".");
      o.whyNot[src] = la(from) + " is the form you started from, the indicative: " + en0 + ". Its subjunctive has " + (d.velle ? la(d.stem + "-") + " and " : "") + la(d.as) + at + ".";   /* (2.35) vel- and ī */
      o.whyNot[num] = la(pf(v, num)) + " is the " + PERSON[personOf(num)] + ". Keep the number: " + q(WHO[p]) + ", " + end(d.end) + ".";
      /* the future of the third, the fourth and the -iō conjugations by its letters there, as the form writes them:
         e or ē (dūcet, dūcēs), ie or iē (audiet, capiēs) */
      o.whyNot[oth] = la(pf(v, oth)) + " is the " + othName + (near ? ", with " + la((isBecome(v) ? "ī" : v.conj === "4" ? "i" : "") + dF.vow) : "") + ": " + q(en1(v, oth)) + ". Keep the tense: the present.";
      clues = [{ say: "Keep the number: " + la(from) + " is " + numberWord(p) + ".", out: num },
        /* (2.32) sum and possum: the stem of their imperfect and future, which the card to rule out has (erit, poterit) */
        { say: d.irr ? "Keep the tense: " + la(isPossum(v) ? "poter-" : "er-") + " marks the imperfect and the future of " + la(v.headword) + "." : near ? "Keep the tense: the present subjunctive here has " + la(d.as) + at + "." : "Keep the tense: the present subjunctive has no tense sign.", out: oth }];
      wrong.forEach(function (c) { keyOf[c] = c; });
      return finish(o, v, keyOf, clues.map(function (x) { return { c: { say: x.say }, out: x.out }; }), function (c) { return la(pf(v, c)); });
    }
    /* subjname */
    var tg = String(cell), mood = moodOf(tg);
    p = personOf(tg); pass = passiveCell(tg);
    /* (2.32) from chapter 29 five names and still four cards. A form of the imperfect (dūcēbat, dūceret) has the two
       imperfects, the present subjunctive and the indicative nearest to that (the present of the first and second
       conjugations and of sum and possum, the future of the others); a form of the present or the future has the
       three names it had and the imperfect subjunctive in the place of the imperfect indicative. Chapter 28 keeps
       its four (MOODS) */
    var late = C >= ISUBJ_FROM && ics.length > 0, setI = late && (mood === "impf" || mood === "isubj");
    /* (2.33) from chapter 30 two more sets of four names. A form of the perfect (dūxī, dūxerim) has the two perfects,
       the pluperfect subjunctive and, in the first person singular, the future perfect (dūxerō beside dūxerim: the
       two the book tells apart there), in the other persons the pluperfect indicative (the future perfect differs
       from the perfect subjunctive by a long mark alone there, or not at all). A form of the pluperfect (dūxerat,
       dūxisset) has the two pluperfects, the perfect subjunctive and the imperfect subjunctive, which is built the
       same way on the other infinitive (dūceret, dūxisset) */
    var late30 = C >= PFSUBJ_FROM && xcs.length > 0, setP = late30 && (mood === "pfsubj" || mood === "perf"), setL = late30 && (mood === "plsubj" || mood === "plup"), setX = setP || setL;
    var names = !late ? MOODS : setP ? ["pfsubj", "perf", "plsubj", p === "1s" ? "futp" : "plup"] : setL ? ["plsubj", "plup", "pfsubj", "isubj"] :
      setI ? ["isubj", "impf", "subj", pass3(v) ? "fut" : "pres"] : ["subj", "pres", "fut", "isubj"];
    if (!has(names, mood) || !has(P, p) || tg !== moodCell(mood, p, pass)) { return null; }
    var four = names.map(function (k) { return moodCell(k, p, pass); });
    if (four.some(function (c) { return !known(c); })) { return null; }
    var forms = four.map(function (c) { return pf(v, c); }), F = forms[names.indexOf(mood)];
    /* never the headword, a form that is two of the four (dūcam: the future and the subjunctive), or an indicative
       that stands in another cell of its verb too (dēfendit: the present and the perfect) */
    /* (2.32) a form of the imperfect: its three other names may share a form among themselves (dūcam is the present
       subjunctive and the future), never with the form asked */
    if ((setI || setX) && (F === null || forms.some(function (x, k) { return x === null || (x === F && four[k] !== tg); }))) { return null; }
    if (!setI && !setX && (F === v.headword || forms.some(function (x, k) { return x === null || forms.indexOf(x) !== k; }) || (mood !== "subj" && twin(v, tg, C)))) { return null; }
    /* (2.33) a form of the perfect system: never an indicative that stands in another cell of its verb too (dēfendit:
       the present and the perfect), never a perfect subjunctive that is the future perfect too (dūxerit, dūxerint) */
    if (setX && ((mood === "perf" && twin(v, tg, C)) || (mood === "pfsubj" && F === pf(v, "futp." + p)))) { return null; }
    var sub = moodCell("subj", p, pass), dS = buildSubj(v, sub), sv = la(dS.as), low = function (c) { return MOOD_LOW[moodOf(c)]; };   /* (2.32) the present subjunctive's cell by its name (it was four[0]) */
    var others = four.filter(function (c) { return c !== tg; });
    o = { id: id, type: "choice", shuffle: true, prompt: "Which mood and tense of " + named(v) + " is " + la(F) + "?", options: four.map(function (c) { return { k: c, label: MOOD_LABEL[moodOf(c)] }; }), answer: tg, why: "", whyNot: {} };
    if (setX) {
      /* (2.33) a form of the perfect or the pluperfect: the subjunctive by how it is built, the indicative by its
         English; each wrong name by the form it would be. A perfect subjunctive with the long ī (the second person
         singular, the first and second plural) names the future perfect's short i too */
      var xsub = four[0], dX = buildPfSubj(v, xsub), xn = setL ? "pluperfect" : "perfect";
      if (mood === moodOf(xsub)) {
        var fp = !setL && !dX.short ? pf(v, "futp." + p) : null;
        o.why = pfsubjWhy(v, tg, dX) + " The " + xn + " indicative is " + la(forms[1]) + "." + (fp && fp !== F ? " The future perfect is " + la(fp) + ", with a short " + la("i") + "." : "");
        others.forEach(function (c) { o.whyNot[c] = "The " + low(c) + " would be " + la(pf(v, c)) + ". But " + la(F) + " has " + (setL ? "the whole perfect infinitive " + la(dX.inf) + " inside" : end(dX.tail) + " after the stem " + la(dX.stem + "-")) + ": the " + xn + " subjunctive."; });
      } else {
        o.why = la(F) + " is the <b>" + xn + " indicative</b>: " + q(en1(v, tg)) + ". The " + xn + " subjunctive would be " + la(forms[0]) + ", " + (setL ? "the perfect infinitive and an ending." : "the stem " + la(dX.stem + "-") + " and " + end(dX.tail) + ".");
        others.forEach(function (c) {
          o.whyNot[c] = c === xsub ? "The " + xn + " subjunctive would be " + la(forms[0]) + ", " + (setL ? "the perfect infinitive and an ending" : "the stem " + la(dX.stem + "-") + " and " + end(dX.tail)) + ". But " + la(F) + " is the " + xn + " indicative." :
            "The " + low(c) + " would be " + la(pf(v, c)) + ". But " + la(F) + " is the " + xn + " indicative.";
        });
      }
    } else if (setI) {
      /* (2.32) a form of the imperfect: the subjunctive by how it is built (the infinitive inside), the indicative by
         its English; each wrong name by the form it would be */
      var isub = four[0], dI = buildISubj(v, isub), inI = dI.fio ? la("fiere-") : "the infinitive";   /* (2.39) */
      if (mood === "isubj") {
        o.why = isubjWhy(v, tg, dI) + " The imperfect indicative is " + la(forms[1]) + ".";
        others.forEach(function (c) { o.whyNot[c] = "The " + low(c) + " would be " + la(pf(v, c)) + ". But " + la(F) + " has " + (dI.fio ? inI : "the whole infinitive " + la(dI.inf)) + " inside: the imperfect subjunctive."; });
      } else {
        o.why = la(F) + " is the <b>imperfect indicative</b>" + (pass ? ", passive" : "") + ": " + q(en1(v, tg)) + ". The imperfect subjunctive would be " + la(forms[0]) + ", " + inI + " and an ending.";
        others.forEach(function (c) {
          o.whyNot[c] = c === isub ? "The imperfect subjunctive would be " + la(forms[0]) + ", " + inI + " and an ending. But " + la(F) + " is the imperfect indicative." :
            "The " + low(c) + " would be " + la(pf(v, c)) + ". But " + la(F) + " is the imperfect indicative.";
        });
      }
    } else if (mood === "subj") {
      o.why = subjWhy(v, tg, dS) + " The indicative is " + la(forms[1]) + (pass3(v) ? ", the future " + la(forms[2]) : "") + ".";
      others.forEach(function (c) { o.whyNot[c] = moodOf(c) === "isubj" ? "The imperfect subjunctive would be " + la(pf(v, c)) + ". But " + la(F) + " has no " + (isBecome(v) ? la("fiere-") : "infinitive") + " inside: the present subjunctive." : "The " + low(c) + " would be " + la(pf(v, c)) + ". But " + la(F) + " has " + (dS.irr ? (isPossum(v) ? la(SUM_SUBJ[P.indexOf(p)]) + " inside" : la("s-") + " and " + sv) : dS.velle ? la(dS.stem + "-") + " and " + sv : sv) + ": the present subjunctive."; });
    } else {
      /* a present of the first or second conjugation: its a or e is the stem's own, no sign of a mood (laudat is
         no agat, monet no laudet), named as the form writes it (the ē of tenēs, the e of tenet); not said of the
         first person singular, whose passive shows none (vocor) */
      var own12 = mood === "pres" && p !== "1s" && (v.conj === "1" || v.conj === "2") ? (isGo(v) && p === "3p" ? " The stem " + la(dS.stem + "-") + " is " + la(goAway(v) + "e-") + " before the " + la("u") + "." :   /* (2.40) eunt */
        " The " + la(F.charAt(F.length - dS.end.length - 1)) + " before the ending is the stem’s own: " + la(dS.stem + "-") + ".") : "";
      o.why = la(F) + " is the <b>" + low(tg) + "</b>" + (pass ? ", passive" : "") + ": " + q(en1(v, tg)) + "." + own12 + " The present subjunctive would be " + la(forms[0]) + ", with " + sv + ".";
      others.forEach(function (c) {
        o.whyNot[c] = c === sub ? "The present subjunctive would be " + la(forms[0]) + ", with " + sv + ". But " + la(F) + " is the " + low(tg) + "." :
          "The " + low(c) + " would be " + la(pf(v, c)) + ". But " + la(F) + " is the " + low(tg) + ".";
      });
    }
    /* two clues, on the two cards farthest from the form; the nearest stays for the player: for a subjunctive the
       present indicative of the first and second conjugations (terret, terreat) and the future of the others
       (dūcet, dūcat); for an indicative the subjunctive */
    var stay = mood === "subj" ? (pass3(v) ? four[2] : four[1]) : sub;
    /* (2.32) a form of the imperfect: the other imperfect stays (dūcēbat beside dūceret) */
    if (setI) { stay = mood === "isubj" ? four[1] : four[0]; }
    /* (2.33) a form of the perfect or the pluperfect: the other mood of its tense stays (dūxit beside dūxerit) */
    if (setX) { stay = mood === moodOf(four[0]) ? four[1] : four[0]; }
    clues = others.filter(function (c) { return c !== stay; }).map(function (c) { return { say: "The " + low(c) + " would be " + la(pf(v, c)) + ".", out: c }; });
    others.forEach(function (c) { keyOf[c] = c; });
    return finish(o, v, keyOf, clues.map(function (x) { return { c: { say: x.say }, out: x.out }; }), function (c) { return "<b>" + MOOD_LABEL[moodOf(c)] + "</b>"; });
  }
  /* (2.31.1) the kind subjname asks a subjunctive in half of its questions, the indicative nearest to it (the present
     of the first and second conjugations, the future of the others) in a third, and each of the other two in one
     of twelve */
  function subjNameWeight(x) {
    var m = moodOf(x.cell);
    /* (2.32) the imperfect subjunctive weighs 1: from chapter 29 it stands beside the imperfect indicative alone
       (draw: one of a round's two questions is on the imperfect), which keeps its 0.5, so two in three are the
       subjunctive */
    /* (2.33) the perfect and the pluperfect subjunctive weigh 1 too, the perfect and the pluperfect indicative 0.5:
       from chapter 30 one of a round's two questions is on those four names alone (draw: pfKind) */
    return m === "subj" ? 3 : m === "isubj" || m === "pfsubj" || m === "plsubj" ? 1 : m === (pass3(x.v) ? "fut" : "pres") ? 2 : 0.5;
  }
  /* (2.31.1) the vowel of a verb's present subjunctive, in the words of “we fear a liar”: e, ea, a, ia. A round's two
     questions on the subjunctive are on two of the four (draw: SUBJ_VOWELS_APART). And among the older verbs each of
     the four weighs the same in a kind, however many verbs have it (weightsSubjVowel): the fourth conjugation and
     the -iō verbs are few, and their ia is the one a class would meet least */
  var SUBJ_VOWELS_APART = true;
  /* (2.32) and a fifth, the i of sum and possum (sim, possim), from chapter 29; (2.35) and of volō, nōlō and mālō */
  function subjVowel(v) { return irr(v) || isVelle(v) ? "i" : v.conj === "1" ? "e" : v.conj === "2" ? "ea" : v.conj === "3" ? "a" : "ia"; }
  /* (2.32) is a question of the two kinds on the imperfect (dūcēbat to dūceret; the name of dūcēbat or dūceret)? */
  function impfQ(x) { var m = moodOf(String(x.cell).split(">").pop()); return m === "isubj" || m === "impf"; }
  function weightsSubjVowel(list, w) {
    var sum = {};
    list.forEach(function (x, i) { var k = subjVowel(x.v); sum[k] = (sum[k] || 0) + w[i]; });
    return w.map(function (y, i) { var t = sum[subjVowel(list[i].v)]; return t > 0 ? y / t : y; });
  }
  /* (2.23) does another cell of the verb in chapter C have the same form? (TWINS: once a verb and chapter) */
  var TWINS = {};
  function twin(v, cell, C) {
    var k = v.id + "|" + C;
    if (!own(TWINS, k)) {
      var seenF = {}, two = {};
      /* (2.24) from chapter 21 the passive's cells of the third, the fourth and the -iō conjugations count too:
         dēfenderis is the future perfect ("you will have defended") and the present passive ("you are defended") */
      cells(v, C).concat(pass3(v) ? passCells(v, C) : []).forEach(function (c) { var x = pf(v, c); if (x !== null) { if (own(seenF, x)) { two[c] = true; two[seenF[x]] = true; } else { seenF[x] = c; } } });
      TWINS[k] = two;
    }
    return own(TWINS[k], cell);
  }
  function question(verb, kind, cell, chapter) {
    var v = verbOf(verb), C = askChapter(chapter);
    if (!v || !C || !has(KINDS, kind) || !drilled(v)) { return null; }
    /* (2.37) the four kinds of the deponents, and nothing else of a deponent */
    if (has(DEP_KINDS, kind)) { return depQuestion(v, kind, cell, C); }
    /* (2.22) the kind fourth: from chapter 19, on its own key only (no cell of the active or the passive) */
    if (kind === "fourth") { return C >= FOURTH_FROM && cell === FOURTH_KEY && fourthOK(v) && has(drillable(C), v) ? fourthQuestion(v, C) : null; }
    /* (2.26.1) the kinds ptc and ptcen: from chapter 23, on the four participle cells only */
    if (kind === "ptc" || kind === "ptcen") { return ptcCells(v, C).indexOf(cell) >= 0 ? ptcQuestion(v, kind, cell, C) : null; }
    /* (2.28.1) the kinds inf and infen: from chapter 25, on the four infinitive cells only */
    if (kind === "inf" || kind === "infen") { return infAsks(v, kind, cell, C) ? infQuestion(v, kind, cell, C) : null; }
    /* (2.41) the kind sup: from chapter 38, on the two supines only */
    if (kind === "sup") { return supCells(v, C).indexOf(cell) >= 0 ? supQuestion(v, kind, cell) : null; }
    /* (2.42) the kind ger: from chapter 39, on the gerund's three cells only */
    if (kind === "ger") { return gerCells(v, C).indexOf(cell) >= 0 ? gerQuestion(v, kind, cell) : null; }
    /* (2.31.1) the kinds subj and subjname: from chapter 28, the present subjunctive's own questions; and no older
       kind takes a cell of the subjunctive */
    if (kind === "subj" || kind === "subjname") { return subjQuestion(v, kind, cell, C); }
    if (String(cell).split(">").some(function (c) { return has(SUBJ_CELLS, c) || has(ISUBJ_CELLS, c) || has(PFSUBJ_CELLS, c); })) { return null; }
    /* (2.21) a passive cell, or the kind voice: the passive's own questions; no older kind takes a passive cell */
    if (kind === "voice" || String(cell).split(">").some(function (c) { return has(PASS_CELLS, c); })) { return passQuestion(v, kind, cell, C); }
    var inScope = cells(v, C);
    if (!inScope.length) { return null; }
    var src = null, target = cell;
    if (kind === "tense" || kind === "number") {
      var m = /^([a-z]+\.[0-9a-z]+)>([a-z]+\.[0-9a-z]+)$/.exec(String(cell));
      if (!m) { return null; }
      src = m[1]; target = m[2];
      if (!has(inScope, src) || !finite(src) || !finite(target)) { return null; }
      if (kind === "tense" && (C < 5 || personOf(src) !== personOf(target) || tenseOf(src) === tenseOf(target))) { return null; }
      if (kind === "number" && (C >= 5 || tenseOf(src) !== tenseOf(target) || personOf(target) !== otherNumber(personOf(src)))) { return null; }
    }
    if (!has(inScope, target)) { return null; }
    /* (2.23) a form that is two cells of its verb (dēfendō's dēfendit and dēfendimus are its present and its perfect) is
       never the form a question names or starts from (the kinds name, versions, tense, number): it would have two
       right answers. No verb of chapters 1 to 19 has such a form */
    if (((kind === "name" || kind === "versions") && twin(v, target, C)) || (src && twin(v, src, C))) { return null; }
    /* (2.15) the three kinds of chapter 12 */
    if (kind === "third") { return C >= PERF_FROM && target === "perf.1s" ? thirdQuestion(v, C) : null; }
    if (kind === "entry") { return C >= PERF_FROM && has(PERF_T, tenseOf(target)) ? entryQuestion(v, target, C) : null; }
    if (kind === "synopsis") { return C >= PERF_FROM && finite(target) ? synopsisQuestion(v, target, C) : null; }
    var right = f(v, target), id = idOf(v, kind, cell), o = null, ch, keyOf = {};
    if (kind === "en") {
      if (!finite(target)) { return null; }
      ch = choose(v, target, C, "en");
      if (!ch) { return null; }
      var hide = right === v.parts[0];
      o = { id: id, type: "choice", shuffle: true,
        prompt: hide ? "Which form means " + q(en1(v, target)) + "?" : "Which form of " + named(v) + " means " + q(en1(v, target)) + "?",
        options: latinCards([target].concat(ch.wrong), v), answer: target, why: whyForm(v, target, C, true, shortTell(v, target, ch.wrong)), whyNot: {} };
      ch.wrong.forEach(function (c) { o.whyNot[c] = whyNotLatin(v, c, target, kind); keyOf[c] = c; });
      return finish(o, v, keyOf, ch.clues, function (c) { return la(f(v, c)); });
    }
    if (kind === "name") {
      ch = choose(v, target, C, "name");
      if (!ch) { return null; }
      var hideN = right === v.parts[0] || right === v.parts[1];
      o = { id: id, type: "choice", shuffle: true,
        /* (2.6) the headword's own form is asked plainly: "Which form is <i>iuvō</i>?" (not "What form of iuvō is iuvō?") */
        prompt: right === v.headword ? "Which form is " + la(right) + "?" : hideN ? "What form of " + la(v.headword) + " is " + la(right) + "?" : "What form of " + named(v) + " is " + la(right) + "?",
        options: [target].concat(ch.wrong).map(function (c) { return englishCard(v, c, C); }), answer: target, why: whyForm(v, target, C, false, shortTell(v, target, ch.wrong)), whyNot: {} };
      /* (2.18) the third conjugation's present against its future: "The future would be committet, with e. But committit has i: the present." */
      ch.wrong.forEach(function (c) { var l3 = letters3(v, c, target); o.whyNot[c] = nameLong(v, c, target) || (l3 ? "The " + TENSE[tenseOf(c)] + " would be " + la(f(v, c)) + ", with " + l3.card + ". But " + la(f(v, target)) + " has " + l3.right + ": the " + TENSE[tenseOf(target)] + "." : nameCard(v, c, target) + butForm(v, c, target, kind)); keyOf[c] = c; });
      return finish(o, v, keyOf, ch.clues, function (c) { return "<b>" + label(c, C) + "</b>"; });
    }
    if (kind === "tense" || kind === "number") {
      ch = choose(v, target, C, kind, [src]);
      if (!ch) { return null; }
      var from = f(v, src);
      o = { id: id, type: "choice", shuffle: true,
        prompt: kind === "tense" ? "Put " + la(from) + " into the <b>" + TENSE[tenseOf(target)] + "</b>. Keep the person and the number." :
          "Make " + la(from) + " <b>" + (personOf(target).charAt(1) === "p" ? "plural" : "singular") + "</b>. Keep the person.",
        options: latinCards([target].concat(ch.wrong), v), answer: target,
        /* (2.15) where the perfect system comes in, the English of the answer alone (its note is long) */
        why: (kind === "tense" ? "Same person and number, new tense: " : "Same person, other number: ") + la(from) + (perfApart(src, target) ? "" : ", " + q(en1(v, src)) + ",") + " becomes " + la(right) + ", " + q(en1(v, target)) + ". " + whyForm(v, target, C, true, shortTell(v, target, ch.wrong)),
        whyNot: {} };
      ch.wrong.forEach(function (c) { o.whyNot[c] = whyNotLatin(v, c, target, kind); keyOf[c] = c; });
      return finish(o, v, keyOf, ch.clues, function (c) { return la(f(v, c)); });
    }
    if (kind === "versions") {
      var vs = versions(v, target);
      if (!finite(target) || vs.length < 2 || beVerb(v) || noIng(v)) { return null; }
      /* the version the prompt gives and the one the right card gives, stable for a question id */
      var hgive = hash(id) % vs.length, given = 0, rightV = 1;
      if (vs.length === 3) { rightV = hgive === 2 ? 2 : 1; }
      if (vs.length === 2) { given = hgive % 2; rightV = 1 - given; }
      var VK = vs.length === 3 ? ["s", "ing", "do"] : ["was", "used"];
      /* (2.15) the perfect's two versions: "he / she / it called" (past) and "he / she / it has called" (has) */
      if (tenseOf(target) === "perf") { VK = ["past", "has"]; }
      var vkey = function (c, ver) {
        var n = versions(v, c).length;
        var names = n === 3 ? ["s", "ing", "do"] : n === 2 ? ["was", "used"] : ["will"];
        return c + "/" + names[Math.min(ver, n - 1)];
      };
      /* (2.15) the keys of the versions of the perfect system: perf.3s/past, perf.3s/has (perf:has: has alone),
         plup.3s/had, futp.3s/willhave */
      var vkey0 = vkey;
      vkey = function (c, ver) {
        var tc = tenseOf(c), n = versions(v, c).length;
        if (tc === "perf") { return c + "/" + (n === 1 ? "has" : ["past", "has"][Math.min(ver, 1)]); }
        if (tc === "plup") { return c + "/had"; }
        if (tc === "futp") { return c + "/willhave"; }
        return vkey0(c, ver);
      };
      var prefer = function (pool) {
        /* only cells whose English (in the right card's version) is no version of the target's */
        return pool.filter(function (c) { return finite(c) && vs.indexOf(cardEnglish(v, c, rightV)) < 0; });
      };
      ch = choose(v, target, C, "versions", [], prefer, rightV);
      if (!ch) { return null; }
      o = { id: id, type: "choice", shuffle: true,
        prompt: "One way to say " + la(right) + " is " + q(vs[given]) + ". Which is another way?",
        options: [{ k: target + "/" + VK[rightV], label: vs[rightV] }].concat(ch.wrong.map(function (c) { return { k: vkey(c, rightV), label: cardEnglish(v, c, rightV) }; })),
        answer: target + "/" + VK[rightV],
        why: la(right) + " is the <b>" + cellName(target) + "</b>." + (shortTell(v, target, ch.wrong) ? " " + shortTell(v, target, ch.wrong) : "") + " The " + TENSE[tenseOf(target)] + " has " + (vs.length === 3 ? "three" : "two") + " English versions: " + q(english(v, target)) + "." + (special(v, "short-a") ? " " + doNote(v, C) : ""),
        whyNot: {} };
      /* (2.15) the perfect with “not”: a third version, for the texts only (the plan's choice) */
      if (tenseOf(target) === "perf") { o.why += " With “not” it is " + q(WHO[personOf(target)] + " did not " + v.en.v) + "."; }
      /* (2.18) the third conjugation's present against its future: "“He / she / it will entrust” is committet, with e: the future. But committit has i: the present." */
      ch.wrong.forEach(function (c) { var k = vkey(c, rightV), l3 = letters3(v, c, target); o.whyNot[k] = q(cap(cardEnglish(v, c, rightV))) + " is " + la(f(v, c)) + (l3 ? ", with " + l3.card + ": the " + TENSE[tenseOf(c)] + ". But " + la(f(v, target)) + " has " + l3.right + ": the " + TENSE[tenseOf(target)] + "." : versionCard(c, target) + butForm(v, c, target)); keyOf[c] = k; });
      return finish(o, v, keyOf, ch.clues, function (c) { return q(cardEnglish(v, c, rightV)); });
    }
    if (kind === "mood") {
      if (finite(target)) { return null; }
      ch = choose(v, target, C, "mood");
      if (!ch) { return null; }
      o = { id: id, type: "choice", shuffle: true,
        prompt: target === "inf.pres" ? "Which form is the <b>infinitive</b> of " + la(v.headword) + ", " + q(en1(v, target)) + "?" :
          "Which form of " + la(v.headword) + " gives an order to " + (target === "imp.sg" ? "one person" : "more than one person") + ": " + q(en1(v, target)) + "?",
        options: latinCards([target].concat(ch.wrong), v), answer: target, why: whyForm(v, target, C), whyNot: {} };
      ch.wrong.forEach(function (c) { o.whyNot[c] = whyNotLatin(v, c, target, kind); keyOf[c] = c; });
      return finish(o, v, keyOf, ch.clues, function (c) { return la(f(v, c)); });
    }
    if (kind === "chart") {
      if (!finite(target)) { return null; }
      var T = tenseOf(target), shown = P.map(function (p) { return T + "." + p; });
      /* a present chart never leaves the 1st person singular empty: the prompt prints it in the entry */
      if (T === "pres" && personOf(target) === "1s") { return null; }
      /* from chapter 5 a chart is of a tense new in the chapter (the imperfect, the future; chapter 6: possum's present) */
      /* (2.34) and the present of ferō and the verbs made from it, whose endings do not all stand on a vowel (noVowel) */
      if (C >= 5 && T === "pres" && cellFrom(v, target) !== C && !ownChart(v)) { return null; }   /* (2.35) ownChart */
      if (C < 5 && T !== "pres") { return null; }
      /* the cards are forms not in the chart where the verb has three of them; sum has only its infinitive,
         so its chart takes forms of the chart too */
      var outside = ranked(v, target, C, shown);
      /* a verb with no order asked (imp:no) has only its infinitive outside a present chart: no chart, so that no
         card is a form the chart already shows (sum, chapter 4's own verb, keeps its chart) */
      if (outside.length < 3 && !isSum(v)) { return null; }
      var exclude = outside.length >= 3 ? shown : [];
      var preferChart = outside.length >= 3 ? null : function (pool) {
        return pool.filter(function (c) { return !has(shown, c); }).concat(pool.filter(function (c) { return has(shown, c); }));
      };
      ch = choose(v, target, C, "chart", exclude, preferChart);
      if (!ch) { return null; }
      var title = "The <b>" + TENSE[T] + "</b> of " + la(v.headword);
      o = { id: id, type: "choice", shuffle: true,
        prompt: "Which form fills the empty row of this chart of " + named(v) + ", " + q(v.en.v) + "?",
        chart: { title: title, caption: "The " + TENSE[T] + " of " + v.headword, tense: T, verb: v.id,
          rows: P.map(function (p) { var r = { p: p, who: WHO[p], label: PERSON[p], form: f(v, T + "." + p) }; if (T + "." + p === target) { r.gap = true; } return r; }) },
        options: latinCards([target].concat(ch.wrong), v), answer: target, why: whyForm(v, target, C, "short", shortTell(v, target, ch.wrong)), whyNot: {} };
      ch.wrong.forEach(function (c) { o.whyNot[c] = whyNotLatin(v, c, target, kind); keyOf[c] = c; });
      return finish(o, v, keyOf, ch.clues, function (c) { return la(f(v, c)); });
    }
    return null;
  }

  /* (2.15) the look-alike verbs of a verb (LOOKALIKE), in the pool, with a third part */
  function lookalikes(v, pool) {
    var out = [];
    /* (2.18) a group of chapter 15 or later counts for its own first verb too: the entry kind's pool leaves the verb out, so
       without this commīsī and timuī would never meet mīsī, āmīsī, monuī and tenuī there. Chapter 14's groups stay as they
       were, so that nothing before chapter 15 changes */
    LOOKALIKE.concat(LOOKALIKE_LATER.filter(function (g) { var w0 = byId(g[0]); return !!w0 && (has(pool, w0) || (w0 === v && w0.chapter >= 15)); })).forEach(function (g) {
      if (!has(g, v.id)) { return; }
      g.forEach(function (id) { var w = byId(id); if (w && w !== v && has(pool, w) && perfStem(w) !== null && !has(out, w)) { out.push(w); } });
    });
    return out;
  }
  /* (2.15) how a third part is made, for the why of the kind third: the regular ones of the 1st, 2nd and 4th
     conjugations; the others to learn, their stem changed */
  /* (2.15) no rule of a family but the first's, and that one "almost every" (dō dedī, iuvō iūvī; (2.16) stō
     stetī: these three get thirdOdd1's note): a second
     family verb in -uī names two others of the pool that have it (vīdī, mānsī do not) */
  function thirdNote(v, C) {
    var t3 = v.parts[2], st = stemOf12(v), ps = perfStem(v);
    if (v.conj === "1" && st && t3 === st + "vī") { return "Like almost every verb of the first conjugation, it is the stem " + la(st + "-") + " and " + end("vī") + "."; }
    if (v.conj === "2" && st && t3 === st.slice(0, -1) + "uī") {
      var likeU = drillable(C).filter(function (w) { return w !== v && w.conj === "2" && w.parts[2] === presStem(w).slice(0, -1) + "uī"; }).slice(0, 2).map(function (w) { return la(w.parts[2]); });
      /* (2.18) timeō: two models by id that are not on its question's cards (monuī and tenuī are) */
      if (v.id === "ch15-timeo" && has(drillable(C), byId("ch01-debeo")) && has(drillable(C), byId("ch03-habeo"))) { likeU = [la(byId("ch01-debeo").parts[2]), la(byId("ch03-habeo").parts[2])]; }
      /* (2.21) misceō the same: monuī and docuī are on its question's cards (its look-alikes), so dēbuī and habuī */
      if (v.id === "ch18-misceo" && has(drillable(C), byId("ch01-debeo")) && has(drillable(C), byId("ch03-habeo"))) { likeU = [la(byId("ch01-debeo").parts[2]), la(byId("ch03-habeo").parts[2])]; }
      return "It ends in " + end("uī") + (likeU.length === 2 ? ", like " + joinWords(likeU, "and") : "") + ".";
    }
    if (v.conj === "4" && st && t3 === st + "vī") { return "It is the stem " + la(st + "-") + " and " + end("vī") + "."; }
    if (irr(v) || !st) { return "It is one to learn: it does not look like the present."; }
    if (v.id === "ch37-eo") { return "It is one to learn: its " + la("i") + " is short, where " + la(v.parts[1]) + " has a long one."; }   /* (2.40) */
    /* (2.17) currō's cucurrī doubles a syllable as cadō's cecidī does: the note sets it beside cecidī, in the words of the
       other notes ("Like dedī of dō, it ..."), so the child sees cu-curr- as ce-cid-. currō is in no pool before chapter 14 */
    var dbl = own(DOUBLED_LIKE, v.id) ? byId(DOUBLED_LIKE[v.id]) : null;
    if (dbl && has(drillable(C), dbl)) { return "Like " + la(dbl.parts[2]) + " of " + la(dbl.headword) + ", it is one to learn: it repeats its first sound, " + la(st + "-") + " to " + la(ps + "-") + "."; } /* (2.17) what changes: the doubled sound */
    /* (2.18) committō, iaciō, ēiciō: named beside the verb the child knows, when it is in the pool */
    var kn = own(KNOWN_LIKE, v.id) ? byId(KNOWN_LIKE[v.id]) : null;
    if (kn && has(drillable(C), kn)) {
      if (v.id === "ch15-committo") { return "Like " + la(kn.parts[2]) + " of " + la(kn.headword) + ", its stem changes, " + la(st + "-") + " to " + la(ps + "-") + "."; }
      if (v.id === "ch15-iacio") { return "Like " + la(kn.parts[2]) + " of " + la(kn.headword) + ", its " + la("a") + " becomes " + la("ē") + ": " + la(st + "-") + " to " + la(ps + "-") + "."; }
      if (v.id === "ch15-eicio") { return "It is " + la(kn.parts[2]) + " of " + la(kn.headword) + " with " + la("ē") + " in front: " + la(st + "-") + " to " + la(ps + "-") + "."; }
      if (v.id === "ch16-rego") { return "Like " + la(kn.parts[2]) + " of " + la(kn.headword) + ": " + la(st + "-") + " becomes " + la(ps + "-") + ", with a long " + la("ē") + "."; }
      /* (2.20) chapter 17: admīsī as committō's commīsī (mittō with letters in front); neglēxī as regō's rēxī (the e made
         long); incēpī as ēiciō's ēiēcī (cēpī with letters in front); cupīvī beside audīvī, its -īvī */
      if (v.id === "ch17-admitto") { return "Like " + la(kn.parts[2]) + " of " + la(kn.headword) + ", its stem changes, " + la(st + "-") + " to " + la(ps + "-") + "."; }
      if (v.id === "ch17-neglego") { return "Like " + la(kn.parts[2]) + " of " + la(kn.headword) + ": " + la(st + "-") + " becomes " + la(ps + "-") + ", with a long " + la("ē") + "."; }
      if (v.id === "ch17-incipio") { return "It is " + la(kn.parts[2]) + " of " + la(kn.headword) + " with " + la("in-") + " in front: " + la(st + "-") + " to " + la(ps + "-") + "."; }
      if (v.id === "ch17-cupio") { return "Like " + la(kn.parts[2]) + " of " + la(kn.headword) + ": " + la(st + "-") + " becomes " + la(ps + "-") + "."; }
      /* (2.21) chapter 18, in the words of rēxī's note: flūxī as dūxī, lēgī as ēgī (the vowel of the stem made long),
         mōvī as vīdī; moveō's stem named without its ē (mov-, as vid- of vīdī), as the other notes name a root */
      if (v.id === "ch18-fluo") { return "Like " + la(kn.parts[2]) + " of " + la(kn.headword) + ": " + la(st + "-") + " becomes " + la(ps + "-") + ", with a long " + la("ū") + "."; }
      if (v.id === "ch18-lego") { return "Like " + la(kn.parts[2]) + " of " + la(kn.headword) + ": " + la(st + "-") + " becomes " + la(ps + "-") + ", with a long " + la("ē") + "."; }
      /* (2.24) relīquī as vīcī: the n of relinqu- (vinc-) drops and its i is long */
      if (v.id === "ch21-relinquo") { return "Like " + la(kn.parts[2]) + " of " + la(kn.headword) + ": " + la(st + "-") + " becomes " + la(ps + "-") + ", with a long " + la("ī") + " and no " + la("n") + "."; }
      /* (2.28) chapter 25: crēdidī beside dedī, in the words of quaesīvī's note; patefēcī is fēcī with pate- in front
         and suscēpī is cēpī with sus- in front, in the words of accēpī's note */
      if (v.id === "ch25-credo" || v.id === "ch33-trado" || v.id === "ch34-cresco" || v.id === "ch35-ignosco" || v.id === "ch35-nubo" || v.id === "ch35-sapio" || v.id === "ch36-carpo" || v.id === "ch36-contemno" || v.id === "ch36-requiro" || v.id === "ch37-requiesco" || v.id === "ch38-vendo") { return "Like " + la(kn.parts[2]) + " of " + la(kn.headword) + ": " + la(st + "-") + " becomes " + la(ps + "-") + "."; }
      if (v.id === "ch25-patefacio" || v.id === "ch25-suscipio") { return "It is " + la(kn.parts[2]) + " of " + la(kn.headword) + " with " + la(v.id === "ch25-patefacio" ? "pate-" : "sus-") + " in front."; }
      /* (2.27) chapter 24: accēpī, excēpī and recēpī are cēpī with ac-, ex-, re- in front, in the words of āvertī's note;
         expulī is pellō's third part with ex- in front and without its doubled sound (pepulī); quaesīvī as petīvī, in
         the words of petīvī's note */
      if (v.id === "ch24-accipio" || v.id === "ch24-excipio" || v.id === "ch24-recipio" || v.id === "ch38-recognosco" /* (2.41) */) { return "It is " + la(kn.parts[2]) + " of " + la(kn.headword) + " with " + la(v.headword.slice(0, 2) + "-") + " in front."; }
      if (v.id === "ch24-expello") { return "It is " + la(kn.headword) + " with " + la("ex-") + " in front, but " + la(kn.parts[2]) + " loses its doubled sound: " + la(st + "-") + " to " + la(ps + "-") + "."; }
      if (v.id === "ch24-quaero") { return "Like " + la(kn.parts[2]) + " of " + la(kn.headword) + ": " + la(st + "-") + " becomes " + la(ps + "-") + "."; }
      /* (2.26) chapter 23: oppressī is pressī with op- in front (the present's i is premō's e); āvertī and revertī are
         vertī with ā-, with re- in front; petīvī as audīvī, in the words of cupīvī's note; ostendī as dēfendī, a third
         part whose stem is the present's */
      if (v.id === "ch23-opprimo") { return "It is " + la(kn.parts[2]) + " of " + la(kn.headword) + " with " + la("op-") + " in front: " + la(st + "-") + " to " + la(ps + "-") + "."; }
      if (v.id === "ch23-averto" || v.id === "ch23-reverto") { return "It is " + la(kn.parts[2]) + " of " + la(kn.headword) + " with " + la(v.id === "ch23-averto" ? "ā-" : "re-") + " in front."; }
      if (v.id === "ch23-peto") { return "Like " + la(kn.parts[2]) + " of " + la(kn.headword) + ": " + la(st + "-") + " becomes " + la(ps + "-") + "."; }
      if (v.id === "ch23-ostendo") { return "Like " + la(kn.parts[2]) + " of " + la(kn.headword) + ", only the ending changes."; }
      /* (2.30) praeposuī from chapter 27: posuī of pōnō with prae- in front, in the words of āvertī's note */
      if (v.id === "ch26-praepono") { return "It is " + la(kn.parts[2]) + " of " + la(kn.headword) + " with " + la("prae-") + " in front."; }
      /* (2.31) discessī from chapter 28: cessī of cēdō with dis- in front, in the same words; explēvī beside dēlēvī,
         in the words of dēleō's own note */
      if (v.id === "ch20-discedo") { return "It is " + la(kn.parts[2]) + " of " + la(kn.headword) + " with " + la("dis-") + " in front."; }
      if (v.id === "ch28-expleo") { return "Like " + la(kn.parts[2]) + " of " + la(kn.headword) + ", its stem " + la(st + "-") + " keeps its " + la("ē") + " and adds " + end("vī") + "."; }
      /* (2.32) chapter 29: condidī beside crēdidī, in the words of crēdidī's own note; contendī as ostendī, in the
         words of ostendī's; respondī beside dēfendī, with what a child gets wrong (the family's -uī); surrēxī is rēxī
         of regō with sur- in front, in the words of āvertī's note, and why its present does not show it */
      if (v.id === "ch29-condo") { return "Like " + la(kn.parts[2]) + " of " + la(kn.headword) + ": " + la(st + "-") + " becomes " + la(ps + "-") + "."; }
      if (v.id === "ch29-contendo") { return "Like " + la(kn.parts[2]) + " of " + la(kn.headword) + ", only the ending changes."; }
      if (v.id === "ch29-respondeo") { return "Like " + la(kn.parts[2]) + " of " + la(kn.headword) + ", it adds nothing: " + la(ps + "-") + " and the ending, with no " + end("uī") + "."; }
      if (v.id === "ch29-surgo") { return "It is " + la(kn.parts[2]) + " of " + la(kn.headword) + " with " + la("sur-") + " in front: " + la(v.headword) + " is " + la("sur-") + " and " + la(kn.headword) + ", made short."; }
      /* (2.33) chapter 30: comprehendī as dēfendī, in the words of ostendī's note; cōnsūmpsī beside scrīpsī, in the
         words of cupīvī's note; exposuī is posuī of pōnō with ex- in front, in the words of praeposuī's note. bibī
         and minuī have the note of a third part whose stem is the present's (only the ending changes), cognōvī the
         note of a stem that changes (cognōsc- to cognōv-) */
      if (v.id === "ch30-comprehendo") { return "Like " + la(kn.parts[2]) + " of " + la(kn.headword) + ", only the ending changes."; }
      if (v.id === "ch30-consumo") { return "Like " + la(kn.parts[2]) + " of " + la(kn.headword) + ": " + la(st + "-") + " becomes " + la(ps + "-") + "."; }
      /* (2.38) chapter 35: anteposuī and subrīsī in exposuī's words (what stands in front read from the two third parts);
         persuāsī beside rīsī, both stems without their ē (persuād-, rīd-) */
      /* (2.39) and so chapter 36's accessī, dēcrēvī and exēgī; coēgī in surrēxī's words, with why its present does not show it */
      if (v.id === "ch36-cogo") { return "It is " + la(kn.parts[2]) + " of " + la(kn.headword) + " with " + la("co-") + " in front: " + la(v.headword) + " is " + la("co-") + " and " + la(kn.headword) + ", made short."; }
      if (v.id === "ch35-antepono" || v.id === "ch35-subrideo" || v.id === "ch36-accedo" || v.id === "ch36-decerno" || v.id === "ch36-exigo") { return "It is " + la(kn.parts[2]) + " of " + la(kn.headword) + " with " + la(v.parts[2].slice(0, v.parts[2].length - kn.parts[2].length) + "-") + " in front."; }
      if (v.id === "ch35-persuadeo") { return "Like " + la(kn.parts[2]) + " of " + la(kn.headword) + ": " + la(st.slice(0, -1) + "-") + " becomes " + la(ps + "-") + "."; }
      if (v.id === "ch30-expono") { return "It is " + la(kn.parts[2]) + " of " + la(kn.headword) + " with " + la("ex-") + " in front."; }
      /* (2.34) chapter 31: attulī, contulī, obtulī and rettulī are tulī of ferō with the letters they have in front (at-,
         con-, ob-, ret-, read from the two third parts), and invīdī is vīdī of videō with in- in front, all in the words
         of exposuī's note. tulī has the note of a stem that changes (fer- to tul-), occidī the note of a third part
         whose stem is the present's */
      /* (2.40) and abiī, exiī, iniī, obiī and rediī are iī of eō the same way */
      if (v.id === "ch31-invideo" || kn.id === "ch31-fero" || kn.id === "ch37-eo") { return "It is " + la(kn.parts[2]) + " of " + la(kn.headword) + " with " + la(v.parts[2].slice(0, v.parts[2].length - kn.parts[2].length) + "-") + " in front."; }
      /* (2.35) chapter 32: voluī beside monuī, nōluī and māluī beside voluī, in the words of crēdidī's note; prōmīsī is
         mīsī of mittō with prō- in front, in the words of invīdī's */
      if (v.id === "ch32-volo" || v.id === "ch32-nolo" || v.id === "ch32-malo") { return "Like " + la(kn.parts[2]) + " of " + la(kn.headword) + ", it ends in " + end("uī") + ": " + la(st + "-") + " becomes " + la(ps + "-") + "."; }
      if (v.id === "ch32-promitto") { return "It is " + la(kn.parts[2]) + " of " + la(kn.headword) + " with " + la("prō-") + " in front."; }
      /* (2.25) ēripuī as rapuī: ēripiō is rapiō with ē- in front, the a of rap- an i */
      if (v.id === "ch22-eripio") { return "It is " + la(kn.parts[2]) + " of " + la(kn.headword) + " with " + la("ē-") + " in front and an " + la("i") + " for the " + la("a") + ": " + la(st + "-") + " to " + la(ps + "-") + "."; }
      if (v.id === "ch18-moveo" || v.id === "ch34-sedeo" || v.id === "ch35-foveo") { return "Like " + la(kn.parts[2]) + " of " + la(kn.headword) + ": " + la(st.slice(0, -1) + "-") + " becomes " + la(ps + "-") + ", with a long " + la(v.id === "ch34-sedeo" ? "ē" : "ō") + "."; } /* (2.19) rēxī as dīxī: the stem reg- becomes rēx-, its e made long */ /* (2.18) "with ē in front": the entry kind's "has ē- in front" */
    }
    /* (2.20) dēleō's dēlēvī: no verb of chapters 1 to 16 has a third part in -ēvī (the moneō family's have -uī): its own
       note (the plan's section 6 and D8) */
    if (v.id === "ch17-deleo" && st && t3 === st + "vī") { return "Its stem " + la(st + "-") + " keeps its " + la("ē") + " and adds " + end("vī") + "."; }
    /* (2.26) a third part whose stem is the present's (dēfendī, vertī): nothing changes but the ending (before, its
       note said “its stem changes, dēfend- to dēfend-”) */
    /* (2.29) chapter 26: praeposuī. Its verb pōnō is the next chapter's, so no known verb stands beside it; the note
       adds what a child gets wrong, the o made short (pōn- has a long ō) */
    /* (2.30) chapter 27: posuī of pōnō itself has the same note (pōn- to posu-); praepōnō has it in a file of chapter
       26 alone (from 27 it is named beside pōnō, above) */
    if (v.id === "ch26-praepono" || v.id === "ch27-pono") { return "It is one to learn: its stem changes, " + la(st + "-") + " to " + la(ps + "-") + ", with a short " + la("o") + "."; }
    if (ps === st) { return "It is one to learn: only the ending changes."; }
    return "It is one to learn: its stem changes, " + la(st + "-") + " to " + la(ps + "-") + ".";
  }
  /* (2.16) a verb of the first conjugation whose third part is not its stem and -vī (dō dedī, iuvō
     iūvī, stō stetī): it goes like laudō and still has no -āvī, so the note says that, with another such verb of the
     pool (the first in the pool's order: dō for stō and iuvō, iuvō for dō; none: no comparison), and its stem: "Like
     dedī of dō, it is not in -āvī: learn it. Its stem is stet-." (in place of thirdNote and "Without -ī it gives the stem") */
  function odd1(v) { var st = stemOf12(v); return v.conj === "1" && !irr(v) && !!st && v.parts[2] !== st + "vī"; }
  function thirdOdd1(v, C) {
    var w = drillable(C).filter(function (x) { return x !== v && odd1(x); })[0];
    /* (2.31) praestō is named beside its own verb: praestitī beside stetī of stō (the pool's first such verb is dō) */
    if (v.id === "ch28-praesto" && has(drillable(C), byId("ch13-sto"))) { w = byId("ch13-sto"); }
    return (w ? "Like " + la(w.parts[2]) + " of " + la(w.headword) + ", it" : "It") + " is not in " + end("āvī") + ": learn it. Its stem is " + la(perfStem(v) + "-") + ".";
  }
  /* (2.15) the kind third: "dō, dare, ___, datum: which is the third part?" The right card is the third part; the wrong
     cards are real forms only: up to two look-alike thirds of other verbs (key "perf.1s/<verb>"), then the verb's own
     future and imperfect in "I"; where that makes only two wrong cards (a verb with no look-alike), its own perfect in
     "he / she / it", a real form that is no third part (it ends in -it, not -ī) */
  function thirdQuestion(v, C) {
    var right = f(v, "perf.1s"), id = idOf(v, "third", "perf.1s"), cs = cells(v, C), wrong = [], card = {}, seenF = {};
    seenF[right] = true;
    var add = function (k, label, w, c) { if (wrong.length >= 3 || !label || own(seenF, label)) { return; } seenF[label] = true; wrong.push(k); card[k] = { label: label, v: w, cell: c }; };
    lookalikes(v, drillable(C)).slice(0, 2).forEach(function (w) { add("perf.1s/" + shortId(w), f(w, "perf.1s"), w, "perf.1s"); });
    ["fut.1s", "impf.1s", "perf.3s"].forEach(function (c) { if (has(cs, c)) { add(c, f(v, c), v, c); } });
    if (wrong.length < 2) { return null; }
    var own1 = function (k) { return card[k].v === v; };
    var cands = [{ say: "The third part ends in " + end("ī") + ": it is the perfect, " + q(english(v, "perf.1s")) + ".", out: own1 }];
    wrong.forEach(function (k) {
      var c = card[k];
      cands.push({ say: c.v === v ? la(c.label) + " is the " + cellName(c.cell) + ": " + qEnd(en1(v, c.cell)) : la(c.label) + " is the third part of " + la(c.v.headword) + ", " + qEnd(c.v.en.v), out: function (y) { return y === k; } });
    });
    var cl = pickClues(cands, wrong);
    if (!cl) { return null; }
    var shown = la(v.parts[0] + ", " + v.parts[1]) + ", ___" + (v.parts[3] ? ", " + la(v.parts[3]) : "");
    var o = { id: id, type: "choice", shuffle: true,
      prompt: shown + ": which is the third part?",
      options: [{ k: "perf.1s", label: right, latin: true }].concat(wrong.map(function (k) { return { k: k, label: card[k].label, latin: true }; })),
      answer: "perf.1s",
      /* (2.15) the step (the third part is the perfect's “I”, in -ī), how this verb makes it, its stem */
      why: "The third part is the perfect’s “I”, in " + end("ī") + ": " + la(right) + ", " + qEnd(english(v, "perf.1s")) + " " + (odd1(v) ? thirdOdd1(v, C) : thirdNote(v, C) + " Without " + end("ī") + " it gives the stem " + la(perfStem(v) + "-") + "." + (v.id === "ch15-timeo" ? " " + la(v.headword) + " has no fourth part." /* lowercase, as the notes start a sentence with a Latin form */ : "")), /* (2.18) timeō's note ends with its missing fourth part */
      whyNot: {} };
    /* a card of the verb: what it is, and that the third part is “I” in -ī (the perfect's “he / she / it” is -it); a
       look-alike: whose third part it is, and the verb of this entry */
    wrong.forEach(function (k) {
      var c = card[k];
      o.whyNot[k] = c.v === v ? whatLatin(v, c.cell) + (c.cell === "perf.3s" ? " The third part is “I”: " + end("ī") + ", not " + end("it") + "." : " The third part is the perfect, in " + end("ī") + ".") :
        la(c.label) + " is the third part of " + la(c.v.headword) + ", " + q(c.v.en.v) + ". Here the verb is " + la(v.headword) + ".";
    });
    o.clues = cl.map(function (x) { return { say: x.c.say + thatRulesOut(la(card[x.out].label)), eliminates: x.out }; });
    return o;
  }
  /* (2.22) a verb whose fourth part the kind fourth asks: drilled, active, its fourth part a TRUE fourth part in -um (never
     "no-4th": possum, discō, timeō, salveō; never a future participle, "fut-part-4th": valeō, sum, fugiō, cadō; never
     audeō, coepī, videor: their third part is a phrase or they are never drilled), never FOURTH_EXAMPLE */
  function fourthOK(v) {
    var p4 = v && v.parts && v.parts[3];
    return !!v && drilled(v) && v.voice === "active" && v.parts.length === 4 && typeof p4 === "string" && ends(p4, "um") && !ends(p4, "ūrum") && p4.indexOf(" ") < 0 &&
      !special(v, "no-4th") && !special(v, "fut-part-4th") && perfStem(v) !== null && v.id !== FOURTH_EXAMPLE;
  }
  /* (2.22) its look-alikes (LOOK4) in the pool, each with a true fourth part, never one kept apart from it */
  function look4(v, pool) {
    return (own(LOOK4, v.id) ? LOOK4[v.id] : []).map(byId).filter(function (w) { return !!w && w !== v && has(pool, w) && fourthOK(w) && !apart(v, w); });
  }
  /* (2.22) how a fourth part is made, for the why (G7), in the words of the third kind's notes (thirdNote: the stem
     laudā- and -vī): the stem and -tum for almost every verb of the first conjugation (laudā-tum; not stō's statum,
     iuvō's iūtum; dō's datum, with the short a of dare, is one to learn); -itum for many of the second (not doctum,
     tentum, mixtum, mōtum, dēlētum, vīsum, mānsum); the stem and -tum for many of the fourth (audī-tum; not ventum,
     inventum, sēnsum) and -ītum for cupiō; the third conjugation's to be learned. "Here" where a statement holds only
     for the verbs of the drill. A note names no form but dō's dare, the second part its prompt shows (never a card), so
     none names a card of its question */
  function fourthNote(v, C) {
    var p4 = v.parts[3], ps = presStem(v);
    if (v.conj === "1") {
      /* (2.22) dō: its stem's a is short, as in dare: datum, never -ātum (one to learn) */
      if (ps && p4 === ps + "tum" && ps.slice(-1) === "a") { return "Unlike almost every verb of the first conjugation, its " + la("a") + " is short, as in " + la(v.parts[1]) + ": learn it."; }
      if (ps && p4 === ps + "tum") { return "Like almost every verb of the first conjugation, it is the stem " + la(ps + "-") + " and " + end("tum") + "."; }
      return ps ? "Unlike almost every verb of the first conjugation, it is not the stem " + la(ps + "-") + " and " + end("tum") + ": learn it." : "It is one to learn.";
    }
    /* (2.40) itum of eō, and abitum, exitum, initum, obitum, reditum made from it: no second conjugation here */
    if (v.id === "ch37-eo") { return "It is one to learn: its " + la("i") + " is short, where " + la(v.parts[1]) + " has a long one."; }
    if (isGo(v)) { return "It is " + la("itum") + " of " + la("eō") + " with " + la(goAway(v) + "-") + " in front."; }
    if (v.conj === "2") {
      if (ps && p4 === ps.slice(0, -1) + "itum") { return "Like many verbs of the second conjugation, it ends in " + end("itum") + "."; }
      return "In the second conjugation many fourth parts end in " + end("itum") + ", but not this one: learn it.";
    }
    if (v.conj === "4") {
      var s4 = stemOf12(v);
      if (s4 && p4 === s4 + "tum") { return "It is the stem " + la(s4 + "-") + " and " + end("tum") + ", as in many verbs of the fourth conjugation."; }
      return "In the fourth conjugation many fourth parts end in " + end("ītum") + ", but not this one: learn it.";
    }
    if (v.conj === "3-io" && ends(p4, "ītum")) { return "It ends in " + end("ītum") + ", as many verbs of the fourth conjugation do: learn it."; }
    /* (2.34) lātum has a stem of its own; the four made from ferō have lātum with letters in front (al-, col-, ob-, re-) */
    if (v.id === "ch31-fero") { return "It is not built on " + la("fer-") + " or " + la("tul-") + ": learn it."; }
    if (noVowel(v)) { return "It is " + la("lātum") + " of " + la("ferō") + " with " + la(p4.slice(0, -5) + "-") + " in front."; }
    if (v.id === "ch32-promitto") { return "It is " + la("missum") + " of " + la("mittō") + " with " + la("prō-") + " in front."; }   /* (2.35) */
    return "In the third conjugation the fourth part is one to learn.";
  }
  /* (2.22) the kind fourth: "agō, agere, ēgī, ___: which is the fourth part?" The right card is the fourth part; the wrong
     cards are real forms only: the look-alike fourth parts of other verbs (look4, key "part4/<verb>"), at least two, and
     where there are only two, the verb's own form (FOURTH_OWN, key its cell); never a card that is a part in the prompt,
     never two cards that differ only in a long mark, never two verbs kept apart (APART). The why and the why-nots in the
     third kind's manner */
  function fourthQuestion(v, C) {
    var right = v.parts[3], id = idOf(v, "fourth", FOURTH_KEY), cs = cells(v, C), wrong = [], card = {}, seen = {};
    seen[stripMarks(right)] = true;
    [v.parts[0], v.parts[1], v.parts[2]].forEach(function (p) { seen[stripMarks(p)] = true; });
    var add = function (k, label, w, c) {
      if (wrong.length >= 3 || !label || own(seen, stripMarks(label))) { return; }
      if (w !== v && wrong.some(function (x) { return card[x].v !== v && apart(card[x].v, w); })) { return; }
      seen[stripMarks(label)] = true; wrong.push(k); card[k] = { label: label, v: w, cell: c };
    };
    look4(v, drillable(C)).forEach(function (w) { add(FOURTH_KEY + "/" + shortId(w), w.parts[3], w, null); });
    if (wrong.length < 2) { return null; }
    FOURTH_OWN.forEach(function (c) { if (has(cs, c)) { add(c, f(v, c), v, c); } });
    if (wrong.length < 3) { return null; }
    var cands = [{ say: "The fourth part ends in " + end("um") + ".", out: function (k) { return card[k].v === v; } }];
    wrong.forEach(function (k) {
      var c = card[k];
      if (c.v !== v) { cands.push({ say: la(c.label) + " is the fourth part of " + la(c.v.headword) + ", " + qEnd(c.v.en.v), out: function (y) { return y === k; } }); }
    });
    var cl = pickClues(cands, wrong);
    if (!cl) { return null; }
    var o = { id: id, type: "choice", shuffle: true,
      prompt: la(v.parts[0] + ", " + v.parts[1] + ", " + v.parts[2]) + ", ___: which is the fourth part?",
      options: [{ k: FOURTH_KEY, label: right, latin: true }].concat(wrong.map(function (k) { return { k: k, label: card[k].label, latin: true }; })),
      answer: FOURTH_KEY,
      why: "The fourth part ends in " + end("um") + ": " + la(right) + ". " + fourthNote(v, C),
      whyNot: {} };
    wrong.forEach(function (k) {
      var c = card[k];
      o.whyNot[k] = c.v === v ? whatLatin(v, c.cell) + " The fourth part ends in " + end("um") + "." :
        la(c.label) + " is the fourth part of " + la(c.v.headword) + ", " + q(c.v.en.v) + ". Here the verb is " + la(v.headword) + ".";
    });
    o.clues = cl.map(function (x) { return { say: x.c.say + thatRulesOut(la(card[x.out].label)), eliminates: x.out }; });
    return o;
  }
  /* (2.22) what a question of the kind fourth shows, for the draw (a round never asks a cell another question of it
     shows): its answer (FOURTH_KEY), the third part and the infinitive of its prompt, the cells of its own cards and
     the fourth parts of the verbs on its cards ("<verb>:part4"): so no round asks the fourth part of a verb another
     question shows on a card, nor the third part of the verb whose fourth part it asks. Worked out once a verb and
     chapter (the question is the same in every round) */
  var FOURTH_SHOWS = {};
  function fourthShows(v, C) {
    var key = C + " " + v.id;
    if (!own(FOURTH_SHOWS, key)) {
      var o = fourthQuestion(v, C), list = [v.id + ":" + FOURTH_KEY, v.id + ":perf.1s", v.id + ":inf.pres"], looks = look4(v, drillable(C));
      (o ? o.options : []).forEach(function (op) {
        if (op.k === FOURTH_KEY) { return; }
        var w = looks.filter(function (u) { return op.k === FOURTH_KEY + "/" + shortId(u); })[0];
        list.push(w ? w.id + ":" + FOURTH_KEY : v.id + ":" + op.k);
      });
      FOURTH_SHOWS[key] = list;
    }
    return FOURTH_SHOWS[key].slice();
  }
  /* ------------------------------------------------------------ (2.26.1) the participles */
  /* does the verb have the four participles by rule? Active, of one of the five families, with a TRUE fourth part in
     -um (never "no-4th"; never a future participle as its fourth part, "fut-part-4th": valeō, fugiō, cadō, careō) */
  function ptcMade(v) {
    var p4 = v && v.parts && v.parts[3];
    return !!v && v.voice === "active" && v.parts.length === 4 && typeof p4 === "string" && ends(p4, "um") && !ends(p4, "ūrum") && p4.indexOf(" ") < 0 &&
      !isGo(v) &&   /* (2.40) iēns, euntis and eundum are no family's */
      !special(v, "no-4th") && !special(v, "fut-part-4th") && has(["1", "2", "3", "3-io", "4"], v.conj) && (noVowel(v) || /(?:[āa]re|[ēe]re|īre)$/.test(v.parts[1]));
  }
  /* a verb the kinds ptc and ptcen ask: drilled, with the four participles, in neither list above (PTC_OUT,
     PTC_EXAMPLE). Not the passive's takers (passCells): videō, dīcō, faciō, scrībō and vincō have their participles,
     though the drill never asks their passive */
  function ptcOK(v) { return ptcMade(v) && drilled(v) && !has(PTC_OUT, v.id) && v.id !== PTC_EXAMPLE; }
  /* the participle cells a file of chapter C may ask of the verb: all four from chapter 23, or none */
  function ptcCells(verb, chapter) {
    var v = verbOf(verb), C = askChapter(chapter);
    return v && C >= PTC_FROM && ptcOK(v) && has(drillable(C), v) ? PTC_CELLS.slice() : [];
  }
  /* a participle by rule: laud-āns, mon-ēns, ag-ēns, aud-iēns, cap-iēns; laud-andus, mon-endus, ag-endus, aud-iendus,
     cap-iendus (the vowel before -nd- is short); laudāt-us and laudāt-ūrus on the fourth part less -um */
  function ptcForm(v, cell) {
    var b = v.parts[1].slice(0, noVowel(v) ? -2 : -3), s4 = v.parts[3].slice(0, -2), i = v.conj === "4" || v.conj === "3-io" ? "i" : "";   /* (2.34) fer-ēns, fer-endus */
    if (cell === "ptc.ppa") { return b + (v.conj === "1" ? "āns" : i + "ēns"); }
    if (cell === "ptc.fpp") { return b + (v.conj === "1" ? "andus" : i + "endus"); }
    if (cell === "ptc.ppp") { return s4 + "us"; }
    if (cell === "ptc.fap") { return s4 + "ūrus"; }
    return null;
  }
  /* its English, one wording a card: "praising", "having been praised", "about to praise", "to be praised", from the
     table's en.ing, en.pp and en.v (never "must be praised": that is chapter 24's) */
  function ptcEnglish(v, cell) {
    if (cell === "ptc.ppa") { return v.en.ing; }
    if (cell === "ptc.ppp") { return "having been " + v.en.pp; }
    if (cell === "ptc.fap") { return "about to " + v.en.v; }
    if (cell === "ptc.fpp") { return "to be " + v.en.pp; }
    return "";
  }
  function participle(verb, cell) {
    var v = verbOf(verb);
    return v && ptcMade(v) && has(PTC_CELLS, cell) ? { f: ptcForm(v, cell), en: ptcEnglish(v, cell) } : null;
  }
  /* how each participle is told, in the same words in a card's note ("The future active has -ūr-.") and in a clue
     ("The future active participle has -ūr-") */
  var PTC_MARK = { "ptc.ppa": "ends in " + end("ns"), "ptc.ppp": "is the fourth part with " + end("us"), "ptc.fap": "has " + sign("ūr"), "ptc.fpp": "has " + sign("nd") };
  /* the two made on one part: the present stem's (-ns, -ndus) and the fourth part's (-us, -ūrus) */
  var PTC_MATE = { "ptc.ppa": "ptc.fpp", "ptc.fpp": "ptc.ppa", "ptc.ppp": "ptc.fap", "ptc.fap": "ptc.ppp" };
  /* the two kinds. ptc: "videō, vidēre, vīdī, vīsum: which is the future active participle?", four Latin cards, the
     verb's four participles. ptcen: "videō, vidēre, vīdī, vīsum: what does vīsūrus mean?", four English cards, the four
     participles' English. A card's key is its cell. The why says how the participle is made (its mark, the part it
     stands on) and its English; a why-not names the card's participle and the mark of the one asked. The two clues rule
     out the two cards made on the OTHER part, so the last choice is between the two of one part: -ns or -ndus, -us or
     -ūrus. No clue names the answer */
  function ptcQuestion(v, kind, cell, C) {
    var F = {}, E = {}, entry = la(v.parts.join(", ")), p4 = la(v.parts[3]);
    PTC_CELLS.forEach(function (c) { F[c] = ptcForm(v, c); E[c] = ptcEnglish(v, c); });
    var wrong = PTC_CELLS.filter(function (c) { return c !== cell; }), far = wrong.filter(function (c) { return c !== PTC_MATE[cell]; });
    var form = la(F[cell]), said = q(E[cell]), pp = q(v.en.pp) + " or " + q(E["ptc.ppp"]);
    /* the fourth conjugation and the -iō verbs keep their i before -ēns and -endus (audiēns, capiendus) */
    var keepsI = v.conj === "4" || v.conj === "3-io" ? " It keeps the " + la("i") + " of " + la(v.parts[0]) + "." : "";
    var o = { id: idOf(v, kind, cell), type: "choice", shuffle: true };
    if (kind === "ptc") {
      o.prompt = entry + ": which is the <b>" + PTC_NAME[cell] + " participle</b>?";
      o.options = [cell].concat(wrong).map(function (c) { return { k: c, label: F[c], latin: true }; });
      o.answer = cell;
      o.why = cell === "ptc.ppa" ? "The <b>present active participle</b> ends in " + end("ns") + ", on the present stem: " + form + ", " + said + "." + keepsI :
        cell === "ptc.ppp" ? "The <b>perfect passive participle</b> is the fourth part with " + end("us") + ": " + p4 + " gives " + form + ", " + pp + "." :
        cell === "ptc.fap" ? "The <b>future active participle</b> has " + sign("ūr") + " on the fourth part’s stem: " + p4 + " gives " + form + ", " + said + "." :
        "The <b>future passive participle</b> has " + sign("nd") + " on the present stem: " + form + ", " + said + "." + keepsI;
      o.whyNot = {};
      wrong.forEach(function (c) { o.whyNot[c] = la(F[c]) + " is the " + PTC_NAME[c] + " participle: " + q(E[c]) + ". The " + PTC_NAME[cell] + " " + PTC_MARK[cell] + "."; });
      o.clues = far.map(function (c) { return { say: "The " + PTC_NAME[c] + " participle " + PTC_MARK[c] + ": " + q(E[c]) + "." + thatRulesOut(la(F[c])), eliminates: c }; });
      return o;
    }
    o.prompt = entry + ": what does " + form + " mean?";
    o.options = [cell].concat(wrong).map(function (c) { return { k: c, label: E[c] }; });
    o.answer = cell;
    o.why = cell === "ptc.ppa" ? form + " ends in " + end("ns") + ": the <b>present active participle</b>, " + said + "." :
      cell === "ptc.ppp" ? form + " is the fourth part, " + p4 + ", with " + end("us") + ": the <b>perfect passive participle</b>, " + pp + "." :
      cell === "ptc.fap" ? form + " has " + sign("ūr") + " on the stem of the fourth part, " + p4 + ": the <b>future active participle</b>, " + said + "." :
      form + " has " + sign("nd") + " on the present stem: the <b>future passive participle</b>, " + said + ".";
    o.whyNot = {};
    wrong.forEach(function (c) { o.whyNot[c] = q(cap(E[c])) + " is " + la(F[c]) + ", the " + PTC_NAME[c] + " participle. But " + form + " " + PTC_MARK[cell] + "."; });
    o.clues = far.map(function (c) {
      return { say: "A " + PTC_NAME[c] + " participle " + PTC_MARK[c] + "; " + form + (c === "ptc.ppp" ? " is not." : " does not.") + thatRulesOut(q(E[c])), eliminates: c };
    });
    return o;
  }
  /* what a question of the two kinds shows, for the draw (a round never asks a cell another question of it shows): the
     verb's four participles (they stand on its cards, or their English does), its entry (the prompt prints the four
     parts, so no round asks this verb's third or fourth part beside it) and a key of the participle alone, whatever the
     verb, so that the round's two questions are on two different participles */
  function ptcShows(v, cell) {
    return PTC_CELLS.map(function (c) { return v.id + ":" + c; }).concat([v.id + ":" + FOURTH_KEY, v.id + ":perf.1s", v.id + ":inf.pres", "*:" + cell]);
  }
  /* ------------------------------------------------------------ (2.28.1) the infinitives */
  /* does the drill make the verb's four infinitives by rule? A verb with the four participles (ptcMade) that the
     participles' kinds do not leave out (PTC_OUT: no object, or a part not made by rule), with a perfect in -ī, not
     in INF_OUT. laudō, the lessons' example, is one */
  function infMade(v) { return ptcMade(v) && !has(PTC_OUT, v.id) && perfStem(v) !== null && !has(INF_OUT, v.id); }
  /* a verb the kinds inf and infen ask: drilled, with the four infinitives, never the lesson's example */
  function infOK(v) { return infMade(v) && drilled(v) && v.id !== INF_EXAMPLE; }
  /* the infinitive cells a file of chapter C may ask of the verb: all four from chapter 25, or none */
  function infCells(verb, chapter) {
    var v = verbOf(verb), C = askChapter(chapter);
    return v && C >= INF_FROM && infOK(v) && has(drillable(C), v) ? INF_CELLS.slice() : [];
  }
  /* the second part with a short -ere: the third conjugation and its -iō verbs (agere, capere); (2.34) not ferre, whose
     present passive infinitive has -rī for -re, as the other conjugations' (ferrī) */
  function shortEre(v) { return (v.conj === "3" || v.conj === "3-io") && !noVowel(v); }
  /* an infinitive by rule. The present passive on the second part: -rī for -re (laudārī, monērī, audīrī, darī), -ī
     alone for the short -ere (agī, capī). The perfect active on the third part less -ī, with -isse (laudāvisse,
     ēgisse). The perfect passive and the future active: the participle (ptcForm) and esse */
  function infBuild(v, cell) {
    var p2 = v.parts[1], st;
    if (cell === "inf.pass") { st = shortEre(v) ? p2.slice(0, -3) : p2.slice(0, -2); return { f: st + (shortEre(v) ? "ī" : "rī"), stem: st, sign: "", end: shortEre(v) ? "ī" : "rī" }; }
    if (cell === "inf.perf") { st = perfStem(v); return { f: isGo(v) ? goRun(st, "isse") : st + "isse", stem: st, sign: "", end: "isse" }; }   /* (2.40) īsse */
    if (cell === "inf.perfpass") { return { f: ptcForm(v, "ptc.ppp") + " esse", stem: "", sign: "", end: "", whole: true }; }
    if (cell === "inf.fut") { return { f: ptcForm(v, "ptc.fap") + " esse", stem: "", sign: "", end: "", whole: true }; }
    return null;
  }
  function infForm(v, cell) { var d = infBuild(v, cell); return d ? d.f : null; }
  /* its English, one wording a card: "to be praised", "to have praised", "to have been praised", "to be about to
     praise", from the table's en.pp and en.v, as the Notebook's chart of laudō says them */
  function infEnglish(v, cell) {
    if (cell === "inf.pass") { return "to be " + v.en.pp; }
    if (cell === "inf.perf") { return "to have " + v.en.pp; }
    if (cell === "inf.perfpass") { return "to have been " + v.en.pp; }
    if (cell === "inf.fut") { return "to be about to " + v.en.v; }
    return "";
  }
  function infinitive(verb, cell) {
    var v = verbOf(verb);
    return v && infMade(v) && has(INF_CELLS, cell) ? { f: infForm(v, cell), en: infEnglish(v, cell) } : null;
  }
  /* a verb whose present passive infinitive looks like its third part (dēfendī, ostendī, vertī: "to be defended" and
     "I defended"). The kind inf says so in its notes; the kind infen never asks what that form means (infAsks) */
  function infTwin(v) { return infForm(v, "inf.pass") === v.parts[2]; }
  function infAsks(v, kind, cell, C) { return infCells(v, C).indexOf(cell) >= 0 && !(kind === "infen" && cell === "inf.pass" && infTwin(v)); }
  /* how each infinitive is told, in the same words in a card's note ("The perfect active ends in -isse.") and in a
     clue; the present passive's by the verb (-rī, or -ī alone) */
  function infMark(v, cell) {
    if (cell === "inf.pass") { return "ends in " + (shortEre(v) ? end("ī") + " alone" : end("rī")); }
    if (cell === "inf.perf") { return "ends in " + end("isse"); }
    if (cell === "inf.perfpass") { return "is the fourth part with " + end("us") + ", then " + la("esse"); }
    return "has " + sign("ūr") + " before " + la("esse");
  }
  /* the cards that the two clues rule out: the first two of this order that are not the answer. The two in one word
     come first, then the future active; the perfect passive is never a clue's card */
  var INF_CLUE_ORDER = ["inf.pass", "inf.perf", "inf.fut", "inf.perfpass"];
  /* the two kinds. inf: "videō, vidēre, vīdī, vīsum: which is the perfect active infinitive?", four Latin cards, the
     verb's four infinitives. infen: "videō, vidēre, vīdī, vīsum: what does vīdisse mean?", four English cards, the
     four infinitives' English. A card's key is its cell. The why says how the infinitive is made (its mark, the part
     it stands on) and its English; a why-not names the card's infinitive and the mark of the one asked. The two
     clues rule out two wrong cards in the order of INF_CLUE_ORDER: for an infinitive with esse the two in one word
     (-rī, then -isse), so that the last choice is between -us esse and -ūrus esse; for one in one word the other
     in one word, then the future active. That order keeps the first clue short and its ruled-out card in one line:
     on the smallest phone (320x568) the page with the first clue out has no line to spare where the entry fills
     four lines (dēmōnstrō), and a first clue on the perfect passive (the longest mark, a card of two lines under
     its stamp) stood 25 px too tall there. No clue names the answer */
  function infQuestion(v, kind, cell, C) {
    var F = {}, E = {}, entry = la(v.parts.join(", ")), p2 = la(v.parts[1]), p3 = la(v.parts[2]), twin = infTwin(v);
    INF_CELLS.forEach(function (c) { F[c] = infForm(v, c); E[c] = infEnglish(v, c); });
    var wrong = INF_CELLS.filter(function (c) { return c !== cell; }), far = INF_CLUE_ORDER.filter(function (c) { return c !== cell; }).slice(0, 2);
    var form = la(F[cell]), said = q(E[cell]), third = q(en1(v, "perf.1s"));
    var o = { id: idOf(v, kind, cell), type: "choice", shuffle: true };
    if (kind === "inf") {
      o.prompt = entry + ": which is the <b>" + INF_NAME[cell] + " infinitive</b>?";
      o.options = [cell].concat(wrong).map(function (c) { return { k: c, label: F[c], latin: true }; });
      o.answer = cell;
      o.why = cell === "inf.pass" ? "The <b>present passive infinitive</b> has " + (shortEre(v) ? end("ī") + " alone in place of " + end("ere") : end("rī") + " in place of " + end("re")) + ": " + p2 + " gives " + form + ", " + said + "." + (twin ? " The third part, " + third + ", looks the same." : "") :
        cell === "inf.perf" ? "The <b>perfect active infinitive</b> is the third part, " + p3 + ", less " + end("ī") + ", plus " + end("isse") + ": " + form + ", " + said + "." :
        cell === "inf.perfpass" ? "The <b>perfect passive infinitive</b> is the perfect passive participle with " + la("esse") + ": " + form + ", " + said + "." :
        "The <b>future active infinitive</b> is the future active participle, with " + sign("ūr") + ", and " + la("esse") + ": " + form + ", " + said + ".";
      o.whyNot = {};
      wrong.forEach(function (c) {
        o.whyNot[c] = la(F[c]) + " is the " + INF_NAME[c] + " infinitive" + (c === "inf.pass" && twin ? ", " + q(E[c]) + ", or the third part, " + third : ": " + q(E[c])) + ". The " + INF_NAME[cell] + " " + infMark(v, cell) + ".";
      });
      o.clues = far.map(function (c) { return { say: "The " + INF_NAME[c] + " infinitive " + infMark(v, c) + ": " + q(E[c]) + "." + thatRulesOut(la(F[c])), eliminates: c }; });
      return o;
    }
    o.prompt = entry + ": what does " + form + " mean?";
    o.options = [cell].concat(wrong).map(function (c) { return { k: c, label: E[c] }; });
    o.answer = cell;
    o.why = cell === "inf.pass" ? form + " has " + (shortEre(v) ? end("ī") + " alone where " + p2 + " has " + end("ere") : end("rī") + " where " + p2 + " has " + end("re")) + ": the <b>present passive infinitive</b>, " + said + "." :
      cell === "inf.perf" ? form + " is the third part, " + p3 + ", less " + end("ī") + ", plus " + end("isse") + ": the <b>perfect active infinitive</b>, " + said + "." :
      cell === "inf.perfpass" ? form + " is the perfect passive participle with " + la("esse") + ": the <b>perfect passive infinitive</b>, " + said + "." :
      form + " has " + sign("ūr") + " before " + la("esse") + ": the <b>future active infinitive</b>, " + said + ".";
    o.whyNot = {};
    wrong.forEach(function (c) { o.whyNot[c] = q(cap(E[c])) + " is " + la(F[c]) + ", the " + INF_NAME[c] + " infinitive. But " + form + " " + infMark(v, cell) + "."; });
    o.clues = far.map(function (c) {
      return { say: "The " + INF_NAME[c] + " infinitive " + infMark(v, c) + "; " + form + " does not." + thatRulesOut(q(E[c])), eliminates: c };
    });
    return o;
  }
  /* what a question of the two kinds shows, for the draw: the verb's four infinitives and its four participles (two
     of them stand in its cards), its entry (the prompt prints the four parts) and a key of the infinitive alone,
     whatever the verb, so that the round's two questions are on two different infinitives */
  function infShows(v, cell) {
    return INF_CELLS.concat(PTC_CELLS).map(function (c) { return v.id + ":" + c; }).concat([v.id + ":" + FOURTH_KEY, v.id + ":perf.1s", v.id + ":inf.pres", "*:" + cell]);
  }
  /* ------------------------------------------------------------ (2.41) the two supines */
  /* does the drill make the verb's supines by rule? A verb with the four participles (ptcMade) that takes an object
     (PTC_OUT): both stand on the true fourth part, laudātum and laudātū. A verb of the kind sup is drilled too, and never
     the lesson's example */
  function supMade(v) { return ptcMade(v) && !has(PTC_OUT, v.id); }
  function supOK(v) { return supMade(v) && drilled(v) && v.id !== SUP_EXAMPLE; }
  /* the supines a file of chapter C may ask of the verb: both from chapter 38, or none */
  function supCells(verb, chapter) {
    var v = verbOf(verb), C = askChapter(chapter);
    return v && C >= SUP_FROM && supOK(v) && has(drillable(C), v) ? SUP_CELLS.slice() : [];
  }
  function supBuild(v, cell) { var st = v.parts[3].slice(0, -2), e = cell === "sup.um" ? "um" : "ū"; return { f: st + e, stem: st, sign: "", end: e }; }
  function supine(verb, cell) {
    var v = verbOf(verb);
    return v && supMade(v) && has(SUP_CELLS, cell) ? { f: supBuild(v, cell).f, en: "to " + v.en.v } : null;
  }
  /* the kind sup: "videō, vidēre, vīdī, vīsum: which form tells the aim after veniō?" and "...: which form stands beside
     facile, “easy to …”?" Four Latin cards: the two supines, the perfect passive participle, which stands on the same
     stem, and one form more: the present infinitive for the aim (English says "to see" with it), the present participle
     beside facile (never the infinitive there: facile est vidēre is good Latin). A card's key is its cell. The why says
     which supine stands where and how it is made; a why-not says what its card is and what the place wants; the two
     clues rule out the other supine and the fourth card, and leave the participle in -us */
  function supQuestion(v, kind, cell) {
    var um = cell === "sup.um", other = um ? "sup.u" : "sup.um", last = um ? "inf.pres" : "ptc.ppa", keys = [cell, other, "ptc.ppp", last];
    var F = { "sup.um": supBuild(v, "sup.um").f, "sup.u": supBuild(v, "sup.u").f, "ptc.ppp": ptcForm(v, "ptc.ppp"), "ptc.ppa": ptcForm(v, "ptc.ppa"), "inf.pres": v.parts[1] };
    var said = q("to " + v.en.v), form = la(F[cell]), facile = la("facile");
    var o = { id: idOf(v, kind, cell), type: "choice", shuffle: true };
    o.prompt = la(v.parts.join(", ")) + ": which form " + (um ? "tells the aim after " + la("veniō") : "stands beside " + facile + ", " + q("easy to …")) + "?";
    o.options = keys.map(function (c) { return { k: c, label: F[c], latin: true }; });
    o.answer = cell;
    o.why = um ? "After a verb of going the <b>supine</b> in " + end("um") + " tells the aim. It is spelled like the fourth part: " + form + ", " + said + "." :
      "Beside an adjective stands the <b>supine</b> in " + end("ū") + ": the fourth part, " + la(F["sup.um"]) + ", with " + end("ū") + " for " + end("um") + ". " + la("Facile " + F[cell]) + " is “easy to " + v.en.v + "”.";
    var wants = um ? " The aim has the supine in " + end("um") + "." : " Beside " + facile + " stands the supine in " + end("ū") + ".";
    o.whyNot = {};
    o.whyNot[other] = la(F[other]) + " is a supine too, but it " + (um ? "stands beside an adjective: " + la("facile " + F[other]) + "." : "tells the aim after a verb of going.") + wants;
    o.whyNot["ptc.ppp"] = la(F["ptc.ppp"]) + " is the perfect passive participle, " + q(ptcEnglish(v, "ptc.ppp")) + "." + wants;
    o.whyNot[last] = um ? la(F[last]) + " is " + said + " too, but Latin does not tell an aim with an infinitive." + wants :
      la(F[last]) + " is the present active participle, " + q(ptcEnglish(v, "ptc.ppa")) + "." + wants;
    o.clues = [
      { say: "The supine in " + (um ? end("ū") + " stands beside an adjective." : end("um") + " tells the aim after a verb of going.") + thatRulesOut(la(F[other])), eliminates: other },
      { say: (um ? "An infinitive tells no aim in Latin." : "A form in " + end("ns") + " is a participle: " + q(ptcEnglish(v, "ptc.ppa")) + ".") + thatRulesOut(la(F[last])), eliminates: last }
    ];
    return o;
  }
  /* what a question of the kind shows, for the draw: the verb's two supines, its participles and infinitives (two of its
     cards are such forms), its entry, and a key of the supine alone, so that no round asks one supine twice */
  function supShows(v, cell) {
    return SUP_CELLS.concat(PTC_CELLS, INF_CELLS).map(function (c) { return v.id + ":" + c; }).concat([v.id + ":" + FOURTH_KEY, v.id + ":perf.1s", v.id + ":inf.pres", "*:" + cell]);
  }
  /* ------------------------------------------------------------ (2.42) the gerund */
  /* the gerund less its ending, laudand-, monend-, agend-, audiend-, capiend-, or null where the drill makes none. It needs
     the present stem alone, so a verb without a fourth part has it too (timendī), a verb without an object (dormiendī), a
     deponent (loquendī) and eō with its compounds, whose stem is e- before -u- (redeundī). Not sum, possum, volō, nōlō,
     mālō and fīō, which have none, and not the four semi-deponents */
  function gerStem(v) {
    if (!v || !v.parts || !v.parts[1]) { return null; }
    if (isDep(v)) { return ptcForm(depModel(v), "ptc.fpp").slice(0, -2); }
    if (v.voice !== "active") { return null; }
    if (isGo(v)) { return v.parts[1].slice(0, -3) + "eund"; }
    return has(["1", "2", "3", "3-io", "4"], v.conj) && (noVowel(v) || /(?:[āa]re|[ēe]re|īre)$/.test(v.parts[1])) && !isBecome(v) ? v.parts[1].slice(0, noVowel(v) ? -2 : -3) +
      (v.conj === "1" ? "and" : (v.conj === "4" || v.conj === "3-io" ? "i" : "") + "end") : null;
  }
  function gerOK(v) { return gerStem(v) !== null && drilled(v) && v.id !== GER_EXAMPLE; }
  /* every verb the kind ger asks in a file of chapter C: the pool's and the deponents */
  function gerPool(C) { return C >= GER_FROM ? drillable(C).concat(depVerbs(C)).filter(gerOK) : []; }
  /* the cases a file of chapter C may ask of the verb: all three from chapter 39, or none */
  function gerCells(verb, chapter) {
    var v = verbOf(verb), C = askChapter(chapter);
    return v && has(gerPool(C), v) ? GER_CELLS.slice() : [];
  }
  function gerBuild(v, cell) { var st = gerStem(v), e = GER_END[cell]; return { f: st + e, stem: st.slice(0, -2), sign: "nd", end: e }; }
  function gerund(verb, cell) {
    var v = verbOf(verb);
    return v && gerStem(v) !== null && has(GER_CELLS, cell) ? { f: gerBuild(v, cell).f, en: GER_SAYS[cell] + v.en.ing } : null;
  }
  /* the present participle that stands on its cards: laudāns, loquēns, exiēns */
  function gerPtc(v) { return isGo(v) ? v.parts[1].slice(0, -3) + "iēns" : isDep(v) ? depForm(v, "ptc.ppa") : v.parts[1].slice(0, noVowel(v) ? -2 : -3) + (v.conj === "1" ? "āns" : (v.conj === "4" || v.conj === "3-io" ? "i" : "") + "ēns"); }
  /* the kind ger: "scrībō, scrībere, scrīpsī, scrīptum: which form says “of writing”?" (scrībendī), "... “by writing”?"
     (scrībendō) and "...: which form stands after ad, “for writing”?" (scrībendum). Four Latin cards, each a form that
     English may put as "writing" or "to write": the case asked, another case of the gerund, the infinitive, and the
     present participle, or after ad the supine where the kind sup asks one (scrīptum: it stands without ad). A card's key is
     its cell. The why says what a gerund is and which case the English asks for; a why-not says what its card is and
     what the place wants; the two clues rule out the other case and the fourth card, and leave the infinitive */
  function gerQuestion(v, kind, cell) {
    var ad = cell === "ger.ad", other = cell === "ger.abl" ? "ger.gen" : "ger.abl", last = ad && supMade(v) ? "sup.um" : "ptc.ppa", keys = [cell, other, last, "inf.pres"];
    var F = { "ptc.ppa": gerPtc(v), "sup.um": last === "sup.um" ? supBuild(v, "sup.um").f : "", "inf.pres": v.parts[1] };
    GER_CELLS.forEach(function (c) { F[c] = gerBuild(v, c).f; });
    var says = function (c) { return q(GER_SAYS[c] + v.en.ing); }, form = la(F[cell]), adL = la("ad"), nd = function (c) { return end("nd" + GER_END[c]); };
    var o = { id: idOf(v, kind, cell), type: "choice", shuffle: true };
    o.prompt = la(v.parts.join(", ")) + ": which form " + (ad ? "stands after " + adL + ", " : "says ") + says(cell) + "?";
    o.options = keys.map(function (c) { return { k: c, label: F[c], latin: true }; });
    o.answer = cell;
    o.why = "The <b>gerund</b> is the verb as a noun: " + sign("nd") + " and the endings of " + la("dōnum") + ". " + (cell === "ger.gen" ? "“Of” is its genitive: " + form + "." :
      cell === "ger.abl" ? "“By” is its ablative: " + form + "." : "After " + adL + " stands its accusative: " + form + ", " + says(cell) + ".");
    var wants = cell === "ger.gen" ? " “Of” has the genitive in " + nd(cell) + "." : cell === "ger.abl" ? " “By” has the ablative in " + nd(cell) + "." : " After " + adL + " stands the accusative in " + nd(cell) + ".";
    o.whyNot = {};
    o.whyNot[other] = la(F[other]) + " is the " + (other === "ger.gen" ? "genitive" : "ablative") + ", " + says(other) + "." + wants;
    o.whyNot[last] = last === "sup.um" ? la(F[last]) + " is the supine: it tells the aim after a verb of going, without " + adL + "." + wants :
      la(F[last]) + " is the present participle, " + q(v.en.ing) + ": it describes a noun." + wants;
    o.whyNot["inf.pres"] = la(F["inf.pres"]) + " is the infinitive, " + q("to " + v.en.v) + ". It has no cases" + (ad ? " and never follows " + adL : "") + "." + wants;
    o.clues = [
      { say: "The gerund in " + nd(other) + " says " + (other === "ger.gen" ? "“of”" : "“by”") + "." + thatRulesOut(la(F[other])), eliminates: other },
      { say: (last === "sup.um" ? "The supine stands without " + adL + "." : "A form in " + end("ns") + " is a participle and describes a noun.") + thatRulesOut(la(F[last])), eliminates: last }
    ];
    return o;
  }
  /* what a question of the kind shows, for the draw: the verb's gerund, its participles, infinitives and supines (two of its
     cards are such forms), its entry, and a key of the case alone, so that no round asks one case twice */
  function gerShows(v, cell) {
    return GER_CELLS.concat(SUP_CELLS, PTC_CELLS, INF_CELLS).map(function (c) { return v.id + ":" + c; }).concat([v.id + ":" + FOURTH_KEY, v.id + ":perf.1s", v.id + ":inf.pres", "*:" + cell]);
  }
  /* (2.15) the kind entry: "cecidit: which verb is it from?" Entry cards (the first two parts): the right verb (key the
     cell), up to two look-alikes, then other verbs of the pool (key "<cell>/<verb>"), none of which has the form */
  /* (2.26) " (the present looks the same)" for a form that another cell of the verb has too in chapter C (twin), else "" */
  function sameAs(v, cell, C) {
    if (!twin(v, cell, C)) { return ""; }
    var x = pf(v, cell), other = cells(v, C).concat(pass3(v) ? passCells(v, C) : []).filter(function (c) { return c !== cell && pf(v, c) === x; })[0];
    if (!other) { return ""; }
    var t = tenseOf(other);
    return " (the " + (has(PASS_T, t) ? TENSE[PASS_OF[t]] + " passive" : TENSE[t]) + " looks the same)";
  }
  function entryQuestion(v, cell, C) {
    var x = f(v, cell), id = idOf(v, "entry", cell), pool = drillable(C).filter(function (w) {
      /* (2.17) never a verb kept apart from v (APART) */
      return w !== v && perfStem(w) !== null && !apart(v, w) && !cells(w, C).some(function (c) { return f(w, c) === x; });
    });
    /* (2.19) a verb of chapter 16 or later (regō): three look-alikes of its group, chosen by the question's id (rēxit beside
       dīxit, dūxit, trāxit and vīxit, the plan's section 6), so that every wrong card is one of them; before chapter 16
       the first two, as before */
    var looks = v.chapter >= 16 ? lookalikes(v, pool).sort(function (a, b) { return hash(id + a.id) - hash(id + b.id) || (a.id < b.id ? -1 : 1); }).slice(0, 3) : lookalikes(v, pool).slice(0, 2);
    var rest = pool.filter(function (w) { return !has(looks, w); }).sort(function (a, b) { return hash(id + a.id) - hash(id + b.id) || (a.id < b.id ? -1 : 1); });
    /* (2.17) the first three, never two kept apart (APART) on the cards of one question: where no such pair is in the
       pool, the same three as before */
    var others = looks.concat(rest).reduce(function (a, w) { if (a.length < 3 && !a.some(function (o) { return apart(o, w); })) { a.push(w); } return a; }, []), card = {}, wrong = [];
    if (others.length < 2) { return null; }
    others.forEach(function (w) { var k = cell + "/" + shortId(w); wrong.push(k); card[k] = w; });
    var entryOf = function (w) { return w.parts[0] + ", " + w.parts[1]; };
    /* (2.18) from chapter 15: where the asked form and the card's are one form with or without letters in front (ēiēcit
       and iēcit, commīsit and mīsit), the clue and the alibi say those letters ("ē-", "com-") instead of "It would make" */
    var front = function (w) {
      var y = f(w, cell);
      if (v.chapter < 15 || y === x) { return null; }
      /* (2.21) from chapter 18 a lone consonant is no letters in front: lēgī is not ēgī with l- in front (legō is no
         compound of agō); such a card's clue and alibi say its third part and the form it would make, as before */
      var lone = function (a, b) { return a.length === b.length + 1 && a.slice(1) === b && "aeiouāēīōū".indexOf(a.charAt(0)) < 0; };
      if (v.chapter >= 18 && (lone(x, y) || lone(y, x))) { return null; }
      if (x.length > y.length && x.slice(-y.length) === y) { return { pre: x.slice(0, x.length - y.length), longer: true }; }
      if (y.length > x.length && y.slice(-x.length) === x) { return { pre: y.slice(0, y.length - x.length), longer: false }; }
      return null;
    };
    var frontSay = function (fr) { return la(x) + " has " + (fr.longer ? "" : "no ") + la(fr.pre + "-") + " in front"; };
    var cands = wrong.map(function (k) { var w = card[k], fr = front(w); return { say: la(entryOf(w)) + " has the third part " + la(w.parts[2]) + "." + (fr ? " " + frontSay(fr) + "." : ""), out: function (y) { return y === k; } }; });
    var cl = pickClues(cands, wrong);
    if (!cl) { return null; }
    var o = { id: id, type: "choice", shuffle: true,
      prompt: la(x) + ": which verb is it from?",
      options: [{ k: cell, label: entryOf(v), latin: true }].concat(wrong.map(function (k) { return { k: k, label: entryOf(card[k]), latin: true }; })),
      answer: cell,
      /* (2.15) the step (take off the ending, find the third part), how the form is built, its first
         English version; a wrong card: its own third part and the form it would make here */
      /* (2.26) a form that another cell has too (dēfendit, vertit: the perfect and the present) says so after its name */
      why: "Take off the ending and find the third part, then the verb whose third part it is. " + la(x) + " is the <b>" + cellName(cell) + "</b>" + sameAs(v, cell, C) + ": " + howBuiltPerf(v, cell, build(v, cell)) + ". It means " + qEnd(en1(v, cell)),
      whyNot: {} };
    /* (2.18) the alibi of a card with letters in front (front above): "... ēiēcit has ē- in front: it is ēiciō’s." */
    wrong.forEach(function (k) { var w = card[k], fr = front(w); o.whyNot[k] = la(entryOf(w)) + " has the third part " + la(w.parts[2]) + ", " + q(en1(w, "perf.1s")) + ". " + (fr ? frontSay(fr) + ": it is " + la(v.headword) + "’s." : "It would make " + la(f(w, cell)) + ", not " + la(x) + "."); });
    o.clues = cl.map(function (y) { return { say: y.c.say + thatRulesOut(la(entryOf(card[y.out]))), eliminates: y.out }; });
    return o;
  }
  /* (2.15) the kind synopsis: one person of one verb through the six tenses in the book's order, one row empty. Four
     Latin cards: the right form, the same person in another tense (a near one: the present beside the perfect), the
     same tense in two other persons */
  function synopsisQuestion(v, gap, C) {
    var p = personOf(gap), T = tenseOf(gap), id = idOf(v, "synopsis", gap), cs = cells(v, C), keyOf = {};
    if (SYN_ORDER.some(function (t) { return !has(cs, t + "." + p); })) { return null; }
    var prefer = function (pool) {
      var a = pool.filter(function (c) { return finite(c) && personOf(c) === p && tenseOf(c) !== T; }).slice(0, 1);
      var b = pool.filter(function (c) { return finite(c) && tenseOf(c) === T && personOf(c) !== p; });
      return a.length && b.length >= 2 ? a.concat(b) : [];
    };
    var ch = choose(v, gap, C, "synopsis", [], prefer);
    if (!ch) { return null; }
    var o = { id: id, type: "choice", shuffle: true,
      prompt: "Which form fills the empty row of this synopsis of " + named(v) + ", " + q(v.en.v) + "?",
      chart: { title: "A synopsis of " + la(v.headword) + ": the <b>" + PERSON[p] + "</b>", caption: "A synopsis of " + v.headword + ": the " + PERSON[p], verb: v.id, synopsis: p,
        rows: SYN_ORDER.map(function (t) { var r = { p: t, who: TENSE[t], label: TENSE[t] + " tense", form: f(v, t + "." + p) }; if (t === T) { r.gap = true; } return r; }) },
      options: latinCards([gap].concat(ch.wrong), v), answer: gap,
      /* (2.15) the note of the form, with its first English version (the prompt gives the verb only); the
         alibi says the card by its tense or its English and what the synopsis asks: its empty row's tense, its person */
      why: whyForm(v, gap, C, "short"),
      whyNot: {} };
    ch.wrong.forEach(function (c) { o.whyNot[c] = whyNotLatin(v, c, gap, "synopsis"); keyOf[c] = c; });
    return finish(o, v, keyOf, ch.clues, function (c) { return la(f(v, c)); });
  }

  /* (2.9) does chapter C bring new cells (5: the new tenses; 6: sum's and possum's; 8: the 3rd conjugation's)? Chapter
     7 brings none, only a new verb (audeō); chapters 2 and 3 none either. Worked out once a chapter */
  var NEW_CELLS = {};
  function newCells(C) {
    if (!own(NEW_CELLS, C)) { NEW_CELLS[C] = drillable(C).some(function (v) { return cells(v, C).some(function (c) { return cellFrom(v, c) === C; }); }); }
    return NEW_CELLS[C];
  }
  /* ------------------------------------------------------------ (2.37) the deponent verbs */
  /* From chapter 34 (DEP_FROM) the drill asks the deponents, the verbs whose entry has passive parts alone (sequor, sequī,
     secūtus sum; voice "deponent" in the table), in four kinds of their own. They stand in no list an older kind reads
     (drillable, cells, candidates): chapters 1 to 33 draw as before, and no older kind can ask a deponent for a form it
     does not have.
     Their cells have the active's names, for their meaning is active: the six tenses ("pres.1p"), the two orders, the
     infinitives inf.perf and inf.fut (the present one is printed in the entry), the four participles; and, for their
     names alone, the present and the imperfect subjunctive (subj.1p, isubj.1p). The perfect system has the participle
     in its three genders, as the book prints it ("secūtus, -a, -um est"), so that "he / she / it" fits the form.
     The forms are the passive of an active verb the language does not have (depModel: sequere, secūtum), built by the
     functions that build every passive. No text prints that active, but for the two places where the book itself sets
     a deponent beside it: the order to one person and the imperfect subjunctive have the shape of an active infinitive.
     The kinds:
       dep      English to Latin: "Which form of sequor, sequī means “we will follow”?", four forms of the verb
       depen    Latin to English: "sequor, sequī, secūtus sum: what does sequēmur mean?", four English cards; where the
                English passive reads well (DEP_TRAP), one of them is that passive, “we will be followed”, the slip to teach
       depname  a form's mood and tense by name: sequāmur, sequimur, sequēmur, sequerēmur
       deppart  the third part of the entry, beside other deponents' (DEP_LOOK)
     hortor is the lesson's example, asked by no kind and on no card (DEP_EXAMPLE); nāscor, whose English is itself a
     passive ("be born"), is asked by deppart alone (DEP_PART_ONLY); rūsticor, whose English is long ("live in the
     country"), never stands with it on cards (DEP_LONG); morior is drill:no in the table; fruor, fungor, potior and
     vēscor stand in the chapter's grammar, not in its word list, so not in the table.
     The two semi-deponents (audeō, gaudeō: ausus sum, gāvīsus sum; isHalf) are asked for their present system by the
     older kinds, since chapters 7 and 23. From chapter 34 dep, depen and deppart ask the other half: the perfect system,
     the perfect infinitive and the perfect participle */
  var DEP_FROM = 34;
  var DEP_KINDS = ["dep", "depen", "depname", "deppart"];
  KINDS = KINDS.concat(DEP_KINDS);
  var DEP_EXAMPLE = "ch34-hortor", DEP_PART_ONLY = ["ch34-nascor"], DEP_LONG = ["ch34-rusticor", "ch37-peregrinor"];   /* (2.40) “travel abroad” is long too */
  /* the verbs with no object here: no participle in -ndus, no English passive */
  var DEP_NO_OBJECT = ["ch34-egredior", "ch34-nascor", "ch34-proficiscor", "ch34-rusticor", "ch37-peregrinor", "ch38-queror",   /* (2.41) “complain” takes no object in this drill */
    "ch40-opinor"];   /* (2.43) nor does “suppose so” */
  /* the verbs whose English passive may stand on a card: 1, in every person ("we are followed"); 3, of a thing, so in the
     third persons alone ("it is built"). Not fateor and loquor ("we are confessed", "we are spoken") */
  var DEP_TRAP = { "ch34-arbitror": 1, "ch34-conor": 1, "ch34-molior": 3, "ch34-patior": 1, "ch34-sequor": 1, "ch34-utor": 1,
    "ch35-miror": 1,   /* (2.38) “is admired” can be said of a person */
    "ch39-experior": 1,   /* (2.42) and so can “is tested” */
    "ch40-vereor": 1 };   /* (2.43) and “is respected” */
  /* the third parts that stand on the cards of each verb's: secūtus beside locūtus, passus beside fassus */
  var DEP_LOOK = {
    "ch34-arbitror": ["ch34-conor", "ch34-rusticor", "ch34-nascor"], "ch34-conor": ["ch34-arbitror", "ch34-rusticor", "ch34-nascor"],
    "ch34-egredior": ["ch34-patior", "ch34-fateor", "ch34-proficiscor"], "ch34-fateor": ["ch34-patior", "ch34-egredior", "ch34-utor"],
    "ch34-loquor": ["ch34-sequor", "ch34-utor", "ch34-patior"], "ch34-molior": ["ch34-conor", "ch34-loquor", "ch34-arbitror"],
    "ch34-nascor": ["ch34-conor", "ch34-patior", "ch34-fateor"], "ch34-patior": ["ch34-fateor", "ch34-egredior", "ch34-nascor"],
    "ch34-proficiscor": ["ch34-egredior", "ch34-fateor", "ch34-sequor"], "ch34-rusticor": ["ch34-arbitror", "ch34-conor", "ch34-nascor"],
    "ch34-sequor": ["ch34-loquor", "ch34-utor", "ch34-molior"], "ch34-utor": ["ch34-fateor", "ch34-patior", "ch07-audeo"],
    "ch35-miror": ["ch34-conor", "ch34-arbitror", "ch34-molior"],   /* (2.38) mīrātus sum beside cōnātus, arbitrātus and mōlītus sum */
    "ch07-audeo": ["ch23-gaudeo", "ch34-patior", "ch34-utor"], "ch23-gaudeo": ["ch34-patior", "ch34-molior", "ch07-audeo"],
    "ch36-fio": ["ch34-proficiscor", "ch34-fateor", "ch34-patior"],   /* (2.39) factus sum beside profectus, fassus and passus sum */
    /* (2.40) peregrīnātus sum beside arbitrātus, cōnātus and mīrātus sum; solitus sum beside ausus, gāvīsus and mōlītus sum */
    "ch37-peregrinor": ["ch34-arbitror", "ch34-conor", "ch35-miror"], "ch37-soleo": ["ch07-audeo", "ch23-gaudeo", "ch34-molior"],
    "ch38-queror": ["ch34-sequor", "ch34-patior", "ch34-utor"],   /* (2.41) questus sum beside secūtus, passus and ūsus sum */
    "ch39-experior": ["ch34-egredior", "ch34-molior", "ch34-patior"],   /* (2.42) expertus sum beside ēgressus, mōlītus and passus sum */
    /* (2.43) opīnātus sum beside cōnātus, arbitrātus and peregrīnātus sum; veritus sum beside solitus, mōlītus and fassus sum */
    "ch40-opinor": ["ch34-conor", "ch34-arbitror", "ch37-peregrinor"], "ch40-vereor": ["ch37-soleo", "ch34-molior", "ch34-fateor"] };
  function isDep(v) { return !!v && v.voice === "deponent"; }
  function isHalf(v) { return !!v && v.voice === "semi-deponent"; }
  /* the deponents a file of chapter C asks, in the table's order: none before chapter 34 */
  function depVerbs(chapter) {
    var C = askChapter(chapter);
    return C >= DEP_FROM ? table().filter(function (v) { return v.chapter <= C && isDep(v) && drilled(v) && v.id !== DEP_EXAMPLE; }) : [];
  }
  /* those and the semi-deponents: every verb the kinds below ask */
  function depPool(chapter) {
    var C = askChapter(chapter);
    return C >= DEP_FROM ? depVerbs(C).concat(table().filter(function (v) { return v.chapter <= C && isHalf(v) && drilled(v); })) : [];
  }
  /* the active verb the language does not have: its infinitive (hortāre, fatēre, sequere, patere, mōlīre) and its fourth
     part (hortātum, secūtum). dep: true, for the texts that would print another active form */
  function depModel(v) {
    var stem = v.parts[1].slice(0, -1), third = v.conj === "3" || v.conj === "3-io";
    return { id: v.id, chapter: v.chapter, headword: v.headword, parts: [v.headword, stem + (third ? "ere" : "e"), null, v.parts[2].replace(/us sum$/, "um")],
      conj: v.conj, voice: "active", gloss: v.gloss, en: v.en, dep: true };
  }
  var DEP_OF = { pres: "prespass", impf: "impfpass", fut: "futpass", subj: "subjpass", isubj: "isubjpass" };
  /* the forms of sum in the perfect system: -erunt in the future perfect, as in every passive (never -erint) */
  var DEP_SUM = { perf: ["sum", "es", "est", "sumus", "estis", "sunt"], plup: ["eram", "erās", "erat", "erāmus", "erātis", "erant"],
    futp: ["erō", "eris", "erit", "erimus", "eritis", "erunt"] };
  var DEP_SUM_TENSE = { perf: "present", plup: "imperfect", futp: "future" };
  function depPass(cell) { return DEP_OF[tenseOf(cell)] + "." + personOf(cell); }
  function depSum(cell) { return DEP_SUM[tenseOf(cell)][P.indexOf(personOf(cell))]; }
  /* the participle a two-word form has, in the singular or the plural: secūtus, secūtī */
  function depPtc(v, cell) { return v.parts[2].replace(/us sum$/, numberWord(personOf(cell)) === "singular" ? "us" : "ī"); }
  function depForm(v, cell) {
    var m = depModel(v), t = tenseOf(cell);
    if (own(DEP_OF, t)) { return isHalf(v) ? f(v, cell) : pf(m, depPass(cell)); }
    if (own(DEP_SUM, t)) { return depPtc(v, cell) + (numberWord(personOf(cell)) === "singular" ? ", -a, -um " : ", -ae, -a ") + depSum(cell); }
    if (cell === "imp.sg") { return m.parts[1]; }
    if (cell === "imp.pl") { return pf(m, "prespass.2p"); }
    if (cell === "inf.pres") { return v.parts[1]; }
    if (cell === "inf.perf") { return ptcForm(m, "ptc.ppp") + " esse"; }
    if (cell === "inf.fut") { return ptcForm(m, "ptc.fap") + " esse"; }
    return has(PTC_CELLS, cell) ? ptcForm(m, cell) : null;
  }
  /* every version of its English, one line a cell. The subjunctive has none of its own */
  function depVersions(v, cell) {
    var t = tenseOf(cell), p = personOf(cell);
    if (t === "subj" || t === "isubj") { return []; }
    if (cell === "ptc.ppp") { return ["having " + v.en.pp]; }
    if (has(PTC_CELLS, cell)) { return [ptcEnglish(v, cell)]; }
    if (cell === "inf.perf" || cell === "inf.fut") { return [infEnglish(v, cell)]; }
    /* nāscor: "I am born, am being born", "I was being born, used to be born" (its perfect is “I was born”) */
    if (isDep(v) && beVerb(v) && has(P, p) && (t === "pres" || t === "impf")) {
      var tail = v.en.v.slice(2), one = p === "1s" || p === "3s", w = WHO[p] + " ";
      return t === "pres" ? [w + (p === "1s" ? "am" : one ? "is" : "are") + tail, w + (p === "1s" ? "am" : one ? "is" : "are") + " being" + tail] : [w + (one ? "was" : "were") + " being" + tail, w + "used to " + v.en.v];
    }
    /* “set out” is its own past, so “we set out” is the present's: the perfect is “we have set out” first */
    var list = versions(v, cell);
    return t === "perf" && depSame(v) ? list.slice().reverse() : list;
  }
  function depSame(v) { return v.en.past === v.en.v; }
  /* have two cells an English in common? “we set out” is proficīscor's present and its perfect, “I was glad” gaudeō's
     imperfect and its perfect: such a pair never stands on the cards of one question */
  function depShare(v, a, b) { var x = depVersions(v, a); return depVersions(v, b).some(function (s) { return has(x, s); }); }
  function depEn(v, cell) { return depVersions(v, cell)[0] || ""; }
  function depEnglish(v, cell) {
    var list = depVersions(v, cell), w = finite(cell) ? WHO[personOf(cell)] + " " : "";
    return list.length ? list[0] + list.slice(1).map(function (s) { return ", " + s.slice(w.length); }).join("") : "";
  }
  /* the English passive of a cell, the card to beware of, or "" where it does not read well: never in the future perfect
     ("he / she / it will have been followed" is too long for a card), the future participle and the future infinitive */
  function depTrap(v, cell) {
    var way = own(DEP_TRAP, v.id) ? DEP_TRAP[v.id] : 0, t = tenseOf(cell), p = personOf(cell), pp = v.en.pp;
    if (!way) { return ""; }
    if (cell === "ptc.ppp") { return "having been " + pp; }
    if (cell === "inf.perf") { return "to have been " + pp; }
    if (!has(P, p) || (way === 3 && p.charAt(0) !== "3")) { return ""; }
    if (t === "pres" || t === "impf" || t === "fut") { return en1(depModel(v), depPass(cell)); }
    return t === "perf" ? WHO[p] + (p === "1s" || p === "3s" ? " was " : " were ") + pp : t === "plup" ? WHO[p] + " had been " + pp : "";
  }
  /* the cells dep and depen ask of a verb: every personal form but the first of the present (the headword), the two
     orders, two infinitives and the participles (no -ndus of a verb with no object; no future participle, and so no future
     infinitive, of nāscor: nāscitūrus is no form of the book's lists); of a semi-deponent the perfect system, the perfect
     infinitive and the perfect participle */
  var DEP_CELLS = TENSES.reduce(function (out, t) { return out.concat(P.map(function (p) { return t + "." + p; })); }, []).filter(function (c) { return c !== "pres.1s"; })
    .concat(["imp.sg", "imp.pl", "inf.perf", "inf.fut"], PTC_CELLS);
  function depCells(v) {
    return DEP_CELLS.filter(function (c) {
      /* (2.39) of fīō the perfect system alone: factus and factus esse are faciō's too, and faciō's meaning fits them there */
      if (isBecome(v)) { return depGroup(c) === "perf"; }
      if (isHalf(v)) { return depGroup(c) === "perf" || c === "inf.perf" || c === "ptc.ppp"; }
      /* (2.43) opīnor: no order (“suppose so!”), by the table's mark imp:no, as with the active verbs */
      if ((c === "imp.sg" || c === "imp.pl") && special(v, "imp:no")) { return false; }
      return !(c === "ptc.fpp" && has(DEP_NO_OBJECT, v.id)) && !((c === "ptc.fap" || c === "inf.fut") && has(DEP_PART_ONLY, v.id));
    });
  }
  /* is a form of the present system two of the verb's cells? sequar and patiar are the future's "I" and the present
     subjunctive's (in the first two conjugations -bor keeps them apart) */
  function depTwin(v, cell) { return v.conj !== "1" && v.conj !== "2" && (cell === "fut.1s" || cell === "subj.1s"); }
  function depAsks(v, kind, cell, C) {
    if (!has(depPool(C), v)) { return false; }
    if (kind === "deppart") { return cell === "perf.1s" && depLook(v, C).length === 3; }
    if (has(DEP_PART_ONLY, v.id)) { return false; }
    if (kind === "depname") { return isDep(v) && has(["subj", "pres", "fut", "isubj"], tenseOf(cell)) && has(P, personOf(cell)) && cell !== "pres.1s" && !depTwin(v, "fut." + personOf(cell)); }
    /* depen: never a form with two readings but the 2nd person plural of the present, whose cards hold no order */
    if (kind === "depen") { return has(depCells(v), cell) && !has(DEP_LONG, v.id) && cell !== "imp.pl" && !depTwin(v, cell); }
    return kind === "dep" && has(depCells(v), cell);
  }
  /* the other verbs of a third-part question that are in the pool */
  function depLook(v, C) { return (DEP_LOOK[v.id] || []).map(byId).filter(function (w) { return has(depPool(C), w); }).slice(0, 3); }
  /* a personal form's three wrong cells: another person of its tense (the other number; for "we follow" "they", since "I
     follow" is the headword), and two other tenses of its person, the nearest first, none with an English
     of the form asked (depShare) */
  function depOthers(v, cell) {
    var t = tenseOf(cell), p = personOf(cell), near = { pres: ["fut", "impf"], impf: ["fut", "pres", "perf"], fut: ["pres", "impf", "perf"], perf: ["plup", "pres", "impf", "fut"], plup: ["perf", "futp"], futp: ["plup", "fut"] }[t];
    return [t + "." + (cell === "pres.1p" ? "3p" : otherNumber(p))].concat(near.map(function (x) { return x + "." + p; }).filter(function (c) { return c !== "pres.1s" && !depShare(v, cell, c); }).slice(0, 2));
  }
  function depWrong(v, kind, cell) {
    var en = kind === "depen", trap = en && depTrap(v, cell) ? ["passive"] : [], w;
    if (finite(cell)) { w = depOthers(v, cell); return trap.concat(w).slice(0, 3); }
    if (cell === "imp.sg") { return en ? ["inf.pres", "pres.2s", "fut.2s"] : ["inf.pres", "imp.pl", "pres.2s"]; }
    if (cell === "imp.pl") { return ["inf.pres", "imp.sg", "fut.2p"]; }
    if (cell === "inf.perf") { return trap.concat(["inf.pres", "inf.fut", "ptc.ppp"]).slice(0, 3); }
    if (cell === "inf.fut") { return ["inf.pres", "inf.perf", "ptc.fap"]; }
    /* a participle: the verb's other participles; beside "having followed" its passive; where the verb has three, the
       perfect infinitive is the fourth card */
    if (isHalf(v)) { return ["ptc.ppa", "ptc.fap", "inf.perf"]; }
    w = PTC_CELLS.filter(function (c) { return c !== cell && has(depCells(v), c); });
    if (trap.length) { return ["passive", "ptc.ppa", "ptc.fap"]; }
    return w.length === 3 ? w : w.concat(["inf.perf"]);
  }
  var DEP_PTC_NAME = { "ptc.ppa": "present", "ptc.ppp": "perfect", "ptc.fap": "future", "ptc.fpp": "future passive" };
  function depCellName(cell) {
    if (has(PTC_CELLS, cell)) { return DEP_PTC_NAME[cell] + " participle"; }
    return cell === "inf.perf" ? "perfect infinitive" : cell === "inf.fut" ? "future infinitive" : cell === "inf.pres" ? "present infinitive" : cellName(cell);
  }
  /* what shows the tense of a personal form: the passive's own signs; in the perfect system the form of sum */
  function depSign(v, cell) {
    return own(DEP_OF, tenseOf(cell)) ? passSign(depPass(cell), buildPass(depModel(v), depPass(cell))) : la(depSum(cell)) + ", the " + DEP_SUM_TENSE[tenseOf(cell)] + " of " + la("sum");
  }
  function depEnd(v, cell) { return own(DEP_OF, tenseOf(cell)) ? end(buildPass(depModel(v), depPass(cell)).end) : la(depSum(cell)); }
  /* a participle's or an infinitive's mark, after its name; it never prints the form */
  function depMark(cell, v) {
    return cell === "ptc.ppa" ? "ends in " + end("ns") : cell === "ptc.ppp" ? "is the first word of the third part" : cell === "ptc.fap" ? "has " + sign("ūr") : cell === "ptc.fpp" ? "has " + sign("nd") :
      cell === "inf.pres" ? "ends in " + end(isHalf(v) ? "re" : "ī") : cell === "inf.perf" ? "has " + la("esse") + " after the perfect participle" : "has " + sign("ūr") + " and " + la("esse");
  }
  function depWord(v) { return isHalf(v) ? "semi-deponent" : "deponent"; }
  /* (2.39) fīō is no semi-deponent in the book's words: it borrows faciō's perfect passive */
  function depActive(v) { return isBecome(v) ? " " + cap(la(v.headword)) + " has no perfect of its own: it borrows the perfect passive of " + la("faciō") + "." : " It looks passive, but " + la(v.headword) + " is a " + depWord(v) + ": its meaning is active."; }
  function depWhy(v, cell) {
    var F = la(depForm(v, cell)), E = q(has(DEP_LONG, v.id) ? depEn(v, cell) : depEnglish(v, cell)), t = tenseOf(cell);
    if (own(DEP_OF, t)) { return F + " is the <b>" + cellName(cell) + "</b>, " + E + ": " + passBuilt(depModel(v), depPass(cell)) + (cell === "pres.2p" ? " The order to more than one person is the same form." : "") + depActive(v); }
    if (own(DEP_SUM, t)) { return F + " is the <b>" + cellName(cell) + "</b>, " + E + ": the participle " + la(depPtc(v, cell)) + " and " + depSign(v, cell) + "." + depActive(v); }
    if (cell === "imp.sg") { return F + " is the <b>imperative singular</b>, an order to one person: “" + v.en.v + "!” It has the shape of an active infinitive. The infinitive of a deponent ends in " + end("ī") + ": " + la(v.parts[1]) + "."; }
    if (cell === "imp.pl") { return F + " is the <b>imperative plural</b>, an order to more than one person: “" + v.en.v + "!” The 2nd person plural of the present is the same form."; }
    if (cell === "inf.perf") { return F + " is the <b>perfect infinitive</b>, " + E + ": the participle " + la(depForm(v, "ptc.ppp")) + " and " + la("esse") + "." + depActive(v); }
    if (cell === "inf.fut") { return F + " is the <b>future infinitive</b>, " + E + ": the participle " + la(depForm(v, "ptc.fap")) + " and " + la("esse") + ". Here even a deponent has an active form."; }
    if (cell === "ptc.ppp") { return F + " is the <b>perfect participle</b>, the first word of " + la(v.parts[2]) + ". A " + depWord(v) + "’s has an active meaning: " + E + "."; }
    if (cell === "ptc.fpp") { return F + " has " + sign("nd") + ": the <b>future passive participle</b>, " + E + ". It is the one form of a deponent with a passive meaning."; }
    return F + " " + depMark(cell, v) + ": the <b>" + DEP_PTC_NAME[cell] + " participle</b>, " + E + ". Here even a deponent has an active form.";
  }
  /* dep: why another form is not the one */
  function depNotLatin(v, c, cell) {
    var F = la(depForm(v, c)), E = q(depEn(v, c)), t = tenseOf(cell), order = "The question asks for an order to " + (cell === "imp.sg" ? "one person." : "more than one person.");
    if (finite(cell)) {
      if (tenseOf(c) === t) { return F + " is the " + PERSON[personOf(c)] + ": " + E + ". Here " + q(WHO[personOf(cell)]) + " has " + depEnd(v, cell) + "."; }
      return q(cap(depEn(v, cell))) + " is the " + TENSE[t] + ". " + F + " is the " + TENSE[tenseOf(c)] + ": " + E + "." + (own(DEP_OF, t) && own(DEP_OF, tenseOf(c)) ? pairSay(depModel(v), depPass(cell), depPass(c)) : "");
    }
    if (cell === "imp.sg" || cell === "imp.pl") {
      return c === "inf.pres" ? F + " is the infinitive: " + E + ". " + order : c === "imp.sg" ? F + " is the order to one person: " + E + " " + order : c === "imp.pl" ? F + " is the order to more than one person: " + E + " " + order :
        F + " is the " + cellName(c) + ": " + E + ". " + order;
    }
    return F + " is the " + depCellName(c) + ": " + E + ". The " + depCellName(cell) + " " + depMark(cell, v) + ".";
  }
  /* depen: why another English is not the form's */
  function depNotEnglish(v, c, cell) {
    var F = la(depForm(v, cell));
    if (c === "passive") { return q(cap(depTrap(v, cell))) + " is the English of a real passive. " + la(v.headword) + " is a deponent: its forms look passive, and their meaning is active."; }
    var E = q(cap(depEn(v, c))), G = la(depForm(v, c));
    if (finite(cell)) {
      if (tenseOf(c) === tenseOf(cell)) { return E + " would be " + G + ". But " + F + " has " + depEnd(v, cell) + ": " + q(WHO[personOf(cell)]) + "."; }
      return E + " would be " + G + ". But " + F + " has " + depSign(v, cell) + ": the " + TENSE[tenseOf(cell)] + ".";
    }
    if (cell === "imp.sg") { return E + " is " + G + (c === "inf.pres" ? ": the infinitive of a deponent ends in " + end("ī") + ". " : ", with the ending " + end("ris") + ". ") + F + " is an order to one person."; }
    return E + " is " + G + ", the " + depCellName(c) + ". " + F + " is the " + depCellName(cell) + ": it " + depMark(cell, v) + ".";
  }
  /* the two clues of a form's question: for depen the first is the word list's (it rules out the English passive), where
     that card stands; the last choice is left between the two cards that are nearest. No clue prints the right card */
  function depClues(v, kind, cell, wrong) {
    var F = la(depForm(v, cell)), en = kind === "depen", list = [];
    var rule = function (say, out) { list.push({ c: { say: say }, out: out }); };
    if (has(wrong, "passive")) { rule("The entry of " + la(v.headword) + " has passive parts alone: a deponent, with an active meaning.", "passive"); }
    if (finite(cell)) {
      var t = tenseOf(cell), w = WHO[personOf(cell)], other = wrong.filter(function (c) { return c !== "passive" && tenseOf(c) !== t; })[0];
      if (!list.length) { rule(en ? depEnd(v, cell) + " is " + q(w) + "." : q(cap(w)) + " has " + depEnd(v, cell) + " here.", wrong[0]); }
      rule(en ? F + " has " + depSign(v, cell) + ": the " + TENSE[t] + "." : q(cap(depEn(v, cell))) + " is the " + TENSE[t] + ": here it has " + depSign(v, cell) + ".", other);
      return list;
    }
    if (cell === "imp.sg" || cell === "imp.pl") {
      rule("The infinitive of a deponent ends in " + end("ī") + ".", "inf.pres");
      if (en) { rule("The future “you (sg.)” is " + la(depForm(v, "fut.2s")) + ".", "fut.2s"); }
      else if (cell === "imp.sg") { rule("The order to more than one person ends in " + end("minī") + ".", "imp.pl"); }
      else { rule("The order to one person has the shape of an active infinitive.", "imp.sg"); }
      return list;
    }
    /* the infinitives, then the participles made on the other part (PTC_MATE is left) */
    wrong.filter(function (c) { return c !== "passive" && (has(PTC_CELLS, cell) ? c !== PTC_MATE[cell] : !has(PTC_CELLS, c)); }).sort(function (a, b) { return (has(PTC_CELLS, a) ? 1 : 0) - (has(PTC_CELLS, b) ? 1 : 0); })
      .slice(0, 2 - list.length).forEach(function (c) { rule(c === "inf.perf" && !en ? "With " + la("esse") + " it is an infinitive: " + q(depEn(v, c)) + "." : "The " + depCellName(c) + " " + depMark(c, v) + ".", c); });
    return list;
  }
  function depFormQuestion(v, kind, cell) {
    var wrong = depWrong(v, kind, cell), en = kind === "depen", keyOf = {}, order = cell === "imp.sg" || cell === "imp.pl";
    var text = function (c) { return en ? (c === "passive" ? depTrap(v, cell) : depEn(v, c)) : depForm(v, c); };
    var o = { id: idOf(v, kind, cell), type: "choice", shuffle: true, prompt: "", options: [cell].concat(wrong).map(function (c) { var x = { k: c, label: text(c) }; if (!en) { x.latin = true; } return x; }), answer: cell, why: depWhy(v, cell), whyNot: {} };
    o.prompt = en ? la(v.parts.join(", ")) + ": what does " + la(depForm(v, cell)) + " mean?" :
      order ? "Which form of " + la(v.headword) + " gives an order to " + (cell === "imp.sg" ? "one person" : "more than one person") + ": " + q(depEn(v, cell)) + "?" :
      "Which form of " + named(v) + " means " + q(depEn(v, cell)) + "?";
    wrong.forEach(function (c) { keyOf[c] = c; o.whyNot[c] = en ? depNotEnglish(v, c, cell) : depNotLatin(v, c, cell); });
    return finish(o, v, keyOf, depClues(v, kind, cell, wrong), function (c) { return en ? q(text(c)) : la(text(c)); });
  }
  /* depname, on the four cards of the kind subjname: the form's mood and tense. The imperfect subjunctive has the
     imperfect indicative beside it, in place of the present */
  function depNameQuestion(v, cell) {
    var t = tenseOf(cell), p = personOf(cell), m = depModel(v), F = la(depForm(v, cell)), keyOf = {}, d = buildSubj(m, "subjpass." + p);
    var moods = t === "isubj" ? ["isubj", "impf", "subj", "fut"] : ["subj", "pres", "fut", "isubj"], vow = la(v.conj === "1" ? (d.short ? "e" : "ē") : (d.short ? "a" : "ā"));
    var shape = "the shape of an active infinitive, " + la(m.parts[1]);
    var low = function (x) { return x.charAt(0).toLowerCase() + x.slice(1); };
    var has2 = t === "subj" ? " has " + vow + ": the present subjunctive." : t === "isubj" ? " has " + shape + ", inside: the imperfect subjunctive." : " is the " + low(MOOD_LABEL[t]) + ".";
    var o = { id: idOf(v, "depname", cell), type: "choice", shuffle: true, prompt: "Which mood and tense of " + named(v) + " is " + F + "?",
      options: moods.map(function (k) { return { k: k + "." + p, label: MOOD_LABEL[k] }; }), answer: cell, why: "", whyNot: {} };
    var is = F + " is the <b>" + PERSON[p] + " of the ";
    o.why = t === "subj" ? is + "present subjunctive</b>: " + subjBuilt(m, "subjpass." + p, d) + " The present indicative is " + la(depForm(v, "pres." + p)) + "." :
      t === "isubj" ? is + "imperfect subjunctive</b>: " + shape + ", and the ending " + end(PASS_END[P.indexOf(p)]) + (p === "1s" || p === "3p" ? "." : "; the last " + la("e") + " is long before it.") :
      F + " is the <b>" + low(MOOD_LABEL[t]) + "</b>: " + q(depEn(v, cell)) + ". The present subjunctive would be " + la(d.f) + ", with " + vow + ".";
    moods.forEach(function (k) {
      var c = k + "." + p;
      keyOf[c] = c;
      if (k === "isubj" && k !== t) { o.whyNot[c] = "The imperfect subjunctive would be " + la(depForm(v, c)) + ", with " + shape + ", inside. " + F + " is the " + low(MOOD_LABEL[t]) + "."; }
      else if (k !== t) { o.whyNot[c] = "The " + low(MOOD_LABEL[k]) + " would be " + la(depForm(v, c)) + ". But " + F + has2; }
    });
    var outs = t === "isubj" ? ["subj", "fut"] : t === "subj" ? ["pres", "isubj"] : t === "pres" ? ["fut", "isubj"] : ["pres", "isubj"];
    return finish(o, v, keyOf, outs.map(function (k) { return { c: { say: "The " + low(MOOD_LABEL[k]) + " would be " + la(depForm(v, k + "." + p)) + "." }, out: k + "." + p }; }), function (c) { return "<b>" + MOOD_LABEL[tenseOf(c)] + "</b>"; });
  }
  /* deppart: the third part of the entry, two words, beside three other deponents' */
  function depPartQuestion(v, C) {
    var look = depLook(v, C), root = v.conj === "2" ? v.parts[1].slice(0, -3) : root3(depModel(v)), keyOf = {}, key = function (w) { return "part3/" + shortId(w); }, stem = la(presStemOf(v) + "-"), ptc = v.parts[2].replace(/us sum$/, "");
    var o = { id: idOf(v, "deppart", "perf.1s"), type: "choice", shuffle: true, prompt: la(v.parts[0] + ", " + v.parts[1]) + ", ___: which is the third part?",
      options: [{ k: "perf.1s", label: v.parts[2], latin: true }].concat(look.map(function (w) { return { k: key(w), label: w.parts[2], latin: true }; })), answer: "perf.1s", whyNot: {} };
    if (isBecome(v)) {
      o.why = "The third part is the perfect’s “I”, in two words: " + la(v.parts[2]) + ", " + q(depEnglish(v, "perf.1s")) + ". " + cap(la(v.headword)) + " borrows it from " + la("faciō") + ": " + la(ptc + "us") + " is that verb’s participle.";
    } else { o.why = (isHalf(v) ? "A semi-deponent has two active parts, and a third that looks passive, the perfect’s “I”: " : "A deponent has three parts, and the third is the perfect’s “I”, in two words: ") + la(v.parts[2]) + ", " + q(depEnglish(v, "perf.1s")) + ". " +
      /* (2.42) the stem and -tus where the entry has them: mōlītus sum, but expertus sum of experior */
      (ptc === presStemOf(v) + "t" ? "Here it is the stem " + stem + ", " + end("tus") + " and " + la("sum") + "." : "It is one to learn: " + la((v.conj === "4" ? presStemOf(v) : root) + "-") + " becomes " + la(ptc + "-") + "."); }
    look.forEach(function (w) { keyOf[key(w)] = key(w); o.whyNot[key(w)] = la(w.parts[2]) + " is the third part of " + la(w.headword) + ", " + q(w.gloss) + ". Here the verb is " + la(v.headword) + "."; });
    return finish(o, v, keyOf, look.slice(0, 2).map(function (w) { return { c: { say: la(w.parts[2]) + " is the third part of " + la(w.headword) + ", " + q(w.gloss) + "." }, out: key(w) }; }),
      function (k) { return la(look.filter(function (w) { return key(w) === k; })[0].parts[2]); });
  }
  /* the stem of a deponent of the first or the fourth conjugation: hortā-, mōlī- */
  function presStemOf(v) { return v.parts[1].slice(0, -2); }
  function depQuestion(v, kind, cell, C) {
    if (!depAsks(v, kind, cell, C)) { return null; }
    return kind === "deppart" ? depPartQuestion(v, C) : kind === "depname" ? depNameQuestion(v, cell) : depFormQuestion(v, kind, cell);
  }
  /* a form of a deponent, or of a semi-deponent's perfect system, and its English, or null: for the tests */
  function deponent(verb, cell) {
    var v = verbOf(verb), more = isDep(v) && (cell === "pres.1s" || cell === "inf.pres" || /^i?subj\.[123][sp]$/.test(cell));
    return (isDep(v) || isHalf(v)) && (more || has(depCells(v), cell)) ? { f: depForm(v, cell), en: depEnglish(v, cell) } : null;
  }
  /* ------------------------------------------------------------ what a chapter may ask, kind by kind */
  /* the new things of a chapter: from chapter 5 the cells first taught in it (chapter 5 the imperfect and the future;
     chapter 6 sum's imperfect and future and every form of possum); before that the chapter's own verbs. (2.9) A
     chapter with no new cell (7) has its own verbs as its new things (audeō); from chapter 8 a verb of the chapter is
     new in every cell, so that dēmōnstrō and doceō, beside the new family, come up too */
  function isNew(v, cellArg, kind, C) {
    /* (2.15) the three kinds of chapter 12 ask only what is new. (2.16) Only in chapter 12: from chapter 13 they are
       kinds the class knows, new only on a verb of the chapter (below) */
    if ((kind === "third" || kind === "entry" || kind === "synopsis") && C === PERF_FROM) { return true; }
    if (C >= 5 && newCells(C)) {
      var cs = String(cellArg).split(">");
      return cs.some(function (c) { return cellFrom(v, c) === C; }) || (C >= 8 && v.chapter === C);
    }
    return v.chapter === C;
  }
  /* a verb with something new in chapter C (chapter 4: sum and iuvō; chapter 6: sum and possum; none in chapter 5,
     where every verb has the new tenses; (2.9) chapter 7: audeō; chapter 8: its verbs of the 3rd conjugation): it may
     come up as often as its share of the round needs */
  function newVerb(v, C) {
    if (C < 5 || !newCells(C)) { return v.chapter === C; }
    return C > 5 && cells(v, C).some(function (c) { return cellFrom(v, c) === C; });
  }
  /* every question key (verb, kind, cell) a file of chapter C may make, with its weight and newness
     (made anew for each round and let go after it: a chapter's list is some thirty thousand entries, and kept
     for every chapter of a casebook it held thirty megabytes for as long as the page was open) */
  function candidates(C) {
    var out = [];
    drillable(C).forEach(function (v) {
      var cs = cells(v, C);
      cs.forEach(function (c) {
        if (finite(c)) {
          out.push({ v: v, kind: "en", cell: c });
          out.push({ v: v, kind: "name", cell: c });
          if (versions(v, c).length > 1 && !beVerb(v) && !noIng(v)) { out.push({ v: v, kind: "versions", cell: c }); }
          if (C >= 5) {
            TENSES.forEach(function (t) {
              var to = t + "." + personOf(c);
              if (t !== tenseOf(c) && has(cs, to)) { out.push({ v: v, kind: "tense", cell: c + ">" + to }); }
            });
          } else {
            var to2 = tenseOf(c) + "." + otherNumber(personOf(c));
            if (has(cs, to2)) { out.push({ v: v, kind: "number", cell: c + ">" + to2 }); }
          }
          var T = tenseOf(c);
          if ((C >= 5 ? T !== "pres" || cellFrom(v, c) === C || ownChart(v) : T === "pres") && !(T === "pres" && personOf(c) === "1s")) { out.push({ v: v, kind: "chart", cell: c }); }
        } else {
          out.push({ v: v, kind: "name", cell: c });
          out.push({ v: v, kind: "mood", cell: c });
        }
      });
    });
    /* (2.15) chapter 12: the third part, the entry of each form of the perfect system, a synopsis for each person with
       each row empty */
    if (C >= PERF_FROM) {
      drillable(C).forEach(function (v) {
        var cs = cells(v, C);
        if (!has(cs, "perf.1s")) { return; }
        out.push({ v: v, kind: "third", cell: "perf.1s" });
        cs.forEach(function (c) { if (has(PERF_T, tenseOf(c))) { out.push({ v: v, kind: "entry", cell: c }); } });
        P.forEach(function (p) { SYN_ORDER.forEach(function (t) { if (has(cs, t + "." + p)) { out.push({ v: v, kind: "synopsis", cell: t + "." + p }); } }); });
      });
    }
    /* (2.22) from chapter 19 the fourth part of every verb the kind fourth takes (new on a verb of the chapter) */
    if (C >= FOURTH_FROM) { drillable(C).forEach(function (v) { if (fourthOK(v)) { out.push({ v: v, kind: "fourth", cell: FOURTH_KEY }); } }); }
    /* (2.26.1) from chapter 23 the four participles of every verb the two kinds take, in each kind (new on a verb of the chapter) */
    if (C >= PTC_FROM) { drillable(C).forEach(function (v) { if (ptcOK(v)) { PTC_CELLS.forEach(function (c) { out.push({ v: v, kind: "ptc", cell: c }); out.push({ v: v, kind: "ptcen", cell: c }); }); } }); }
    /* (2.28.1) from chapter 25 the four infinitives of every verb the two kinds take, in each kind that asks the cell */
    if (C >= INF_FROM) { drillable(C).forEach(function (v) { if (infOK(v)) { INF_CELLS.forEach(function (c) { ["inf", "infen"].forEach(function (k) { if (infAsks(v, k, c, C)) { out.push({ v: v, kind: k, cell: c }); } }); }); } }); }
    /* (2.41) from chapter 38 the two supines of every verb the kind sup takes */
    if (C >= SUP_FROM) { drillable(C).forEach(function (v) { if (supOK(v)) { SUP_CELLS.forEach(function (c) { out.push({ v: v, kind: "sup", cell: c }); }); } }); }
    /* (2.42) from chapter 39 the three cases of the gerund of every verb the kind ger takes, the deponents too */
    gerPool(C).forEach(function (v) { GER_CELLS.forEach(function (c) { out.push({ v: v, kind: "ger", cell: c }); }); });
    /* (2.31.1) from chapter 28 the present subjunctive of every verb that has one here but the five models, in its two
       kinds: subj from the present of each person and voice, subjname on each of the four cells of that person and
       voice (new on a verb of the chapter) */
    if (C >= SUBJ_FROM) {
      drillable(C).forEach(function (v) {
        if (own(SUBJ_SHOWN, v.id)) { return; }
        subjCells(v, C).forEach(function (c) {
          var p = personOf(c), pass = passiveCell(c);
          out.push({ v: v, kind: "subj", cell: moodCell("pres", p, pass) + ">" + c });
          /* (2.32) from chapter 29 the imperfect indicative's name is asked with the imperfect subjunctive's, below */
          (C >= ISUBJ_FROM ? ["subj", "pres", "fut"] : MOODS).forEach(function (k) { out.push({ v: v, kind: "subjname", cell: moodCell(k, p, pass) }); });
        });
      });
    }
    /* (2.32) from chapter 29 the imperfect subjunctive of the same verbs, and both tenses of sum and possum (their
       present comes through the block above), in the two kinds: subj from the imperfect of each person and voice,
       subjname on the two imperfects of that person and voice */
    if (C >= ISUBJ_FROM) {
      drillable(C).forEach(function (v) {
        if (own(SUBJ_SHOWN, v.id)) { return; }
        isubjCells(v, C).forEach(function (c) {
          var p = personOf(c), pass = passiveCell(c);
          out.push({ v: v, kind: "subj", cell: moodCell("impf", p, pass) + ">" + c });
          ["isubj", "impf"].forEach(function (k) { out.push({ v: v, kind: "subjname", cell: moodCell(k, p, pass) }); });
        });
      });
    }
    /* (2.33) from chapter 30 the perfect and the pluperfect subjunctive of the same verbs and of sum and possum, in
       the two kinds: subj from the indicative of the same tense and person, subjname on the two moods of that tense
       and person */
    if (C >= PFSUBJ_FROM) {
      drillable(C).forEach(function (v) {
        if (own(SUBJ_SHOWN, v.id)) { return; }
        pfsubjCells(v, C).forEach(function (c) {
          var ind = (tenseOf(c) === "pfsubj" ? "perf" : "plup") + "." + personOf(c);
          out.push({ v: v, kind: "subj", cell: ind + ">" + c });
          [c, ind].forEach(function (k) { out.push({ v: v, kind: "subjname", cell: k }); });
        });
      });
    }
    out.forEach(function (x) { x.id = idOf(x.v, x.kind, x.cell); x.fresh = isNew(x.v, x.cell, x.kind, C); });
    return out;
  }
  /* the kinds of a round of ten, in this order of need (the first `count` are taken when count is less) */
  function mix(C, count) {
    /* (2.15) chapter 12: one chart and one synopsis, a third part and an entry question, and the kinds of before */
    if (C >= PERF_FROM) {
      var b12 = ["chart", "synopsis", "third", "entry", "en", "name", "tense", "versions", "mood", "en"], o12 = [];
      /* (2.22) from chapter 19 two of the kind fourth after the third part (a verb has one such question, so they are on
         two verbs): of the eight a round of ten keeps beside the passive's two, chart, synopsis, third, fourth, fourth,
         entry, en, name */
      if (C >= FOURTH_FROM) { b12 = ["chart", "synopsis", "third", "fourth", "fourth", "entry", "en", "name", "tense", "versions"]; }
      /* (2.24) from chapter 21 one of the kind fourth: a round of ten keeps six beside the passive's four, chart,
         synopsis, third, fourth, entry, en */
      if (C >= PASS_FROM_OF["3"]) { b12 = ["chart", "synopsis", "third", "fourth", "entry", "en", "name", "tense", "versions", "mood"]; }
      /* (2.26.1) from chapter 23 one of each kind of the participles: a round of ten keeps seven beside the passive's
         three, ptc, ptcen, chart, synopsis, third, fourth and en (en stays, entry leaves: gaudeō, drilled in its
         present system only, can be asked by the chart and by en alone) */
      if (C >= PTC_FROM) { b12 = ["ptc", "ptcen", "chart", "synopsis", "third", "fourth", "en", "entry", "name", "tense"]; }
      /* (2.28.1) from chapter 25 one of each kind of the infinitives too: a round of ten keeps eight beside the
         passive's two, inf, infen, ptc, ptcen, chart, synopsis, third and fourth (the infinitives stand on the third
         and fourth parts; the kind en leaves, and the passive's two questions still ask it) */
      if (C >= INF_FROM) { b12 = ["inf", "infen", "ptc", "ptcen", "chart", "synopsis", "third", "fourth", "en", "entry"]; }
      /* (2.31.1) from chapter 28 one of each kind of the present subjunctive: a round of ten keeps eight beside the
         passive's two, subj, subjname, chart, synopsis, third and fourth, and two of the four kinds of the participles
         and the infinitives, one of each pair (a slot "a|b": draw() takes one of the two, each in half of the rounds) */
      if (C >= SUBJ_FROM) { b12 = ["subj", "subjname", "chart", "synopsis", "third", "fourth", "ptc|ptcen", "inf|infen", "en", "entry"]; }
      /* (2.37) from chapter 34 a round of ten keeps five beside the passive's two and the deponents' three: a chart, a
         synopsis, one on the subjunctive, one of the two parts to learn and one of the participles or infinitives (a
         slot of two or of four kinds takes one of them, each as often) */
      if (C >= DEP_FROM) { b12 = ["subj|subjname", "chart", "synopsis", "third|fourth", "ptc|ptcen|inf|infen", "en", "entry", "name", "tense", "versions"]; }
      /* (2.41) in chapter 38 every round has one on a supine, and one slot holds the parts, the participles and the
         infinitives; after it the supine is a kind more of the last slot */
      if (C === SUP_FROM) { b12 = ["subj|subjname", "chart", "synopsis", "sup", "third|fourth|ptc|ptcen|inf|infen", "en", "entry", "name", "tense", "versions"]; }
      /* (2.42) in chapter 39 every round has one on the gerund, and one slot holds the parts, the participles, the
         infinitives and the supines; from chapter 40 the gerund is a sixth kind of the last slot */
      if (C === GER_FROM) { b12 = ["subj|subjname", "chart", "synopsis", "ger", "third|fourth|ptc|ptcen|inf|infen|sup", "en", "entry", "name", "tense", "versions"]; }
      if (C > GER_FROM) { b12 = ["subj|subjname", "chart", "synopsis", "third|fourth", "ptc|ptcen|inf|infen|sup|ger", "en", "entry", "name", "tense", "versions"]; }
      for (var j = 0; j < count; j++) { o12.push(b12[j % b12.length]); }
      return o12;
    }
    var base = C >= 5 ? ["chart", "en", "name", "tense", "versions", "mood", "en", "name", "tense", "en"] :
      ["chart", "en", "name", "number", "versions", "mood", "en", "name", "number", "en"];
    var out = [];
    for (var i = 0; i < count; i++) { out.push(base[i % base.length]); }
    return out;
  }

  /* ------------------------------------------------------------- the draw */
  function unit(rng) {
    var r = +rng();
    return r >= 0 && r < 1 ? r : (r >= 1 ? 1 - 1e-9 : 0);
  }
  function shuffled(list, rng) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(unit(rng) * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function weighted(list, w, rng) {
    var total = 0, i;
    for (i = 0; i < list.length; i++) { total += w[i]; }
    var r = unit(rng) * total;
    for (i = 0; i < list.length; i++) { r -= w[i]; if (r < 0) { return i; } }
    return list.length - 1;
  }
  /* how many questions of a round are on what is new in the chapter (about half, where there is something new
     and something older). (2.9) From chapter 5, a chapter whose new thing is a verb and no form (7) asks it in
     FRESH_VERB_ONLY questions; chapters 1 to 4 keep half (chapter 3, with no new cell either, draws as before) */
  function freshPlan(C, count, list) {
    var all = list || candidates(C), fresh = all.some(function (x) { return x.fresh; }), old = all.some(function (x) { return !x.fresh; });
    if (fresh && !old) { return { all: true, n: count }; }
    if (!fresh) { return { all: false, n: 0 }; }
    /* (2.37) the deponents' chapter has three new active verbs beside them: DEP_FRESH of the round's questions are on
       these, and three on the deponents, so half of the round is new */
    if (C === DEP_FROM) { return { all: false, n: Math.min(Math.ceil(count / 2), DEP_FRESH) }; }
    /* (2.14) a chapter whose new things are several verbs and no form (11: intellegō, mittō, sentiō) asks them in half
       the round, as chapter 10 does its verbs; one such verb alone (7: audeō) keeps FRESH_VERB_ONLY */
    /* (2.16) from chapter 13 (four verbs of two families the class knows: alō, dīligō, iungō like agō, stō like laudō)
       FRESH_VERB_ONLY, as chapter 7: the rest keeps chapter 12's six tenses and kinds fresh */
    /* (2.19) from chapter 16, one new verb and no new form (16: regō): FRESH_ONE_VERB, so that it comes up twice, never more */
    if (C >= 16 && !newCells(C) && drillable(C).filter(function (v) { return v.chapter === C; }).length === 1) { return { all: false, n: Math.min(Math.ceil(count / 2), FRESH_ONE_VERB) }; }
    /* (2.20) chapter 17 (eight new verbs, no new form) takes the next line, as 13 to 15: FRESH_VERB_ONLY. (2.21) So does
       chapter 18 (four new verbs; no new form in the drill) */
    if (C > PERF_FROM && !newCells(C)) { return { all: false, n: Math.min(Math.ceil(count / 2), FRESH_VERB_ONLY) }; }
    if (C >= 5 && !newCells(C) && drillable(C).filter(function (v) { return v.chapter === C; }).length > 1) { return { all: false, n: Math.ceil(count / 2) }; }
    return { all: false, n: C < 5 || newCells(C) ? Math.ceil(count / 2) : Math.min(Math.ceil(count / 2), FRESH_VERB_ONLY) };
  }
  /* (2.21) from chapter 18, PASS_ROUND questions of a round of COUNT are on the passive: one en, one chart and one voice
     question, each on its own verb, none on a verb another question of the round asks, never on laudō (PASS_RECAP); the
     other questions are drawn as before (mix and freshPlan of the rest: FRESH_VERB_ONLY on the chapter's new verbs) */
  var PASS_ROUND = 3;
  /* (2.22) from chapter 19 (FOURTH_FROM) two of ten: the kind fourth takes two questions of the round (mix) */
  var PASS_ROUND_19 = 2;
  /* (2.24) from chapter 21 four of ten: three on the third, the fourth and the -iō conjugations, the fourth on them too or,
     in half of the rounds, on the second (passDraw21) */
  var PASS_ROUND_21 = 4;
  /* (2.26.1) from chapter 23 three of ten, one of each kind: the participles take two questions of the round (mix) */
  var PASS_ROUND_23 = 3;
  /* (2.28.1) from chapter 25 two of ten: the infinitives take two questions of the round (mix) */
  var PASS_ROUND_25 = 2;
  function passN(C, count) { var r = C >= INF_FROM ? PASS_ROUND_25 : C >= PTC_FROM ? PASS_ROUND_23 : C >= PASS_FROM_OF["3"] ? PASS_ROUND_21 : C >= FOURTH_FROM ? PASS_ROUND_19 : PASS_ROUND; return C >= PASS_FROM ? Math.min(r, Math.floor(count * r / COUNT)) : 0; }
  /* (2.23) from chapter 20 a verb new in the chapter may take the passive (prohibeō); the passive of a round leaves it
     out, so the round has exactly FRESH_VERB_ONLY on the new verbs (beat 2 of the file); before 20 nothing changes */
  var PASS_NEW_OUT_FROM = 20;
  function passDraw(C, n, rng, used) {
    var out = [], taken = {};
    if (!(n > 0)) { return out; }
    var pool = drillable(C).filter(function (v) { return !own(used, v.id) && !own(PASS_RECAP, v.id) && !(C >= PASS_NEW_OUT_FROM && newVerb(v, C)) && passCells(v, C).length > 0; });
    shuffled(PASS_KINDS, rng).slice(0, n).forEach(function (kind) {
      var list = [];
      pool.forEach(function (v) {
        if (own(taken, v.id) || (kind === "chart" && own(PASS_SHOWN, v.id))) { return; }
        passCells(v, C).forEach(function (c) { list.push({ v: v, cell: kind === "voice" ? activeOf(c) + ">" + c : c }); });
      });
      while (list.length) {
        var i = Math.floor(unit(rng) * list.length), x = list[i], qn = question(x.v, kind, x.cell, C);
        if (qn) { taken[x.v.id] = true; out.push(qn); return; }
        list.splice(i, 1);
      }
    });
    return out;
  }
  /* (2.24) chapter 21's passive, drawn BEFORE the other questions of the round (they ask none of its verbs, and a passive
     question on a new verb counts among the round's three on the new verbs): one en, one chart, one voice and a fourth of
     any of the three kinds, each on its own verb and its own cell (no tense and person twice), not all of one tense. The
     verbs: one of the third conjugation; one of the fourth or of the -iō verbs; one of any of the three families; and in
     half of the rounds a fourth of these. In the other half the fourth is a verb of the second conjugation, iubeō or
     prohibeō (PASS_SECOND) as often as its other verbs together, in the present, and the round's verb of the third is
     then in the future, in the same person: iubētur "is ordered" and mittētur "will be sent" stand in one round, the same
     ending in two tenses, which only the verb's conjugation tells apart (never in "I": iubeor, mittar). Never agō
     (PASS_RECAP); no chart of moneō, agō, audiō or capiō (PASS_SHOWN). A list of { v, q } */
  var PASS_SECOND = ["ch21-iubeo", "ch20-prohibeo"];
  function passDraw21(C, n, rng) {
    var out = [], taken = {}, tenses = {}, asked = {}, FAMS = ["3", "4", "3-io"];
    if (!(n > 0)) { return out; }
    var kinds = shuffled(PASS_KINDS, rng).concat(shuffled(PASS_KINDS, rng)).slice(0, n);
    /* (2.26.1) from chapter 23 the passive has three questions of ten (PASS_ROUND_23): in half of the rounds the verb
       of the second conjugation is the third of them, the last (K2), as it is the fourth of four in chapters 21 and 22 */
    /* (2.28.1) from chapter 25 two (PASS_ROUND_25): in half of the rounds the second of them */
    var K2 = n - 1, second = (n > 3 || (C >= PTC_FROM && n === 3) || (C >= INF_FROM && n === 2)) && unit(rng) < 0.5, near = unit(rng) < 0.5, p2 = P[1 + Math.floor(unit(rng) * 5)];
    var fams = [["3"], [unit(rng) < 0.5 ? "4" : "3-io"], FAMS, FAMS];
    if (second) { fams[K2] = ["2"]; }
    var pool = drillable(C).filter(function (v) { return !own(PASS_RECAP, v.id) && passCells(v, C).length > 0; });
    kinds.forEach(function (kind, k) {
      var last = k === n - 1 && Object.keys(tenses).length === 1, list = [];
      var may = function (c) {
        if (second && (k === 0 || k === K2)) { return c === (k ? "prespass." : "futpass.") + p2; }
        return !own(asked, c) && !(second && c === "prespass." + p2) && !(last && own(tenses, tenseOf(c)));
      };
      var ask = function (xs) {
        while (xs.length) {
          var i = Math.floor(unit(rng) * xs.length), x = xs[i], qn = question(x.v, kind, x.cell, C);
          if (qn) { taken[x.v.id] = true; tenses[tenseOf(x.c)] = true; asked[x.c] = true; out.push({ v: x.v, q: qn }); return true; }
          xs.splice(i, 1);
        }
        return false;
      };
      pool.forEach(function (v) {
        if (own(taken, v.id) || (kind === "chart" && own(PASS_SHOWN, v.id)) || !has(fams[k] || FAMS, v.conj)) { return; }
        passCells(v, C).forEach(function (c) { if (may(c)) { list.push({ v: v, c: c, cell: kind === "voice" ? activeOf(c) + ">" + c : c }); } });
      });
      if (second && k === K2 && ask(list.filter(function (x) { return has(PASS_SECOND, x.v.id) === near; }))) { return; }
      ask(list);
    });
    return out;
  }
  /* (2.37) from chapter 34 three of a round's ten questions are on the deponents, drawn apart (depDraw) and before the
     others: one of the kinds depname and deppart (each in half of the rounds), one dep and one depen, each on its own
     verb. One of the last two is on a personal form of the present system (in two rounds of three depen, whose cards hold
     the English passive there), the other on the rest: the perfect system, the participles, the infinitives, an order
     (DEP_REST, their shares). A third-part question prints other deponents'
     third parts, so no other question of the round is on those verbs. The present subjunctive counts double in depname:
     it is the form a sentence of the chapter asks for most */
  var DEP_ROUND = 3, DEP_FRESH = 2;
  /* (2.38) from chapter 35 the deponents are known: DEP_ROUND_LATER of a round's ten questions are on them, one on a form
     or its English, the other of any of the three other kinds, each as often; and a deponent of the class's own chapter
     counts DEP_NEW_WEIGHT times, so that chapter 35's mīror comes up in about two rounds of five */
  var DEP_ROUND_LATER = 2, DEP_NEW_WEIGHT = 4;
  /* (2.39) fīō has its perfect system alone among these kinds (factus sum), so in chapter 36 it counts BECOME_WEIGHT times: a
     question on factus sum in about one round of four. Its present stands in the chart of every round of that chapter
     (ownChart), so it has no share more in the other kinds (weightsEven28) */
  var BECOME_WEIGHT = 10;
  function depRound(C) { return C > DEP_FROM ? DEP_ROUND_LATER : DEP_ROUND; }
  var DEP_REST = [["perf", 0.4], ["ptc", 0.3], ["inf", 0.15], ["imp", 0.15]];
  function depN(C, count) { return C >= DEP_FROM ? Math.min(depRound(C), Math.floor(count * depRound(C) / COUNT)) : 0; }
  function depGroup(cell) { var t = tenseOf(cell); return own(DEP_SUM, t) ? "perf" : finite(cell) ? "pres" : t; }
  function depDraw(C, n, rng) {
    var out = [], taken = {};
    if (!(n > 0)) { return out; }
    var third = unit(rng) < 0.5 ? "depname" : "deppart", near = unit(rng) < 1 / 3 ? "dep" : "depen", r = unit(rng), rest = "", sum = 0;
    DEP_REST.forEach(function (g) { sum += g[1]; if (!rest && r < sum) { rest = g[0]; } });
    var kinds = [third, "dep", "depen"], later = C > DEP_FROM;
    /* (2.38) no round of chapter 34 draws a number here */
    if (later) {
      var form = unit(rng) < 0.5 ? "dep" : "depen", two = Math.floor(unit(rng) * 3);
      near = unit(rng) < 0.5 ? form : "";
      kinds = [form, two < 2 ? third : form === "dep" ? "depen" : "dep"];
    }
    kinds.slice(0, n).forEach(function (kind) {
      var by = [];
      depPool(C).forEach(function (v) {
        /* (2.38) a third-part question drawn second prints no third part of the verb asked first */
        var cs = own(taken, v.id) || kind === "deppart" && depLook(v, C).some(function (w) { return own(taken, w.id); }) ? [] : (kind === "deppart" ? ["perf.1s"] : kind === "depname" ? ["subj", "subj", "isubj", "pres", "fut"].reduce(function (a, t) { return a.concat(P.map(function (p) { return t + "." + p; })); }, []) :
          DEP_CELLS.filter(function (c) { return depGroup(c) === (kind === near ? "pres" : rest || "perf"); })).filter(function (c) { return depAsks(v, kind, c, C); });
        for (var k = 0; cs.length && k < (later && v.chapter === C ? (isBecome(v) ? BECOME_WEIGHT : DEP_NEW_WEIGHT) : 1); k++)   /* (2.39) */ { by.push({ v: v, cells: cs }); }
      });
      if (!by.length) { return; }
      /* depen: a verb whose English passive can stand on a card counts double (DEP_TRAP), so that about half of these
         questions hold the slip the chapter is about */
      if (kind === "depen") { by = by.concat(by.filter(function (x) { return DEP_TRAP[x.v.id] === 1; })); }
      var x = by[Math.floor(unit(rng) * by.length)], qn = depQuestion(x.v, kind, x.cells[Math.floor(unit(rng) * x.cells.length)], C);
      taken[x.v.id] = true;
      if (kind === "deppart") { depLook(x.v, C).forEach(function (w) { taken[w.id] = true; }); }
      if (qn) { out.push(qn); }
    });
    return out;
  }
  /* (2.15) chapter 12's weights: sum and possum come up twice as often in a chart, as the five models do; in a synopsis
     the models, sum and possum twice as often, and the empty row is one of the three new tenses two times in three */
  function weights12(list, w, kind) {
    return list.map(function (x, k) {
      var m = 1;
      if (kind === "chart" && irr(x.v)) { m = 2; }
      if (kind === "synopsis") { m = (own(MODELS, x.v.id) || irr(x.v) ? 2 : 1) * (has(PERF_T, tenseOf(x.cell)) ? 1 : 0.5); }
      return w[k] * m;
    });
  }
  /* (2.26) chapter 23 has nine new verbs, and one of them (gaudeō, semi-deponent) is drilled in its present system only:
     the kinds synopsis, third, fourth and entry cannot ask it, and in the chart and the English kinds it has half the
     cells of another verb. By its cells alone it came up in one round of twenty, each other new verb in one of three.
     So from chapter 23 a new verb's weight in a kind is shared among its cells there (each new verb weighs the same),
     and a new verb with no perfect weighs PRES_ONLY_WEIGHT times as much in the kinds that can ask it, so that it comes
     up in about as many rounds as each other new verb (measured over 600 rounds) */
  /* (2.26.1) And a new verb the participles' kinds cannot ask (revertō: no object, so no passive participle, and no
     passive either) weighs NO_PTC_WEIGHT times as much in the kinds that can ask it: two of a round's seven other
     questions are on the participles now, and it came up in one round of five, each other new verb in one of three */
  /* (2.28.1) From chapter 25 four of a round's eight other questions are on the participles and the infinitives. A
     new verb the infinitives' kinds cannot ask (patefaciō) weighs NO_INF_WEIGHT times as much in the kinds that can
     ask it; one neither pair can ask (nesciō, spērō) NO_PTC_WEIGHT_25 times; and one the kind fourth cannot ask
     either (iaceō, with no fourth part) NO_FOURTH_WEIGHT times that again: each new verb of chapter 25 then comes up
     in about one round of three (measured over 3,000 rounds) */
  var EVEN_FROM = 23, PRES_ONLY_WEIGHT = 6, NO_PTC_WEIGHT = 2, NO_INF_WEIGHT = 1.8, NO_PTC_WEIGHT_25 = 4.6, NO_FOURTH_WEIGHT = 1.5;
  /* (2.31) from chapter 28 (ROOM_FROM) a round counts where a new verb can still stand. A question on a participle or
     an infinitive is on a verb no other question of the round asks, and of chapter 28's six verbs only two have
     participles (dēdicō, expleō): by the older count (every slot still to fill is room for a new verb) one round in
     eight ended with two questions on the new verbs where the lesson says three, and those two verbs came up in
     four rounds of five, the other four in one of three. From 28: at most LATE_NEW_MAX (one) of a round's four
     questions on participles and infinitives is on a new verb (those forms are made by rule; a new verb's parts,
     charts and synopsis are what a round asks of it first), on each of the four kinds as often; a slot counts as
     room only where a new verb can still stand; and a verb without participles weighs NO_PTC_WEIGHT_28 in the other
     kinds, so that each of the six comes up in about half of the rounds. Chapters 1 to 27 draw as before */
  var ROOM_FROM = 28, LATE_NEW_MAX = 1, NO_PTC_WEIGHT_28 = 2.5;
  /* (2.31) the first chapter of Latin III (js/courses.js, the course of 9th grade): a class on it or on a later chapter
     has the Notebook of that course, which holds none of the charts of chapters 1 to 27 */
  var LATIN3_FROM = 28;
  /* (2.40) eō is the verb chapter 37 is about, and five of its eight active verbs have its forms with a prefix: it weighs GO_WEIGHT
     times as much as each other new verb, so that it comes up in about two rounds of three, each compound in about one of
     three. The chart of every round there is the present of one of the six (ownChart) */
  var GO_WEIGHT = 2.5;
  function lateKind(k) { return k === "ptc" || k === "ptcen" || k === "inf" || k === "infen" || k === "sup" || k === "ger"; }   /* (2.41), (2.42) */
  function weightsEven28(list, w) {
    var n = {};
    list.forEach(function (x) { n[x.v.id] = (n[x.v.id] || 0) + 1; });
    return w.map(function (y, i) {
      var v = list[i].v;
      return y / n[v.id] * (v.id === "ch37-eo" ? GO_WEIGHT : 1) * (perfStem(v) === null ? (isBecome(v) ? 1 : PRES_ONLY_WEIGHT) : (!ptcOK(v) ? NO_PTC_WEIGHT_28 : !infOK(v) ? NO_INF_WEIGHT : 1) * (fourthOK(v) ? 1 : NO_FOURTH_WEIGHT));
    });
  }
  function weightsEven(list, w) {
    var n = {};
    list.forEach(function (x) { n[x.v.id] = (n[x.v.id] || 0) + 1; });
    return w.map(function (y, i) { var v = list[i].v; return y / n[v.id] * (perfStem(v) === null ? PRES_ONLY_WEIGHT : !ptcOK(v) ? NO_PTC_WEIGHT : 1); });
  }
  function weightsEven25(list, w) {
    var n = {};
    list.forEach(function (x) { n[x.v.id] = (n[x.v.id] || 0) + 1; });
    return w.map(function (y, i) {
      var v = list[i].v;
      return y / n[v.id] * (perfStem(v) === null ? PRES_ONLY_WEIGHT : (!ptcOK(v) ? NO_PTC_WEIGHT_25 : !infOK(v) ? NO_INF_WEIGHT : 1) * (fourthOK(v) ? 1 : NO_FOURTH_WEIGHT));
    });
  }
  function draw(chapter, count, rng) {
    var C = askChapter(chapter);
    count = count === undefined || count === null ? COUNT : Math.floor(+count);
    if (!C || !(count > 0)) { return []; }
    rng = typeof rng === "function" ? rng : Math.random;
    /* (2.21) from chapter 18 the passive's questions are drawn apart (passDraw), after the others */
    /* (2.37) and from chapter 34 the deponents' (depDraw), before all others; no round before it draws a number there */
    var nPass = passN(C, count), nDep = depN(C, count), depQs = depDraw(C, nDep, rng), count0 = count - nPass - nDep;
    /* (2.24) from chapter 21 before them (passDraw21): inPass, the verbs no other question of the round asks */
    var late = C >= PASS_FROM_OF["3"], pass21 = late ? passDraw21(C, nPass, rng) : [], inPass = {};
    pass21.forEach(function (x) { inPass[x.v.id] = true; });
    var all = candidates(C), plan = freshPlan(C, count0, all), kinds = mix(C, count0);   /* (one list for both) */
    /* (2.31.1) a slot of two kinds (mix: "ptc|ptcen", "inf|infen") takes one of them, each in half of the rounds; no
       round before chapter 28 has such a slot, and none draws a number here */
    kinds = kinds.map(function (k) { var two = k.split("|"); return two.length > 1 ? two[Math.floor(unit(rng) * two.length)] : k; });
    var canFresh = {}, canOld = {};
    all.forEach(function (x) { if (x.fresh) { canFresh[x.kind] = true; } else { canOld[x.kind] = true; } });
    /* The slots are filled in this order, the narrow kinds first (the chart, then the kinds that can ask only
       something new or only something older), so that the open kinds come last and can still make the round
       about half new; the round is shuffled at the end. */
    var ORDER = ["chart", "mood", "tense", "number", "versions", "name", "en"];
    /* (2.15) the three kinds of chapter 12 can ask only something new: they come first */
    if (C >= PERF_FROM) { ORDER = ["synopsis", "third", "entry"].concat(ORDER); }
    /* (2.22) the kind fourth after the third: it can ask only a verb whose third part no question of the round asks */
    if (C >= FOURTH_FROM) { ORDER.splice(ORDER.indexOf("third") + 1, 0, "fourth"); }
    /* (2.26.1) the participles last of all: each is on a verb no other question of the round asks (pick), since its
       prompt prints the verb's whole entry */
    if (C >= PTC_FROM) { ORDER = ORDER.concat(["ptc", "ptcen"]); }
    /* (2.28.1) and the infinitives after them, by the same rule */
    if (C >= INF_FROM) { ORDER = ORDER.concat(["inf", "infen"]); }
    if (C >= SUP_FROM) { ORDER = ORDER.concat(["sup"]); }   /* (2.41) and the supine, by the same rule */
    if (C >= GER_FROM) { ORDER = ORDER.concat(["ger"]); }   /* (2.42) and the gerund */
    /* (2.31.1) the subjunctive's two kinds before the participles: open kinds, on a new verb or an older one */
    if (C >= SUBJ_FROM) { ORDER.splice(ORDER.indexOf("ptc"), 0, "subj", "subjname"); }
    /* (2.34) in the chapter of the no-vowel verbs (31: ferō and the four made from it) the round's chart is the present of
       one of them, which no other kind of a round of ten asks: the slot comes first, so that it is one of the round's
       questions on the new verbs (chartNew, pick) */
    /* (2.35) and in chapter 32 the present of volō, nōlō or mālō (ownChart) */
    /* (2.42) but not in chapter 39, whose one such verb is trānseō: it goes like eō, and all of the seven get their share */
    var chartNew = C !== GER_FROM && drillable(C).some(function (v) { return newVerb(v, C) && ownChart(v); });
    if (chartNew) { ORDER = ["chart"].concat(ORDER.filter(function (k) { return k !== "chart"; })); }
    var slots = kinds.slice().sort(function (a, b) { return ORDER.indexOf(a) - ORDER.indexOf(b); });
    var target = plan.all ? count0 : plan.n, freshSoFar = pass21.filter(function (x) { return newVerb(x.v, C); }).length;
    /* a verb at most twice a round; the chapter's new verbs (chapter 4: sum and iuvō; chapter 6: sum and possum;
       (2.9) chapter 7: audeō, three times) as often as their share of the round needs */
    var isNewV = {}, newVerbs = 0;
    drillable(C).forEach(function (v) { if (newVerb(v, C)) { isNewV[v.id] = true; newVerbs++; } });
    var capNew = newVerbs && !plan.all ? Math.max(2, Math.ceil(plan.n / newVerbs)) : 2;
    var perVerb = {}, usedCell = {}, usedId = {}, seen = {}, out = [];
    /* the cells of a verb a question is about (its answer, and the form it starts from): a round never asks
       about the same cell of a verb twice, so no prompt prints the answer of another question of the round.
       (A chart is about its empty row; its other rows are the chart's evidence.) */
    var shows = function (x) {
      /* (2.22) a question of the kind fourth shows more than its cell: its prompt and its cards (fourthShows) */
      if (x.kind === "fourth") { return fourthShows(x.v, C); }
      /* (2.26.1) and so does a question on a participle (ptcShows) */
      if (x.kind === "ptc" || x.kind === "ptcen") { return ptcShows(x.v, x.cell); }
      /* (2.28.1) or on an infinitive (infShows) */
      if (x.kind === "inf" || x.kind === "infen") { return infShows(x.v, x.cell); }
      if (x.kind === "sup") { return supShows(x.v, x.cell); }   /* (2.41) */
      if (x.kind === "ger") { return gerShows(x.v, x.cell); }   /* (2.42) */
      return String(x.cell).split(">").map(function (c) { return x.v.id + ":" + c; });
    };
    var pick = function (kind, fresh, capped, keepLate) {
      /* (2.31.1) keepLate: the round still counts on a participle or an infinitive of a new verb; this question, of
         another kind, leaves the last new verb that has them and is not asked yet (lastLate) to that slot */
      var lateLast = keepLate ? lastLate() : null;
      var list = all.filter(function (x) {
        if (x.kind !== kind || x.fresh !== fresh || own(inPass, x.v.id) || own(usedId, x.id) || shows(x).some(function (k) { return own(seen, k); })) { return false; }
        /* (2.26.1) a question on a participle is on a verb the round has not asked yet */
        if (lateKind(kind) && perVerb[x.v.id]) { return false; }   /* (2.28.1) and so is one on an infinitive; (2.41) and one on a supine */
        /* (2.42) a gerund of a deponent: never one of the round's own two deponents (depDraw), nor one whose third part
           stands on the cards of deppart (the gerund's question opens with the whole entry: arbitror, arbitrārī, arbitrātus sum) */
        if (kind === "ger" && isDep(x.v) && depQs.some(function (d) { return d.id.indexOf("v-" + x.v.id + "-") === 0 || d.id.indexOf("-deppart-") > 0 && d.options.some(function (o) { return o.label.indexOf(x.v.parts[2]) >= 0; }); })) { return false; }
        /* (2.31.1) the round's two questions on the subjunctive are on two verbs */
        if ((kind === "subj" || kind === "subjname") && own(subjIn, x.v.id)) { return false; }
        /* (2.32) from chapter 29 one of them is on the imperfect, the other on the present (impfKind) */
        if (impfKind && (kind === "subj" || kind === "subjname") && impfQ(x) !== (kind === impfKind)) { return false; }
        /* (2.33) from chapter 30 one of them is on the perfect system (pfKind), the other on the present or on the
           imperfect (oldImpf) */
        if (pfKind && (kind === "subj" || kind === "subjname") && (perfQ(x) !== (kind === pfKind) || (kind !== pfKind && impfQ(x) !== oldImpf))) { return false; }
        if (lateLast !== null && x.v.id === lateLast) { return false; }   /* (2.31.1) */
        if (chartNew && kind === "chart" && !(ownChart(x.v) && tenseOf(x.cell) === "pres")) { return false; }   /* (2.34) */
        /* (2.39) fīō stands twice in a round at most: in the chart of its present, and once more, in a question on factus sum
           (depDraw) or in one of these kinds */
        if (kind !== "chart" && isBecome(x.v) && depQs.some(function (q) { return q.id.indexOf("v-" + x.v.id + "-") === 0; })) { return false; }
        var capV = own(isNewV, x.v.id) ? capNew : 2;
        return !capped || (perVerb[x.v.id] || 0) < capV;
      });
      while (list.length) {
        var w = list.map(function (x) {
          var key = String(x.cell).split(">").pop();
          return (kind === "chart" && own(MODELS, x.v.id) ? 2 : 1) * Math.pow(0.5, (usedCell[key] || 0) + (perVerb[x.v.id] || 0));
        });
        if (C >= PERF_FROM) { w = weights12(list, w, kind); }
        /* (2.31.1) the kind subjname by what its form is (subjNameWeight) */
        if (kind === "subjname") { w = w.map(function (y, k) { return y * subjNameWeight(list[k]); }); }
        if (kind === "subj" || kind === "subjname") {
          /* the round's second question on the subjunctive: on another vowel than the first, where a candidate has one */
          if (SUBJ_VOWELS_APART && list.some(function (y) { return !own(subjVow, subjVowel(y.v)); })) { w = w.map(function (y, k) { return own(subjVow, subjVowel(list[k].v)) ? 0 : y; }); }
          /* an older verb's: each of the four vowels weighs the same */
          if (!fresh) { w = weightsSubjVowel(list, w); }
        }
        /* (2.26) from chapter 23 each new verb weighs the same in a kind (weightsEven) */
        if (C >= EVEN_FROM && fresh) { w = C >= ROOM_FROM ? weightsEven28(list, w) : C >= INF_FROM ? weightsEven25(list, w) : weightsEven(list, w); }   /* (2.28.1) from chapter 25 by its own weights; (2.31) from 28 by its own */
        var i = weighted(list, w, rng), x = list[i], qn = question(x.v, x.kind, x.cell, C);
        if (qn) { return { x: x, q: qn }; }
        list.splice(i, 1);
      }
      return null;
    };
    /* (2.31) from chapter 28: the questions on participles and infinitives that are on a new verb so far, and whether
       one more may be: fewer than LATE_NEW_MAX so far, and a new verb with participles or infinitives that no
       question of the round asks yet */
    var lateNew = 0;
    /* (2.31.1) the verbs the round's questions on the subjunctive are on so far, and their vowels (subjVowel) */
    var subjIn = {}, subjVow = {};
    /* (2.32) from chapter 29 a round's two questions on the subjunctive are on its two tenses: the kind that asks
       the imperfect, each in half of the rounds (no round before chapter 29 draws a number here) */
    var impfKind = C >= ISUBJ_FROM && C < PFSUBJ_FROM ? (unit(rng) < 0.5 ? "subj" : "subjname") : "";
    /* (2.33) from chapter 30 one of the two is on the chapter's tenses, the perfect or the pluperfect: the kind that
       asks them, each in half of the rounds; the other kind's question is on the imperfect in half of the rounds, on
       the present in the others (a round of chapter 29 draws its one number as before, no round before it any) */
    var pfKind = C >= PFSUBJ_FROM ? (unit(rng) < 0.5 ? "subj" : "subjname") : "", oldImpf = pfKind ? unit(rng) < 0.5 : false;
    var lateRoom = function () {
      return lateNew < LATE_NEW_MAX && drillable(C).some(function (v) { return own(isNewV, v.id) && !perVerb[v.id] && !own(inPass, v.id) && (ptcOK(v) || infOK(v)); });
    };
    /* (2.31.1) the one new verb that has participles or infinitives and is not asked yet, where one alone is left */
    var lastLate = function () {
      var vs = drillable(C).filter(function (v) { return own(isNewV, v.id) && !perVerb[v.id] && !own(inPass, v.id) && (ptcOK(v) || infOK(v)); });
      return vs.length === 1 ? vs[0].id : null;
    };
    slots.forEach(function (kind, n) {
      var left = slots.length - n, need = target - freshSoFar, prefs, guard = false;
      /* (2.31) the room for a new verb. In a slot of the other kinds: the slots of those kinds still to fill, and one
         more where a participle or an infinitive may still be a new verb's. In a slot of the four kinds: those
         slots still to fill, where one of them may still be a new verb's (so each of the four is that one as
         often); none, and no need, where it may not */
      if (C >= ROOM_FROM && !plan.all) {
        var rest = slots.slice(n), late = rest.filter(lateKind).length, can = lateRoom();
        if (lateKind(kind)) { left = can ? late : 0; need = can ? Math.min(need, LATE_NEW_MAX - lateNew) : 0; }
        else { left = rest.length - late + (can ? LATE_NEW_MAX - lateNew : 0); }
        /* (2.31.1) a new verb's question here would leave more to come than the other kinds' slots hold: the round
           counts on a participle or an infinitive of a new verb, and this slot leaves it a verb (pick: keepLate).
           Until 2.31 such a question could take that verb, and a round in some hundreds had two on the new verbs */
        guard = !lateKind(kind) && can && need - 1 > rest.length - late - 1;
      }
      if (plan.all || (chartNew && kind === "chart")) { prefs = [true]; }   /* (2.34) the chart of chapter 31 is a new verb's; (2.35) and so is chapter 32's */
      else if (need <= 0) { prefs = [false, true]; }
      else if (need >= left) { prefs = [true, false]; }
      else { prefs = unit(rng) < need / left ? [true, false] : [false, true]; }
      prefs = prefs.filter(function (fr) { return fr ? canFresh[kind] : canOld[kind]; });
      var done = null;
      [true, false].forEach(function (capped) { prefs.forEach(function (fr) { if (!done) { done = pick(kind, fr, capped, fr && guard); } }); });
      if (!done) { return; }
      usedId[done.x.id] = true;
      shows(done.x).forEach(function (k) { seen[k] = true; });
      perVerb[done.x.v.id] = (perVerb[done.x.v.id] || 0) + 1;
      var key = String(done.x.cell).split(">").pop();
      usedCell[key] = (usedCell[key] || 0) + 1;
      if (done.x.fresh) { freshSoFar++; if (lateKind(kind)) { lateNew++; } }
      if (kind === "subj" || kind === "subjname") { subjIn[done.x.v.id] = true; subjVow[subjVowel(done.x.v)] = true; }   /* (2.31.1) */
      out.push(done.q);
    });
    return shuffled(out.concat(late ? pass21.map(function (x) { return x.q; }) : passDraw(C, nPass, rng, perVerb), depQs), rng);
  }

  /* -------------------------------------------------------------- the file */
  /* (2.15) does the game's copy of the Notebook charts (js/charts-cd.js, window.CD_ROW_CHARTS) hold a chart? */
  function hasChart(id) {
    var R = root.CD_ROW_CHARTS;
    return !!R && Array.isArray(R.charts) && R.charts.some(function (x) { return !!x && x.id === id; });
  }
  function file(chapter, grade, n) {
    var C = readyChapter(chapter);
    if (!C || !has(FILES, C)) { return null; }
    var pool = drillable(C);
    if (!pool.length) { return null; }
    /* (2.37) from chapter 34 the deponents count too: they stand in no pool of the older kinds (depVerbs) */
    var total = pool.length + depVerbs(C).length, first = pool.reduce(function (m, x) { return Math.min(m, x.chapter); }, C);
    var every = total === table().filter(function (x) { return x.chapter <= C && x.chapter >= first; }).length;
    var span = first === C ? "chapter " + C : (C === first + 1 ? "chapters " + first + " and " + C : "chapters " + first + " to " + C);
    var g = Math.floor(+grade), before = [];
    pool.forEach(function (x) { if (x.grade < g && own(GRADE_WORDS, x.grade) && before.indexOf(GRADE_WORDS[x.grade]) < 0) { before.push(GRADE_WORDS[x.grade]); } });
    var size = COUNT, laudo = byId("ch01-laudo"), sum = byId("ch04-sum");
    var blurb, b1, b2, b3, bP = "", items, heading = "", chart3 = "", rows12 = null;
    if (C > PERF_FROM) {
      /* (2.16) chapter 13: four verbs and no new form, in the manner of file(11). Beat 2 says what a round holds; beat 3
         names each new verb's family (alō, dīligō and iungō go like agō; stō like laudō, but its third part is stetī)
         and opens the Notebook at the chart of agō's three tenses of the perfect system (c12-ago), only where the game's
         js/charts-cd.js holds it (hasChart). The recap: one short row a verb (kind "endings", as chapter 12's): its third
         part, its entry to the third part and the English of the third part, its first version only (“I nourished”).
         (2.17) With both versions a row was three lines tall on a 360 px phone, and beat 3 taller than its screen */
      var new13 = pool.filter(function (x) { return x.chapter === C; });
      var entry13 = function (v) { return la(v.parts[0] + ", " + v.parts[1]); };
      var MODEL13 = { "1": "laudō", "2": "moneō", "3": "agō", "4": "audiō", "3-io": "capiō" }, fam = [];
      ["3", "1", "2", "4", "3-io"].forEach(function (k) {
        var vs = new13.filter(function (x) { return x.conj === k; });
        if (!vs.length) { return; }
        /* a verb of the first family whose third part is not the stem and -vī (stō, stetī) says so: "but its third part is" */
        var odd = vs.filter(function (x) { return k === "1" && x.parts[2] !== presStem(x) + "vī"; });
        fam.push(joinWords(vs.map(function (x) { return la(x.headword); }), "and") + (vs.length > 1 ? " go" : " goes") + " like " + la(MODEL13[k]) +
          (odd.length ? ", but " + (vs.length === 1 ? "its third part is " + la(odd[0].parts[2]) : joinWords(odd.map(function (x) { return la(x.headword) + " has " + la(x.parts[2]); }), "and")) : ""));
      });
      blurb = "New: " + numWord(new13.length) + " verbs, " + joinWords(new13.map(function (x) { return x.headword; }), "and") + ". " + cap(String(every ? "all " + total : total)) + " verbs of " + span + ", " + numWord(size) + " at a time.";
      b1 = "This is a lineup of the verbs so far: " + total + " of them, from chapter " + first + " to chapter " + C + ". New in chapter " + C + ": " + numWord(new13.length) + " verbs, " + joinWords(new13.map(entry13), "and") + ", with no new forms.";
      b2 = cap(numWord(size)) + " questions at a time, " + numWord(FRESH_VERB_ONLY) + " of them on the new verbs, with a chart and a synopsis to fill and a third part to find.";
      b3 = cap(fam.join("; ")) + ". If a third part gets tricky, the chart of " + la("agō") + "’s perfect tenses is in your <b>Notebook</b>.";
      if (C >= 14) {
        /* (2.17) chapter 14's five verbs: no beat longer than chapter 13's. Beat 1 names the new verbs by their first part
           only; beat 3 takes the families in book order (laudō, moneō, agō), a lone verb after the first family as
           "teneō like moneō, third part tenuī" */
        b1 = "This is a lineup of the verbs so far: " + total + " of them, from chapter " + first + " to " + (C >= 15 ? "" : "chapter ") + C + ". New in chapter " + C + ": " + numWord(new13.length) + " verbs, " + joinWords(new13.map(function (x) { return la(x.headword); }), "and") + ", with no new forms."; /* (2.18) "from chapter 1 to 15": chapter 15's five headwords are longer, and no beat may be longer than chapter 14's longest */
        var fam14 = [];
        ["1", "2", "3", "4", "3-io"].forEach(function (k) {
          var vs = new13.filter(function (x) { return x.conj === k; });
          if (!vs.length) { return; }
          var t3 = vs.length === 1 && k !== "1" ? ", third part " + la(vs[0].parts[2]) : "";
          /* (2.18) chapter 15 names five third parts, two of one family (iaciō and ēiciō like capiō): each family's third
             parts in brackets, "like moneō (timuī)", "like capiō (iēcī, ēiēcī)", so that beat 3 is no longer than chapter
             14's longest beat */
          if (C >= 15 && k !== "1") { t3 = " (" + vs.map(function (x) { return la(x.parts[2]); }).join(", ") + ")"; }
          /* (2.18) committō is named beside mittō too, whose third part it shares (KNOWN_LIKE), when mittō is in the pool */
          var kn15 = C >= 15 && vs.length === 1 && vs[0].id === "ch15-committo" && has(drillable(C), byId(KNOWN_LIKE[vs[0].id])) ? la(byId(KNOWN_LIKE[vs[0].id]).headword) + " and " : "";
          fam14.push(joinWords(vs.map(function (x) { return la(x.headword); }), "and") + (fam14.length ? "" : (vs.length > 1 ? " go" : " goes")) + " like " + kn15 + la(MODEL13[k]) + t3);
        });
        b3 = cap(fam14.join("; ")) + ". The chart of " + la("agō") + "’s perfect tenses is in your <b>Notebook</b>.";
        /* (2.18) chapter 15 names two third parts more: its last sentence is shorter, so that no beat is longer than chapter 14's longest */
        if (C >= 15) { b3 = cap(fam14.join("; ")) + ". " + la("Agō") + "’s chart is in your <b>Notebook</b>."; }
        /* (2.19) chapter 16: one new verb (regō) and no new form. The blurb and beat 1 say "one verb"; beat 2 how many
           questions of a round are on it (FRESH_ONE_VERB, freshPlan); beat 3 its family and its third part beside the known
           third parts of its look-alikes (dīxī, dūxī), and agō's chart in the Notebook, as chapter 15's. The recap: its one
           row (row13) */
        if (C >= 16 && new13.length === 1) {
          var v16 = new13[0], like16 = lookalikes(v16, pool).slice(0, 2);
          blurb = "New: one verb, " + v16.headword + ". " + cap(String(every ? "all " + total : total)) + " verbs of " + span + ", " + numWord(size) + " at a time.";
          b1 = "This is a lineup of the verbs so far: " + total + " of them, from chapter " + first + " to " + C + ". New in chapter " + C + ": one verb, " + la(v16.headword) + ", with no new forms.";
          b2 = cap(numWord(size)) + " questions at a time, " + numWord(FRESH_ONE_VERB) + " of them on " + la(v16.headword) + ", with a chart and a synopsis to fill and a third part to find.";
          b3 = cap(la(v16.headword)) + " goes like " + la(MODEL13[v16.conj]) + ", third part " + la(v16.parts[2]) + (like16.length ? ", like " + joinWords(like16.map(function (w) { return la(w.parts[2]); }), "and") : "") + ". " + la("Agō") + "’s chart is in your <b>Notebook</b>.";
        }
        /* (2.20) chapter 17: eight new verbs and no new form (coepī is never drilled). The blurb names them, as chapter 15's;
           beat 1 says "eight verbs" without their names, as chapter 16's says "one verb"; beat 2 how many questions of a
           round are on them (FRESH_VERB_ONLY, freshPlan), as chapter 15's; beat 3 their families in book order, a third part
           only where the family's model would mislead (a first-family verb not in -āvī, a second-family verb not in -uī:
           dēleō, dēlēvī), and agō's chart in the Notebook, as chapter 16's. The recap: four rows (the -āvī row of three,
           dēlēvī, then two verbs of one family a row: agō's, capiō's) */
        if (C >= 17 && new13.length > 1) {
          b1 = "This is a lineup of the verbs so far: " + total + " of them, from chapter " + first + " to " + C + ". New in chapter " + C + ": " + numWord(new13.length) + " verbs, with no new forms.";
          var fam17 = [];
          ["1", "2", "3", "4", "3-io"].forEach(function (k) {
            var vs = new13.filter(function (x) { return x.conj === k; });
            if (!vs.length) { return; }
            var odd17 = vs.filter(function (x) { return (k === "1" && x.parts[2] !== presStem(x) + "vī") || (k === "2" && x.parts[2] !== presStem(x).slice(0, -1) + "uī"); });
            fam17.push(joinWords(vs.map(function (x) { return la(x.headword); }), "and") + (fam17.length ? "" : (vs.length > 1 ? " go" : " goes")) + " like " + la(MODEL13[k]) +
              (odd17.length ? " (" + odd17.map(function (x) { return la(x.parts[2]); }).join(", ") + ")" : ""));
          });
          b3 = cap(fam17.join("; ")) + ". " + la("Agō") + "’s chart is in your <b>Notebook</b>.";
        }
        /* (2.21) chapter 18: four new verbs, two of the second family (misceō, moveō) and two of the third (fluō, legō),
           and in the drill no new form (the chapter's passive is its case files' and the Notebook's). Beat 1 names the
           four and no form (chapter 17's “with no new forms” is not true of chapter 18, which teaches the passive); beat 2
           how many questions of a round are on the new verbs (FRESH_VERB_ONLY) and on the passive (PASS_ROUND), and the
           two charts; beat 3 names each family's model, then the four third parts in one list (in brackets right after
           "go like moneō", mōvī and flūxī would read as their model's way, which they are not), and opens the Notebook at
           the chart of the present passive (c18-present-passive, laudō and moneō), only where the game's js/charts-cd.js
           holds it (hasChart); else the Notebook's list of every verb. The blurb names the passive first, then the four
           verbs. The recap: two rows, a family a row (fam18's order), and a row of the passive (laudātur, its two
           versions) */
        if (C >= 18 && new13.length > 1) {
          blurb = "New: the passive, and " + numWord(new13.length) + " verbs, " + joinWords(new13.map(function (x) { return x.headword; }), "and") + ". " + cap(String(every ? "all " + total : total)) + " verbs of " + span + ", " + numWord(size) + " at a time.";
          b1 = "This is a lineup of the verbs so far: " + total + " of them, from chapter " + first + " to " + C + ". New in chapter " + C + ": " + numWord(new13.length) + " verbs.";
          var fam18 = [], third18 = [];
          ["1", "2", "3", "4", "3-io"].forEach(function (k) {
            var vs = new13.filter(function (x) { return x.conj === k; });
            if (!vs.length) { return; }
            fam18.push(joinWords(vs.map(function (x) { return la(x.headword); }), "and") + (fam18.length ? "" : (vs.length > 1 ? " go" : " goes")) + " like " + la(MODEL13[k]));
            third18 = third18.concat(vs.map(function (x) { return la(x.parts[2]); }));
          });
          b2 = cap(numWord(size)) + " questions at a time: " + numWord(FRESH_VERB_ONLY) + " on the new verbs and " + numWord(PASS_ROUND) + " on the <b>passive</b>. There are two charts and a synopsis to fill, and a third part to find.";   /* (2.21) two sentences: a beat holds at most 26 words a sentence */
          b3 = cap(fam18.join(", ")) + ". Third parts: " + third18.join(", ") + ". " + (hasChart("c18-present-passive") ? "The present passive’s chart is in your <b>Notebook</b>." : "Each verb’s forms are in your <b>Notebook</b>.");
        }
      }
      /* (2.22) chapter 19: three new verbs of laudō's family (dēlectō, līberō, parō) and the fourth part (the kind fourth),
         and in the drill no new form (the perfect passive is the case files' and the Notebook's). Beat 1 names the new
         verbs, as file(18)'s (the blurb names the fourth part too); beat 2 the fourth part (the last of the entry), its
         example laudō (FOURTH_EXAMPLE, never asked by the kind), and how many questions of a round are on the new verbs
         (FRESH_VERB_ONLY) and on the fourth part (the two of mix), no longer than file(18)'s beat 2; beat 3 the family
         (third part in -āvī, fourth in -ātum, read from the verbs) and the present passive's chart in the Notebook, as
         file(18)'s (the Notebook of a class on chapter 19 lists it, and a round asks the present passive). The recap: a row a verb (its fourth part, its first
         three parts and its English, as the kind's alibis name a verb) */
      if (C >= FOURTH_FROM && new13.length > 1) {
        var ex19 = byId(FOURTH_EXAMPLE), reg19 = new13.every(function (x) { return x.conj === "1" && x.parts[2] === presStem(x) + "vī" && x.parts[3] === presStem(x) + "tum"; });
        blurb = "New: " + numWord(new13.length) + " verbs and the fourth part. " + cap(String(every ? "all " + total : total)) + " verbs of " + span + ", " + numWord(size) + " at a time.";
        b1 = "This is a lineup of the verbs so far: " + total + " of them, from chapter " + first + " to " + C + ". New in chapter " + C + ": " + numWord(new13.length) + " verbs.";
        b2 = "The <b>fourth part</b> is the last: " + la(ex19.parts.join(", ")) + ". " + cap(numWord(size)) + " questions at a time: " + numWord(FRESH_VERB_ONLY) + " on the new verbs and two on the fourth part.";
        b3 = cap(joinWords(new13.map(function (x) { return la(x.headword); }), "and")) + " go like " + la(ex19.headword) + (reg19 ? ": third part in " + end("āvī") + ", fourth in " + end("ātum") : "") + ". " + (hasChart("c18-present-passive") ? "The present passive’s chart is in your <b>Notebook</b>." : "Each verb’s forms are in your <b>Notebook</b>.");
      }
      /* (2.23) chapter 20: five new verbs of three families and no new kind. The blurb names the new verbs' count alone;
         beats 1 and 2 as chapter 19's; beat 3 the families in book order (prōnūntiō goes like laudō, careō and prohibeō
         like moneō, dēfendō and discēdō like agō) and the present passive's chart, as chapter 19's */
      if (C > FOURTH_FROM && new13.length > 1) {
        blurb = "New: " + numWord(new13.length) + " verbs. " + cap(String(every ? "all " + total : total)) + " verbs of " + span + ", " + numWord(size) + " at a time.";
        var fam20 = [];
        ["1", "2", "3", "4", "3-io"].forEach(function (k) {
          var vs = new13.filter(function (x) { return x.conj === k; });
          if (!vs.length) { return; }
          fam20.push(joinWords(vs.map(function (x) { return la(x.headword); }), "and") + (fam20.length ? "" : vs.length > 1 ? " go" : " goes") + " like " + la(MODEL13[k]));
        });
        b3 = cap(fam20.join(", ")) + ". " + (hasChart("c18-present-passive") ? "The present passive’s chart is in your <b>Notebook</b>." : "Each verb’s forms are in your <b>Notebook</b>.");
      }
      /* (2.24) chapter 21: seven new verbs of all five families, and the present system's passive of the third, the
         fourth and the -iō conjugations. The blurb and beat 1 as chapter 20's; beat 2 the passive (agitur, agētur: agō's
         passive is never asked, PASS_RECAP) and what a round holds (PASS_ROUND_21, FRESH_VERB_ONLY); beat 3 the new verbs
         of the three families whose passive is new, and the present passive's chart of agō, audiō and capiō in the
         Notebook (c21-present-passive), only where the game's js/charts-cd.js holds it */
      var chart21 = hasChart("c21-present-passive"), ago21 = byId("ch08-ago");
      if (C >= PASS_FROM_OF["3"] && new13.length > 1) {
        b2 = "Every family now has its <b>passive</b>. One vowel tells the tense: " + la(pf(ago21, "prespass.3s")) + ", " + la(pf(ago21, "futpass.3s")) + ". " + cap(numWord(size)) + " questions: " + numWord(PASS_ROUND_21) + " on the passive, " + numWord(FRESH_VERB_ONLY) + " on the new verbs.";
        var fam21 = [];
        ["3", "4", "3-io"].forEach(function (k) {
          var vs = new13.filter(function (x) { return x.conj === k; });
          if (vs.length) { fam21.push(joinWords(vs.map(function (x) { return la(x.headword); }), "and") + (fam21.length ? "" : vs.length > 1 ? " go" : " goes") + " like " + la(MODEL13[k])); }
        });
        b3 = cap(fam21.join(", ")) + ". " + (chart21 ? "The present passive’s chart is in your <b>Notebook</b>." : "Each verb’s forms are in your <b>Notebook</b>.");
      }
      /* (2.25) chapter 22: three new verbs (cernō and tollō like agō, ēripiō like capiō) and no new form. The blurb and
         beats 1 and 3 as chapter 21's; beat 2 the one verb whose stem changes twice (tollō: its third and fourth parts,
         sustulī and sublātum, read from the table) and what a round holds, as chapter 21's */
      var tollo22 = byId("ch22-tollo");
      if (C > PASS_FROM_OF["3"] && new13.length > 1) {
        b2 = "The stem of " + la(tollo22.headword) + " changes twice: " + la(tollo22.parts[2]) + ", then " + la(tollo22.parts[3]) + ". " + cap(numWord(size)) + " questions: " + numWord(PASS_ROUND_21) + " on the passive, " + numWord(FRESH_VERB_ONLY) + " on the new verbs.";
      }
      /* (2.26) chapter 23: nine new verbs. Three of them are a new verb with a piece in front (āvertō and revertō are
         vertō, opprimō is premō), and their third and fourth parts are that verb's; ēducō goes like laudō, gaudeō like
         audeō (as audeō's, its present, imperfect and future alone are asked), the others like agō. Beat 1 as chapter
         20's. (2.26.1) The drill asks the chapter's participles too: the blurb names them, and the lesson has four
         beats (below) */
      var chart23 = hasChart("c23-participles-1"), chart25 = hasChart("c25-infinitives-1"), chartP = chart23 ? "c23-participles-1" : "";
      /* (2.31) The Notebook of a class holds the charts of its own course alone (js/game.js, rowCharts). From chapter 28,
         the first of Latin III (LATIN3_FROM), the charts of chapters 21, 23 and 25 are Latin II's and not in it: the
         lesson names none of them. (2.31.1) File(28) names the chapter's own chart of the present subjunctive, the
         first of Latin III; where the game does not hold it the file names no chart (the Notebook then opens where
         the game's own rule takes it: in a round at the verb on the desk, under “All verbs”) */
      if (C >= LATIN3_FROM) { chart21 = false; chart23 = false; chart25 = false; chartP = ""; }
      if (C === 23 && new13.length > 1) {
        var n3of23 = new13.filter(function (x) { return x.conj === "3"; }).length;
        blurb = "New: " + numWord(new13.length) + " verbs and the participles. " + cap(String(every ? "all " + total : total)) + " verbs of " + span + ", " + numWord(size) + " at a time.";
        /* (2.26.1) four beats: beat 2 the new verbs (their families, then the three with a piece in front), beside the
           recap's rows; beat 3 the participles, which the round now asks, with laudō's four as the example and the
           Notebook's chart of laudō and moneō on the desk; beat 4 what a round holds and where the charts are */
        b2 = cap(la(byId("ch23-educo").headword)) + " goes like " + la(MODEL13["1"]) + ", " + la(byId("ch23-gaudeo").headword) + " like " + la(byId("ch07-audeo").headword) + ", the other " + numWord(n3of23) + " like " + la(MODEL13["3"]) + ". " +
          cap(la(byId("ch23-verto").headword)) + " also comes with " + la("ā-") + " or " + la("re-") + ", " + la(byId("ch23-premo").headword) + " with " + la("op-") + ": parts 3 and 4 stay the same.";
        var ex23 = PTC_CELLS.map(function (c) { return la(ptcForm(laudo, c)); });
        bP = "New in the lineup: a verb’s four <b>participles</b>. " + cap(ex23[0]) + " and " + ex23[3] + " stand on the present stem, " + ex23[1] + " and " + ex23[2] + " on the fourth part.";
        b3 = cap(numWord(size)) + " questions: " + numWord(PASS_ROUND_23) + " on the passive, two on the participles, " + numWord(FRESH_VERB_ONLY) + " on the new verbs. " + (chart23 ? "The participles’ charts are in your <b>Notebook</b>." : "Each verb’s forms are in your <b>Notebook</b>.");
      }
      /* (2.27) chapter 24: eight new verbs and no new form in the drill (the chapter's -ndus with sum is its case files'
         and the Notebook's). Three beats; the blurb and beat 1 as chapter 20's. Beat 2 the families (nārrō like laudō,
         rīdeō like moneō, pellō, expellō and quaerō like agō), then the three that come from capiō (capiō with a
         piece in front) and the endings of their third and fourth parts (read from the verbs); beat 3 what a round
         holds and the participles' charts, as chapter 23's last beat */
      if (C === 24 && new13.length > 1) {
        var cap24 = new13.filter(function (x) { return own(KNOWN_LIKE, x.id) && KNOWN_LIKE[x.id] === "ch10-capio"; }), fam24 = [];
        ["1", "2", "3"].forEach(function (k) {
          var vs = new13.filter(function (x) { return x.conj === k; });
          if (vs.length) { fam24.push(joinWords(vs.map(function (x) { return la(x.headword); }), "and") + (fam24.length ? "" : vs.length > 1 ? " go" : " goes") + " like " + la(MODEL13[k])); }
        });
        /* the letters every one of the list ends in (accēpī, excēpī, recēpī: cēpī) */
        var tail24 = function (list) { var t = list[0] || ""; list.forEach(function (x) { while (t && x.slice(-t.length) !== t) { t = t.slice(1); } }); return t; };
        b2 = cap(fam24.join(", ")) + ". " + cap(joinWords(cap24.map(function (x) { return la(x.headword); }), "and")) + " come from " + la(byId("ch10-capio").headword) + ": " +
          end(tail24(cap24.map(function (x) { return x.parts[2]; }))) + ", " + end(tail24(cap24.map(function (x) { return x.parts[3]; }))) + ".";
        b3 = cap(numWord(size)) + " questions: " + numWord(PASS_ROUND_23) + " on the passive, two on the participles, " + numWord(FRESH_VERB_ONLY) + " on the new verbs. " + (chart23 ? "The participles’ charts are in your <b>Notebook</b>." : "Each verb’s forms are in your <b>Notebook</b>.");
      }
      /* (2.28) chapter 25: nine new verbs in the drill and no new form (the chapter's infinitives are its case files' and
         the Notebook's; ait, two forms alone, is never drilled and is not named). Three beats; the blurb and beat 1 as
         chapter 20's. Beat 2 the families, read from the verbs: negō, nūntiō, putō and spērō like laudō, iaceō like
         moneō, crēdō like agō, nesciō like audiō, patefaciō and suscipiō like capiō: one sentence, a family a clause,
         semicolons between them, the last pair with a comma. Beat 3 what a round holds and the charts, as chapter 24's
         with a shorter last sentence. (In two sentences, the pair joined by “and”, beat 2 took five lines of the bubble
         and stood 12 px taller than a 360x640 screen above the card's four rows; beat 3 with chapter 24's last
         sentence 7 px. Now four lines each) */
      if (C === 25 && new13.length > 1) {
        var fam25 = [], io25 = new13.filter(function (x) { return x.conj === "3-io"; });
        ["1", "2", "3", "4"].forEach(function (k) {
          var vs = new13.filter(function (x) { return x.conj === k; });
          if (vs.length) { fam25.push(joinWords(vs.map(function (x) { return la(x.headword); }), "and") + (fam25.length ? "" : vs.length > 1 ? " go" : " goes") + " like " + la(MODEL13[k])); }
        });
        if (io25.length) { fam25.push(io25.map(function (x) { return la(x.headword); }).join(", ") + (fam25.length ? "" : io25.length > 1 ? " go" : " goes") + " like " + la(MODEL13["3-io"])); }
        b2 = cap(fam25.join("; ")) + ".";
        /* (2.28.1) The drill asks the chapter's infinitives too: the blurb names them, and the lesson has four beats,
           as chapter 23's. The third is the infinitives', with laudō's four as the example (each by the part of the
           entry it comes from) and the Notebook's chart of laudō and moneō on the desk; the last says what a round
           holds now (PASS_ROUND_25 on the passive, two on the participles, two on the infinitives) */
        blurb = "New: " + numWord(new13.length) + " verbs and the infinitives. " + cap(String(every ? "all " + total : total)) + " verbs of " + span + ", " + numWord(size) + " at a time.";
        var ex25 = INF_CELLS.map(function (c) { return la(infForm(laudo, c)); });
        bP = "New in the lineup: four more <b>infinitives</b>. " + cap(ex25[0]) + " comes from part 2, " + ex25[1] + " from part 3, " + ex25[2] + " and " + ex25[3] + " from part 4.";
        chartP = chart25 ? "c25-infinitives-1" : "";
        b3 = cap(numWord(size)) + " questions: " + numWord(PASS_ROUND_25) + " each on the passive, the participles and the infinitives, " + numWord(FRESH_VERB_ONLY) + " on the new verbs. " + (chart25 ? "The charts are in your <b>Notebook</b>." : "Each verb’s forms are in your <b>Notebook</b>.");
      }
      /* (2.29) chapter 26: two new verbs in the drill and no new form (the chapter's comparison of adjectives is its case
         files' and the Notebook's). Three beats, as chapter 24's. The blurb names the two verbs (two names are shorter
         than chapter 25's blurb); beat 1 as chapter 20's. Beat 2 each verb's family, then what a child gets wrong in
         praepōnō: the long ō of its first two parts is short in the third and the fourth (the parts read from the
         verb). Beat 3 what a round holds and the charts, as chapter 25's last beat, but for the new verbs: with two of
         them a round cannot promise three questions (a question on a participle or an infinitive is on a verb no
         other question of the round asks, so three need one verb twice among chart, synopsis, third and fourth: one
         round in five). What every round does hold is both verbs, and the beat says that. Where the charts file did
         not load, the beat's last sentence names the forms and not the charts, in words short enough for the beat
         to stay within file(21)'s longest (the older chapters' sentence would pass it by two letters) */
      /* (2.30) chapter 27: two new verbs again (pōnō, probō) and no new form in the drill (the chapter's irregular
         comparison is its case files' and the Notebook's). The blurb and beat 3 are chapter 26's. Beat 2 each verb's
         family, then what the class knows already: pōnō is chapter 26's praepōnō without prae-, so its third and
         fourth parts have that verb's short o (the parts read from the verb) */
      if ((C === 26 || C === 27) && new13.length > 1) {
        blurb = "New: " + joinWords(new13.map(function (x) { return x.headword; }), "and") + ". " + cap(String(every ? "all " + total : total)) + " verbs of " + span + ", " + numWord(size) + " at a time.";
        if (C === 26) {
          var inv26 = byId("ch26-invito"), prae26 = byId("ch26-praepono");
          b2 = cap(la(inv26.headword)) + " goes like " + la(MODEL13[inv26.conj]) + "; " + la(prae26.headword) + " goes like " + la(MODEL13[prae26.conj]) + ". The <b>ō</b> of " + la(prae26.headword) + " turns short in parts 3 and 4: " + la(prae26.parts[2]) + ", " + la(prae26.parts[3]) + ".";
        } else {
          var pono27 = byId("ch27-pono"), prob27 = byId("ch27-probo"), prae27 = byId("ch26-praepono");
          b2 = cap(la(prob27.headword)) + " goes like " + la(MODEL13[prob27.conj]) + "; " + la(pono27.headword) + " goes like " + la(MODEL13[pono27.conj]) + ". " + cap(la(pono27.headword)) + " is " + la(prae27.headword) + " without " + la("prae-") + ": " + la(pono27.parts[2]) + ", " + la(pono27.parts[3]) + ", with the same short <b>o</b>.";
        }
        b3 = cap(numWord(size)) + " questions: " + numWord(PASS_ROUND_25) + " each on the passive, the participles and the infinitives. Both new verbs come up each time. " + (chart25 ? "The charts are in your <b>Notebook</b>." : "The forms are in your <b>Notebook</b>.");
      }
      /* (2.31) chapter 28: six new verbs. (2.31.1) The drill asks the chapter's present subjunctive too: the lesson has
         four beats and the blurb names the subjunctive (in the block below); until then it had three beats, as chapter
         24's, and no new form. Beat 1 as chapter 20's. Beat 2 the families,
         read from the verbs, in one sentence as chapter 25's (dēdicō and praestō like laudō, egeō, expleō and taceō
         like moneō, cēdō like agō); then what the class knows already: cēdō is chapter 20's discēdō without dis-, so
         its third and fourth parts are that verb's (the parts read from the verb). The parts of the other three
         that are not their family's stand on the rows beside the beat. The last beat what a round holds (with six
         new verbs a round has its three questions on them). The charts of the passive, the participles and the
         infinitives are Latin II's, and the Notebook of a class on chapter 28 holds Latin III's alone (LATIN3_FROM,
         above): the lesson names the chapter's own chart, or none */
      if (C === 28 && new13.length > 1) {
        var fam28 = [], cedo28 = byId("ch28-cedo"), dis28 = byId("ch20-discedo");
        ["1", "2", "3"].forEach(function (k) {
          var vs = new13.filter(function (x) { return x.conj === k; });
          if (vs.length) { fam28.push(joinWords(vs.map(function (x) { return la(x.headword); }), "and") + (fam28.length ? "" : vs.length > 1 ? " go" : " goes") + " like " + la(MODEL13[k])); }
        });
        b2 = cap(fam28.join("; ")) + ". " + cap(la(cedo28.headword)) + " is " + la(dis28.headword) + " without " + la("dis-") + ": " + la(cedo28.parts[2]) + ", " + la(cedo28.parts[3]) + ".";
        /* (2.31.1) The drill asks the chapter's present subjunctive too: the blurb names it, and the lesson has four
           beats, as chapter 25's. The third is the subjunctive's: the vowels of "we fear a liar" on the third person
           singular of four models (capiō's capiat goes like audiat), with the Notebook's chart of laudō and moneō on
           the desk where the game's js/charts-cd.js holds it (Latin III's own chart). The last says what a round
           holds now and, with that chart, that the charts are in the Notebook */
        var chart28 = hasChart("c28-subj-active-1"), ex28 = ["ch01-laudo", "ch01-moneo", "ch08-ago", "ch10-audio"].map(function (id) { return la(f(byId(id), "subj.3s")); });
        blurb = "New: " + numWord(new13.length) + " verbs and the subjunctive. " + cap(String(every ? "all " + total : total)) + " verbs of " + span + ", " + numWord(size) + " at a time.";
        bP = "New in the lineup: the <b>present subjunctive</b>. Its vowels are those of “we fear a liar”: " + ex28.join(", ") + ".";
        /* the chapter's own chart on the beat's card; without it none (the older course's are set aside above) */
        if (chart28) { chartP = "c28-subj-active-1"; }
        b3 = cap(numWord(size)) + " questions: " + numWord(SUBJ_ROUND) + " each on the subjunctive and the passive, " + numWord(FRESH_VERB_ONLY) + " on the new verbs. " + (chart28 ? "The charts are in your <b>Notebook</b>." : "Each verb’s forms are in your <b>Notebook</b>.");
      }
      /* (2.32) chapter 29: six new verbs. Beat 1 as chapter 20's. Beat 2 the families, read from the verbs, in one
         sentence as chapter 28's (pugnō like laudō, respondeō like moneō, condō, contendō and surgō like agō, molliō
         like audiō); then what the class knows already: surgō is chapter 16's regō with sur- (in so many words: the
         beat may not be longer than chapter 21's longest), so its third and fourth parts are that verb's (the parts
         read from the verbs). The parts of the other three that are not their family's stand on the rows beside the
         beat. The last beat what a round holds, as chapter 28's */
      if (C === 29 && new13.length > 1) {
        var fam29 = [], surgo29 = byId("ch29-surgo"), rego29 = byId("ch16-rego");
        ["1", "2", "3", "4"].forEach(function (k) {
          var vs = new13.filter(function (x) { return x.conj === k; });
          if (vs.length) { fam29.push(joinWords(vs.map(function (x) { return la(x.headword); }), "and") + (fam29.length ? "" : vs.length > 1 ? " go" : " goes") + " like " + la(MODEL13[k])); }
        });
        b2 = cap(fam29.join("; ")) + ". " + cap(la(surgo29.headword)) + " is " + la(rego29.headword) + " with " + la("sur-") + ": " + la(surgo29.parts[2]) + ", " + la(surgo29.parts[3]) + ".";
        /* The drill asks the chapter's imperfect subjunctive, and the subjunctive of sum and possum, too: the blurb
           names the first, and the lesson has four beats, as chapter 28's. The third is theirs: how the imperfect
           subjunctive is built, on the third person singular of laudō, agō and sum, and the present of sum and
           possum, with the Notebook's chart of laudō and moneō on the desk where the game's js/charts-cd.js holds it.
           The last says what a round holds and, with that chart, that the charts are in the Notebook */
        var chart29 = hasChart("c29-impf-active-1"), sum29 = byId("ch04-sum"), pos29 = byId("ch06-possum");
        var ex29 = [byId("ch01-laudo"), byId("ch08-ago"), sum29].map(function (x) { return la(f(x, "isubj.3s")); });
        blurb = "New: " + numWord(new13.length) + " verbs and the imperfect subjunctive. " + cap(String(every ? "all " + total : total)) + " verbs of " + span + ", " + numWord(size) + " at a time.";
        bP = "New: the <b>imperfect subjunctive</b>, infinitive plus ending: " + ex29.join(", ") + ". And the present subjunctive of " + la(sum29.headword) + " and " + la(pos29.headword) + ": " + la(f(sum29, "subj.3s")) + ", " + la(f(pos29, "subj.3s")) + ".";
        if (chart29) { chartP = "c29-impf-active-1"; }
        b3 = cap(numWord(size)) + " questions: " + numWord(SUBJ_ROUND) + " each on the subjunctive and the passive, " + numWord(FRESH_VERB_ONLY) + " on the new verbs. " + (chart29 ? "The charts are in your <b>Notebook</b>." : "Each verb’s forms are in your <b>Notebook</b>.");
      }
      /* (2.33) chapter 30: eight new verbs. Beat 1 as chapter 20's. Beat 2 the families in one short sentence (two
         go like laudō, the other six like agō: named one by one, the sentence was longer than a beat may be), then
         what the class knows already (expōnō is chapter 27's pōnō with ex-, so its third and fourth parts are that
         verb's, read from the verbs) and the one verb without a fourth part (bibō). The parts of the other four
         that are not their family's stand on the rows beside the beat. The last beat what a round holds, as
         chapter 28's */
      if (C === 30 && new13.length > 1) {
        var one30 = new13.filter(function (x) { return x.conj === "1"; }), three30 = new13.filter(function (x) { return x.conj === "3"; });
        var expono30 = byId("ch30-expono"), pono30 = byId("ch27-pono"), bibo30 = byId("ch30-bibo");
        b2 = cap(joinWords(one30.map(function (x) { return la(x.headword); }), "and")) + " go like " + la(MODEL13["1"]) + ", the other " + numWord(three30.length) + " like " + la(MODEL13["3"]) + ". " +
          cap(la(expono30.headword)) + " is " + la(pono30.headword) + " with " + la("ex-") + ": " + la(expono30.parts[2]) + ", " + la(expono30.parts[3]) + ". " + cap(la(bibo30.headword)) + " has " + la(bibo30.parts[2]) + " and no fourth part.";
        /* The drill asks the chapter's two tenses of the subjunctive too: the blurb says so, and the lesson has four
           beats, as chapter 29's. The third is theirs: the perfect subjunctive beside the third part it is made
           from, on the first person singular of laudō and agō (-ī to -erim), and the pluperfect, the perfect
           infinitive and an ending, with the Notebook's chart of laudō and moneō in the perfect subjunctive on the
           desk where the game's js/charts-cd.js holds it. The last says what a round holds and, with that chart, that
           the charts are in the Notebook */
        var chart30 = hasChart("c30-perf-active-1"), ex30 = [byId("ch01-laudo"), byId("ch08-ago")];
        blurb = "New: " + numWord(new13.length) + " verbs and two more subjunctive tenses. " + cap(String(every ? "all " + total : total)) + " verbs of " + span + ", " + numWord(size) + " at a time.";
        bP = "New: the <b>perfect subjunctive</b>: " + ex30.map(function (x) { return la(x.parts[2]) + ", " + la(f(x, "pfsubj.1s")); }).join("; ") + ". And the <b>pluperfect</b>, perfect infinitive plus ending: " + la(f(ex30[0], "plsubj.1s")) + ".";
        if (chart30) { chartP = "c30-perf-active-1"; }
        b3 = cap(numWord(size)) + " questions: " + numWord(SUBJ_ROUND) + " each on the subjunctive and the passive, " + numWord(FRESH_VERB_ONLY) + " on the new verbs. " + (chart30 ? "The charts are in your <b>Notebook</b>." : "Each verb’s forms are in your <b>Notebook</b>.");
      }
      /* (2.34) chapter 31: nine new verbs, five of them ferō and the verbs made from it. Beat 1 as chapter 20's. Beat 2
         the families of the other four, then what the class knows already (invideō is videō with in-); no more, or the
         five rows under it run off a short phone. Beat 3 ferō: agō's forms but for the vowel that is gone in fers, fert,
         fertis and ferre, with the Notebook's chart of its present system on the desk where the game's
         js/charts-cd.js holds it. The parts of the five stand on the rows. The last beat as chapter 30's */
      if (C === 31 && new13.length > 1) {
        var fero31 = byId("ch31-fero"), five31 = new13.filter(function (x) { return noVowel(x) && x !== fero31; });
        var two31 = new13.filter(function (x) { return x.conj === "2"; }), four31 = new13.filter(function (x) { return x.conj === "4"; }), occido31 = byId("ch31-occido");
        var invideo31 = byId("ch31-invideo"), video31 = byId("ch01-video");
        b2 = cap(joinWords(two31.map(function (x) { return la(x.headword); }), "and")) + " go like " + la(MODEL13["2"]) + ", " + joinWords(four31.map(function (x) { return la(x.headword); }), "and") + " like " + la(MODEL13["4"]) + ", " + la(occido31.headword) + " like " + la(MODEL13["3"]) + ". " +
          cap(la(invideo31.headword)) + " is " + la(video31.headword) + " with " + la("in-") + ".";
        var chart31 = hasChart("c31-fero-active");
        blurb = "New: " + numWord(new13.length) + " verbs, " + numWord(five31.length + 1) + " of them " + fero31.headword + " and its family. " + cap(String(every ? "all " + total : total)) + " verbs of " + span + ", " + numWord(size) + " at a time.";
        bP = "<b>" + cap(fero31.headword) + "</b>, " + q(fero31.en.v) + ", goes like " + la(MODEL13["3"]) + ", but has no vowel before the ending in " + joinWords(["pres.2s", "pres.3s", "pres.2p", "inf.pres"].map(function (c) { return la(f(fero31, c)); }), "and") + ". So do " + joinWords(five31.map(function (x) { return la(x.headword); }), "and") + ".";
        if (chart31) { chartP = "c31-fero-active"; }
        b3 = cap(numWord(size)) + " questions: " + numWord(SUBJ_ROUND) + " each on the subjunctive and the passive, " + numWord(FRESH_VERB_ONLY) + " on the new verbs. " + (chart31 ? "The charts are in your <b>Notebook</b>." : "Each verb’s forms are in your <b>Notebook</b>.");
      }
      /* (2.35) chapter 32: six new verbs, three of them volō, nōlō and mālō. Beat 1 as chapter 20's. Beat 2 the families
         of the other three, then what the class knows already (prōmittō is mittō with prō-) and the parts of praebeō.
         Beat 3 volō's three odd forms, what nōlō and mālō are made of, and their infinitives, with the
         Notebook's chart of the three presents on the desk where the game's js/charts-cd.js holds it. The last beat as
         chapter 30's */
      if (C === 32 && new13.length > 1) {
        var volo32 = byId("ch32-volo"), nolo32 = byId("ch32-nolo"), malo32 = byId("ch32-malo"), prae32 = byId("ch32-praebeo"), prom32 = byId("ch32-promitto"), mitto32 = byId("ch11-mitto");
        var two32 = new13.filter(function (x) { return x.conj === "2"; });
        b2 = cap(joinWords(two32.map(function (x) { return la(x.headword); }), "and")) + " go like " + la(MODEL13["2"]) + ", " + la(prom32.headword) + " like " + la(MODEL13["3"]) + ". " +
          cap(la(prom32.headword)) + " is " + la(mitto32.headword) + " with " + la("prō-") + ": " + la(prom32.parts[2]) + ", " + la(prom32.parts[3]) + ". " + cap(la(prae32.headword)) + " has " + la(prae32.parts[2]) + ", " + la(prae32.parts[3]) + ".";
        var chart32 = hasChart("c32-volo-present");
        blurb = "New: " + numWord(new13.length) + " verbs, " + joinWords([volo32, nolo32, malo32].map(function (x) { return x.headword; }), "and") + " among them. " + cap(String(every ? "all " + total : total)) + " verbs of " + span + ", " + numWord(size) + " at a time.";
        bP = "<b>" + cap(volo32.headword) + "</b>, " + q(volo32.en.v) + ", has three odd forms: " + ["pres.2s", "pres.3s", "pres.2p"].map(function (c) { return la(f(volo32, c)); }).join(", ") + ". " +
          cap(la(nolo32.headword)) + " is " + la("nōn") + " and " + la(volo32.headword) + "; " + la(malo32.headword) + " is " + la("magis") + " and " + la(volo32.headword) + ". Their infinitives end in " + end("lle") + ".";
        if (chart32) { chartP = "c32-volo-present"; }
        b3 = cap(numWord(size)) + " questions: " + numWord(SUBJ_ROUND) + " each on the subjunctive and the passive, " + numWord(FRESH_VERB_ONLY) + " on the new verbs. " + (chart32 ? "The charts are in your <b>Notebook</b>." : "Each verb’s forms are in your <b>Notebook</b>.");
      }
      /* (2.36) chapter 33: two new verbs (recūsō, trādō) and no new form in the drill (the chapter's conditions are its case
         files' and the Notebook's). The blurb as chapter 26's. Beat 1 as chapter 20's. Beat 2 each verb's family, then what
         the class knows already: trādō is dō with trāns-, so its third and fourth parts are crēdō's (the parts read from
         the verb). Beat 3 what the drill's subjunctives are for now: each tense has its place after sī, with the
         Notebook's chart of the conditions on the desk where the game's js/charts-cd.js holds it. The last beat what a
         round holds; with two new verbs it promises both of them, as chapter 26's */
      if (C === 33 && new13.length > 1) {
        var rec33 = byId("ch33-recuso"), tra33 = byId("ch33-trado"), do33 = byId("ch01-do"), chart33 = hasChart("c33-if");
        blurb = "New: " + joinWords([rec33, tra33].map(function (x) { return x.headword; }), "and") + ". " + cap(String(every ? "all " + total : total)) + " verbs of " + span + ", " + numWord(size) + " at a time.";
        b2 = cap(la(rec33.headword)) + " goes like " + la(MODEL13[rec33.conj]) + "; " + la(tra33.headword) + " goes like " + la(MODEL13[tra33.conj]) + ". " +
          cap(la(tra33.headword)) + " is " + la(do33.headword) + " with " + la("trāns-") + ", “across”: " + la(tra33.parts[2]) + ", " + la(tra33.parts[3]) + ".";
        bP = "Every <b>subjunctive</b> has its job after " + la("sī") + ": the present is “should”, the imperfect “were”, the pluperfect “had”. So know your forms!";
        if (chart33) { chartP = "c33-if"; }
        b3 = cap(numWord(size)) + " questions: " + numWord(SUBJ_ROUND) + " each on the subjunctive and the passive. Both new verbs come up each time. " + (chart33 ? "The charts are in your <b>Notebook</b>." : "Each verb’s forms are in your <b>Notebook</b>.");
      }
      /* (2.37) chapter 34: the deponents and three active verbs (crēscō, sedeō, spectō). Beat 1 says both. Beat 2, beside
         the recap's rows, names the three with their families and says what the rows are: the deponents' third parts that no rule gives.
         Beat 3 what a deponent is, on hortor (DEP_EXAMPLE, which no question asks), with the Notebook's chart of its
         future on the desk where the game's js/charts-cd.js holds it (the chart of its present has the orders and the
         infinitive under it, too tall for a phone). The last beat what a round holds, and the charts */
      if (C === DEP_FROM && new13.length > 1) {
        var hortor34 = byId(DEP_EXAMPLE), chart34 = hasChart("c34-present-1");
        blurb = "New: the deponents, and " + joinWords(new13.map(function (x) { return x.headword; }), "and") + ". " + cap(String(every ? "all " + total : total)) + " verbs of " + span + ", " + numWord(size) + " at a time.";
        b1 = "This is a lineup of the verbs so far: " + total + " of them, from chapter " + first + " to " + C + ". New: the <b>deponents</b> and " + numWord(new13.length) + " active verbs.";
        b2 = cap(new13.map(function (x, k) { return la(x.headword) + (k ? "" : " goes") + " like " + la(MODEL13[x.conj]); }).join(", ")) + ". A deponent’s third part has two words: learn these.";
        bP = "<b>" + cap(hortor34.headword) + "</b> has passive parts alone: " + la(hortor34.parts.join(", ")) + ". " + cap(la(depForm(hortor34, "fut.3s"))) + " looks passive, but it means " + q(depEn(hortor34, "fut.3s")) + ": a deponent.";
        if (hasChart("c34-future-1")) { chartP = "c34-future-1"; }
        b3 = cap(numWord(size)) + " questions: " + numWord(DEP_ROUND) + " on the deponents, " + numWord(PASS_ROUND_25) + " on the real passive, " + numWord(DEP_FRESH) + " on the new active verbs. " + (chart34 ? "The charts are in your <b>Notebook</b>." : "Each verb’s forms are in your <b>Notebook</b>.");
      }
      /* (2.38) chapter 35: fourteen active verbs and the deponent mīror, ten of them special verbs and two compounds with a
         dative (the case is the chapter's own files'; the drill asks the forms). Beat 1 says so. Beat 2, beside the
         recap's rows, names the three that go like a verb the class knows; the rows are five third parts no rule gives.
         Beat 3 the two pairs a child mixes up, one of each pair from chapters 1 and 19: serviō and servō, pāreō and parō,
         each in the third person, where one letter tells the family. The last beat what a round holds, and the charts */
      if (C === 35 && new13.length > 1) {
        var n35 = new13.length + depVerbs(C).filter(function (x) { return x.chapter === C; }).length, chart35 = hasChart("c35-eleven");
        var like35 = [["ch35-antepono", "ch27-pono"], ["ch35-foveo", "ch18-moveo"], ["ch35-subrideo", "ch24-rideo"]].map(function (p, k) { return la(byId(p[0]).headword) + (k ? "" : " goes") + " like " + la(byId(p[1]).headword); });
        var pair35 = [["ch35-servio", "ch01-servo"], ["ch35-pareo", "ch19-paro"]].map(function (p) { return p.map(function (id) { var x = byId(id); return la(f(x, "pres.3s")) + ", " + q(x.en.s); }).join(", and "); });
        blurb = "New: " + numWord(n35) + " verbs, most of them with a dative. " + cap(String(every ? "all " + total : total)) + " verbs of " + span + ", " + numWord(size) + " at a time.";
        b1 = "This is a lineup of the verbs so far: " + total + " of them, from chapter " + first + " to " + C + ". New: " + numWord(n35) + " verbs, most with a <b>dative</b>.";
        b2 = cap(like35.join(", ")) + ". Learn these five third parts.";
        bP = "Two pairs to keep apart: " + pair35.join("; ") + ". The vowel before the " + end("t") + " tells the family.";
        b3 = cap(numWord(size)) + " questions: " + numWord(FRESH_VERB_ONLY) + " on the new verbs, " + numWord(DEP_ROUND_LATER) + " on the deponents, " + numWord(PASS_ROUND_25) + " on the real passive. " + (chart35 ? "The eleven special verbs are in your <b>Notebook</b>." : "Each verb’s forms are in your <b>Notebook</b>.");
      }
      /* (2.39) chapter 36: the irregular fīō and fourteen regular verbs. Beat 1 says so. Beat 2, beside the recap's rows,
         names three that go like a verb the class knows; the rows are five third parts no rule gives. Beat 3 fīō: which of
         its forms have a long ī where audiō's is short, and the three that have not, with the Notebook's chart of its
         present, imperfect and future on the desk where the game's js/charts-cd.js holds it. The last beat what a round
         holds (its two questions on the deponents may be on fīō's perfect, which it borrows from faciō), and the charts */
      if (C === 36 && new13.length > 1) {
        var fio36 = byId("ch36-fio"), chart36 = hasChart("c36-fio-indicative");
        var like36 = [["ch36-accedo", "ch28-cedo"], ["ch36-exigo", "ch08-ago"], ["ch36-requiro", "ch24-quaero"]].map(function (p, k) { return la(byId(p[0]).headword) + (k ? "" : " goes") + " like " + la(byId(p[1]).headword); });
        blurb = "New: " + numWord(new13.length) + " verbs, " + fio36.headword + " among them. " + cap(String(every ? "all " + total : total)) + " verbs of " + span + ", " + numWord(size) + " at a time.";
        b1 = "This is a lineup of the verbs so far: " + total + " of them, from chapter " + first + " to " + C + ". New: " + la(fio36.headword) + " and " + numWord(new13.length - 1) + " regular verbs.";
        b2 = cap(like36.join(", ")) + ". Learn these five third parts.";
        bP = "<b>" + cap(fio36.headword) + "</b>, " + q(fio36.en.v) + ", goes like " + la(MODEL13["4"]) + ", but its " + la("ī") + " stays long before another vowel: " + ["pres.1s", "pres.3p", "fut.3s"].map(function (c) { return la(f(fio36, c)); }).join(", ") + ". It is short in " +
          la(f(fio36, "pres.3s")) + ", " + la(f(fio36, "inf.pres")) + " and " + la(f(fio36, "isubj.1s")) + ".";
        if (chart36) { chartP = "c36-fio-indicative"; }
        b3 = cap(numWord(size)) + " questions: " + numWord(FRESH_VERB_ONLY) + " on the new verbs, " + numWord(DEP_ROUND_LATER) + " on the deponents and " + la(fio36.parts[2]) + ", " + numWord(PASS_ROUND_25) + " on the real passive. " + (chart36 ? "The charts are in your <b>Notebook</b>." : "Each verb’s forms are in your <b>Notebook</b>.");
      }
      /* (2.40) chapter 37: the irregular eō with five of its compounds, requiēscō, the semi-deponent soleō and the deponent
         peregrīnor. Beat 1 says so. Beat 2, beside the recap's rows, names the verb each of the last three goes like; the
         rows are five third parts, iī first and two of the three made from it that a child meets most. Beat 3 eō: moneō's
         endings on the stem ī-, and the forms where the stem is e-, with the Notebook's chart of its present, imperfect and
         future on the desk where the game's js/charts-cd.js holds it. The last beat what a round holds, and the charts */
      if (C === 37 && new13.length > 1) {
        var eo37 = byId("ch37-eo"), chart37 = hasChart("c37-eo-indicative"), five37 = new13.filter(function (x) { return isGo(x) && x !== eo37; });
        var n37 = new13.length + depVerbs(C).filter(function (x) { return x.chapter === C; }).length;
        var like37 = [["ch37-requiesco", MODEL13["3"]], ["ch37-soleo", MODEL13["2"]], ["ch37-peregrinor", byId(DEP_EXAMPLE).headword]].map(function (p, k) { return la(byId(p[0]).headword) + (k ? "" : " goes") + " like " + la(p[1]); });
        var forms37 = function (cs) { return cs.map(function (c) { return la(f(eo37, c)); }).join(", "); };
        blurb = "New: " + numWord(n37) + " verbs, " + eo37.headword + " and its family among them. " + cap(String(every ? "all " + total : total)) + " verbs of " + span + ", " + numWord(size) + " at a time.";
        b1 = "This is a lineup of the verbs so far: " + total + " of them, from chapter " + first + " to " + C + ". New: " + la(eo37.headword) + " with " + numWord(five37.length) + " compounds, and " + numWord(n37 - five37.length - 1) + " more.";
        b2 = cap(like37.join(", ")) + ". Learn these third parts.";
        bP = "<b>" + cap(eo37.headword) + "</b>, " + q(eo37.en.v) + ", has " + la(MODEL13["2"]) + "’s endings on the stem " + la(presStem(eo37) + "-") + ": " + forms37(["pres.2s", "impf.1s", "fut.1s"]) + ". Before " + la("a") + ", " + la("o") + " and " + la("u") + " the stem is " + la("e-") + ": " +
          forms37(["pres.1s", "pres.3p", "subj.1s"]) + ". Its compounds do the same.";
        if (chart37) { chartP = "c37-eo-indicative"; }
        b3 = cap(numWord(size)) + " questions: " + numWord(FRESH_VERB_ONLY) + " on the new verbs, " + numWord(DEP_ROUND_LATER) + " on the deponents and " + la(byId("ch37-soleo").parts[2]) + ", " + numWord(PASS_ROUND_25) + " on the real passive. " + (chart37 ? "The charts are in your <b>Notebook</b>." : "Each verb’s forms are in your <b>Notebook</b>.");
      }
      /* (2.41) chapter 38: six regular verbs, one of them the deponent queror, and the two supines of the verbs before them. Beat 1 says so.
         Beat 2, beside the recap's rows, names the verb each group goes like; the rows are the four new fourth parts, since the
         supine stands on the fourth part (metuō has none). Beat 3 the two supines, each with its neighbor, on audiō. The last
         beat what a round holds, and the charts; no chart lies on the desk, since the supine's has two rows only */
      if (C === 38 && new13.length > 1) {
        var n38 = new13.length + depVerbs(C).filter(function (x) { return x.chapter === C; }).length, au38 = byId("ch10-audio");
        var four38 = new13.filter(function (x) { return x.conj === "3"; }).length, um38 = supine(au38.id, "sup.um").f, u38 = supine(au38.id, "sup.u").f, chart38 = hasChart("c38-supines");
        blurb = "New: " + numWord(n38) + " verbs, and the supine. " + cap(String(every ? "all " + total : total)) + " verbs of " + span + ", " + numWord(size) + " at a time.";
        b1 = "This is a lineup of the verbs so far: " + total + " of them, from chapter " + first + " to " + C + ". New: " + numWord(n38) + " verbs, and the supine.";
        b2 = cap(la(byId("ch38-impedio").headword)) + " goes like " + la(MODEL13["4"]) + ", " + la(byId("ch38-queror").headword) + " like " + la(byId("ch34-sequor").headword) + ", the other " + numWord(four38) + " like " + la(MODEL13["3"]) + ". Learn these fourth parts.";
        bP = "<b>The supine</b> stands on the fourth part and has two forms: " + la(um38 + " veniō") + ", “I come to " + au38.en.v + "”, and " + la("facile " + u38) + ", “easy to " + au38.en.v + "”.";
        b3 = cap(numWord(size)) + " questions: " + numWord(FRESH_VERB_ONLY) + " on the new verbs, one on a supine, " + numWord(DEP_ROUND_LATER) + " on the deponents, " + numWord(PASS_ROUND_25) + " on the real passive. " + (chart38 ? "The charts are in your <b>Notebook</b>." : "Each verb’s forms are in your <b>Notebook</b>.");
      }
      /* (2.42) chapter 39: seven verbs, none with a form of its own to learn, and the gerund of every verb. Beat 1 says so.
         Beat 2, beside the recap's rows, says what a gerund is; the rows are the three cases of laudō's and the infinitive,
         which does the nominative's work. Beat 3 the verb each new one goes like. The last beat what a round holds, and the
         charts; no chart lies on the desk, since the rows show the gerund's */
      if (C === 39 && new13.length > 1) {
        var n39 = new13.length + depVerbs(C).filter(function (x) { return x.chapter === C; }).length, like39 = new13.filter(function (x) { return x.conj === "1"; }).map(function (x) { return la(x.headword); });
        var chart39 = hasChart("c39-gerund");
        blurb = "New: " + numWord(n39) + " verbs, and the gerund. " + cap(String(every ? "all " + total : total)) + " verbs of " + span + ", " + numWord(size) + " at a time.";
        b1 = "This is a lineup of the verbs so far: " + total + " of them, from chapter " + first + " to " + C + ". New: " + numWord(n39) + " verbs, and the gerund.";
        b2 = "<b>The gerund</b> is the verb as a noun: the stem, " + sign("nd") + " and the endings of " + la("dōnum") + ", singular only.";
        bP = cap(like39.slice(0, -1).join(", ") + " and " + like39[like39.length - 1]) + " go like " + la(MODEL13["1"]) + ", " + la(byId("ch39-experior").headword) + " like " + la(byId("ch34-molior").headword) + ", " +
          la(byId("ch39-transeo").headword) + " like " + la(byId("ch37-eo").headword) + ".";
        b3 = cap(numWord(size)) + " questions: " + numWord(FRESH_VERB_ONLY) + " on the new verbs, one on a gerund, " + numWord(DEP_ROUND_LATER) + " on the deponents, " + numWord(PASS_ROUND_25) + " on the real passive. " + (chart39 ? "The charts are in your <b>Notebook</b>." : "Each verb’s forms are in your <b>Notebook</b>.");
      }
      /* (2.43) chapter 40, the last: five verbs, none with a form of its own to learn but repperī and repertum. Beat 1 says so.
         Beat 2, beside the recap's rows, says what stands after a word of fearing; the rows are the four subjunctives of laudō,
         each after timeō or timuī, with the time of what is feared. Beat 3 the verb each new one goes like. The last beat what
         a round holds, and the charts; no chart lies on the desk, since the rows show the clause of fearing's */
      if (C === 40 && new13.length > 1) {
        var dep40 = depVerbs(C).filter(function (x) { return x.chapter === C; }), n40 = new13.length + dep40.length, like40 = new13.filter(function (x) { return x.conj === "1"; }).map(function (x) { return la(x.headword); });
        var rep40 = byId("ch40-reperio"), chart40 = hasChart("c40-fear");
        blurb = "New: " + numWord(n40) + " verbs, the last of the book. " + cap(String(every ? "all " + total : total)) + " verbs of " + span + ", " + numWord(size) + " at a time.";
        b1 = "This is a lineup of the verbs so far: " + total + " of them, from chapter " + first + " to " + C + ". New: " + numWord(n40) + " verbs, the last of the book.";
        b2 = "After " + la("timeō nē") + ", “I fear that”, stands a subjunctive. The main verb decides its tense.";
        bP = cap(like40.join(" and ")) + " go like " + la(MODEL13["1"]) + ", " + la(byId("ch40-opinor").headword) + " like " + la(byId(DEP_EXAMPLE).headword) + ", " + la(byId("ch40-vereor").headword) + " like " + la(byId("ch34-fateor").headword) + ", " +
          la(rep40.headword) + " like " + la(MODEL13["4"]) + ". Learn " + la(rep40.parts[2]) + " and " + la(rep40.parts[3]) + ".";
        b3 = cap(numWord(size)) + " questions: " + numWord(FRESH_VERB_ONLY) + " on the new verbs, " + numWord(DEP_ROUND_LATER) + " on the deponents, " + numWord(PASS_ROUND_25) + " on the real passive. " + (chart40 ? "The charts are in your <b>Notebook</b>." : "Each verb’s forms are in your <b>Notebook</b>.");
      }
      /* (2.21) chapter 18 opens the Notebook at the chart of the present passive (beat 3 above); (2.22) so does chapter 19;
         (2.24) chapter 21 at its own */
      /* (2.26.1) chapter 23 at the participles of laudō and moneō, which its round asks of every verb */
      /* (2.28.1) chapter 25 at the infinitives of laudō and moneō */
      chart3 = C >= INF_FROM && chart25 ? "c25-infinitives-1" : C >= PTC_FROM && chart23 ? "c23-participles-1" : C >= PASS_FROM_OF["3"] ? (chart21 ? "c21-present-passive" : "") : C >= 18 ? (hasChart("c18-present-passive") ? "c18-present-passive" : "") : hasChart("c12-ago") ? "c12-ago" : "";
      /* (2.31.1) chapter 28 at the present subjunctive of laudō and moneō, the first chart of Latin III */
      if (C >= SUBJ_FROM && hasChart("c28-subj-active-1")) { chart3 = "c28-subj-active-1"; }
      /* (2.32) chapter 29 at the imperfect subjunctive of laudō and moneō */
      if (C >= ISUBJ_FROM && hasChart("c29-impf-active-1")) { chart3 = "c29-impf-active-1"; }
      /* (2.33) chapter 30 at the perfect subjunctive of laudō and moneō */
      if (C >= PFSUBJ_FROM && hasChart("c30-perf-active-1")) { chart3 = "c30-perf-active-1"; }
      /* (2.34) chapter 31 at the present, the imperfect and the future of ferō */
      if (C >= 31 && hasChart("c31-fero-active")) { chart3 = "c31-fero-active"; }
      /* (2.35) chapter 32 at the present of volō, nōlō and mālō */
      if (C >= 32 && hasChart("c32-volo-present")) { chart3 = "c32-volo-present"; }
      /* (2.36) chapter 33 at the kinds of conditions */
      if (C >= 33 && hasChart("c33-if")) { chart3 = "c33-if"; }
      /* (2.37) chapter 34 at the present of hortor and fateor */
      if (C >= DEP_FROM && hasChart("c34-present-1")) { chart3 = "c34-present-1"; }
      /* (2.38) chapter 35 at the eleven special verbs, each word for word */
      if (C >= 35 && hasChart("c35-eleven")) { chart3 = "c35-eleven"; }
      /* (2.39) chapter 36 at the present, the imperfect and the future of fīō */
      if (C >= 36 && hasChart("c36-fio-indicative")) { chart3 = "c36-fio-indicative"; }
      /* (2.40) chapter 37 at the same three tenses of eō */
      if (C >= 37 && hasChart("c37-eo-indicative")) { chart3 = "c37-eo-indicative"; }
      /* (2.41) chapter 38 at the supines of the five model verbs, (2.42) chapter 39 at their gerunds,
         (2.43) chapter 40 at the clauses of fearing */
      if (C >= 38 && hasChart("c38-supines")) { chart3 = "c38-supines"; }
      if (C >= 39 && hasChart("c39-gerund")) { chart3 = "c39-gerund"; }
      if (C >= 40 && hasChart("c40-fear")) { chart3 = "c40-fear"; }
      var row13 = function (v) { return { ending: v.parts[2], k: "verb", number: "third part", example: v.parts.slice(0, 3).join(", "), meaning: en1(v, "perf.1s") }; };
      rows12 = new13.map(row13);
      if (C >= 14) {
        /* (2.17) chapter 14: a row for each of its five verbs stood taller than a phone's screen. The new verbs of the
           first family whose third part is the stem and -vī share one row: the fingerprint -āvī, their third parts
           and, after “Three verbs:”, the English of each (without those words the three third parts read as the
           three parts of one verb, as the rows under them are). Every other new verb keeps its own row. The rows in
           beat 3's order, family by family */
        rows12 = [];
        ["1", "2", "3", "4", "3-io"].forEach(function (k) {
          var vs = new13.filter(function (x) { return x.conj === k; });
          var reg = vs.filter(function (x) { return k === "1" && x.parts[2] === presStem(x) + "vī"; });
          if (reg.length > 1) {
            rows12.push({ ending: "-āvī", k: "verb", number: "third part", example: reg.map(function (x) { return x.parts[2]; }).join(", "), meaning: cap(numWord(reg.length)) + " verbs: " + reg.map(function (x) { return en1(x, "perf.1s"); }).join(", ") });
            vs = vs.filter(function (x) { return reg.indexOf(x) < 0; });
          }
          /* (2.18) chapter 15: two new verbs of one family other than the first (iaciō and ēiciō) share one row, so that the
             card holds four rows at most: the two third parts, the two verbs, the two meanings, each in the same order
             (no "Two verbs:" in front) */
          if (C >= 15 && vs.length > 1 && k !== "1") {
            rows12.push({ ending: vs.map(function (x) { return x.parts[2]; }).join(", "), k: "verb", number: "third part", example: vs.map(function (x) { return x.headword; }).join(", "), meaning: vs.map(function (x) { return en1(x, "perf.1s"); }).join(", ") });
            vs = [];
          }
          vs.forEach(function (v) { rows12.push(row13(v)); });
        });
        /* (2.21) chapter 18: a row of the passive after the families' rows (three rows): laudātur and its two versions
           (so no passive question asks laudō: PASS_RECAP); its chip says "passive", not "present passive": -tur is no
           fingerprint of the present (laudābātur, laudābitur have it too), and its meaning names the present */
        if (C >= PASS_FROM) { rows12.push({ ending: "-" + buildPass(laudo, "prespass.3s").end, k: "verb", number: "passive", example: buildPass(laudo, "prespass.3s").f, meaning: english(laudo, "prespass.3s") }); }
        /* (2.22) chapter 19: a row a new verb, in the blurb's order: its fourth part, its first three parts and its English
           (one English a row, as the kind's alibis name a verb: “prepare”) */
        if (C >= FOURTH_FROM && new13.length > 1) { rows12 = new13.map(function (v) { return { ending: v.parts[3], k: "verb", number: "fourth part", example: v.parts.slice(0, 3).join(", "), meaning: v.en.v }; }); }
        /* (2.23) chapter 20: four rows at most, in beat 3's order, family by family: a verb whose fourth part the kind
           asks has its row as chapter 19's (its fourth part, its first two parts: three were too long a row, its English); two such verbs of one
           family share a row (the two fourth parts, the two verbs, the two meanings, each in the same order); a verb
           whose fourth part the kind never asks (careō: caritūrum) has its third part's row, as chapter 18's */
        if (C > FOURTH_FROM && new13.length > 1) {
          rows12 = [];
          ["1", "2", "3", "4", "3-io"].forEach(function (k) {
            var vs = new13.filter(function (x) { return x.conj === k; }), f4 = vs.filter(fourthOK);
            if (f4.length > 1) { rows12.push({ ending: f4.map(function (x) { return x.parts[3]; }).join(", "), k: "verb", number: "fourth part", example: f4.map(function (x) { return x.headword; }).join(", "), meaning: f4.map(function (x) { return x.en.v; }).join(", ") }); }
            if (f4.length === 1) { rows12.push({ ending: f4[0].parts[3], k: "verb", number: "fourth part", example: f4[0].parts.slice(0, 2).join(", "), meaning: f4[0].en.v }); }
            vs.filter(function (x) { return !fourthOK(x); }).forEach(function (v) { rows12.push({ ending: v.parts[2], k: "verb", number: "third part", example: v.parts.slice(0, 2).join(", "), meaning: en1(v, "perf.1s") }); });
          });
        }
        /* (2.24) chapter 21: four rows at most. The new verbs' fourth parts, two a row (labōrō's is laudō's -ātum and has
           none): contentum and iussum, relictum and tāctum, raptum and scītum; and a row of the passive, agō's agitur and
           agētur with the English of each */
        if (C >= PASS_FROM_OF["3"] && new13.length > 1) {
          var pair21 = function (ids) { var vs = ids.map(byId); return { ending: vs.map(function (x) { return x.parts[3]; }).join(", "), k: "verb", number: "fourth part", example: vs.map(function (x) { return x.headword; }).join(", "), meaning: vs.map(function (x) { return x.en.v; }).join(", ") }; };
          rows12 = [pair21(["ch21-contineo", "ch21-iubeo"]), pair21(["ch21-relinquo", "ch21-tango"]), pair21(["ch21-rapio", "ch21-scio"]),
            { ending: "-" + buildPass(ago21, "prespass.3s").end, k: "verb", number: "passive", example: pf(ago21, "prespass.3s") + ", " + pf(ago21, "futpass.3s"), meaning: [en1(ago21, "prespass.3s"), en1(ago21, "futpass.3s")].map(function (x) { return x.replace("he / she / it ", ""); }).join(", ") }];   /* the verb alone ("is driven, will be driven"): the row stays on two lines at 360 px */
        }
        /* (2.25) chapter 22: a row a new verb, its third and fourth parts together (each of the three has both to learn),
           its first two and its English, in the blurb's order; and chapter 21's row of the passive */
        if (C > PASS_FROM_OF["3"] && new13.length > 1) {
          rows12 = new13.map(function (v) { return { ending: v.parts[2] + ", " + v.parts[3], k: "verb", number: "parts 3 and 4", example: v.parts.slice(0, 2).join(", "), meaning: v.en.v }; }).concat(rows12.slice(-1));
        }
        /* (2.26) chapter 23: four rows, the four verbs of agō's family that are no other new verb with a piece in front
           (ostendō, petō, premō, vertō), each as chapter 22's rows: its third and fourth parts, its first two and its
           English. Beat 2, said beside these rows, gives the other three (āvertō, revertō, opprimō). ēducō's parts are
           laudō's; gaudeō's third part is no perfect in -ī */
        if (C === 23 && new13.length > 1) {
          rows12 = new13.filter(function (v) { return v.conj === "3" && !(own(KNOWN_LIKE, v.id) && byId(KNOWN_LIKE[v.id]).chapter === C); })
            .map(function (v) { return { ending: v.parts[2] + ", " + v.parts[3], k: "verb", number: "parts 3 and 4", example: v.parts.slice(0, 2).join(", "), meaning: v.en.v }; });
        }
        /* (2.27) chapter 24: four rows, the four verbs whose third and fourth parts are their own to learn (pellō,
           expellō, quaerō, rīdeō), each as chapter 22's rows. Beat 2, said beside these rows, gives the three that are
           capiō with a piece in front; nārrō's parts are laudō's */
        if (C === 24 && new13.length > 1) {
          rows12 = new13.filter(function (v) { return v.conj !== "1" && !(own(KNOWN_LIKE, v.id) && KNOWN_LIKE[v.id] === "ch10-capio"); })
            .map(function (v) { return { ending: v.parts[2] + ", " + v.parts[3], k: "verb", number: "parts 3 and 4", example: v.parts.slice(0, 2).join(", "), meaning: v.en.v }; });
        }
        /* (2.28) chapter 25: four rows, the verbs whose parts are their own to learn. crēdō, patefaciō and suscipiō with
           their third and fourth parts (patefaciō's are faciō's and suscipiō's are capiō's with a piece in front, as
           their notes say), iaceō with its third part alone (it has no fourth). The four of laudō's family and nesciō
           (-īvī, -ītum) follow their models */
        if (C === 25 && new13.length > 1) {
          rows12 = new13.filter(function (v) { return v.conj === "2" || v.conj === "3" || v.conj === "3-io"; })
            .map(function (v) { return { ending: v.parts[3] ? v.parts[2] + ", " + v.parts[3] : v.parts[2], k: "verb", number: v.parts[3] ? "parts 3 and 4" : "part 3 only", example: v.parts.slice(0, 2).join(", "), meaning: v.en.v }; });
        }
        /* (2.29) chapter 26: two rows, a row a new verb, as chapter 22's rows: its third and fourth parts, its first two
           and its English */
        /* (2.30) and chapter 27's two; (2.36) and chapter 33's two */
        if ((C === 26 || C === 27 || C === 33) && new13.length > 1) {
          rows12 = new13.map(function (v) { return { ending: v.parts[2] + ", " + v.parts[3], k: "verb", number: "parts 3 and 4", example: v.parts.slice(0, 2).join(", "), meaning: v.en.v }; });
        }
        /* (2.31) chapter 28: four rows, the verbs whose parts are not their family's rule, each as chapter 25's rows:
           cēdō, expleō (-ēvī, -ētum) and praestō (-itī, -itum) with their third and fourth parts, egeō with its third
           part alone (it has no fourth). dēdicō (-āvī, -ātum) and taceō (-uī, -itum) follow their models */
        if (C === 28 && new13.length > 1) {
          rows12 = new13.filter(function (v) {
            var st = presStem(v);
            return !(v.conj === "1" && v.parts[2] === st + "vī" && v.parts[3] === st + "tum") && !(v.conj === "2" && v.parts[2] === st.slice(0, -1) + "uī" && v.parts[3] === st.slice(0, -1) + "itum");
          }).map(function (v) { return { ending: v.parts[3] ? v.parts[2] + ", " + v.parts[3] : v.parts[2], k: "verb", number: v.parts[3] ? "parts 3 and 4" : "part 3 only", example: v.parts.slice(0, 2).join(", "), meaning: v.en.v }; });
        }
        /* (2.32) chapter 29: four rows, the verbs whose parts are not their family's rule, each as chapter 28's rows:
           condō, contendō, respondeō and surgō with their third and fourth parts. pugnō (-āvī, -ātum) and molliō
           (-īvī, -ītum) follow their models */
        if (C === 29 && new13.length > 1) {
          rows12 = new13.filter(function (v) {
            var st = stemOf12(v);
            return !((v.conj === "1" || v.conj === "4") && v.parts[2] === st + "vī" && v.parts[3] === st + "tum");
          }).map(function (v) { return { ending: v.parts[2] + ", " + v.parts[3], k: "verb", number: "parts 3 and 4", example: v.parts.slice(0, 2).join(", "), meaning: v.en.v }; });
        }
        /* (2.33) chapter 30: four rows, the verbs of agō's family whose third and fourth parts are their own to
           learn, each as chapter 29's rows: cognōscō, comprehendō, cōnsūmō and minuō. Beat 2, said beside these
           rows, gives expōnō (pōnō with ex-) and bibō (no fourth part); dubitō and rogō (-āvī, -ātum) follow their
           model */
        if (C === 30 && new13.length > 1) {
          rows12 = new13.filter(function (v) { return v.conj === "3" && !!v.parts[3] && v.id !== "ch30-expono"; })
            .map(function (v) { return { ending: v.parts[2] + ", " + v.parts[3], k: "verb", number: "parts 3 and 4", example: v.parts.slice(0, 2).join(", "), meaning: v.en.v }; });
        }
        /* (2.34) chapter 31: five rows, ferō and the four verbs made from it, each as chapter 30's rows. Beat 2 names
           the verb that invideō is made from; dormiō (-īvī, -ītum) follows its model, doleō has doluī and no fourth part to
           ask, and occidō's parts stand in each of its questions */
        if (C === 31 && new13.length > 1) {
          rows12 = new13.filter(noVowel)
            .map(function (v) { return { ending: v.parts[2] + ", " + v.parts[3], k: "verb", number: "parts 3 and 4", example: v.parts.slice(0, 2).join(", "), meaning: v.en.v }; });
        }
        /* (2.37) chapter 34: four rows, deponents whose third parts are their own to learn, each with its infinitive and its
           English. The active verbs' parts stand in each of their questions */
        if (C === DEP_FROM && new13.length > 1) {
          rows12 = ["ch34-loquor", "ch34-patior", "ch34-proficiscor", "ch34-sequor"].map(byId)
            .map(function (v) { return { ending: v.parts[2], k: "verb", number: "third part", example: v.parts.slice(0, 2).join(", "), meaning: v.en.v }; });
        }
        /* (2.38) chapter 35: five rows, the new verbs whose third parts are their own to learn, each with its infinitive and
           its English. Beat 2 names the three that go like a known verb; the other six follow their family's rule */
        if (C === 35 && new13.length > 1) {
          rows12 = ["ch35-parco", "ch35-nubo", "ch35-ignosco", "ch35-persuadeo", "ch35-sapio"].map(byId)
            .map(function (v) { return { ending: v.parts[2], k: "verb", number: "third part", example: v.parts.slice(0, 2).join(", "), meaning: v.en.v }; });
        }
        /* (2.39) chapter 36: five rows, the new verbs whose third parts are their own to learn, as chapter 35's. Beat 2 names
           the three that go like a known verb, six more follow their family's rule, and fīō's two words are in the last beat */
        if (C === 36 && new13.length > 1) {
          rows12 = ["ch36-carpo", "ch36-cogo", "ch36-contemno", "ch36-contundo", "ch36-decerno"].map(byId)
            .map(function (v) { return { ending: v.parts[2], k: "verb", number: "third part", example: v.parts.slice(0, 2).join(", "), meaning: v.en.v }; });
        }
        /* (2.40) chapter 37: five rows, iī of eō, three of the third parts made from it (iniī and obiī are made the same
           way), and requiēvī */
        if (C === 37 && new13.length > 1) {
          rows12 = ["ch37-eo", "ch37-abeo", "ch37-exeo", "ch37-redeo", "ch37-requiesco"].map(byId)
            .map(function (v) { return { ending: v.parts[2], k: "verb", number: "third part", example: v.parts.slice(0, 2).join(", "), meaning: v.en.v }; });
        }
        /* (2.41) chapter 38: four rows, the fourth parts of impediō, recognōscō, suspendō and vēndō, on which the supines stand */
        if (C === 38 && new13.length > 1) {
          rows12 = ["ch38-impedio", "ch38-recognosco", "ch38-suspendo", "ch38-vendo"].map(byId)
            .map(function (v) { return { ending: v.parts[3], k: "verb", number: "fourth part", example: v.parts.slice(0, 2).join(", "), meaning: v.en.v }; });
        }
        /* (2.42) chapter 39: four rows, the gerund of laudō in its three cases, and the infinitive for the subject */
        if (C === 39 && new13.length > 1) {
          rows12 = GER_CELLS.map(function (c) {
            var g = gerund(laudo, c), ad = c === "ger.ad";
            return { ending: g.f, k: "verb", number: c === "ger.gen" ? "genitive" : ad ? "accusative" : "ablative", example: c === "ger.gen" ? "ars " + g.f : ad ? "ad " + g.f : g.f + " docē", meaning: c === "ger.gen" ? "the art " + g.en : c === "ger.abl" ? "teach " + g.en : g.en };
          }).concat([{ ending: laudo.parts[1], k: "verb", number: "as a subject", example: laudo.parts[1] + " iuvat", meaning: laudo.en.ing + " helps" }]);
        }
        /* (2.43) chapter 40: four rows, the subjunctives of laudō after timeō nē and timuī nē; the meaning is the time of what is
           feared, seen from the main verb (no subjunctive has an English in the drill) */
        if (C === 40 && new13.length > 1) {
          rows12 = [["subj.3s", "present", "timeō nē", "now or later"], ["isubj.3s", "imperfect", "timuī nē", "then or later"], ["pfsubj.3s", "perfect", "timeō nē", "before now"], ["plsubj.3s", "pluperfect", "timuī nē", "before then"]]
            .map(function (r) { var w = f(laudo, r[0]); return { ending: w, k: "verb", number: r[1], example: r[2] + " " + w, meaning: r[3] }; });
        }
        /* (2.35) chapter 32: four rows, volō, nōlō, mālō and pateō with their third parts (they have no fourth). Beat 2 gives
           the parts of praebeō and prōmittō */
        if (C === 32 && new13.length > 1) {
          rows12 = ["ch32-volo", "ch32-nolo", "ch32-malo", "ch32-pateo"].map(byId)
            .map(function (v) { return { ending: v.parts[2], k: "verb", number: "third part", example: v.parts.slice(0, 2).join(", "), meaning: v.en.v }; });
        }
      }
    } else if (C >= PERF_FROM) {
      /* (2.15) chapter 12: the third principal part and the three tenses made from it, for every verb with a third part
         in -ī; āmittō, cadō and creō new. Beat 2 reads the stem from the third part and the tense from the letters after
         it; beat 1 in two sentences (a beat's sentences are short); beat 3 opens the Notebook at the chart of laudō's three new tenses (c12-laudo), only where the game's
         js/charts-cd.js holds it (hasChart). The recap: three fingerprints, one short row a tense: the ending of the first
         person, that form of laudō and its English, the tense on the row's chip, and the stem said once under the rows
         (the same hook on every row). Three cards with the six forms of each tense stood taller than a phone's screen;
         the 18 forms are the Notebook's chart, where beat 3 points */
      var new12 = pool.filter(function (x) { return x.chapter === C; }), lp = function (c) { return la(f(laudo, c)); };
      blurb = "New: the perfect, the pluperfect and the future perfect. " + cap(String(every ? "all " + total : total)) + " verbs of " + span + ", " + numWord(size) + " at a time.";
      b1 = "This is a lineup of the verbs so far: " + total + " of them, from chapter " + first + " to chapter " + C + ". New in chapter " + C + ": the <b>third principal part</b> and three tenses made from it, the <b>perfect</b>, the <b>pluperfect</b> and the <b>future perfect</b>. " + cap(numWord(new12.length)) + " verbs are new too: " + joinWords(new12.map(function (x) { return la(x.parts[0] + ", " + x.parts[1]); }), "and") + ".";
      b2 = "Find the third part: " + la(laudo.parts.slice(0, 3).join(", ")) + ". Without " + end("ī") + " it gives the stem " + la(perfStem(laudo) + "-") + ". Then read the ending: " + lp("perf.3s") + ", " + q(english(laudo, "perf.3s")) + "; " + sign(build(laudo, "plup.3s").sign) + " says “had”: " + lp("plup.3s") + "; " + sign(build(laudo, "futp.3s").sign) + " says “will have”: " + lp("futp.3s") + ".";
      b3 = cap(numWord(size)) + " questions at a time, about half on the new tenses, with a chart and a synopsis to fill and a third part to find. If one gets tricky, the charts of the new tenses are in your <b>Notebook</b>.";
      chart3 = hasChart("c12-laudo") ? "c12-laudo" : "";
      rows12 = PERF_T.map(function (t) {
        return { ending: "-" + build(laudo, t + ".1s").whole3, k: "verb", number: TENSE[t], example: f(laudo, t + ".1s"), meaning: english(laudo, t + ".1s"), hook: "All on the stem " + perfStem(laudo) + "-." };
      });
    } else if (C >= 11) {
      /* (2.14) chapter 11: three verbs and no new form. intellegō and mittō go like agō, sentiō like audiō (the family
         read from each verb's table entry). Beat 2 reads the family from the infinitive and the tense from the letters
         after the stem; beat 3 names each verb's model and opens the Notebook at the chart of chapter 10 that shows agō
         and audiō side by side (c10-present). Two recap cards, the presents of mittō and sentiō (intellegō goes like
         mittō): a third card would not fit beside the bubble on a small phone (as chapter 10's) */
      var new11 = pool.filter(function (x) { return x.chapter === C; }), mitto = byId("ch11-mitto"), sentio = byId("ch11-sentio");
      var entry11 = function (v) { return la(v.parts[0] + ", " + v.parts[1]); };
      var MODEL_OF = { "3": "agō", "4": "audiō", "3-io": "capiō" }, likes = [], models11 = [];
      ["3", "4", "3-io"].forEach(function (k) {
        var hs = new11.filter(function (x) { return x.conj === k; }).map(function (x) { return la(x.headword); });
        if (!hs.length) { return; }
        likes.push(joinWords(hs, "and") + (hs.length > 1 ? " go" : " goes") + " like " + la(MODEL_OF[k]));
        models11.push(la(MODEL_OF[k]));
      });
      var shortE = new11.filter(function (x) { return x.conj !== "4"; }).map(function (x) { return la(f(x, "inf.pres")); }), longI = new11.filter(function (x) { return x.conj === "4"; }).map(function (x) { return la(f(x, "inf.pres")); });
      var tense11 = function (c) { return joinWords([mitto, sentio].map(function (x) { return la(f(x, c)); }), "and"); };
      blurb = "New: " + numWord(new11.length) + " verbs, " + joinWords(new11.map(function (x) { return x.headword; }), "and") + ". " + cap(String(every ? "all " + total : total)) + " verbs of " + span + ", " + numWord(size) + " at a time.";
      b1 = "This is a lineup of the verbs so far: " + total + " of them, from chapter " + first + " to chapter " + C + ". New in chapter " + C + ": " + numWord(new11.length) + " verbs, " + joinWords(new11.map(entry11), "and") + ", with no new forms.";
      b2 = "Read the infinitive: " + joinWords(shortE, "and") + (shortE.length > 1 ? " have" : " has") + " a short <b>e</b>, " + joinWords(longI, "and") + " a long <b>ī</b>. " +
        "Then the tense, as before: " + tense11("pres.3s") + " now, " + tense11("fut.3s") + " later, " + tense11("impf.3s") + " back then.";
      b3 = cap(numWord(size)) + " questions at a time, about half on the new verbs, and one chart with an empty row to fill. " + cap(likes.join("; ")) + ". If one gets tricky, the charts of " + joinWords(models11, "and") + " are in your <b>Notebook</b>.";
      heading = "New verbs: " + la(mitto.headword) + " and " + la(sentio.headword);
      /* the Notebook's chart of chapter 10 with agō and audiō side by side, the present (js/charts-cd.js; the tests hold
         that the game's copy has it) */
      chart3 = "c10-present";
      items = [mitto, sentio].map(function (v) {
        return { sign: "", stem: build(v, "inf.pres").stem + "-", tense: "present of <i>" + v.headword + "</i>", example: f(v, "pres.3p"), meaning: en1(v, "pres.3p"), endings: P.map(function (p) { return f(v, "pres." + p); }).join(", ") };
      });
    } else if (C >= 10) {
      /* (2.13) chapter 10: the 4th conjugation (audiō, audīre) and the -iō verbs of the 3rd (capiō, capere), each in
         three tenses, its orders and infinitive; dīcō and vīvō go like agō. Beat 2 reads the family from the
         infinitive and the tense from the letters after the stem; beat 3 points at the Notebook's charts of agō, audiō
         and capiō side by side. Two recap cards, the presents of the two models (long ī against short i, and -iunt in
         both): a third card would not fit beside the bubble on a small phone (as chapter 8's) */
      var audio = byId("ch10-audio"), capio = byId("ch10-capio"), plain10 = pool.filter(function (x) { return x.chapter === C && x.conj === "3"; }).map(function (x) { return la(x.headword); });
      var entryOf = function (v) { return la(v.parts[0] + ", " + v.parts[1]); };
      blurb = "New: the fourth family and the -iō verbs. " + cap(String(every ? "all " + total : total)) + " verbs of " + span + ", " + numWord(size) + " at a time.";
      b1 = "This is a lineup of the verbs so far: " + total + " of them, from chapter " + first + " to chapter " + C + ". New in chapter " + C + ": the <b>fourth conjugation</b>, " + entryOf(audio) + ", and the <b>-iō</b> verbs of the third, " + entryOf(capio) + "." +
        (plain10.length ? " " + cap(joinWords(plain10, "and")) + (plain10.length > 1 ? " go" : " goes") + " like " + la("agō") + "." : "");
      b2 = "Read the infinitive: " + la(f(audio, "inf.pres")) + " has a long <b>ī</b>: the fourth family. " + cap(la(f(capio, "inf.pres"))) + " has a short <b>e</b>: the third, but " + la(f(capio, "pres.1s")) + " and " + la(f(capio, "pres.3p")) + " keep an <b>i</b>. " +
        "Then the tense: <b>-it</b> now (" + la(f(audio, "pres.3s")) + "), <b>-iet</b> later (" + la(f(audio, "fut.3s")) + "), " + sign("iēbā") + " back then (" + la(f(audio, "impf.3s")) + "), and " + la(f(audio, "fut.1s")) + " is a future too.";
      b3 = cap(numWord(size)) + " questions at a time, about half on the new verbs, and one chart with an empty row to fill. If one gets tricky, the charts of " + la("agō") + ", " + la("audiō") + " and " + la("capiō") + " are in your <b>Notebook</b>.";
      heading = "Two new kinds: " + la("audiō") + " and " + la("capiō");
      items = [audio, capio].map(function (v) {
        return { sign: "", stem: build(v, "inf.pres").stem + "-", tense: "present of <i>" + v.headword + "</i>", example: f(v, "pres.3p"), meaning: en1(v, "pres.3p"), endings: P.map(function (p) { return f(v, "pres." + p); }).join(", ") };
      });
    } else if (C >= 8) {
      /* (2.9) chapter 8: the third conjugation (agō, agere) in three tenses, its orders and infinitive; dēmōnstrō and
         doceō go like laudō and moneō. Two recap cards, the size of chapter 6's recap (a third, the imperfect, would
         not fit beside the bubble on a small phone: it is in beat 2 and in the Notebook's chart of agō) */
      var ago = byId("ch08-ago"), others8 = pool.filter(function (x) { return x.chapter === C && x.conj !== "3"; }).map(function (x) {
        return la(x.headword) + " goes like " + la(x.conj === "2" ? "moneō" : "laudō");
      });
      blurb = "New: the third conjugation, agō, agere. " + cap(String(every ? "all " + total : total)) + " verbs of " + span + ", " + numWord(size) + " at a time.";
      b1 = "This is a lineup of the verbs so far: " + total + " of them, from chapter " + first + " to chapter " + C + ". New in chapter " + C + ": the <b>third conjugation</b>, " + la("agō, agere") + ", in three tenses." +
        (others8.length ? " " + cap(joinWords(others8, "and")) + "." : "");
      b2 = "Read the infinitive: " + la(f(ago, "inf.pres")) + " has a short <b>e</b>. Then the vowel: <b>i</b> is the present (" + la(f(ago, "pres.3s")) + "), <b>e</b> or <b>ē</b> the future (" + la(f(ago, "fut.3s")) + ", " + la(f(ago, "fut.2s")) + "), and " + la(f(ago, "fut.1s")) + " is a future too. The imperfect has " + sign("ēbā") + ": " + la(f(ago, "impf.3s")) + ".";
      b3 = cap(numWord(size)) + " questions at a time, about half on the new verbs, and one chart with an empty row to fill. If one gets tricky, the charts of " + la("agō") + " are in your <b>Notebook</b>.";
      heading = "The third family: " + la("agō");
      items = [
        { sign: "", stem: "ag-", tense: "present of <i>agō</i>", example: f(ago, "pres.3s"), meaning: en1(ago, "pres.3s"), endings: P.map(function (p) { return f(ago, "pres." + p); }).join(", ") },
        { sign: "", stem: "ag-", tense: "future of <i>agō</i>", example: f(ago, "fut.3s"), meaning: en1(ago, "fut.3s"), endings: P.map(function (p) { return f(ago, "fut." + p); }).join(", ") }
      ];
    } else if (C === 7) {
      /* (2.9) chapter 7: a new verb and no new form. audeō goes like moneō in its present system; necō, the chapter's
         other verb, is never drilled, and salveō neither, so the count has no "all". The texts name the verb's own
         forms; beat 3 says how many questions are on it (FRESH_VERB_ONLY) */
      var audeo = byId("ch07-audeo"), voco = byId("ch01-voco"), like7 = la(audeo.conj === "2" ? "moneō" : "laudō");
      blurb = "New: " + audeo.headword + ", " + q(audeo.en.v) + ". " + cap(String(every ? "all " + total : total)) + " verbs of " + span + ", " + numWord(size) + " at a time.";
      b1 = "This is a lineup of the verbs so far: " + total + " of them, from chapter " + first + " to chapter " + C + ". New in chapter " + C + ": " + la(audeo.headword) + ", " + q(en1(audeo, "pres.1s")) + ". It goes like " + like7 + ".";
      /* (Wheelock: audeō takes an infinitive, as possum does; the drill's rule for the 3rd person: “he / she / it”) */
      b2 = la(audeo.headword) + " keeps its <b>e</b> in every tense: " + ["pres.3s", "impf.3s", "fut.3s"].map(function (c) { return la(f(audeo, c)); }).join(", ") + ". Like " + la("possum") + ", it can take an infinitive: " + la(f(voco, "inf.pres") + " " + f(audeo, "pres.3s")) + ", " + q(WHO["3s"] + " " + audeo.en.s + " to " + voco.en.v) + ".";
      b3 = cap(numWord(size)) + " questions at a time, " + numWord(FRESH_VERB_ONLY) + " of them on " + la(audeo.headword) + ", and one chart with an empty row to fill. If one gets tricky, the charts of " + la("laudō") + " and " + la("moneō") + " are in your <b>Notebook</b>.";
      /* (the recap: the two tenses whose forms show the e kept, each with its six forms, as chapter 6's two cards) */
      heading = "A new verb: " + la(audeo.headword);
      /* (2.9) chapter 7 has no chart of verbs of its own: beat 3 names the charts of laudō and moneō, so it opens the
         Notebook at the present of laudō and moneō, the model audeō follows */
      chart3 = "c01-present";
      var stem7 = build(audeo, "inf.pres").stem + "-";
      items = [
        { sign: "", stem: stem7, tense: "imperfect of <i>" + audeo.headword + "</i>", example: f(audeo, "impf.3s"), meaning: en1(audeo, "impf.3s"), endings: P.map(function (p) { return f(audeo, "impf." + p); }).join(", ") },
        { sign: "", stem: stem7, tense: "future of <i>" + audeo.headword + "</i>", example: f(audeo, "fut.3s"), meaning: en1(audeo, "fut.3s"), endings: P.map(function (p) { return f(audeo, "fut." + p); }).join(", ") }
      ];
    } else if (C >= 6) {
      /* (2.7) chapter 6: sum's imperfect and future (one stem, er-) and possum (pot- plus sum); the chapter's other
         new verbs (tolerō) go like a model verb of their conjugation */
      var possum = byId("ch06-possum"), others = pool.filter(function (x) { return x.chapter === C && !irr(x); }).map(function (x) {
        return la(x.headword) + " goes like " + la(x.conj === "2" ? "moneō" : "laudō");
      });
      blurb = "New: sum’s imperfect and future, and possum. " + cap(String(every ? "all " + total : total)) + " verbs of " + span + ", " + numWord(size) + " at a time.";
      b1 = "This is a lineup of the verbs so far: " + total + " of them, from chapter " + first + " to chapter " + C + ". New in chapter " + C + ": the <b>imperfect</b> and the <b>future</b> of " + la("sum") + ", and " + la("possum") + ", " + q(en1(possum, "pres.1s")) + "." +
        (others.length ? " " + cap(joinWords(others, "and")) + "." : "");
      /* (the meanings of erat and erit are on the recap's cards, beside the bubble) */
      b2 = la("sum") + " has one stem for both new tenses: <b>er-</b>. An <b>a</b> after it is the imperfect (" + la(f(sum, "impf.3s")) + "); <b>ō</b>, <b>i</b> or <b>u</b> is the future (" + la(f(sum, "fut.3s")) + "). " +
        la("possum") + " is <b>pot-</b> plus " + la("sum") + ": " + ["pres.3s", "impf.3s", "fut.3s"].map(function (c) { return la(f(possum, c)); }).join(", ") + ".";
      b3 = cap(numWord(size)) + " questions at a time, about half on the new forms, and one chart with an empty row to fill. If one gets tricky, the charts of " + la("sum") + " and " + la("possum") + " are in your <b>Notebook</b>.";
      /* (the recap holds sum's two new tenses: a third card, for possum, would not fit beside the bubble on a small
         phone; possum is in the bubble, pot- plus sum, and in its chart in the Notebook) */
      heading = "Two new tenses of " + la("sum");
      items = [
        { sign: "", stem: "er-", tense: "imperfect of <i>sum</i>", example: f(sum, "impf.3s"), meaning: en1(sum, "impf.3s"), endings: P.map(function (p) { return f(sum, "impf." + p); }).join(", ") },
        { sign: "", stem: "er-", tense: "future of <i>sum</i>", example: f(sum, "fut.3s"), meaning: en1(sum, "fut.3s"), endings: P.map(function (p) { return f(sum, "fut." + p); }).join(", ") }
      ];
    } else if (C >= 5) {
      blurb = "New: the imperfect and the future. " + cap(String(every ? "all " + total : total)) + " verbs of " + span + ", " + numWord(size) + " at a time.";
      b1 = "This is a lineup of the verbs so far: " + total + " of them, from chapter " + first + " to chapter " + C + ". New in chapter " + C + ": the <b>imperfect</b> and the <b>future</b>.";
      b2 = "Find the tense sign. " + sign("bā") + " is the imperfect: " + la(f(laudo, "impf.1s")) + ", " + q(en1(laudo, "impf.1s")) + ". " + sign("bi") + " is the future: " + la(f(laudo, "fut.2s")) + ", " + q(en1(laudo, "fut.2s")) + ". " + la(f(laudo, "fut.1s")) + " and " + la(f(laudo, "fut.3p")) + " are future too.";
      b3 = cap(numWord(size)) + " questions at a time, about half on the new tenses, and one chart with an empty row to fill. If one gets tricky, the charts are in your <b>Notebook</b>.";
      items = [
        { sign: "-bā-", tense: "imperfect", example: f(laudo, "impf.1s"), meaning: en1(laudo, "impf.1s"), endings: "-bam, -bās, -bat, -bāmus, -bātis, -bant" },
        { sign: "-bi-", tense: "future", example: f(laudo, "fut.2s"), meaning: en1(laudo, "fut.2s"), endings: "-bō, -bis, -bit, -bimus, -bitis, -bunt" }
      ];
    } else if (C === 4) {
      blurb = (every ? "All " + total : String(total)) + " verbs of " + span + ", with sum, " + numWord(size) + " at a time.";
      var newOnes = pool.filter(function (x) { return x.chapter === C; }).map(function (x) { return la(x.headword); });
      b1 = "This is a lineup of the verbs so far: " + total + " of them, from chapter " + first + " to chapter " + C + ". New in chapter " + C + ": " + la("sum") + ", " + q(en1(sum, "pres.1s")) + ".";
      b2 = la("sum") + " is irregular. Learn its six forms as words: " + P.map(function (p) { return la(f(sum, "pres." + p)); }).join(", ") + ".";
      b3 = cap(numWord(size)) + " questions at a time, about half on " + joinWords(newOnes, "and") + ". If one gets tricky, the charts are in your <b>Notebook</b>.";
      items = [{ sign: "", tense: "present of <i>sum</i>", example: f(sum, "pres.1p"), meaning: en1(sum, "pres.1p"), endings: P.map(function (p) { return f(sum, "pres." + p); }).join(", ") }];
    } else {
      blurb = "The present of " + (every ? "all " + total : total) + " verbs of " + span + ", " + numWord(size) + " at a time.";
      b1 = "This is a lineup of the verbs of " + span + ": " + total + " of them. Every one is in the <b>present</b>.";
      b2 = "The ending tells who does it. " + end("ō") + " is " + q("I") + ", " + end("s") + " is " + q("you (sg.)") + ", " + end("t") + " is " + q("he / she / it") + ". " +
        end("mus") + ", " + end("tis") + " and " + end("nt") + " are " + q("we") + ", " + q("you (pl.)") + " and " + q("they") + ".";
      b3 = cap(numWord(size)) + " questions at a time, with one chart to fill. If one gets tricky, the charts of " + la("laudō") + " and " + la("moneō") + " are in your <b>Notebook</b>.";
      items = [{ sign: "", tense: "present", example: f(laudo, "pres.3p"), meaning: en1(laudo, "pres.3p"), endings: "-ō, -s, -t, -mus, -tis, -nt" }];
    }
    var nn = Math.floor(+n);
    var made = {
      id: "c" + C + "-verbs",
      n: nn >= 1 ? nn : 1,
      title: "Every verb",
      blurb: blurb,
      briefing: [
        { mood: "search", say: b1 + (before.length ? " The verbs of " + joinWords(before, "and") + " grade are here too." : "") },
        { mood: "point", say: b2, show: "recap" },
        chart3 ? { mood: "wave", say: b3, point: "notebook", chart: chart3 } : { mood: "wave", say: b3, point: "notebook" }
      ],
      /* heading (2.7, chapter 6; (2.9) chapters 7 and 8; (2.13) 10; (2.14) 11): the recap's own heading, where its cards are not tense signs;
         (2.15) chapter 12's recap is three fingerprints in rows (kind "endings"), which have no heading of their own */
      recap: rows12 ? { kind: "endings", items: rows12 } : heading ? { kind: "signs", heading: heading, items: items } : { kind: "signs", items: items },
      questions: [],
      verbDrill: { chapter: C, count: COUNT }
    };
    /* (2.26) from chapter 23 the file names the chart its lesson points at (its last beat), so a round opens the
       Notebook there too, as the lesson says. (2.26.1) That chart is the participles of laudō and moneō, which the
       round now asks of every verb. Before chapter 23 the game's own rule opens a round at that chart already */
    if (C >= 23 && chart3) { made.notebook = chart3; }
    /* (2.26.1) chapter 23's lesson has a beat of its own for the participles, before the last: the inspector thinks,
       and the chart of laudō and moneō lies on the desk (show: "chart"), where the game's js/charts-cd.js holds it */
    /* (2.28.1) and chapter 25's for the infinitives, with their chart (chartP) */
    if (bP) { made.briefing.splice(2, 0, chartP ? { mood: "think", say: bP, show: "chart", chart: chartP } : { mood: "think", say: bP }); }
    return made;
  }

  /* ------------------------------------------------------------ the Notebook */
  function tableOf(verb, chapter) {
    var v = verbOf(verb), C = readyChapter(chapter) || LAST;
    if (!v) { return null; }
    /* (2.37) a deponent: its six tenses, its two orders, its infinitive, and what it is */
    if (isDep(v)) {
      return {
        id: v.id, word: v.headword, entry: v.entry, meaning: v.meaning, gloss: v.gloss,
        tenses: TENSES.map(function (t) { return { key: t, name: TENSE[t], rows: P.map(function (p) { var c = t + "." + p; return { p: p, who: WHO[p], label: PERSON[p], form: depForm(v, c), en: depEnglish(v, c) }; }) }; }),
        imp: special(v, "imp:no") ? null : { sg: depForm(v, "imp.sg"), pl: depForm(v, "imp.pl"), en: depEn(v, "imp.sg") },   /* (2.43) opīnor's card has no order */
        inf: { form: depForm(v, "inf.pres"), en: depEn(v, "inf.pres") },
        lines: ["A deponent: its forms look passive, its meaning is active."]
      };
    }
    var half = isHalf(v) && C >= DEP_FROM;   /* (2.37) audeō and gaudeō: from chapter 34 their perfect system too */
    var cs = cells(v, C), tenses = TENSES.filter(function (t) { return has(cs, t + ".1s") || (half && own(DEP_SUM, t)); });
    return {
      id: v.id, word: v.headword, entry: v.entry, meaning: v.meaning, gloss: v.gloss,
      tenses: tenses.map(function (t) {
        return { key: t, name: TENSE[t], rows: P.map(function (p) { var c = t + "." + p, two = half && own(DEP_SUM, t); return { p: p, who: WHO[p], label: PERSON[p], form: two ? depForm(v, c) : f(v, c), en: two ? depEnglish(v, c) : english(v, c) }; }) };
      }),
      imp: has(cs, "imp.sg") ? { sg: f(v, "imp.sg"), pl: f(v, "imp.pl"), en: en1(v, "imp.sg") } : null,
      inf: has(cs, "inf.pres") ? { form: f(v, "inf.pres"), en: en1(v, "inf.pres") } : null,
      lines: half && isBecome(v) ? ["Its perfect system is the perfect passive of <i>faciō</i>."] :   /* (2.39) */
        half ? ["A semi-deponent: its perfect system looks passive, its meaning is active."] : special(v, "short-a") ? ["<i>" + v.headword + "</i> has a short a: " + ["inf.pres", "pres.1p"].concat(C >= 5 ? ["impf.1s", "fut.1s"] : []).map(function (c) { return "<i>" + f(v, c) + "</i>"; }).join(", ") + "."] : []
    };
  }
  function groups(chapterMax) {
    var C = chapterMax === undefined || chapterMax === null ? Infinity : +chapterMax, out = [], byCh = {};
    table().forEach(function (x) {
      if (!(x.chapter <= C)) { return; }
      if (!own(byCh, x.chapter)) { byCh[x.chapter] = { chapter: x.chapter, verbs: [] }; out.push(byCh[x.chapter]); }
      byCh[x.chapter].verbs.push({ id: x.id, word: x.headword, entry: x.entry, meaning: x.meaning, drill: drilled(x) && (cells(x, readyChapter(Math.min(C, LAST)) || LAST).length > 0 || (isDep(x) && Math.min(C, LAST) >= DEP_FROM)) });
    });
    return out.sort(function (a, b) { return b.chapter - a.chapter; });
  }

  root.CD_VERB_DRILL = {
    version: 1,
    verbs: verbs,
    cells: cells,
    passCells: passCells,
    ptcCells: ptcCells,
    participle: participle,
    infCells: infCells,
    infinitive: infinitive,
    supCells: supCells,   /* (2.41) */
    supine: supine,
    gerCells: gerCells,   /* (2.42) */
    gerund: gerund,
    subjCells: subjCells,
    isubjCells: isubjCells,
    pfsubjCells: pfsubjCells,
    deponents: depVerbs,
    depCells: function (verb, chapter) { var v = verbOf(verb); return has(depPool(chapter), v) ? depCells(v) : []; },
    deponent: deponent,
    form: form,
    english: english,
    versions: versions,
    question: question,
    draw: draw,
    file: file,
    table: tableOf,
    groups: groups,
    label: label,
    ready: READY.slice(),
    files: FILES.slice(),
    kinds: KINDS.slice()
  };
})(typeof window !== "undefined" ? window : this);
