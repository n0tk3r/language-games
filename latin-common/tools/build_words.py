#!/usr/bin/env python3
"""Builds latin-common/js/words.js, the word list of Climb to Consul (and of any later Latin game).

Input: the curriculum file wheelock-vocabulary-by-grade.json (Wheelock's Latin, 7th edition, as the
Hillsdale K-12 schools split it into grades), kept in the project files. Run:

    python3 build_words.py path/to/wheelock-vocabulary-by-grade.json ../js/words.js

What it adds to the source entries:
- American spelling of the English (the source cards are Canadian: rumour, neighbour).
- ask: the English used when the game asks for the Latin. It is a meaning no other word of the grade has,
  so a question never has two right answers.
- same: other words of the grade that share a meaning, so they are never offered as each other's wrong choice.
- der: English derivatives, shown as a helper after a miss (only for the chapters marked ready).
- takes: the case a preposition (or causā) is used with.
- trick: principal parts that do not follow their conjugation's regular pattern.
- drill: false for entries the rounds leave out (category "form", entries added from general knowledge, unless FIX drills them).
- caseHint: a preposition whose headword takes another case in another entry (in, sub).
"""
import json, re, sys, unicodedata

SRC, OUT = sys.argv[1], sys.argv[2]
GRADES = (6, 7, 8, 9)
READY = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40}   # chapters 23 to 27 are drafted below: they go up in book order

US = [("rumour", "rumor"), ("neighbour", "neighbor"), ("favour", "favor"), ("labour", "labor"),
      ("honour", "honor"), ("colour", "color"), ("valour", "valor"), ("humour", "humor"), ("vapour", "vapor"),
      ("behaviour", "behavior"), ("armour", "armor"), ("odour", "odor"), ("ardour", "ardor"),
      ("endeavour", "endeavor"), ("savour", "savor"), ("judgement", "judgment"), ("defence", "defense"),
      ("offence", "offense"), ("centre", "center"), ("theatre", "theater"), ("travelled", "traveled"),
      ("travelling", "traveling"), ("counsellor", "counselor")]

def us(s):
    for a, b in US:
        s = re.sub(a, b, s)
        s = re.sub(a.capitalize(), b.capitalize(), s)
    return s

