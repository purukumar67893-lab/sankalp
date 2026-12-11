import { GrammarTopic, SentenceTransformLesson } from '../types';
import {
  HAS_HAVE_HAD_20,
  PREPOSITIONS_20,
  PRONOUNS_20,
  SINGULAR_PLURAL_20,
  TENSES_20,
} from './grammarPracticeA';
import {
  BE_VERBS_20,
  CONFUSING_PAIRS_20,
  PARALLELISM_20,
  SVA_20,
} from './grammarPracticeB';

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: 'tenses',
    title: 'Tenses & Sequence of Time',
    hindiTitle: 'काल और समय का सही क्रम',
    frequencyRank: 'High Yield · 4–6 Qs per paper',
    easyExplanation:
      'Tenses express both the time of an action (Present, Past, Future) and its state of completion (Simple, Continuous, Perfect, Perfect Continuous). Defence exams rarely ask simple definitions; they test time-markers (since, for, by the time, ago) and conditional sequences.',
    hindiExplanation:
      'Tense केवल समय नहीं बताता, बल्कि कार्य कितना पूरा हुआ यह भी बताता है। CDS/NDA/AFCAT में "since/for", "by the time", "It is high time", और "If conditionals" से सबसे ज्यादा प्रश्न आते हैं।',
    rulesAndFormulas: [
      {
        rule: 'Two Past Actions (Sequence)',
        formula: 'Earlier Action: Subject + had + V3  |  Later Action: Subject + V2',
        note: 'Use Past Perfect strictly for the event that finished BEFORE the second past event.',
      },
      {
        rule: 'Since / For Ongoing Duration',
        formula: 'Subject + has/have + been + V-ing + since (point) / for (duration)',
        note: 'Never use Present Continuous ("is working since 2022") with since/for.',
      },
      {
        rule: 'Three Conditionals + Inversion',
        formula: 'Zero/1st: If + V1 -> will + V1  |  2nd: If + V2/were -> would + V1  |  3rd: Had + S + V3 -> would have + V3',
        note: 'Never use "will" or "would" inside the "if" or "unless/until" clause.',
      },
      {
        rule: 'High Time / Unreal Wish',
        formula: 'It is (high) time + Subject + V2  |  I wish + Subject + were / had + V3',
        note: '"It is high time" always takes Past Simple (V2), not V1.',
      },
    ],
    examples: [
      {
        correct: 'By the time the medic arrived, the patrol had bandaged the wound.',
        incorrect: 'By the time the medic arrived, the patrol bandaged the wound.',
        note: 'Bandaging finished earlier -> Past Perfect.',
      },
      {
        correct: 'No sooner did the signal go up than the unit advanced.',
        incorrect: 'No sooner did the signal went up when the unit advanced.',
        note: 'Use base verb V1 after "did" and pair "No sooner" with "than".',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Using "will" inside an "if" or "until" clause ("If he will come, I will go").',
        correction: 'If he comes, I will go.',
        why: 'Conditional and time clauses take Simple Present to refer to future time.',
      },
      {
        mistake: 'Using Simple Past with "since/for" ("He is training since 5 AM").',
        correction: 'He has been training since 5 AM.',
        why: 'Ongoing duration requires Present Perfect Continuous.',
      },
    ],
    pyqRefs: [
      {
        exam: 'NDA',
        year: 2024,
        prompt: 'No sooner did the siren sounded than the patrol moved.',
        answer: 'did the siren sound',
        explanation: 'Auxiliary "did" always takes base verb V1.',
      },
      {
        exam: 'CDS',
        year: 2025,
        prompt: 'If I would have known the shortcut, I would have reached earlier.',
        answer: 'If I had known (or Had I known)',
        explanation: 'Never put "would have" inside the "if" clause of a third conditional.',
      },
    ],
    practiceQuestions: TENSES_20,
  },
  {
    id: 'prepositions',
    title: 'Prepositions & Fixed Collocations',
    hindiTitle: 'Prepositions और निश्चित शब्द-संयोजन',
    frequencyRank: 'Very High Yield · 5–8 Qs per paper',
    easyExplanation:
      'Prepositions link nouns or pronouns to other words to show position, time, direction, or logical relation. UPSC and AFCAT heavily test fixed prepositions (verbs/adjectives that demand one specific preposition) and zero-preposition verbs.',
    hindiExplanation:
      'Prepositions में सबसे अधिक गलती अनुवाद करने से होती है। परीक्षा में fixed prepositions (abide by, acquitted of, averse to) और ऐसे verbs जिनके बाद preposition नहीं लगता (comprise, discuss, order, attack) बार-बार पूछे जाते हैं।',
    rulesAndFormulas: [
      {
        rule: 'Zero-Preposition Active Verbs',
        formula: 'Comprise / Discuss / Describe / Emphasise / Order / Attack + Direct Object (NO preposition)',
        note: 'Do NOT write "comprises of", "discuss about", or "order for".',
      },
      {
        rule: 'Latin Comparatives & Prefer',
        formula: 'Prefer / Senior / Junior / Superior / Inferior / Prior + TO (never THAN)',
        note: 'Also: "averse to", "addicted to", "accustomed to" (+ V-ing).',
      },
      {
        rule: 'Beside vs Besides & Between vs Among',
        formula: 'Beside = next to | Besides = in addition to | Between = 2 | Among = >2',
        note: '"Between" can be used for >2 only when expressing reciprocal treaty/link.',
      },
    ],
    examples: [
      {
        correct: 'The squadron comprises twelve multi-role fighters.',
        incorrect: 'The squadron comprises of twelve multi-role fighters.',
        note: 'Drop "of" after active-voice "comprise".',
      },
      {
        correct: 'Despite heavy rain, the convoy reached on time.',
        incorrect: 'Despite of heavy rain, the convoy reached on time.',
        note: '"Despite" = "In spite of". Never write "Despite of".',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Writing "cope up with" pressure.',
        correction: 'Cope with pressure.',
        why: '"Cope with" already means manage successfully; adding "up" is non-standard.',
      },
      {
        mistake: 'Writing "Congratulate for" success.',
        correction: 'Congratulate on success.',
        why: 'Standard idiom is "congratulate someone on something".',
      },
    ],
    pyqRefs: [
      {
        exam: 'CDS',
        year: 2025,
        prompt: 'The commander refused to compromise _____ the safety protocol.',
        answer: 'on',
        explanation: 'Use "compromise on" for standards/principles.',
      },
      {
        exam: 'NDA',
        year: 2024,
        prompt: 'Cadets prefer cross-country running than treadmill drills.',
        answer: 'to treadmill drills',
        explanation: 'Prefer always pairs with "to".',
      },
    ],
    practiceQuestions: PREPOSITIONS_20,
  },
  {
    id: 'singular-plural',
    title: 'Singular & Plural Nouns',
    hindiTitle: 'एकवचन और बहुवचन संज्ञा नियम',
    frequencyRank: 'High Yield · 2–4 Qs per paper',
    easyExplanation:
      'English nouns behave unpredictably across countable, uncountable, paired, collective, and Greek/Latin loanwords. Defence papers frequently trap aspirants using uncountable nouns ("equipments", "informations") or invariant nouns ("aircrafts").',
    hindiExplanation:
      'कुछ शब्द हमेशा एकवचन रहते हैं (information, luggage, equipment, scenery) और कुछ दिखने में एकवचन पर हमेशा बहुवचन होते हैं (cattle, police, cavalry, infantry)। "Aircraft" और "sheep" दोनों वचनों में समान रहते हैं।',
    rulesAndFormulas: [
      {
        rule: 'Uncountable Nouns (Never take -s or a/an)',
        formula: 'Information, Advice, Equipment, Scenery, Baggage, Furniture, Knowledge + Singular Verb',
        note: 'To count them, use "a piece of advice / pieces of equipment".',
      },
      {
        rule: 'Zero-Change Nouns',
        formula: 'Aircraft, Spacecraft, Sheep, Deer, Fish, Offspring (Same in Singular & Plural)',
        note: 'Say "five aircraft", never "five aircrafts".',
      },
      {
        rule: 'Always Plural Paired & Collective Nouns',
        formula: 'Scissors, Binoculars, Spectacles, Trousers, Cattle, Police, Gentry + Plural Verb',
        note: 'Say "a pair of binoculars is..." vs "the binoculars are...".',
      },
      {
        rule: 'Greek / Latin Plurals',
        formula: 'Criterion -> Criteria | Phenomenon -> Phenomena | Memorandum -> Memoranda',
        note: '"Criteria" and "data" are plural; never add "-s" to form "criterias".',
      },
    ],
    examples: [
      {
        correct: 'Six IAF aircraft participated in the flypast.',
        incorrect: 'Six IAF aircrafts participated in the flypast.',
        note: '"Aircraft" never takes -s.',
      },
      {
        correct: 'The commanders-in-chief signed the joint directive.',
        incorrect: 'The commander-in-chiefs signed the joint directive.',
        note: 'Pluralise the head noun in hyphenated compounds.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Writing "cattles are grazing" or "informations were leaked".',
        correction: 'Cattle are grazing / Information was leaked.',
        why: 'Cattle is already plural without -s; Information is uncountable singular.',
      },
    ],
    pyqRefs: [
      {
        exam: 'AFCAT',
        year: 2024,
        prompt: 'All the _____ (scenery/sceneries) of Himachal amazed the visitors.',
        answer: 'scenery',
        explanation: 'Scenery is uncountable and has no plural form.',
      },
    ],
    practiceQuestions: SINGULAR_PLURAL_20,
  },
  {
    id: 'pronouns',
    title: 'Pronouns: Case, Order & Reflexives',
    hindiTitle: 'सर्वनाम: कारक, क्रम और निजवाचक नियम',
    frequencyRank: 'High Yield · 3–5 Qs per paper',
    easyExplanation:
      'Pronouns replace nouns and change form depending on whether they act as subject (I, he, who), object (me, him, whom), or possession (my, one’s, its). Ordering multiple personal pronouns and handling reflexive verbs are top UPSC traps.',
    hindiExplanation:
      'Preposition और "let" के बाद हमेशा objective case (me, him, her) आता है। अच्छे काम में सर्वनाम का क्रम 2-3-1 (You, he, and I) और गलती/दोष स्वीकारने में 1-2-3 (I, you, and he) होता है।',
    rulesAndFormulas: [
      {
        rule: 'Pronoun Order Rule',
        formula: 'Positive Action: 2-3-1 (You, he, and I)  |  Negative/Confession: 1-2-3 (I, you, and he)',
        note: 'Plural pronouns follow 1-2-3 ("We, you, and they").',
      },
      {
        rule: 'Objective Case after Prepositions & Let',
        formula: 'Between / Among / Except / Like / Let + Objective Pronoun (me, us, him, her, them)',
        note: '"Between you and me" (NEVER "Between you and I").',
      },
      {
        rule: 'Reflexive-Mandatory Verbs',
        formula: 'Avail / Absent / Acquit / Exert / Adapt + Reflexive Pronoun (himself, oneself)',
        note: 'Always write "avail oneself of", not "avail of".',
      },
      {
        rule: 'Who vs Whom & That after Superlatives',
        formula: 'Who = Subject of verb  |  Whom = Object of verb  |  Superlative/All/Only -> THAT',
        note: 'Count subjects and verbs: extra verb needs "who"; matched subjects need "whom".',
      },
    ],
    examples: [
      {
        correct: 'One must protect one’s reputation at all times.',
        incorrect: 'One must protect his reputation at all times.',
        note: 'Indefinite "One" takes "one’s".',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing "its" (possessive) with "it’s" (it is).',
        correction: 'The drone lost its signal (not it’s signal).',
        why: 'Possessive pronouns never take an apostrophe.',
      },
    ],
    pyqRefs: [
      {
        exam: 'NDA',
        year: 2025,
        prompt: 'Between you and I, the cadet has shown tactical maturity.',
        answer: 'Between you and me',
        explanation: '"Between" is a preposition requiring objective case "me".',
      },
    ],
    practiceQuestions: PRONOUNS_20,
  },
  {
    id: 'has-have-had',
    title: 'Has, Have, Had: Possession & Perfect Aspect',
    hindiTitle: 'Has, Have, Had का सही प्रयोग',
    frequencyRank: 'Core Foundation · 3–4 Qs per paper',
    easyExplanation:
      '"Has" (singular present), "Have" (plural + I/you present), and "Had" (past for all subjects) serve both as main verbs of possession/obligation and as auxiliaries for Perfect tenses. Knowing when collective nouns or "a/the number of" trigger "has" vs "have" saves easy marks.',
    hindiExplanation:
      'Has एकवचन वर्तमान, Have बहुवचन (तथा I/You) वर्तमान, और Had भूतकाल के लिए प्रयोग होता है। "The number of" के साथ "has" और "A number of" के साथ "have" आता है।',
    rulesAndFormulas: [
      {
        rule: 'Subject Pairing',
        formula: 'He/She/It/Singular/Each/Every -> HAS  |  I/We/You/They/Plural -> HAVE  |  All Past -> HAD',
        note: 'In "Had better + V1", never add "to" ("had better check", not "had better to check").',
      },
      {
        rule: 'The Number of vs A Number of',
        formula: 'The number of + Plural Noun + HAS  |  A number of + Plural Noun + HAVE',
        note: '"The number" refers to one figure; "A number" means "several".',
      },
      {
        rule: 'One Article vs Two Articles',
        formula: 'The poet and patriot HAS... (1 person)  |  The poet and the patriot HAVE... (2 people)',
        note: 'Repeated article indicates two distinct individuals.',
      },
    ],
    examples: [
      {
        correct: 'The number of women officers has increased steadily.',
        incorrect: 'The number of women officers have increased steadily.',
        note: '"The number of" takes singular "has".',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Using "has" after "did" ("Did he has a map?").',
        correction: 'Did he have a map?',
        why: 'After "did/does/do", always use the base verb "have".',
      },
    ],
    pyqRefs: [
      {
        exam: 'CDS',
        year: 2024,
        prompt: 'Each of the officers _____ submitted his dossier.',
        answer: 'has',
        explanation: '"Each of" always takes a singular verb.',
      },
    ],
    practiceQuestions: HAS_HAVE_HAD_20,
  },
  {
    id: 'be-verbs',
    title: 'Is, Am, Are, Was, Were (Be-Verbs)',
    hindiTitle: 'Is, Am, Are, Was, Were के सटीक नियम',
    frequencyRank: 'Core Foundation · 3–5 Qs per paper',
    easyExplanation:
      'Linking and auxiliary "be" forms govern passive voice, continuous tenses, existential "There" sentences, and unreal subjunctives ("were"). Errors arise when distracting prepositional phrases sit between the true subject and "is/are/was/were".',
    hindiExplanation:
      'वाक्य में preposition (of, with, in) के बाद आने वाले शब्दों के बजाय मुख्य कर्ता को पहचानें। "There is/are" में verb हमेशा बाद में आने वाले noun के अनुसार लगता है।',
    rulesAndFormulas: [
      {
        rule: 'There + Be Agreement',
        formula: 'There IS/WAS + Singular Subject  |  There ARE/WERE + Plural Subject',
        note: 'Look AFTER the verb to locate the real subject.',
      },
      {
        rule: 'Many a vs A great many',
        formula: 'Many a + Singular Noun + IS/WAS  |  A great many + Plural Noun + ARE/WERE',
        note: 'Remember: "Many a soldier was awarded".',
      },
      {
        rule: 'Fractions & Percentages',
        formula: 'Half/Two-thirds of + Singular Noun -> IS/WAS  |  ... + Plural Noun -> ARE/WERE',
        note: 'The noun inside the "of" phrase decides the verb.',
      },
    ],
    examples: [
      {
        correct: 'The quality of these optical sights is superior.',
        incorrect: 'The quality of these optical sights are superior.',
        note: 'True subject is "quality" (singular), not "sights".',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Using "was" after "If I..." in hypothetical statements.',
        correction: 'If I were in command, I would...',
        why: 'Subjunctive mood always demands "were".',
      },
    ],
    pyqRefs: [
      {
        exam: 'NDA',
        year: 2024,
        prompt: 'Two-thirds of the cadets _____ present for the drill.',
        answer: 'were',
        explanation: '"Cadets" is plural countable, so the fraction takes "were".',
      },
    ],
    practiceQuestions: BE_VERBS_20,
  },
  {
    id: 'sva',
    title: 'Subject-Verb Agreement (Master Rules)',
    hindiTitle: 'कर्ता-क्रिया अन्विति (Subject-Verb Agreement)',
    frequencyRank: 'Highest Yield · 5–7 Qs per paper',
    easyExplanation:
      'Every finite verb must agree in number and person with its true grammatical subject. UPSC tests additive connectors (as well as, along with), proximity connectors (neither...nor), and relative-clause traps ("one of those who").',
    hindiExplanation:
      'As well as, along with, together with से जुड़ने पर verb पहले subject के अनुसार, और Neither...nor, Either...or, Not only...but also में verb नज़दीक वाले subject के अनुसार लगता है।',
    rulesAndFormulas: [
      {
        rule: 'Additive vs Proximity Connectors',
        formula: 'S1 + as well as / along with + S2 -> Verb matches S1  |  Neither S1 nor S2 -> Verb matches S2',
        note: 'Never confuse "along with" (S1) with "not only... but also" (S2).',
      },
      {
        rule: 'One of the vs One of those who',
        formula: 'One of the + Plural Noun + Singular Verb  |  One of those + Plural Noun + who + Plural Verb',
        note: 'Relative pronoun "who" takes its number from the noun right before it.',
      },
      {
        rule: 'Units of Distance, Weight & Money',
        formula: 'Fixed Quantity / Book Title / Country Name (-s) -> Singular Verb',
        note: '"Ten kilometres is a brisk jog."',
      },
    ],
    examples: [
      {
        correct: 'He is one of those strategists who never underestimate terrain.',
        incorrect: 'He is one of those strategists who never underestimates terrain.',
        note: '"Who" refers to "strategists" (plural), so "underestimate".',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Writing "One of my friends live in Dehradun."',
        correction: 'One of my friends lives in Dehradun.',
        why: 'The subject is "One", not "friends".',
      },
    ],
    pyqRefs: [
      {
        exam: 'CDS',
        year: 2024,
        prompt: 'Neither the officer nor the cadets was present.',
        answer: 'were present',
        explanation: 'Proximity rule matches nearer subject "cadets" (plural).',
      },
    ],
    practiceQuestions: SVA_20,
  },
  {
    id: 'parallelism',
    title: 'Parallelism & Correlative Balance',
    hindiTitle: 'वाक्य संतुलन और समानांतर संरचना',
    frequencyRank: 'High Yield · 2–4 Qs per paper',
    easyExplanation:
      'Parallelism requires ideas of equal grammatical weight (items in a list, comparisons, and correlative conjunction pairs) to use identical grammatical forms—nouns with nouns, gerunds with gerunds, infinitives with infinitives.',
    hindiExplanation:
      'जब वाक्य में एक से अधिक कार्य या गुण जोड़े जाते हैं (and, or, not only...but also, both...and), तो उन सभी का grammatical रूप (noun, gerund, infinitive, adverb) एक जैसा होना चाहिए।',
    rulesAndFormulas: [
      {
        rule: 'Series / List Symmetry',
        formula: 'V-ing, V-ing, and V-ing  OR  Noun, Noun, and Noun',
        note: 'Do not mix a noun, a gerund, and a "to + verb" inside the same series.',
      },
      {
        rule: 'Correlative Placement',
        formula: 'Not only + [Part A] + but also + [Part B]  (Part A & Part B must share identical category)',
        note: 'Place "not only" right before the first parallel unit, not before the verb if only objects differ.',
      },
    ],
    examples: [
      {
        correct: 'The training builds endurance, discipline, and tactical clarity.',
        incorrect: 'The training builds endurance, discipline, and to think clearly.',
        note: 'All three objects must be nouns.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Writing "Not only he visited Pune but also Nashik."',
        correction: 'He visited not only Pune but also Nashik.',
        why: 'Place "not only" directly before "Pune" to balance "but also Nashik".',
      },
    ],
    pyqRefs: [
      {
        exam: 'NDA',
        year: 2024,
        prompt: 'Trained in navigation, endurance, and how to communicate.',
        answer: 'navigation, endurance, and communication',
        explanation: 'All three elements must be clean noun phrases.',
      },
    ],
    practiceQuestions: PARALLELISM_20,
  },
  {
    id: 'confusing-words',
    title: 'Confusing Words, Homophones & Pairs',
    hindiTitle: 'भ्रमित करने वाले शब्द-युग्म (Homophones)',
    frequencyRank: 'High Yield · 3–5 Qs per paper (CDS Word Meaning)',
    easyExplanation:
      'CDS introduced dedicated "Use of Confusing Words" questions where two nearly identical words (Stationary/Stationery, Disinterested/Uninterested, Affect/Effect, Elicit/Illicit) must be distinguished accurately by spelling and meaning.',
    hindiExplanation:
      'CDS में "Homophones / Confusing Pairs" के 5–10 प्रश्न सीधे आते हैं। वर्तनी (spelling) के छोटे-से अंतर से पूरा अर्थ बदल जाता है—जैसे Affect (प्रभावित करना) बनाम Effect (परिणाम)।',
    rulesAndFormulas: [
      {
        rule: 'Affect vs Effect',
        formula: 'Affect = Verb (to influence)  |  Effect = Noun (result) / Verb (to bring about change)',
        note: 'Remember RAVEN: Remember Affect Verb, Effect Noun.',
      },
      {
        rule: 'Stationary vs Stationery',
        formula: 'StationAry = Anchored (still)  |  StationEry = Envelopes (paper)',
        note: 'Memory anchor: A = Anchored, E = Envelopes.',
      },
      {
        rule: 'Disinterested vs Uninterested',
        formula: 'Disinterested = Impartial / Unbiased  |  Uninterested = Bored / Indifferent',
        note: 'A judge must be disinterested, never uninterested!',
      },
    ],
    examples: [
      {
        correct: 'The impartial umpire remained disinterested throughout the dispute.',
        incorrect: 'The impartial umpire remained uninterested throughout the dispute.',
        note: 'Impartiality is "disinterested", not "uninterested".',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing "Compliment" (praise) with "Complement" (complete/enhance).',
        correction: 'Good infantry tactics complement air support.',
        why: 'Completing/matching takes an "e" (ComplEment = ComplEte).',
      },
    ],
    pyqRefs: [
      {
        exam: 'CDS',
        year: 2024,
        prompt: 'Distinguish "Discreet" vs "Discrete" in context.',
        answer: 'Discreet = tactful/cautious; Discrete = separate/distinct',
        explanation: 'Keep the two "e"s together in "discreet" for keeping secrets quietly.',
      },
    ],
    practiceQuestions: CONFUSING_PAIRS_20,
  },
];