# English derivatives (helpers after a miss). Chapters 1-10 and 18-27.
DER = {
    "mē": "", "quid": "quid pro quo", "nihil": "nihilism, annihilate", "saepe": "", "sī": "",
    "nōn": "nonsense, nonstop", "amō": "amateur, amiable", "dō": "data, date",
    "cōgitō": "cogitate", "laudō": "laud, laudable", "servō": "preserve, reservoir",
    "vocō": "vocation, invoke, provoke", "dēbeō": "debt, debit, due, duty",
    "moneō": "admonish, monitor, premonition", "salveō": "salvation, salvage",
    "videō": "video, vision, visible, evident", "terreō": "terrify, terror, deter",
    "valeō": "valid, value, valor, prevail, valedictorian", "errō": "err, error, erratic",
    "cōnservō": "conserve, conservation",
    "fāma": "fame, famous, infamous", "fōrma": "form, formal, uniform, reform",
    "fortūna": "fortune, fortunate", "īra": "ire, irate", "nauta": "nautical",
    "patria": "patriot, patriotic", "pecūnia": "pecuniary, impecunious",
    "philosophia": "philosophy, philosopher", "poena": "pain, penalty, penal, subpoena",
    "poēta": "poet, poetry", "porta": "portal, porch", "puella": "", "rosa": "rose, rosy",
    "sententia": "sentence, sentiment", "vīta": "vital, vitamin, revitalize",
    "antīquus": "antique, antiquity", "magnus": "magnify, magnitude, magnificent",
    "meus": "", "multus": "multitude, multiply", "tuus": "", "et": "et cetera (etc.)",
    "et... et": "", "est": "", "sine": "sinecure", "sed": "", "Ō": "",
    "ager": "agriculture, agrarian", "agricola": "agriculture", "amīcus": "amicable, amity",
    "fēmina": "feminine, female", "fīlia": "filial, affiliate", "fīlius": "filial, affiliate", "numerus": "number, numeral, numerous",
    "populus": "popular, population, people", "puer": "puerile", "sapientia": "sapient, Homo sapiens",
    "vir": "virtue, triumvirate", "avārus": "avarice", "paucī": "paucity", "Rōmānus": "Roman, romance",
    "dē": "", "in": "", "hodiē": "", "semper": "Semper Fidelis", "habeō": "habit, inhabit, exhibit",
    "satiō": "satiate, insatiable",
    "flūmen": "flume", "genus": "genus, gender, generation, general", "hostis": "hostile, hostility",
    "hostēs": "hostile, hostility", "lūdus": "ludicrous, interlude, prelude", "probitās": "probity",
    "scientia": "science, scientific", "clārus": "clarity, clarify, declare",
    "mortālis": "mortal, mortality", "cūr": "", "deinde": "", "fluō": "fluid, fluent, flux, influence",
    "legō": "legend, lecture, legible, elect, select", "misceō": "mix, mixture, miscellaneous",
    "moveō": "move, motion, motive, mobile", "videor": "video, vision",
    "argūmentum": "argument", "auctor": "author, authority", "beneficium": "benefit, beneficial",
    "familia": "family, familiar", "Graecia": "Greece, Grecian", "iūdex": "judge, judicial",
    "iūdicium": "judgment, prejudice", "scelus": "", "quis? quid?": "quid pro quo",
    "quī? quae? quod?": "", "certus": "certain, certify, ascertain",
    "gravis": "grave, gravity, aggravate, grief", "immortālis": "immortal, immortality",
    "at": "", "nisi": "", "contrā": "contrary, contrast, contradict", "iam": "",
    "dēlectō": "delectable, delight", "līberō": "liberate, liberation, liberty",
    "parō": "prepare, preparation, apparatus, repair",
    "coniūrātī": "conjure", "cornū": "cornucopia, unicorn, cornet", "frūctus": "fruit, fructose",
    "genū": "genuflect", "manus": "manual, manuscript, manufacture, manicure",
    "metus": "meticulous", "mōns": "mount, mountain, amount, surmount", "senātus": "senate, senator",
    "sēnsus": "sense, sensation, sensitive", "servitūs": "servitude",
    "spīritus": "spirit, inspire, respiration", "versus": "verse, version",
    "commūnis": "common, community, communicate", "dexter": "dexterity, ambidextrous",
    "sinister": "sinister", "careō": "caret", "dēfendō": "defend, defense, defendant",
    "discēdō": "", "ōdī": "odious, odium", "prohibeō": "prohibit, prohibition",
    "prōnūntiō": "pronounce, pronunciation, announce",
    "casa": "casino (Italian for 'little house')", "causa": "cause, because, accuse, excuse", "causā": "cause, because",
    "fenestra": "defenestrate", "fīnis": "final, finish, finite, infinite, define",
    "fīnēs": "confines", "gēns": "gentle, gentile, gentry", "mundus": "mundane",
    "nāvis": "naval, navy, navigate", "salūs": "salute, salutation", "Trōia": "Trojan",
    "vīcīnus": "vicinity", "vīcīna": "vicinity", "vulgus": "vulgar, Vulgate",
    "asper": "asperity, exasperate", "atque": "", "iterum": "reiterate",
    "contineō": "contain, content, continent, continue", "iubeō": "jussive",
    "labōrō": "labor, laboratory, laborious, collaborate", "rapiō": "rapid, rapture, rapacious",
    "relinquō": "relinquish, relic", "sciō": "science, conscience, omniscient",
    "tangō": "tangent, tangible, contact, intact",
    "diēs": "diary, dial, diurnal", "ferrum": "ferrous, farrier", "fidēs": "fidelity, confide, confidence",
    "ignis": "ignite, ignition, igneous", "modus": "mode, model, moderate, modify",
    "rēs": "real, reality", "rēs pūblica": "republic, republican", "spēs": "despair, desperate",
    "aequus": "equal, equator, equity", "fēlīx": "felicity", "incertus": "incertitude",
    "Latīnus": "Latin", "medius": "medium, median, intermediate, Mediterranean",
    "quondam": "quondam", "ultrā": "ultraviolet, ultrasound", "prōtinus": "",
    "cernō": "discern, concern, discreet", "ēripiō": "", "inquit": "", "tollō": "extol",
    # chapters 4 to 8
    "bāsium": "", "bellum": "bellicose, belligerent, rebel", "cōnsilium": "counsel, counselor",
    "cūra": "cure, curator, curious, accurate, secure", "dōnum": "donate, donation, donor", "exitium": "",
    "magister": "master, magistrate, mister, mistress", "mora": "moratorium", "oculus": "ocular, binoculars, inoculate",
    "officium": "office, officer, official", "ōtium": "otiose", "perīculum": "peril, perilous",
    "remedium": "remedy, remedial", "stultus": "stultify", "bellus": "belle, embellish",
    "bonus": "bonus, bounty, bona fide", "hūmānus": "human, humane, humanity, humanities",
    "malus": "malice, malicious, malady, malpractice", "parvus": "", "vērus": "very, verify, verity, verdict",
    "iuvō": "adjutant", "sum": "essence, essential, future",
    "adulēscentia": "adolescence, adolescent", "animus": "animosity, magnanimous, unanimous, equanimity",
    "animī": "", "caelum": "celestial, ceiling", "culpa": "culpable, culprit", "glōria": "glory, glorious, glorify",
    "verbum": "verb, verbal, verbose, proverb", "tē": "", "līber": "liberal, liberty", "noster": "",
    "pulcher": "pulchritude", "sānus": "sane, sanity, insane, sanitary", "igitur": "", "-ne": "", "propter": "",
    "crās": "procrastinate", "heri": "", "quandō": "", "sī quandō": "", "satis": "satisfy, satisfaction, sate",
    "tum": "", "cēnō": "", "culpō": "culpable, exculpate", "(re)maneō": "remain, remainder, mansion, permanent",
    "superō": "insuperable", "deus": "deity, deify", "discipulus": "disciple, discipline",
    "īnsidiae": "insidious", "liber": "library, librarian", "tyrannus": "tyrant, tyranny, tyrannical",
    "vitium": "vice, vicious, vitiate", "Graecus": "Greek, Grecian", "perpetuus": "perpetual, perpetuate, perpetuity",
    "plēnus": "plenty, plenary, plenitude, replenish", "salvus": "salvage, salvation, safe, save",
    "secundus": "second, secondary", "vester": "", "-que": "", "ubi": "ubiquitous", "ibi": "ibid. (ibidem)",
    "nunc": "", "quārē": "", "possum": "possible, potent, potential", "tolerō": "tolerate, tolerable, tolerance",
    "amor": "amorous, enamored", "carmen": "charm", "cīvitās": "city", "corpus": "corps, corpse, corporal, corporation",
    "homō": "homicide, homage, Homo sapiens", "labor": "labor, laborious, laboratory", "littera": "letter, literal, literate",
    "litterae": "literature, literary", "mōs": "moral, morale, morality", "mōrēs": "mores, morals",
    "nōmen": "noun, nominate, nominal, nominative", "pāx": "peace, pacify, pacific", "rēgīna": "Regina",
    "rēx": "regal, regalia", "tempus": "temporal, temporary, contemporary, tempo", "terra": "terrain, terrestrial, territory, terrace",
    "uxor": "uxorious", "virgō": "virgin, Virginia", "virtūs": "virtue, virtuous, virtuoso",
    "novus": "novel, novelty, novice, innovate, renovate", "post": "postpone, postscript (P.S.), posterity",
    "sub": "subway, submarine, subtract", "audeō": "audacious, audacity", "necō": "internecine",
    "Cicerō": "Ciceronian", "cōpia": "copious, copy", "cōpiae": "", "frāter": "fraternal, fraternity, fratricide",
    "laus": "laud, laudable, laudatory", "lībertās": "liberty", "ratiō": "ratio, ration, rational, reason",
    "scrīptor": "scriptorium", "soror": "sorority", "victōria": "victory, victorious", "dum": "", "ad": "",
    "ex": "", "numquam": "", "tamen": "", "agō": "agent, agenda, act, action, agile", "grātiās agere": "",
    "dēmōnstrō": "demonstrate, demonstration", "discō": "", "doceō": "docile, doctor, doctrine, document",
    "dūcō": "duct, conduct, induce, produce, reduce, educate", "gerō": "gesture, belligerent, digest, suggest",
    "scrībō": "scribe, script, scripture, describe, inscribe, manuscript", "trahō": "tractor, attract, contract, distract, retract",
    "vincō": "invincible, victor, convince",
    # chapters 23 to 27
    "arx": "", "dux": "duke, ducal", "equus": "equine, equestrian", "hasta": "", "īnsula": "insulate, insulation, peninsula",
    "lītus": "littoral", "mīles": "military, militia, militant", "ōrātor": "orator, oratory", "sacerdōs": "sacerdotal",
    "aliquis": "", "quisquis": "", "magnanimus": "magnanimous, magnanimity", "umquam": "", "ēducō": "educate, education",
    "gaudeō": "gaudy, joy", "ostendō": "ostentatious, ostensible", "petō": "petition, appetite, compete, competent",
    "premō": "press, pressure, impress, express", "opprimō": "oppress, oppression, oppressive",
    "vertō": "verse, version, convert, divert, invert", "āvertō": "avert, averse, aversion", "revertō": "revert, reverse",
    "Carthāgō": "Carthaginian", "fābula": "fable, fabulous", "imperātor": "emperor", "imperium": "imperial, empire, imperious",
    "perfugium": "", "servus": "servant, servile, servitude", "serva": "servant", "sōlācium": "solace",
    "vulnus": "vulnerable, invulnerable", "re-/ red-": "", "ut": "", "posteā": "", "accipiō": "accept, acceptable",
    "excipiō": "except, exception", "recipiō": "receive, recipient, reception, recipe", "pellō": "repel, compel, propel, pulse",
    "expellō": "expel, expulsion", "nārrō": "narrate, narrative, narrator", "quaerō": "query, question, inquire, quest, request",
    "rīdeō": "ridiculous, ridicule, deride",
    "lingua": "language, linguistics, bilingual", "ferōx": "ferocious, ferocity", "fidēlis": "fidelity, infidel",
    "geminus": "Gemini", "sapiēns": "Homo sapiens, sapient", "ultimus": "ultimate, ultimatum", "dehinc": "", "hīc": "", "ait": "",
    "crēdō": "credit, credible, creed, incredible", "iaceō": "adjacent", "negō": "negative, negate, deny", "nesciō": "",
    "nūntiō": "announce, pronounce, denounce", "patefaciō": "", "putō": "compute, reputation, dispute",
    "spērō": "despair, desperate", "suscipiō": "susceptible",
    "cēna": "", "forum": "forum, forensic", "lēx": "legal, legislator, legitimate", "līmen": "subliminal, preliminary",
    "lūx": "lucid, elucidate", "prīmā lūce": "", "mēnsa": "mesa", "mēnsa secunda": "", "nox": "nocturnal, equinox", "quoddam": "",
    "somnus": "insomnia, somnolent", "quīdam": "", "pudīcus": "", "superbus": "superb", "trīstis": "", "turpis": "turpitude",
    "urbānus": "urban, urbane, suburban", "prae": "", "praeclārus": "", "quam": "", "tantum": "", "invītō": "invite, invitation",
    "praepōnō": "preposition",
    "dēlectātiō": "delectation", "nepōs": "nepotism", "sōl": "solar, solstice, parasol", "dīligēns": "diligent, diligence",
    "dissimilis": "dissimilar", "gracilis": "", "humilis": "humble, humility, humiliate", "maior": "major, majority, mayor",
    "maiōrēs": "", "prīmus": "prime, primary, primitive, premier", "quot": "quota, quotient",
    "similis": "similar, similarity, simile", "superus": "", "superī": "", "ūtilis": "utility, utilize",
    "pōnō": "position, postpone, compose, component, deposit, opponent", "probō": "probe, probation, approve, prove",
    # chapter 28
    "arma": "arms, army, armament, alarm", "cursus": "course, cursor, cursive, excursion", "lūna": "lunar, lunatic",
    "occāsiō": "occasion, occasional", "parēns": "parent, parental", "stēlla": "stellar, constellation", "vesper": "vespers",
    "mortuus": "mortuary", "prīnceps": "prince, principal, principality", "nē": "",
    "cēdō": "cede, concede, precede, recede, succeed, access", "dēdicō": "dedicate, dedication", "egeō": "indigent, indigence",
    "expleō": "expletive", "praestō": "", "taceō": "tacit, taciturn, reticent", "ūniversus": "universal, universe, university",
    # chapter 29
    "fātum": "fate, fatal, fateful", "ingenium": "ingenious, ingenuity, engine, engineer", "moenia": "munitions, ammunition",
    "nāta": "prenatal, postnatal", "ōsculum": "osculate", "sīdus": "sidereal", "dignus": "dignity, dignify, indignant, disdain",
    "dūrus": "durable, duration, endure, obdurate", "tantus": "tantamount", "dēnique": "", "ita": "", "quidem": "", "nē... quidem": "",
    "sīc": "sic", "tam": "", "tamquam": "", "tam... quam": "", "vērō": "", "condō": "abscond, recondite",
    "contendō": "contend, contention, contentious", "molliō": "mollify, emollient", "pugnō": "pugnacious, impugn, repugnant",
    "respondeō": "respond, response, responsible, correspond", "surgō": "surge, resurgent, insurrection, source, resource",
    # chapter 30
    "honor": "honor, honorable, honorary, honorific", "cēterī": "et cetera, etc.", "quantus": "quantity, quantitative, quantum",
    "tantus... quantus": "", "rīdiculus": "ridiculous, ridicule", "vīvus": "vivid, vivacious, vivify", "fūrtīvus": "furtive", "fūr": "",
    "fūrtim": "", "mox": "", "prīmō": "", "repente": "", "unde": "", "utrum...an": "", "bibō": "imbibe, bib, bibulous",
    "(cog)nōscō": "cognition, cognizant, recognize, incognito", "comprehendō": "comprehend, comprehension, comprehensive",
    "cōnsūmō": "consume, consumer, consumption", "dubitō": "dubious, indubitable", "expōnō": "expose, exposition, exponent, expound",
    "minuō": "diminish, diminution, minute, minuet", "rogō": "interrogate, interrogation, abrogate, arrogant, prerogative",
    # chapter 31
    "as": "ace", "auxilium": "auxiliary", "digitus": "digit, digital, digitalis", "elephantus": "elephant, elephantine",
    "exsilium": "exile", "invidia": "invidious", "rūmor": "rumor", "vīnum": "wine, vine, vinegar, viniculture",
    "mediocris": "mediocre, mediocrity", "apud": "", "semel": "", "usque": "", "doleō": "doleful, dolor, condole, condolences, indolent",
    "dormiō": "dormant, dormitory, dormer", "ferō": "fertile, circumference, infer, prefer, suffer, transfer", "adferō": "afferent",
    "cōnferō": "confer, conference, collation", "sē cōnferre": "", "offerō": "offer, offertory, oblation", "referō": "refer, reference, referral, relate, relation",
    "invideō": "envy, invidious", "occidō": "occident, occidental, occasion",
    # chapter 32
    "custōdia": "custody, custodian", "custōdiae": "", "exercitus": "exercise", "paupertās": "poverty",
    "dīves": "Dives (the rich man in the parable of Lazarus)",   # Wheelock's derivative: not the plural of "dive"
    "pār": "par, pair, peer, parity, disparity, compare", "pauper": "pauper, poor, poverty, impoverish", "dummodo": "",
    "mālō": "", "nōlō": "nolo contendere", "pateō": "patent, patently", "praebeō": "", "prōmittō": "promise, promissory, compromise",
    "volō": "volition, voluntary, volunteer, benevolent, malevolent",
    # chapter 33
    "initium": "initial, initiate, initiative", "ops": "", "opēs": "opulent, opulence", "philosophus": "philosopher",
    "philosopha": "", "plēbs": "plebeian, plebiscite", "sāl": "salary, saline, salad, sauce, sausage",
    "speculum": "speculum, speculate, speculation", "quis": "", "candidus": "candid, candidate, candor, incandescent",
    "merus": "mere, merely", "suāvis": "suave, suavity", "-ve": "", "heu": "", "subitō": "sudden",
    "recūsō": "recuse, recusant", "trādō": "tradition, traditional, traitor, treason",
    # chapter 34
    "anima": "animal, animate, inanimate, animation", "remissiō": "remission", "vōx": "vocal, vocalize, vociferous, vowel",
    "adversus": "adverse, adversary, adversity", "tālis": "", "vae": "", "arbitror": "arbiter, arbitrary, arbitrate, arbitration",
    "cōnor": "conation, conative", "crēscō": "crescent, crescendo, increase, decrease, accrue", "ēgredior": "egress, aggression, digress, progress",
    "fateor": "confess, confession, profess, professor", "hortor": "exhort, exhortation, hortatory",
    "loquor": "loquacious, eloquent, colloquial, soliloquy, ventriloquist", "mōlior": "demolish, demolition",
    "morior": "mortal, immortal, mortify, moribund", "nāscor": "nascent, native, nation, nature, innate, renaissance",
    "patior": "patient, passion, passive, compatible", "proficīscor": "", "rūsticor": "rustic, rusticate",
    "sedeō": "sediment, sedentary, session, preside, reside, subside", "sequor": "sequel, sequence, consequence, consecutive, persecute, prosecute, pursue",
    "spectō": "spectator, spectacle, inspect, prospect, respect", "ūtor": "use, usage, utensil, utility, utilize, abuse",
    "fruor": "fruition", "fungor": "function, functional, defunct, perfunctory", "potior": "", "vēscor": "",
    # chapter 35
    "aestās": "estival", "iānua": "janitor", "pectus": "pectoral, expectorate", "praemium": "premium", "īrātus": "irate",
    "antepōnō": "", "foveō": "foment", "ignōscō": "", "imperō": "imperative, imperial, emperor, empire",
    "mīror": "admire, admiration, marvel, miracle, mirror", "noceō": "innocent, innocuous, noxious, nuisance",
    "nūbō": "nuptial, connubial", "parcō": "parsimony", "pāreō": "appear, apparent", "persuādeō": "persuade, persuasion, persuasive",
    "placeō": "placid, placate, complacent, please, pleasant", "sapiō": "sapient, savor, insipid", "serviō": "serve, service, servant, servile",
    "studeō": "student, study, studious, studio", "subrīdeō": "",
    # chapter 36
    "cupīdō": "cupidity, Cupid", "lēctor": "lector, lecture", "vinculum": "", "cōtīdiē": "quotidian", "fortasse": "",
    "accēdō": "accede, access, accessible, accessory", "carpō": "excerpt, carpet", "cōgō": "cogent", "contemnō": "contempt, contemptible, contemptuous",
    "contundō": "contusion", "cūrō": "cure, curator, curate, accurate, procure", "dēcernō": "decree", "ērudiō": "erudite, erudition", "exigō": "exact, exigent, exigency",
    "fīō": "fiat", "oblectō": "", "ōrō": "oration, orator, oratory, adore, inexorable", "recreō": "recreate, recreation",
    "requīrō": "require, requirement, requisite, request", "serēnō": "serene, serenity, serenade",
    # chapter 37
    "Athēnae": "Athenian", "domus": "domestic, domicile", "domī": "", "domum": "", "domō": "", "humus": "humus, exhume, humble, humiliate", "humī": "",
    "iter": "itinerary", "rūs": "rural, rustic", "Syrācūsae": "", "absēns": "absence, absentee", "grātus": "grateful, gratitude, gratify, ingrate",
    "idōneus": "", "immōtus": "immotile", "forīs": "foreign, forest, forfeit", "eō": "exit, transit, transition, ambition, circuit",
    "abeō": "", "adeō": "adit", "exeō": "exit", "ineō": "initial, initiate, initiative", "obeō": "obit, obituary", "pereō": "perish, perishable",
    "redeō": "", "interficiō": "", "licet": "license, illicit, leisure", "licet tibi abīre": "", "peregrīnor": "peregrinate, pilgrim, pilgrimage",
    "requiēscō": "requiem, requiescat", "soleō": "insolent, obsolete",
    # chapter 38
    "arbor": "arbor, arboreal, arboretum", "dignitās": "dignity, indignity, dignify", "dolor": "dolorous, doleful, condolence, indolent",
    "odium": "odium, odious, annoy", "opus": "opus, opera, operate, cooperate", "ōrātiō": "oration, oratory", "pēs": "pedal, biped, pedestrian, pedestal",
    "sator": "", "fīrmus": "firm, affirm, confirm, firmament", "īnfīrmus": "infirm, infirmary, infirmity", "mīrābilis": "admirable, marvel, marvelous, miracle",
    "prīstinus": "pristine", "sublīmis": "sublime, sublimate, sublimity", "etsī": "", "ergā": "", "libenter": "",
    "impediō": "impede, impediment, impedimenta", "metuō": "", "queror": "querulous, quarrel", "recognōscō": "recognize, recognition, reconnoiter, reconnaissance",
    "suspendō": "suspend, suspense, suspension, suspender", "vēndō": "vend, vendor, venal",
    # chapter 39
    "aedificium": "edifice, edify, edification", "iniūria": "injury, injurious", "mulier": "muliebrity", "trānsitus": "transit, transition, transitive",
    "ventus": "vent, ventilate, ventilation", "cupidus": "cupidity", "līberālis": "liberal, liberality, liberal arts", "necesse": "necessary, necessity, necessitate",
    "necesse est": "", "vetus": "veteran, inveterate", "quasi": "quasi", "ambulō": "amble, ambulance, ambulatory, perambulator, preamble",
    "experior": "experiment, expert, experience", "lībō": "libation", "oportet": "", "oppugnō": "oppugn", "ōrnō": "ornament, ornate, adorn",
    "pernoctō": "", "trānseō": "transition, transitive, transient",
    # chapter 40
    "aes": "", "dominus": "dominate, dominion, domain, domineer", "domina": "dame, madam, madonna", "lacrima": "lachrymose, lacrimal",
    "mēta": "", "monumentum": "monument, monumental", "nāsus": "nasal, nasalize", "saxum": "saxifrage", "vultus": "",
    "iūstus": "just, justice, justify, injustice", "tot": "", "tot... quot": "", "totidem": "", "totiēns": "",
    "praeter": "preternatural, preterit", "nōnne": "", "num": "", "omnīnō": "", "postrēmum": "", "quīn": "",
    "explicō": "explicate, inexplicable, explicit", "fatīgō": "fatigue, indefatigable", "for": "affable, ineffable, infant, preface, fable",
    "opīnor": "opine, opinion", "reperiō": "repertory, repertoire", "vereor": "revere, reverence, reverend",
    # chapter 9
    "locus": "local, locate, location, dislocate, allocate", "loca": "local, locale", "locī": "",
    "morbus": "morbid, morbidity", "studium": "study, studio, studious", "hic": "ad hoc", "ille": "", "iste": "",
    "alius": "alias, alibi, alien", "aliī... aliī": "", "alter": "alter, alternate, alternative, altercation",
    "neuter": "neuter, neutral, neutrality", "nūllus": "null, nullify, annul", "sōlus": "sole, solo, solitary, solitude, desolate",
    "nōn sōlum… sed etiam": "", "tōtus": "total, totality", "ūllus": "", "ūnus": "unit, unite, unity, union, unanimous, unique",
    "uter": "", "enim": "", "nimis": "",
    # chapter 10
    "amīcitia": "", "cupiditās": "cupidity", "hōra": "hour, horoscope", "nātūra": "nature, natural, supernatural",
    "senectūs": "senescent", "timor": "timorous", "vēritās": "verity, verify, veritable",
    "via": "via, viaduct, deviate, trivial, obvious", "voluptās": "", "beātus": "beatitude, beatify",
    "quoniam": "", "cum": "combine, connect, collect, cooperate (com-, con-, col-, co-)", "audiō": "audio, audience, audible, audition, auditorium",
    "capiō": "capture, captive, capable, capacity, captivate", "dīcō": "diction, dictionary, dictate, predict, contradict, verdict",
    "faciō": "fact, factor, factory, manufacture", "fugiō": "fugitive, refuge, refugee, centrifugal",
    "veniō": "convene, convention, event, adventure, prevent, avenue", "inveniō": "invent, invention, inventory",
    "vīvō": "vivid, revive, survive, vivacious",
    # chapter 11
    "caput": "capital, captain, chapter", "cōnsul": "consul, consular, consulate", "nēmō": "",
    "ego": "ego, egotism, egoist", "tū": "", "is": "", "īdem": "identity, identical, identify",
    "cārus": "caress, charity, cherish", "quod": "", "neque": "", "neque... neque": "", "autem": "",
    "bene": "benefit, benevolent, benediction", "etiam": "", "intellegō": "intellect, intelligent, intelligence",
    "mittō": "missile, mission, admit, commit, permit, transmit", "sentiō": "sense, sentiment, consent, resent",
    # chapter 12
    "adulēscēns": "adolescent, adolescence", "annus": "annual, anniversary, perennial, millennium", "Asia": "",
    "Caesar": "kaiser, czar", "māter": "maternal, maternity, matron", "medicus": "medic, medical, medicine",
    "pater": "paternal, patron, patrician", "patientia": "patience, patient", "prīncipium": "principle",
    "acerbus": "acerbity, exacerbate", "prō": "pro- (in words like provide, protect)", "diū": "", "nūper": "", "āmittō": "",
    "cadō": "cadence, accident, casual, occasion", "creō": "create, creature, recreation, procreate",
    # chapter 13
    "dīvitiae": "", "factum": "fact, feat", "signum": "sign, signal, signature, design", "ipse": "", "quisque": "",
    "suī": "per se", "doctus": "doctor, doctrine", "fortūnātus": "fortunate", "suus": "", "nam": "",
    "ante": "antecedent, anterior, A.M. (ante merīdiem)", "per": "per capita, per se", "per-": "perfect, permanent, perennial",
    "ōlim": "", "alō": "alimony, alimentary, coalesce", "dīligō": "diligent, diligence, predilection",
    "iungō": "join, joint, junction, conjunction", "stō": "stable, state, station, statue, constant, obstacle",
    # chapter 14
    "animal": "animal, animate, animation", "aqua": "aquatic, aquarium, aqueduct", "ars": "art, artist, artisan, artifact",
    "auris": "aural, auricle", "cīvis": "civic, civil, civilian", "iūs": "jury, just, justice, injury",
    "mare": "marine, maritime, submarine", "mors": "mortal, mortality, immortal", "nūbēs": "",
    "ōs": "oral, orifice", "pars": "part, partial, particle, partition", "Rōma": "Roman, romance",
    "turba": "turbulent, disturb, perturb", "urbs": "urban, suburb, suburban", "vīs": "vim", "vīrēs": "",
    "ā / ab": "abduct, absent", "trāns": "transport, transfer, transit", "appellō": "appeal, appellation",
    "currō": "current, course, courier, excursion", "mūtō": "mutate, mutation, immutable, commute",
    "teneō": "tenant, tenacious, tenure", "vītō": "inevitable",
    # chapter 15
    "Italia": "Italy, Italian, italics", "memoria": "memory, memorial, memorize, commemorate", "tempestās": "tempest, tempestuous",
    "centum": "cent, century, centennial, centipede", "mīlle": "mile, millennium, million, millipede", "mīlia": "mile",
    "miser": "miser, misery, miserable", "inter": "interstate, intermission, interval", "itaque": "",
    "committō": "commit, committee, commission", "exspectō": "expect, expectation", "iaciō": "jet, project, reject",
    "timeō": "timid, timidity", "ēiciō": "eject, ejection", "duo": "dual, duet, duo", "trēs": "trio, triple, trinity",
    "quattuor": "quadruple, quadrilateral", "quīnque": "quinquennial", "sex": "semester", "septem": "September, septet",
    "octō": "October, octave, octet", "novem": "November", "decem": "December, decimal", "vīgintī": "",
    "tertius": "tertiary", "quārtus": "quart, quarter", "quīntus": "quintet, quintuplets", "sextus": "sextant, sextet",
    "septimus": "", "octāvus": "octave", "nōnus": "noon", "decimus": "decimal, decimate", "vīcēsimus": "",
    "centēsimus": "centesimal", "mīllēsimus": "millesimal",
    # chapter 16
    "aetās": "age", "audītor": "auditor, auditorium, audition", "clēmentia": "clemency, inclement", "mēns": "mental, mentality, mention",
    "satura": "satire, satirical", "ācer": "acrid, acrimony", "brevis": "brief, brevity, abbreviate", "celer": "celerity, accelerate",
    "difficilis": "difficult, difficulty", "dulcis": "dulcet", "facilis": "facile, facility, facilitate", "fortis": "fort, fortitude, fortify, fortress",
    "ingēns": "", "iūcundus": "jocund", "longus": "long, longitude, elongate, prolong", "omnis": "omnibus, omnipotent, omniscient",
    "potēns": "potent, potential, potentate", "senex": "senile, senior, senate", "regō": "regent, regime, region, correct, direct",
    # chapter 17
    "libellus": "libel", "quī": "", "caecus": "", "levis": "levity, alleviate, lever", "aut": "", "aut... aut": "", "cito": "",
    "quoque": "", "admittō": "admit, admission", "coepī": "", "cupiō": "cupidity, Cupid, covet", "dēsīderō": "desire",
    "dēleō": "delete, deletion", "incipiō": "incipient, inception", "nāvigō": "navigate, navigation", "neglegō": "neglect, negligent, negligence",
    "recitō": "recite, recital, recitation",
}

# The case each preposition takes (Wheelock lists it in the vocabulary), and causā with its genitive.
TAKES = {
    "sine": "abl", "dē": "abl", "in": "abl", "propter": "acc", "post": "acc", "ad": "acc", "ex": "abl",
    "contrā": "acc", "ultrā": "acc", "prae": "abl", "causā": "gen", "cum": "abl", "prō": "abl",
}
# sub takes both, with a different meaning for each; the two source cards split it.
SUB = {"sub (+abl., with verbs of rest)": "abl", "sub (+acc., with verbs of motion)": "acc"}

# English asked for when no single meaning of the word is its own (two words share every meaning).
ASK = {
    ("5", "superō"): "be above, surpass, overcome",   # the class's quiz: superāre, "to overcome"
    # the class's sheets: "country" -> patria, "fame" -> fāma (glōria is then asked "glory"), quārē "therefore, wherefore, why"
    ("2", "patria"): "fatherland, (one's) country",
    ("2", "fāma"): "rumor, report; fame",
    ("5", "glōria"): "glory",
    ("6", "quārē"): "therefore, wherefore, why",
    ("18", "hostis"): "an enemy (one person)",
    ("18", "hostēs"): "the enemy (as a group)",
    ("21", "vīcīnus"): "neighbor (a man)",
    ("21", "vīcīna"): "neighbor (a woman)",
    ("1", "nihil"): "nothing",
    ("4", "nihil"): "nothing",
    ("2", "tuus"): "your (of one person)",
    ("6", "vester"): "your (of more than one person)",
    ("3", "sapientia"): "wisdom",
    ("2", "et"): "and",
    ("19", "at"): "but, mind you",
    ("3", "vir"): "man, hero",
    ("3", "puer"): "boy",
    ("3", "paucī"): "few, a few",
    ("19", "quī? quae? quod?"): "what? which? what kind of?",
    ("19", "auctor"): "author, originator",
    ("22", "modus"): "measure, manner, method",
    ("8", "dūcō"): "lead, consider",
    ("7", "virtūs"): "courage, virtue",
    ("26", "quam"): "than; as… as possible",
    ("9", "hic"): "this; the latter",
    ("9", "ille"): "that; the former; the famous",
    ("9", "iste"): "that of yours; that despicable",
    ("9", "alius"): "other, another",
    ("9", "alter"): "the other (of two), second",
    ("9", "sōlus"): "alone, only; the only",
    ("9", "enim"): "for, in fact, truly",
    ("10", "beātus"): "happy, blessed",
    ("11", "is"): "he, she, it; this, that",
    ("13", "suī"): "himself, herself, themselves (reflexive)",
    ("13", "ipse"): "himself, herself (intensive); the very",
    ("13", "per-"): "(as a prefix) through, thoroughly, very",
    ("24", "re-"): "(as a prefix) again, back",
    ("25", "nūntiō"): "announce, report",   # its own sense "relate" alone reads as "connect"; typing prōnūntiō or nārrō is a near miss
    ("26", "prīmā lūce"): "at dawn",   # Wheelock's gloss in the lūx entry
    ("28", "stēlla"): "star, planet",   # sīdus (chapter 29) shares "star": the two are never each other's wrong choice
    ("28", "prīnceps"): "chief, foremost; leader",   # without the source's "(adj.)" label
    ("28", "ūniversus"): "all together, entire",
    ("28", "praestō"): "excel, exhibit",   # the meaning prints "(+ dat.)" before excel
    ("29", "dignus"): "worthy (of)",
    ("29", "ita"): "so, thus (with adj., verbs, adv.)",
    ("29", "sīc"): "so, thus (mostly with verbs)",
    ("29", "tam"): "so, to such a degree (with adj., adv.)",
    ("30", "(cog)nōscō"): "learn, recognize; (perf.) know",
    ("31", "cum"): "(+ subj.) when, since, although",
    ("31", "invideō"): "envy, be jealous of (+ dat.)",
    ("31", "ās"): "an as (a small Roman copper coin)",   # keyed by the corrected headword
    ("31", "cōnferō"): "bring together, compare; (with sē) go",
    ("34", "ēgredior"): "go out",   # exeō (chapter 37) also goes out: it is asked "exit"
    ("34", "morior"): "die",   # obeō and pereō (chapter 37) also die: they are asked by their other senses
    ("39", "līberālis"): "worthy of a free person; generous",   # the card's first sense, "of, relating to a free person", reads as a gloss
    ("39", "lībō"): "pour a libation (of, on); sip",
    ("40", "num"): "sign of a question expecting no; whether",
    ("38", "recognōscō"): "recognize, recollect",   # never cognōscō's wrong choice (same); recollect tells them apart
    ("37", "eō"): "go",   # cēdō and (sē) cōnferō also go, but eō is the verb for go; they are never its wrong choice
    ("31", "occidō"): "fall down, set (of the sun)",
    ("32", "dummodo"): "provided that, so long as",
    ("33", "quis"): "anyone, anything (after sī, nisi)",
    ("33", "-ve"): "or (an enclitic)",   # aut is "or" too: the enclitic is the one joined to a word
    ("32", "mālō"): "prefer, want (something) more",
    ("32", "nōlō"): "be unwilling, not wish",
    ("13", "per"): "through",
    ("15", "tempestās"): "season; weather, storm",
    ("34", "loquor"): "say, speak, tell",          # the grade's ferō, ōrō, for say and speak too: "tell" alone would ask for dīcō or nārrō
    ("34", "patior"): "suffer, endure; permit",    # doleō and ferō suffer too, but "permit" alone hides the word's first sense
    ("34", "anima"): "breath; soul, spirit",
    ("34", "fruor"): "enjoy, have the benefit of",   # ūtor enjoys too: the two are never each other's wrong choice
    ("35", "nūbō"): "(of a bride) marry; cover, veil",   # both of Wheelock's senses, the one the chapter teaches (+ dat.) first
    ("35", "studeō"): "be eager for, study",              # "study" is the sense a test asks most; the cut Quaestor English drops it
    ("35", "ignōscō"): "grant pardon to, forgive, overlook",
    ("35", "sapiō"): "have good taste; be wise",
    ("35", "persuādeō"): "succeed in urging, persuade, convince",
    ("35", "imperō"): "give orders to, command",           # the "to" of the dative, as Wheelock prints it
    ("36", "fīō"): "happen; become; be made",              # "become" is the sense a test asks most
}
# Corrections to the source cards, from the independent Latin review of 2026-11-25 against Wheelock's
# 7th edition (the curriculum's own vocabulary notes flag vulgus and ōdī as well).
FIX = {
    # (ad)iuvō as Wheelock and the class's sheet print it, like (re)maneō: iuvō or adiuvō is right typed
    ("4", "iuvō"): {"lat": "(ad)iuvō, (ad)iuvāre, (ad)iūvī, (ad)iūtum", "hw": "(ad)iuvō", "alt": ["iuvō", "adiuvō"]},
    # indeclinables, marked as Wheelock and the class do (satis: indecl. noun, adj., and adv.; nihil: indecl. noun)
    ("5", "satis"): {"lat": "satis, indecl.", "as": "indeclinable noun, adjective, adverb"},
    ("1", "nihil"): {"lat": "nihil, indecl., n.", "as": "indeclinable noun"},
    ("4", "nihil"): {"lat": "nihil, indecl., n.", "as": "indeclinable noun"},
    ("21", "vulgus"): {"lat": "vulgus, vulgī, n. (sometimes m.)", "g": "n"},
    ("20", "ōdī"): {"lat": "ōdī, ōdisse, ōsūrum (defective verb)", "pp": ["ōdī", "ōdisse", "ōsūrum"], "trick": True},
    ("20", "frūctus"): {"mean": "fruit; profit, benefit, enjoyment"},
    ("2", "poena"): {"mean": "penalty, punishment; pay the penalty (poenās dare)"},
    ("1", "salveō"): {"mean": "be well, be in good health; hello, greetings (salvē / salvēte)"},
    ("1", "valeō"): {"mean": "be strong, have power; be well; good-bye, farewell (valē / valēte)"},
    ("1", "amō"): {"mean": "love, like; please (amābō tē)"},
    ("18", "hostis"): {"mean": "an enemy (of the state)"},
    ("2", "porta"): {"mean": "gate, entrance"},
    ("3", "in"): {"as": "preposition"},
    ("19", "contrā"): {"lat": "contrā (prep. + acc.)"},
    # chapters 4 to 8
    ("5", "-ne"): {"mean": "sign of a yes-or-no question", "drill": False},   # a question sign, not a word to translate
    # (re)maneō: shown as Wheelock prints it, like (cog)nōscō; the class's sheet gives "maneō OR remaneō" and its quiz takes either
    ("5", "(re)maneō"): {"pp": ["maneō", "manēre", "mānsī", "mānsum"], "alt": ["maneō", "remaneō"], "trick": True},
    ("7", "audeō"): {"trick": True},
    ("8", "discō"): {"trick": True},
    ("6", "possum"): {"trick": True, "wrong": {"1": ["possere", "possīre", "possāre"], "2": ["possuī", "potfuī", "possāvī"]}},
    ("4", "sum"): {"wrong": {"1": ["sumīre", "essere", "sumāre"], "2": ["esuī", "sumuī", "sumāvī"], "3": ["essūrum", "sumātūrum", "fuitūrum"]}},
    # the Latin review of 2026-12-02 (Wheelock 7th edition)
    ("5", "heri"): {"lat": "herī", "hw": "herī"},
    ("4", "cōnsilium"): {"mean": "plan, purpose, counsel, advice, judgment, wisdom"},
    ("6", "-que"): {"lat": "-que (enclitic)"},
    ("24", "re-/ red-"): {"lat": "re-, red- (prefix)", "hw": "re-", "alt": ["re-", "red-", "re", "red"], "der": "revert, receive, redeem"},   # drilled like per- (ch. 13): a test asks what it means
    # chapter 9
    ("9", "in"): {"takes": "acc"},   # in with the accusative (into, toward; against); chapter 3 had it with the ablative
    # Wheelock's sub-entries of alius and sōlus, drilled as their function words are (et... et is a conjunction)
    ("9", "aliī... aliī"): {"pos": "pronoun", "drill": True},
    ("9", "nōn sōlum… sed etiam"): {"pos": "conjunction", "as": "conjunction (correlative)", "drill": True},
    ("11", "is"): {"mean": "this, that; he, she, it",   # the source card lost its comma
                   "forms": ["ea", "id"], "wrong": {"f0": ["eam", "eae", "eā", "eius"], "f1": ["eum", "eō", "eī", "eōs"]}},
    ("12", "adulēscēns"): {"lat": "adulēscēns, adulēscentis, m. and f.", "g": "m and f"},   # young man or woman
    ("12", "creō"): {"mean": "create"},
    ("13", "ipse"): {"forms": ["ipsa", "ipsum"]},   # asked its feminine and neuter, as ille is
    # chapter 15: the numbers. Wheelock's table prints a Roman numeral beside each; centum and mīlle are also in the
    # chapter's word list (kept there; the table's second copies are not drilled); ordinals go like magnus
    ("17", "coepī"): {"as": "defective verb (present system from incipiō)"},
    ("23", "āvertō"): {"drill": True},   # Wheelock's vertō entry: "so āvertō, turn away; revertō, turn back"
    ("23", "revertō"): {"drill": True},
    ("23", "aliquis"): {"lat": "aliquis, aliquid (gen. alicuius; dat. alicui; nom. pl. aliquī, aliquae, aliqua)", "forms": ["aliquid"], "wrong": {"f0": ["aliquem", "aliquam", "aliquibus"]}},   # Wheelock's entry; asked its neuter, as quisque is
    ("23", "gaudeō"): {"trick": True},   # semi-deponent, like audeō
    ("17", "quī"): {"lat": "quī, quae, quod", "forms": ["quae", "quod"], "wrong": {"f0": ["quam", "quā", "quārum"], "f1": ["quid", "quō", "quem"]}},
    ("16", "senex"): {"lat": "senex, (gen.) senis", "forms": [], "gen": "senis", "mean": "old, aged; (as a noun) old man"},
    ("16", "regō"): {"mean": "rule, guide, direct"},
    ("15", "Italia"): {"lat": "Ītalia, Ītaliae, f.", "hw": "Ītalia", "gen": "Ītaliae"},   # Wheelock prints the long Ī
    ("15", "ūnus"): {"mean": "one (I)"},
    ("15", "duo"): {"mean": "two (II)", "wrong": {"f0": ["duās", "duārum", "duābus"], "f1": ["duōs", "duōrum", "duōbus"]}},
    ("15", "trēs"): {"mean": "three (III)", "wrong": {"f0": ["trium", "tribus"]}},
    ("15", "quattuor"): {"mean": "four (IV)"}, ("15", "quīnque"): {"mean": "five (V)"}, ("15", "sex"): {"mean": "six (VI)"},
    ("15", "septem"): {"mean": "seven (VII)"}, ("15", "octō"): {"mean": "eight (VIII)"}, ("15", "novem"): {"mean": "nine (IX)"},
    ("15", "decem"): {"mean": "ten (X)"}, ("15", "vīgintī"): {"mean": "twenty (XX)"},
    ("15", "centum"): {"mean": "a hundred (C)"}, ("15", "mīlle"): {"mean": "a thousand (M)"},
    ("15", "mīlia"): {"drill": True, "lat": "mīlia, mīlium, n. pl.", "plural": True},
    ("15", "secundus"): {"lat": "secundus, secunda, secundum (or alter)", "forms": ["secunda", "secundum"], "alt": ["secundus", "alter"]},
    ("15", "tertius"): {"lat": "tertius, tertia, tertium", "forms": ["tertia", "tertium"], "type": "number (ordinal), like magnus"},
    ("15", "quārtus"): {"lat": "quārtus, quārta, quārtum", "forms": ["quārta", "quārtum"], "type": "number (ordinal), like magnus"},
    ("15", "quīntus"): {"lat": "quīntus, quīnta, quīntum", "forms": ["quīnta", "quīntum"], "type": "number (ordinal), like magnus"},
    ("15", "sextus"): {"lat": "sextus, sexta, sextum", "forms": ["sexta", "sextum"], "type": "number (ordinal), like magnus"},
    ("15", "septimus"): {"lat": "septimus, septima, septimum", "forms": ["septima", "septimum"], "type": "number (ordinal), like magnus"},
    ("15", "octāvus"): {"lat": "octāvus, octāva, octāvum", "forms": ["octāva", "octāvum"], "type": "number (ordinal), like magnus"},
    ("15", "nōnus"): {"lat": "nōnus, nōna, nōnum", "forms": ["nōna", "nōnum"], "type": "number (ordinal), like magnus"},
    ("15", "decimus"): {"lat": "decimus, decima, decimum", "forms": ["decima", "decimum"], "type": "number (ordinal), like magnus"},
    ("15", "vīcēsimus"): {"lat": "vīcēsimus, vīcēsima, vīcēsimum", "forms": ["vīcēsima", "vīcēsimum"], "type": "number (ordinal), like magnus"},
    ("14", "ars"): {"mean": "art, skill"},
    ("14", "vīs"): {"wrong": {"gen": ["vīris", "virī", "vī"]}},   # the genitive is the nominative; virī (of vir) is the classic slip
    ("13", "quisque"): {"lat": "quisque, quidque (gen. cuiusque; dat. cuique)", "forms": ["quidque"], "wrong": {"f0": ["quemque", "quamque", "quibusque"]}},   # asked its neuter
    ("12", "medicus"): {"lat": "medicus, medicī (m.), and medica, medicae (f.)"},   # "; or medica" read as the headword "or medica"
    ("11", "sentiō"): {"mean": "feel, perceive, think, experience"},   # Wheelock's four; "sense" is a derivative
    ("11", "nēmō"): {"lat": "nēmō, nūllīus, nēminī, nēminem, nūllō or nūllā, m. or f.",   # "(or)" read as another headword
                     "wrong": {"gen": ["nēminis", "nēmōnis", "nūllī"]}},
    ("11", "īdem"): {"forms": ["eadem", "idem"], "wrong": {"f0": ["eandem", "eaedem", "eādem", "eiusdem"], "f1": ["eundem", "eōdem", "eīdem", "eōsdem"]}},
    ("10", "veniō"): {"mean": "come"},                    # Wheelock: to come (arrive at is perveniō, later)
    ("10", "inveniō"): {"mean": "come upon, find"},
    # the demonstratives are asked their feminine and neuter, as an adjective is; hic's are not ending patterns
    ("9", "hic"): {"forms": ["haec", "hoc"], "wrong": {"f0": ["hanc", "hae", "hāc", "huius"], "f1": ["hunc", "huic", "hī", "hōs"]}},
    ("9", "ille"): {"forms": ["illa", "illud"]},
    ("9", "iste"): {"forms": ["ista", "istud"]},
    ("25", "sapiēns"): {"lat": "sapiēns, (gen.) sapientis", "forms": [], "gen": "sapientis"},   # one ending: the Praetor asks its genitive, like potēns
    ("25", "putō"): {"mean": "reckon, suppose, judge, think, imagine"},   # Wheelock's gloss: the source card drops "judge"
    # quīdam is asked its feminine and its pronoun's neuter, like aliquis; the adjective's neuter quoddam is right too when typed.
    # Wheelock prints "or quoddam" without a semicolon: a form of quīdam, not a second headword, so the Consul asks only quīdam
    ("26", "quīdam"): {"lat": "quīdam, quaedam, quiddam (pron.) or quoddam (adj.) (gen. cuiusdam, dat. cuidam)", "forms": ["quaedam", "quiddam"],
                       "formAlt": {"1": ["quoddam"]}, "wrong": {"f0": ["quandam", "quādam", "quārundam"], "f1": ["quendam", "quōdam", "quōrundam"]}},
    # printed with their meanings in Wheelock's entry for prae, like āvertō and revertō in vertō's (chapter 23): drilled
    ("26", "praeclārus"): {"drill": True},
    ("26", "praepōnō"): {"drill": True},
    ("27", "similis"): {"forms": ["simile"]},   # the case note stays in the entry, not in the neuter the Praetor asks
    ("27", "maior"): {"wrong": {"f0": ["maium", "maiōre", "maiōrī"]}},   # its own look-alikes: the general rule would build "maiusa"
    # printed with their meanings in Wheelock's entries for maior and superus: drilled, like praeclārus
    ("27", "maiōrēs"): {"drill": True, "lat": "maiōrēs, maiōrum, m. (pl.)"},
    ("27", "superī"): {"drill": True, "lat": "superī, superōrum, m. (pl.)", "wrong": {"gen": ["superārum", "superōs", "superīs"]}},   # not superum: a poetic genitive plural too
    ("28", "arma"): {"lat": "arma, armōrum, n. (pl.)", "plural": True,   # Wheelock: "n. pl."
                     "wrong": {"gen": ["armārum", "armium", "armīs"]}},   # not armum: an old genitive plural too
    ("28", "vesper"): {"genAlt": ["vesperī"]},   # "vesperis (or vesperī)": either is right when typed
    # Wheelock: "excel (+ dat.)"; the other senses take an accusative. Not praestātum as a wrong 4th part: a rare supine too
    ("28", "praestō"): {"mean": "(+ dat.) excel; exhibit, show, offer, supply, furnish", "wrong": {"3": ["praestētum", "praestum", "praestūtum"]}},
    ("29", "moenia"): {"lat": "moenia, moenium, n. (pl.)", "mean": "walls of a city", "plural": True},   # Wheelock: "n. pl."
    ("29", "dignus"): {"forms": ["digna", "dignum"], "mean": "worthy, worthy of"},   # the case note stays in the entry
    # Wheelock prints how each "so" is used; the Consul's English says it too, so the typed answer is one word
    ("29", "ita"): {"lat": "ita (with adjectives, verbs and adverbs)"},
    ("29", "sīc"): {"lat": "sīc (most commonly with verbs)"},
    ("29", "tam"): {"lat": "tam (with adjectives and adverbs)"},
    ("29", "quidem"): {"lat": "quidem (postpositive)"},
    ("29", "tamquam"): {"drill": True},   # printed in Wheelock's entry for tam, like praeclārus in chapter 26
    ("30", "utrum...an"): {"pos": "conjunction", "as": "conjunction"},   # Wheelock: "utrum . . . an, conj., whether . . . or"
    ("30", "cēterī"): {"type": "1st/2nd declension, plural"},   # the card's "3rd declension" is a slip: cēterī, -ae, -a
    # the card gives only the first part; cognōscō's supine is cognitum (nōscō's is nōtum), so the parts are cognōscō's
    ("30", "(cog)nōscō"): {"pp": ["cognōscō", "cognōscere", "cognōvī", "cognitum"], "trick": True},
    # the conjunction cum has none of the preposition's derivatives; the Praetor never offers "preposition" as a
    # wrong kind, since a 9th grader knows cum + abl. (chapter 10) and the line prints only the headword
    ("31", "cum"): {"der": "", "also": ["preposition"]},
    ("31", "as"): {"lat": "ās, assis, m.", "hw": "ās", "mean": "an as (a small Roman copper coin)"},   # Wheelock: ās, a small copper coin, about a penny
    ("31", "elephantus"): {"lat": "elephantus, elephantī, m. and f.", "g": "m and f"},   # Wheelock: m. and f.
    ("31", "apud"): {"takes": "acc"},   # the card prints "(prep.+ acc.)", which the case reader does not catch
    ("31", "cōnferō"): {"mean": "bring together, compare; confer, bestow; (with sē) betake oneself, go", "as": "verb (irregular, like 3rd conj.)"},   # sē cōnferre
    ("31", "occidō"): {"mean": "fall down; die; set (of the sun)"},
    # Wheelock teaches ferō as an irregular verb (fers, fert, ferre, fer); its conjugation stays 3 for the look-alike parts
    ("31", "ferō"): {"as": "verb (irregular, like 3rd conj.)"}, ("31", "adferō"): {"as": "verb (irregular, like 3rd conj.)"}, ("31", "offerō"): {"as": "verb (irregular, like 3rd conj.)"}, ("31", "referō"): {"as": "verb (irregular, like 3rd conj.)"},
    ("32", "custōdia"): {"mean": "protection, custody"},   # its plural sense "guards" is drilled as custōdiae, like cōpia and cōpiae
    ("32", "dīves"): {"gen": "dīvitis", "genAlt": ["dītis"]},   # Wheelock: "gen. dīvitis or dītis": either is right when typed
    ("32", "dummodo"): {"mean": "(+ subj.) provided that, so long as"},   # Wheelock: "conj. + subj."
    # velle, nōlle, mālle follow no conjugation's pattern: the trick-verb ring drills them like sum and possum
    # their look-alike parts are their own: never volāre, volāvī (volō, fly), nōlī (the imperative), mālī (of mālum, apple), patī (of patior)
    ("32", "volō"): {"trick": True, "wrong": {"1": ["volēre", "volīre", "vellāre"], "2": ["volēvī", "volīvī", "velluī"]}},
    ("32", "nōlō"): {"trick": True, "wrong": {"1": ["nōlēre", "nōlīre", "nōlāre"], "2": ["nōlāvī", "nōlēvī", "nōlīvī"]}},
    ("32", "mālō"): {"trick": True, "wrong": {"1": ["mālēre", "mālīre", "mālāre"], "2": ["mālāvī", "mālēvī", "mālīvī"]}},
    ("32", "pateō"): {"wrong": {"2": ["patāvī", "patēvī", "patīvī"]}},
    ("33", "plēbs"): {"wrong": {"gen": ["plēbae", "plēbūs", "plēbōrum"]}},   # not plēbī or plēbeī: genitives of plēbēs (tribūnus plēbī)
    ("33", "-ve"): {"lat": "-ve (enclitic)", "pos": "conjunction", "as": "conjunction, enclitic"},   # asked among the conjunctions, like -que
    ("33", "quis"): {"mean": "(after sī, nisi, nē, num) anyone, anything; someone, something"},   # the card drops the macrons
    # the chapter teaches nūbō + dat. (of a bride) marry: that sense first, so the Quaestor asks "I marry (of a bride)", not "I cover, veil"
    ("35", "nūbō"): {"lat": "nūbō, nūbere, nūpsī, nūptum (+ dat.)", "mean": "(of a bride) marry, be married to; cover, veil"},
    # Wheelock 7th edition's own entries where the source cards differ (the independent review of chapter 35): the case
    # notes become Erase Away's "which case?" piece
    ("35", "antepōnō"): {"lat": "antepōnō, antepōnere, anteposuī, antepositum (+ acc. and dat.)"},
    ("35", "imperō"): {"mean": "give orders to, command"},
    ("35", "ignōscō"): {"mean": "grant pardon to, forgive, overlook"},
    ("35", "foveō"): {"mean": "comfort, nurture, support"},
    # fīō's parts are learned one by one (factus sum is faciō's passive); its look-alike parts are its own, never real words
    ("36", "fīō"): {"trick": True, "wrong": {"1": ["fīre", "fīere", "fiāre"], "2": ["fīvī", "fītus sum", "fīātus sum"]}},
    # chapter 37: Athens and Syracuse are plural names, "f. pl." in Wheelock, asked like litterae; domus has a second
    # genitive, domī (Wheelock: domus, -ūs (-ī)), right when typed and never a wrong tile; licet's 3rd part is a 3rd
    # singular perfect, so its look-alikes are too; peregrīnī (of peregrīnus) and peregrīnāre (the imperative) are real Latin
    ("37", "Athēnae"): {"lat": "Athēnae, Athēnārum, f. (pl.)", "plural": True},
    ("37", "Syrācūsae"): {"lat": "Syrācūsae, Syrācūsārum, f. (pl.)", "plural": True},
    ("37", "domus"): {"genAlt": ["domī"]},
    # Wheelock: iī (or īvī); īvī is right typed, never a wrong tile; its look-alikes are its own (never eī, of is)
    ("37", "eō"): {"lat": "eō, īre, iī (or īvī), itum", "ppAlt": {"2": ["īvī"]}, "wrong": {"1": ["eāre", "eīre", "eēre"], "2": ["euī", "eīvī", "eāvī"], "3": ["eātum", "eītum", "eitum"]}},
    # licet's (+ dat. + infin.) in a parenthesis of its own, so Erase Away asks its case like the chapter 35 verbs
    ("37", "licet"): {"lat": "licet, licēre, licuit (impers.) (+ dat. + infin.)", "wrong": {"2": ["licēvit", "licīvit", "licāvit"]}},
    ("37", "peregrīnor"): {"wrong": {"1": ["peregrīnērī", "peregrīnīrī", "peregrīnōrī"]}},
    # chapter 38: ergā, Wheelock's "prep. + acc., toward (never in the sense of motion)"; the card prints no case
    ("38", "ergā"): {"lat": "ergā (prep. + acc.)", "takes": "acc", "mean": "toward (of feelings, never of motion)"},
    # chapter 39: Wheelock's "cupidus, -a, -um, desirous, eager, fond; + gen., desirous of, eager for": the case note in
    # the entry, so Erase Away asks it like similis's; oportet is impersonal like licet, its 3rd part a 3rd singular perfect
    ("39", "cupidus"): {"lat": "cupidus, cupida, cupidum (+ gen.)", "mean": "desirous, eager, fond; (+ gen.) desirous of, eager for"},
    ("39", "mulier"): {"mean": "woman"},   # Wheelock: "mulier, mulieris, f., woman"; the card adds "wife", which is uxor's
    ("39", "pernoctō"): {"mean": "spend or occupy the night"},   # Wheelock's words; the card prints "spend/occupy"
    ("39", "oportet"): {"lat": "oportet, oportēre, oportuit (impers.) (+ infin.)", "wrong": {"2": ["oportēvit", "oportīvit", "oportāvit"]}},
    # chapter 40: question signs, worded like -ne's (chapter 5); Wheelock: nōnne introduces a question expecting the answer
    # "yes", num one expecting "no" (and in an indirect question means whether)
    ("40", "nōnne"): {"mean": "sign of a question expecting yes"},
    ("40", "num"): {"mean": "sign of a question expecting no; (indirect question) whether"},
    ("40", "vereor"): {"as": "verb (2nd conj., deponent)"},   # the source's semicolon: written like fateor's
    # not explicuī, explicitum as wrong parts: explicō has them too (Vergil's explicuit; explicitus gives "explicit")
    ("40", "explicō"): {"wrong": {"2": ["explicēvī", "explicīvī", "explicī"], "3": ["explicētum", "explicūtum"]}},   # not explicītum: explicitum less a macron
    # ait, aiunt: the 2nd part is a 3rd plural, never an infinitive; its look-alikes are finite non-words
    ("25", "ait"): {"wrong": {"1": ["aitunt", "aiēnt", "aint"]}},
    ("35", "sapiō"): {"trick": True},   # sapīvī: a perfect like the 4th conjugation's, to be learned (three parts, so no pattern test)
    ("36", "cupīdō"): {"mean": "desire, passion; (as a name) Cupid, son of Venus"},   # Wheelock's second sense, worded so the Quaestor answer stays "desire, passion"
}
# Sub-entries Wheelock prints inside an entry that the source list leaves out: (chapter, the entry they follow) ->
# entries in the source's own shape. prīmā lūce is a noun phrase, asked like mēnsa secunda (meaning both ways, gender).
ADD = {
    # Wheelock prints "humī, on the ground" (the locative) in the entry for humus: asked like prīmā lūce, a noun phrase
    ("37", "humus"): [{"chapter": 37, "latin": "humī", "headword": "humī", "category": "noun", "partOfSpeechAsListed": "noun form (locative of humus)",
                       "declension": "2", "gender": "f", "meanings": "on the ground"}],
    # ērudiō is in Wheelock's chapter 36 list (between dēcernō and exigō); the source list leaves it out
    ("36", "dēcernō"): [{"chapter": 36, "latin": "ērudiō, ērudīre, ērudīvī, ērudītum", "headword": "ērudiō", "category": "verb",
                         "partOfSpeechAsListed": "verb (4th conj.)", "conjugation": "4", "deponent": False,
                         "principalParts": ["ērudiō", "ērudīre", "ērudīvī", "ērudītum"], "meanings": "educate, teach, instruct"}],
    # the ablative with special deponents (Wheelock 34): ūtor is in the word list; fruor, fungor, potior and vēscor are
    # taught beside it in the chapter's grammar with their parts and meanings, so a chapter test can ask them
    ("34", "ūtor"): [{"chapter": 34, "latin": "fruor, fruī, frūctus sum (+ abl.)", "headword": "fruor", "category": "verb",
                      "partOfSpeechAsListed": "verb (3rd conj., deponent): in the chapter's grammar, with ūtor", "conjugation": "3",
                      "principalParts": ["fruor", "fruī", "frūctus sum"], "meanings": "enjoy, have the benefit of"},
                     {"chapter": 34, "latin": "fungor, fungī, fūnctus sum (+ abl.)", "headword": "fungor", "category": "verb",
                      "partOfSpeechAsListed": "verb (3rd conj., deponent): in the chapter's grammar, with ūtor", "conjugation": "3",
                      "principalParts": ["fungor", "fungī", "fūnctus sum"], "meanings": "perform, fulfill, do"},
                     {"chapter": 34, "latin": "potior, potīrī, potītus sum (+ abl. or gen.)", "headword": "potior", "category": "verb",
                      "partOfSpeechAsListed": "verb (4th conj., deponent): in the chapter's grammar, with ūtor", "conjugation": "4",
                      "principalParts": ["potior", "potīrī", "potītus sum"], "meanings": "get possession of, possess, hold"},
                     {"chapter": 34, "latin": "vēscor, vēscī (+ abl.)", "headword": "vēscor", "category": "verb",
                      "partOfSpeechAsListed": "verb (3rd conj., deponent): in the chapter's grammar, with ūtor", "conjugation": "3",
                      "principalParts": ["vēscor", "vēscī"], "meanings": "eat, feed on"}],
    # Wheelock: "custōdia, -ae, f., protection, custody; pl., guards": the plural sense is its own entry, like cōpiae (chapter 8)
    ("32", "custōdia"): [{"chapter": 32, "latin": "custōdiae, custōdiārum, f. (pl.)", "headword": "custōdiae", "category": "noun",
                          "partOfSpeechAsListed": "noun (1st decl.) (plural use)", "declension": "1", "gender": "f", "genitive": "custōdiārum",
                          "meanings": "guards", "flags": ["pluralOnlyOrPluralMeaning"]}],
    # ūniversus is in Wheelock's chapter 28 list (after prīnceps); both source lists leave it out
    ("28", "prīnceps"): [{"chapter": 28, "latin": "ūniversus, ūniversa, ūniversum", "headword": "ūniversus", "category": "adjective",
                          "partOfSpeechAsListed": "adjective", "adjectiveType": "1st/2nd declension (2-1-2)",
                          "meanings": "all together, all, entire, whole, universal"}],
    ("26", "lūx"): [{"chapter": 26, "latin": "prīmā lūce", "headword": "prīmā lūce", "category": "noun",
                     "partOfSpeechAsListed": "phrase (ablative of lūx)", "declension": "3", "gender": "f", "meanings": "at dawn, at daybreak"}],
}
# Other spellings a typed answer may use.
ALT = {"ex (or) ē": ["ex", "ē"], "atque (or ac)": ["atque", "ac"], "quis? quid?": ["quis"],
       "quī? quae? quod?": ["quī"], "nimis (or nimium)": ["nimis", "nimium"],
       "neque, nec": ["neque", "nec"], "per- (prefix)": ["per-", "per"], "-que (suffix)": ["-que", "que"], "-ve": ["-ve", "ve"],   # the enclitics typed without the hyphen too
       "ā / ab (+abl.)": ["ā", "ab"], "neque... neque, (or) nec… nec": ["neque... neque", "nec... nec"],
       "(cog)nōscō, (cog)nōscere, (cog)nōvī, (cog)nitum": ["cognōscō", "nōscō"]}