export const SENTENCE_TRANSFORMATION_LESSONS: SentenceTransformLesson[] = [
  {
    id: 'st-contrast',
    pattern: 'Although / Though  <->  Despite / In spite of',
    hindiLabel: 'यद्यपि बनाम के बावजूद (Complex to Simple)',
    rule: 'Replace a subordinate contrast clause ("Although + Subject + Verb") with a prepositional noun/gerund phrase ("Despite + Noun/V-ing" or "In spite of + Noun/V-ing"). Remember: NEVER write "Despite of".',
    examples: [
      {
        complex: 'Although the visibility was poor, the pilot landed safely.',
        simple: 'Despite poor visibility, the pilot landed safely.',
        explanation: 'Converted the finite clause "the visibility was poor" into the noun phrase "poor visibility".',
      },
      {
        complex: 'Though he worked tirelessly, he missed the merit list by two marks.',
        simple: 'In spite of working tirelessly, he missed the merit list by two marks.',
        explanation: 'Converted the verb "worked" into the gerund "working" after "In spite of".',
      },
    ],
    exercises: [
      {
        id: 'st-ex-1',
        prompt: 'Convert to Simple Sentence without changing meaning: "Although the terrain was rugged, the scouts advanced rapidly."',
        options: [
          'Despite of rugged terrain, the scouts advanced rapidly.',
          'Despite the rugged terrain, the scouts advanced rapidly.',
          'Because of the rugged terrain, the scouts advanced rapidly.',
          'In spite the terrain was rugged, the scouts advanced rapidly.',
        ],
        correctIndex: 1,
        explanation: '"Despite + noun phrase" converts the "Although" clause cleanly into a single simple sentence with one finite verb.',
        hindiNote: '"Despite" के बाद "of" नहीं आता और यह एक सरल वाक्य (Simple sentence) बनाता है।',
        difficulty: 'Moderate',
        sourceType: 'PYQ-Based Practice',
      },
      {
        id: 'st-ex-5',
        prompt: 'Convert into a Complex Sentence: "In spite of severe frostbite, the sentinel completed his watch."',
        options: [
          'Although he suffered severe frostbite, the sentinel completed his watch.',
          'Although of severe frostbite, the sentinel completed his watch.',
          'Though he suffered severe frostbite, but the sentinel completed his watch.',
          'Because he suffered severe frostbite, the sentinel completed his watch.',
        ],
        correctIndex: 0,
        explanation: 'Converting "In spite of + Noun" back to a complex sentence expands it into "Although/Though + Subject + Finite Verb" WITHOUT adding "but".',
        hindiNote: '"In spite of" से Complex वाक्य बनाते समय "Although + Subject + Verb" का प्रयोग करें (कभी "but" न जोड़ें)।',
        difficulty: 'Exam-Level',
        sourceType: 'Verified PYQ',
      },
    ],
  },
  {
    id: 'st-reason',
    pattern: 'Because / As / Since  <->  Due to / Because of / Owing to',
    hindiLabel: 'क्योंकि बनाम के कारण (Clause to Phrase)',
    rule: 'Replace a reason clause ("Because + Subject + Verb") with a prepositional phrase ("Because of / Owing to + Noun/Gerund"). Technically, "Due to" modifies a noun (often after "be": "The delay was due to fog"), while "Owing to / Because of" modifies the verb.',
    examples: [
      {
        complex: 'Because the radar malfunctioned, the exercise was delayed.',
        simple: 'Owing to the radar malfunction, the exercise was delayed.',
        explanation: 'Replaced finite verb "malfunctioned" with noun phrase "the radar malfunction".',
      },
      {
        complex: 'Since it rained heavily, the parade was shifted indoors.',
        simple: 'Because of heavy rain, the parade was shifted indoors.',
        explanation: 'Reduced subordinate clause to prepositional phrase.',
      },
    ],
    exercises: [
      {
        id: 'st-ex-2',
        prompt: 'Transform into Simple Sentence: "Because he was injured, he withdrew from the obstacle race."',
        options: [
          'Because of his injury, he withdrew from the obstacle race.',
          'Due to he was injured, he withdrew from the obstacle race.',
          'Despite his injury, he withdrew from the obstacle race.',
          'Although injured, he withdrew from the obstacle race.',
        ],
        correctIndex: 0,
        explanation: '"Because of + his injury" converts the causal clause into a noun phrase while keeping meaning intact.',
        hindiNote: 'कारण बताने वाले clause को "Because of + Noun" से simple sentence में बदलते हैं।',
        difficulty: 'Basic',
        sourceType: 'PYQ-Based Practice',
      },
      {
        id: 'st-ex-6',
        prompt: 'Convert to Simple Sentence cleanly: "Since the mountain pass was blocked by snow, the convoy took the lower route."',
        options: [
          'Owing to the mountain pass was blocked by snow, the convoy took the lower route.',
          'Because the mountain pass blocked by snow, the convoy took the lower route.',
          'Owing to the snow-blocked mountain pass, the convoy took the lower route.',
          'Despite the snow-blocked mountain pass, the convoy took the lower route.',
        ],
        correctIndex: 2,
        explanation: '"Owing to + Noun Phrase" replaces the finite "Since + S + V" clause to create a crisp Simple Sentence.',
        hindiNote: '"Owing to / Because of" के बाद पूरा Clause नहीं बल्कि केवल Noun Phrase ("the snow-blocked mountain pass") आता है।',
        difficulty: 'Moderate',
        sourceType: 'PYQ-Based Practice',
      },
    ],
  },
  {
    id: 'st-participle',
    pattern: 'Time / Relative Clause  <->  Present & Past Participles',
    hindiLabel: 'Participles (V-ing / V3 / Having + V3) का प्रयोग',
    rule: 'When two clauses share the same subject, replace the first finite verb with a Present Participle (V-ing for simultaneous action), Perfect Participle (Having + V3 for completed earlier action), or Past Participle (V3 for passive state).',
    examples: [
      {
        complex: 'When the sentry heard a footstep, he raised the alarm.',
        simple: 'Hearing a footstep, the sentry raised the alarm.',
        explanation: 'Quick simultaneous action reduced via Present Participle "Hearing".',
      },
      {
        complex: 'After the captain had inspected the rifles, he dismissed the platoon.',
        simple: 'Having inspected the rifles, the captain dismissed the platoon.',
        explanation: 'Earlier completed action reduced via Perfect Participle "Having inspected".',
      },
    ],
    exercises: [
      {
        id: 'st-ex-3',
        prompt: 'Choose the accurate Simple Sentence equivalent of: "After she completed her briefing, she boarded the helicopter."',
        options: [
          'Completing her briefing, the helicopter was boarded.',
          'Having completed her briefing, she boarded the helicopter.',
          'To complete her briefing, she boarded the helicopter.',
          'Because of completing her briefing, she boarded.',
        ],
        correctIndex: 1,
        explanation: '"Having completed" clearly shows sequence AND keeps "she" as the matching subject of the main clause (avoiding a dangling participle!).',
        hindiNote: 'दो क्रियाओं में एक के पूर्ण होने के बाद दूसरी होने पर "Having + V3" (Perfect Participle) सही होता है।',
        difficulty: 'Exam-Level',
        sourceType: 'PYQ-Based Practice',
      },
      {
        id: 'st-ex-7',
        prompt: 'Combine into one Simple Sentence using a Past Participle: "The radar unit was calibrated at dawn. It detected every low-flying drone."',
        options: [
          'Calibrating at dawn, every low-flying drone was detected.',
          'Calibrated at dawn, the radar unit detected every low-flying drone.',
          'Having calibrated at dawn, the radar unit detected every drone by itself.',
          'Because calibrated at dawn, the radar unit detected every drone.',
        ],
        correctIndex: 1,
        explanation: 'A passive past participle ("Calibrated at dawn,") cleanly modifies the matching subject "the radar unit" without dangling.',
        hindiNote: 'जब पहला कार्य Passive स्थिति दर्शाए ("was calibrated"), तो Simple वाक्य में "V3" ("Calibrated at dawn, the radar unit...") से शुरुआत करते हैं।',
        difficulty: 'Exam-Level',
        sourceType: 'Verified PYQ',
      },
    ],
  },
  {
    id: 'st-infinitive-gerund',
    pattern: 'Purpose / Too...That  <->  Infinitives (to + V1) & Gerunds',
    hindiLabel: 'Infinitive (to + V1) और Gerund द्वारा रूपांतरण',
    rule: 'Replace purpose clauses ("so that he might win") with an Infinitive ("to win / in order to win"), and convert "so... that... cannot" into "too... to + V1". Convert "that-clauses" used as subjects/objects into Gerund phrases.',
    examples: [
      {
        complex: 'The recruit trained hard so that he could clear the 1600m run.',
        simple: 'The recruit trained hard to clear the 1600m run.',
        explanation: 'Purpose clause converted to Infinitive of Purpose ("to clear").',
      },
      {
        complex: 'The fog was so dense that we could not see the runway.',
        simple: 'The fog was too dense for us to see the runway.',
        explanation: '"So...that...could not" cleanly becomes "too...for us to".',
      },
    ],
    exercises: [
      {
        id: 'st-ex-4',
        prompt: 'Transform into Simple Sentence: "The cipher is so complex that an amateur cannot decode it."',
        options: [
          'The cipher is too complex for an amateur to decode.',
          'The cipher is very complex for an amateur to decode it.',
          'Despite being complex, an amateur cannot decode the cipher.',
          'The cipher is complex enough to decode by an amateur.',
        ],
        correctIndex: 0,
        explanation: '"Too + adj + for + agent + to + V1" (note: omit redundant "it" at the end!).',
        hindiNote: '"So...that...cannot" को "too...to" में बदलते समय अंत में अनावश्यक "it" नहीं लगाया जाता।',
        difficulty: 'Exam-Level',
        sourceType: 'PYQ-Based Practice',
      },
      {
        id: 'st-ex-8',
        prompt: 'Convert into a Complex Sentence: "He is too honest to compromise on national security."',
        options: [
          'He is so honest that he cannot compromise on national security.',
          'He is very honest that he cannot compromise on national security.',
          'He is so honest to not compromise on national security.',
          'Although he is honest, he cannot compromise on national security.',
        ],
        correctIndex: 0,
        explanation: 'Simple "too + adj + to + V1" expands cleanly into Complex "so + adj + that + Subject + cannot + V1" ("so honest that he cannot compromise").',
        hindiNote: '"Too + adj + to + V1" को Complex बनाने के लिए "so + adj + that + Subject + cannot/will not + V1" का प्रयोग होता है।',
        difficulty: 'Basic',
        sourceType: 'PYQ-Based Practice',
      },
    ],
  },
];