# Words that are one word in two entries: never each other's wrong choice.
SAME_EXTRA = [("parēns", "sator"), ("dignitās", "honor"),   # chapter 38: a begetter is a parent; prestige is honor
              ("vetus", "prīstinus"),   # chapter 39: old and ancient, former: either fits the other's prompt
              ("tot", "tot... quot"),   # chapter 40: like tam and tam... quam
              ("tot... quot", "tantus... quantus"), ("tot", "tantus... quantus"),   # Wheelock's "just as much (many)... as" fits "as many... as"
              ("hostis", "hostēs"), ("fīnis", "fīnēs"), ("causa", "causā"), ("vīcīnus", "vīcīna"),
              ("rapiō", "ēripiō"), ("gēns", "vulgus"), ("līberō", "careō"), ("inquit", "ait"), ("littera", "litterae"), ("custōdia", "custōdiae"), ("nōlō", "recūsō"), ("-ve", "aut"), ("ops", "opēs"), ("auxilium", "opēs"), ("cēdō", "trādō"), ("vēscor", "cōnsūmō"),
              ("et", "et... et"), ("sub", "sub"), ("ūnus", "ūnus"), ("locus", "loca"), ("locus", "locī"), ("loca", "locī"),
              ("nōn sōlum… sed etiam", "etiam"), ("nōn sōlum… sed etiam", "quoque"), ("hōra", "tempestās"), ("senectūs", "aetās"), ("quoniam", "quod"),
              ("neque", "neque... neque"), ("ante", "ōlim"), ("nam", "quod"), ("nam", "quoniam"), ("per", "per-"), ("vīs", "vīrēs"), ("mīlle", "mīlia"), ("tempestās", "aetās"),
              ("aut", "aut... aut"), ("coepī", "incipiō"),
              ("deinde", "posteā"), ("dehinc", "posteā"), ("clārus", "praeclārus"), ("pōnō", "praepōnō"), ("ut", "ut"),
              ("stēlla", "vesper"), ("vesper", "sīdus"),   # vesper is the evening star (a planet): never a star's wrong choice
              ("tam", "tam... quam"), ("tamquam", "tam... quam"), ("condō", "cōnferō"), ("condō", "cōgō"), ("molliō", "serēnō"), ("pugnō", "oppugnō"),
              ("quantus", "tantus... quantus"), ("tantus", "tantus... quantus"),   # like tam and tam... quam
              ("cōnferō", "cōgō"),   # both "bring together"
              ("occidō", "pereō"), ("morior", "pereō"), ("obeō", "pereō"),   # die, pass away, perish
              ("humus", "humī")]   # the ground and on the ground: one word

def strip_marks(s):
    return "".join(c for c in unicodedata.normalize("NFD", s) if unicodedata.category(c) != "Mn")

def slug(s):
    s = strip_marks(s).lower()
    s = re.sub(r"[^a-z]+", "-", s).strip("-")
    return s or "x"

def norm_sense(s):
    s = re.sub(r"\(.*?\)", "", s).strip().lower()
    s = re.sub(r"^(the|a|an|to|be) ", "", s)
    return s.strip(" .!?…")

def senses(meaning):
    return [x.strip() for x in re.split(r"[;,]", meaning) if x.strip()]

REGULAR = {
    "1": ("ō", ["āre", "āvī", "ātum"]),
    "2": ("eō", ["ēre", "uī", "itum"]),
    "4": ("iō", ["īre", "īvī", "ītum"]),
}

DEPONENT = {"1": ("or", ["ārī", "ātus sum"]), "2": ("eor", ["ērī", "itus sum"]), "4": ("ior", ["īrī", "ītus sum"])}   # vereor, veritus sum is regular (fateor, fassus and videor, vīsus are not)

def is_trick(e):
    pp = e.get("principalParts") or []
    if len(pp) == 3 and pp[0].endswith("or") and pp[2].endswith(" sum"):
        # a deponent (hortor, hortārī, hortātus sum): a trick verb unless its parts are hortor's or mōlior's pattern
        conj = e.get("conjugation", "")
        if conj in DEPONENT and pp[0].endswith(DEPONENT[conj][0]):
            base = pp[0][: -len(DEPONENT[conj][0])]
            return [base + r for r in DEPONENT[conj][1]] != pp[1:]
        return True
    if len(pp) != 4:
        return False
    conj = e.get("conjugation", "")
    if conj in REGULAR:
        end1, rest = REGULAR[conj]
        if not pp[0].endswith(end1):
            return True
        base = pp[0][: -len(end1)]
        return [base + r for r in rest] != pp[1:]
    if conj.startswith("3"):
        return True   # third conjugation perfects and supines have to be learned one by one
    return True

def adj_forms(e):
    lat = re.sub(r"\(in-certus\)", "", e["latin"]).strip()
    if "(gen.)" in lat:
        g = lat.split("(gen.)")[1].strip()
        return {"gen": g}
    if "?" in lat:   # quī? quae? quod?
        return {"forms": [p.strip() for p in lat.split("?") if p.strip()][1:]}
    parts = [p.strip() for p in re.split(r",", lat) if p.strip()]
    return {"forms": parts[1:]}

def main():
    data = json.load(open(SRC, encoding="utf-8"))
    out = {"grades": {}, "chapters": {}, "words": []}
    for g in data["grades"]:
        if g["grade"] not in GRADES:
            continue
        out["grades"][str(g["grade"])] = {"course": g["course"], "chapters": g["chapters"]}
        gw = []
        for c in g["chapterDetail"]:
            out["chapters"][str(c["chapter"])] = {"grade": g["grade"], "title": c["title"],
                                                  "month": c.get("monthOnHillsdalePlan"),
                                                  "ready": c["chapter"] in READY}
            seen = set()
            entries = []
            for e in c["entries"]:
                entries.append(e)
                entries.extend(ADD.get((str(c["chapter"]), e["headword"]), []))
            for e in entries:
                hw = e["headword"]
                lat = e["latin"]
                key = lat if lat in SUB else hw
                ident = "%02d-%s" % (c["chapter"], slug(hw if lat not in SUB else lat))
                while ident in seen:
                    ident += "-2"
                seen.add(ident)
                flags = e.get("flags", [])
                w = {"id": ident, "ch": c["chapter"], "lat": us(lat), "hw": hw, "pos": e["category"],
                     "as": re.sub(r"; deponent, judged from the form\)$", ", deponent)", e["partOfSpeechAsListed"]), "mean": us(e["meanings"])}
                drill = e["category"] != "form" and "addedFromGeneralKnowledge" not in flags
                if not drill:
                    w["drill"] = False
                if "pluralOnlyOrPluralMeaning" in flags:
                    w["plural"] = True
                rep = [f for f in flags if f.startswith("repeatsChapter")]
                if rep:
                    w["repeats"] = int(rep[0][len("repeatsChapter"):])
                if e["category"] == "noun":
                    w["g"] = e.get("gender", "").replace("m/f", "m and f")   # nēmō, cīvis: either gender
                    if e.get("genitive"):
                        w["gen"] = e["genitive"]
                    w["decl"] = e.get("declension", "")
                if e["category"] == "verb":
                    w["pp"] = e.get("principalParts") or [hw]
                    w["conj"] = e.get("conjugation", "")
                    if is_trick(e):
                        w["trick"] = True
                if e["category"] == "adjective":
                    w.update(adj_forms(e))
                    w["type"] = e.get("adjectiveType", "")
                    if hw == "paucī":
                        w["type"] = "1st/2nd declension, plural"
                t = SUB.get(lat) or TAKES.get(hw)
                if not t and e["category"] == "preposition":   # "per (+acc.)": the entry prints the case
                    m = re.search(r"\(\+\s*(acc|abl|gen|dat)\.\)", lat)
                    t = m.group(1) if m else None
                if t and (e["category"] == "preposition" or hw in ("ultrā", "causā")):
                    w["takes"] = t
                if lat in ALT:
                    w["alt"] = ALT[lat]
                if c["chapter"] in READY:
                    der = DER.get(hw)
                    if der is None:
                        print("no derivative entry for", c["chapter"], hw, file=sys.stderr)
                    elif der:
                        w["der"] = der
                w.update(FIX.get((str(c["chapter"]), hw), {}))
                if w.get("der") == "":   # the conjunction cum (chapter 31) has none of the preposition's derivatives
                    del w["der"]
                if w.get("repeats") == c["chapter"] and hw in ("centum", "mīlle"):   # a second copy in the numbers table
                    w["drill"] = False   # (sub + acc. and causā + gen. are new meanings of the same chapter: still drilled)
                if w.get("drill") is True:
                    del w["drill"]
                gw.append(w)
        # a new meaning of a word met in an earlier course (ut + subj. in chapter 28, met in chapter 24): new to this
        # grade, so it counts on the hill and in Erase Away; "met" keeps the earlier chapter for the meet card. A
        # second entry of that word in the same chapter (ut + indic.) repeats the first one, so it is counted once.
        own_chs = {c["chapter"] for c in g["chapterDetail"]}
        first_ch = {}
        for w in gw:
            if w.get("repeats") and w["repeats"] not in own_chs:
                if w["hw"] in first_ch:
                    w["repeats"] = first_ch[w["hw"]]
                else:
                    first_ch[w["hw"]] = w["ch"]
                    w["met"] = w.pop("repeats")
        # one headword in two entries of different kinds (ante, preposition and adverb): the Praetor's part of
        # speech row never offers the other kind as a wrong tile, since its line prints only the headword
        kinds = {}
        for w in gw:
            if w.get("drill", True):
                kinds.setdefault(w["hw"], set()).add(w["pos"])
        for w in gw:
            other = sorted(kinds.get(w["hw"], set()) - {w["pos"]})
            if other:
                w["also"] = other
        # meanings shared inside the grade
        sens = {w["id"]: {norm_sense(s) for s in senses(w["mean"])} - {""} for w in gw}
        byhw = {}
        for w in gw:
            byhw.setdefault(w["hw"], []).append(w["id"])
        extra = {}
        for a, b in SAME_EXTRA:
            for ia in byhw.get(a, []):
                for ib in byhw.get(b, []):
                    if ia == ib:
                        continue
                    extra.setdefault(ia, set()).add(ib)
                    extra.setdefault(ib, set()).add(ia)
        for w in gw:
            same = {o["id"] for o in gw if o is not w and o["pos"] == w["pos"] and sens[w["id"]] & sens[o["id"]]}
            same |= extra.get(w["id"], set())
            same = sorted(same)
            if same:
                w["same"] = same
            others = set()
            for o in same:
                others |= sens[o]
            own = [s for s in senses(w["mean"]) if norm_sense(s) and norm_sense(s) not in others]
            ask = ASK.get((str(w["ch"]), w["hw"]))
            if not ask:
                ask = ", ".join(own[:2]) if own else None
            if not ask:
                ask = w["mean"]
                if w["ch"] in READY and w.get("drill", True):
                    print("NO OWN MEANING", w["ch"], w["hw"], w["mean"], same, file=sys.stderr)
            w["ask"] = us(ask)
            if w["ch"] in READY and w.get("drill", True) and same:
                print("same", w["ch"], w["hw"], "->", same, "| ask:", w["ask"], file=sys.stderr)
        out["words"].extend(gw)
    # a preposition whose headword takes another case in another entry (in + abl. in chapter 3, in + acc. in
    # chapter 9; the two sub): the Praetor shows its meaning beside it, so the case asked is not a guess
    cases = {}
    for w in out["words"]:
        if w["pos"] == "preposition" and w.get("takes"):
            cases.setdefault(w["hw"], set()).add(w["takes"])
    for w in out["words"]:
        if w["pos"] == "preposition" and w.get("takes") and len(cases[w["hw"]]) > 1:
            w["caseHint"] = True
    js = ("/* The words of Wheelock's Latin (7th edition) for the grades the games cover, as Hillsdale K-12\n"
          " * schools split them. Built by latin-common/tools/build_words.py from the project's\n"
          " * wheelock-vocabulary-by-grade.json. Do not edit by hand: change the script and build again. */\n"
          "window.LATIN_WORDS = " + json.dumps(out, ensure_ascii=False, separators=(",", ":")) + ";\n")
    js = js.replace('},{"id"', '},\n{"id"')
    open(OUT, "w", encoding="utf-8").write(js)
    print("words:", len(out["words"]), "bytes:", len(js.encode()), file=sys.stderr)

main()
