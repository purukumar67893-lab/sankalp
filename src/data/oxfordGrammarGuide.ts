export type OxfordGrammarPart =
  | 'Sentence and text'
  | 'Verb forms'
  | 'Infinitive, gerund and participles'
  | 'The noun phrase'
  | 'Adjectives, adverbs and prepositions'
  | 'Main clauses and sub clauses'
  | 'Word forms'
  | 'Appendix & Reference';

export interface OxfordGrammarChapter {
  id: string;
  chapter: number;
  title: string;
  part: OxfordGrammarPart;
  sectionRange: string;
  bookPage: number;
  pdfPage: number;
  summary: string;
  examRules: string[];
  relatedTopicId?:
    | 'tenses'
    | 'prepositions'
    | 'singular-plural'
    | 'pronouns'
    | 'has-have-had'
    | 'be-verbs'
    | 'sva'
    | 'parallelism'
    | 'confusing-words';
}

export interface OxfordGlossaryTerm {
  term: string;
  definition: string;
  ref?: string;
}

export const OXFORD_GRAMMAR_PARTS: OxfordGrammarPart[] = [
  'Sentence and text',
  'Verb forms',
  'Infinitive, gerund and participles',
  'The noun phrase',
  'Adjectives, adverbs and prepositions',
  'Main clauses and sub clauses',
  'Word forms',
  'Appendix & Reference',
];

export const OXFORD_GRAMMAR_PDF_PAGE_OFFSET = 7;

export const OXFORD_GRAMMAR_CHAPTERS: OxfordGrammarChapter[] = [
  // Part 1: Sentence and text
  {
    id: 'oxford-ch-1',
    chapter: 1,
    title: 'English grammar',
    part: 'Sentence and text',
    sectionRange: '§1–6',
    bookPage: 1,
    pdfPage: 8,
    summary:
      'Foundational framework of English grammar: morphemes, words, phrases, clauses, sentences, the eight word classes (noun, verb, adjective, adverb, preposition, determiner, pronoun, conjunction), and sentence elements (Subject, Verb, Object, Complement, Adverbial).',
    examRules: [
      '8 Word Classes (§3): Verbs, Nouns, Adjectives, Adverbs, Prepositions, Determiners, Pronouns, and Conjunctions — essential for CDS Parts of Speech (10 Qs per paper).',
      '5 Phrase Types (§4): Verb phrase, Noun phrase, Adjective phrase, Adverb phrase, and Prepositional phrase.',
      'Many words shift class by function (§3 Note): e.g., "back" (noun/verb/adverb/adjective), "round" (adj/prep/adv/noun/verb), "fast" (adj/adv).',
      'Closed vs Open Word Classes (§3(2)): Nouns, verbs, adjectives, and adverbs are open classes; determiners, pronouns, prepositions, and conjunctions are closed grammatical classes.',
    ],
    relatedTopicId: 'be-verbs',
  },
  {
    id: 'oxford-ch-2',
    chapter: 2,
    title: 'The simple sentence',
    part: 'Sentence and text',
    sectionRange: '§7–14',
    bookPage: 6,
    pdfPage: 13,
    summary:
      'Seven basic clause structures built from Subject, Verb, Object (Direct/Indirect), Complement (Subject/Object), and Adverbial, plus transitive vs intransitive pairs and apposition.',
    examRules: [
      'Transitive vs Intransitive traps (§8, §11(2)): "raise" (raised/raised) takes an object, while "rise" (rose/risen) does not; "lay" (laid/laid = put) takes an object, while "lie" (lay/lain = recline) takes none.',
      'Linking Verbs (§9): be, appear, become, feel, get, grow, look, remain, seem, smell, sound, stay, taste, turn link Subject to Complement (adjective or noun phrase — never adverb: "looks good", not *"looks well" unless health).',
      'Two Objects (§10): give/send/offer/lend/promise/show allow "give someone something" or "give something to someone"; buy/make/cook/find take "for" ("bought it for me"). Explain/suggest/describe CANNOT take indirect object without "to".',
      'Object Complement (§11): Verbs like call, elect, make, name, paint, find, consider take Object + Complement ("They elected him president" — no "as" after elect/appoint/make/name).',
    ],
    relatedTopicId: 'be-verbs',
  },
  {
    id: 'oxford-ch-3',
    chapter: 3,
    title: 'Statements, questions, imperatives and exclamations',
    part: 'Sentence and text',
    sectionRange: '§15–20',
    bookPage: 15,
    pdfPage: 22,
    summary:
      'Sentence types, performative verbs, standard negation, negative fronting inversion, double negatives, imperatives with question tags, and What/How exclamations.',
    examRules: [
      'Negative Fronting Inversion (§17(6c)): Negative or restrictive phrases at the start require auxiliary + subject inversion: "At no time did I...", "Under no circumstances should you...", "Never in my life have I...", "Seldom did they...", "Only in summer is...".',
      'Double Negatives (§17(5)): Words with negative force (hardly, scarcely, barely, seldom, rarely, fail, avoid, deny, prevent) must NOT be paired with "not/nothing/nobody" — use "any/anything/anybody".',
      'Imperative Tags (§19): Positive imperatives take "will you? / won\'t you? / would you? / can you? / could you?"; negative imperatives ("Don\'t forget") take "will you?"; "Let\'s..." takes "shall we?".',
      'Exclamations (§20): "How + adjective/adverb + S + V!" ("How cold it is!") vs "What + (a/an) + adj + noun + S + V!" ("What a lovely day!"). Negative-question exclamations ("Aren\'t you lucky!") also express strong surprise.',
      'Performative Verbs (§16(3)): First-person present verbs like "I apologize / I promise / I declare / I advise" perform the act simply by being stated.',
    ],
  },
  {
    id: 'oxford-ch-4',
    chapter: 4,
    title: 'Questions and answers',
    part: 'Sentence and text',
    sectionRange: '§21–35',
    bookPage: 25,
    pdfPage: 32,
    summary:
      'Yes/No and Wh-question formation, subject vs object wh-questions, stranded prepositions, who/whom/whose/which, negative questions, and question tags.',
    examRules: [
      'Subject Wh-Questions (§25): When who/what/which is the Subject, do NOT insert do/does/did ("Who saw the accident?", NOT *"Who did see...").',
      'Indirect Questions (§33): Embedded wh-questions keep normal statement word order (Subject before Verb): "Could you tell me what the rules are?" NOT *"...what are the rules?".',
      'Question Tags (§34): Positive statement -> negative tag; negative statement -> positive tag. Special traps: "I\'m late, aren\'t I?", "Everyone cheered, didn\'t they?", "Nobody called, did they?", "There were problems, weren\'t there?".',
      'Prepositions in Questions (§25(3)): Formal "To whom did you speak?" vs standard "Who did you speak to?".',
    ],
  },
  {
    id: 'oxford-ch-5',
    chapter: 5,
    title: 'Leaving out and replacing words',
    part: 'Sentence and text',
    sectionRange: '§36–45',
    bookPage: 42,
    pdfPage: 49,
    summary:
      'Avoiding repetition via ellipsis after auxiliaries or infinitive "to", short agreements ("So have I / Neither did we"), and pro-forms ("do so", "think so", "one/ones").',
    examRules: [
      'Short Agreements (§43(1)): "So + auxiliary + subject" agrees with a positive clause ("So have I"); "Neither/Nor + auxiliary + subject" agrees with a negative clause ("Neither can she").',
      'Clause Replacement (§43(3)): Use "so" after believe, expect, hope, imagine, suppose, think ("I think so"); use "not" for negative ("I hope not", "I don\'t think so").',
      'Ellipsis after "to" (§39): "You can go if you want to" (keep "to", drop repeated verb).',
      'Prop word "one / ones" (§44): Replaces countable nouns ("the red one", "the big ones"), never uncountable nouns ("some fresh milk", NOT *"a fresh one").',
    ],
    relatedTopicId: 'parallelism',
  },
  {
    id: 'oxford-ch-6',
    chapter: 6,
    title: 'Information and emphasis',
    part: 'Sentence and text',
    sectionRange: '§46–51',
    bookPage: 52,
    pdfPage: 59,
    summary:
      'End-focus, fronting, adverbial place inversion, empty subjects "there" and "it", and cleft sentences ("It was... who/that", "What... is").',
    examRules: [
      'Adverbial Place Inversion (§49(3)): With a place adverbial fronted and an intransitive/be verb, invert if subject is a noun ("On the table lay an old map", "Here comes the bus"), but NOT if subject is a pronoun ("Here it comes").',
      'Empty "there" Agreement (§50(2f)): Verb after "there" agrees with the following noun phrase ("There is a pen and two books" / "There are two books on the shelf").',
      'It-Cleft & Wh-Cleft (§51): "It was Captain Verma who led the patrol" and "What we need is discipline" highlight focus elements.',
    ],
  },
  {
    id: 'oxford-ch-7',
    chapter: 7,
    title: 'Spoken English and written English',
    part: 'Sentence and text',
    sectionRange: '§52–56',
    bookPage: 64,
    pdfPage: 71,
    summary:
      'Register differences between speech and formal writing, intonation/stress, contractions/weak forms, and punctuation rules (semicolons, colons, relative commas, hyphens, capitalization).',
    examRules: [
      'Comma Splices & Semicolons (§56(2)): Two independent clauses cannot be joined by a comma alone; use a semicolon, full stop, or conjunction.',
      'Commas in Relative Clauses (§56(3c)): No commas around identifying clauses ("The cadet who won..."); commas around adding/non-identifying clauses ("Major Rao, who won..., led the team").',
      'Hyphenation & Capitals (§56(5)–(6)): Compound modifiers before nouns are hyphenated ("a well-known author", "a five-year plan").',
    ],
  },

  // Part 2: Verb forms
  {
    id: 'oxford-ch-8',
    chapter: 8,
    title: 'The verb phrase',
    part: 'Verb forms',
    sectionRange: '§57–62',
    bookPage: 75,
    pdfPage: 82,
    summary:
      'Finite vs non-finite verb forms, strict auxiliary ordering, regular/irregular forms, and the critical distinction between action verbs and non-continuous state verbs.',
    examRules: [
      'Strict Auxiliary Order (§60(2)): Always follows Modal + Perfect (have + V3) + Continuous (be + V-ing) + Passive (be + V3) — e.g. "might have been being watched".',
      'State Verbs NEVER Continuous (§62): adore, be, believe, belong to, consist of, contain, depend on, deserve, dislike, doubt, envy, exist, hate, know, lack, like, love, matter, mean, need, owe, own, possess, prefer, resemble, seem, understand, want, wish.',
      'Dual-Meaning Verbs (§62): "have" (possess = simple; experience/eat = continuous), "think" (opinion = simple; consider = continuous), "smell/taste/look/appear/weigh/measure" (state = simple; deliberate action = continuous).',
    ],
    relatedTopicId: 'be-verbs',
  },
  {
    id: 'oxford-ch-9',
    chapter: 9,
    title: 'Verb tenses and aspects',
    part: 'Verb forms',
    sectionRange: '§63–69',
    bookPage: 82,
    pdfPage: 89,
    summary:
      'Present, past, and perfect aspects: habits vs ongoing actions, Present Perfect vs Past Simple with time markers, Past Continuous interruptions, and Past Perfect sequencing.',
    examRules: [
      'Present Perfect vs Past Simple (§65): Definite past time ("yesterday, in 2022, two hours ago, last week") ALWAYS requires Past Simple, NEVER Present Perfect ("I met him yesterday", NOT *"I have met him yesterday").',
      'Present Perfect Continuous vs Simple (§67): Use continuous for "how long" ongoing duration ("has been raining for two hours"); use simple for "how many / how much" completed results ("has written three letters").',
      'Past Perfect Sequencing (§68): Earlier of two past actions uses "had + V3"; pairs with "hardly/scarcely... when" and "no sooner... than".',
      'Since-Clause Tense Rule (§65(3)): "It is/has been three years since we last met" (Past Simple inside the "since" clause).',
    ],
    relatedTopicId: 'tenses',
  },
  {
    id: 'oxford-ch-10',
    chapter: 10,
    title: 'The future',
    part: 'Verb forms',
    sectionRange: '§70–81',
    bookPage: 95,
    pdfPage: 102,
    summary:
      'All future-time structures: will/shall, going to, present continuous/simple schedules, future continuous, "be to", present simple in sub-clauses, and future perfect.',
    examRules: [
      'Present Simple in Time & Conditional Clauses (§77): After when, while, before, after, until, till, as soon as, by the time, if, unless — use Present Simple/Perfect for future time, NEVER "will" ("I will call you when she arrives").',
      'Will vs Going to (§71–74): "will" for instant decisions/predictions; "be going to" for prior intentions and present evidence; Present Continuous for fixed personal arrangements; Present Simple for timetables.',
      'Future Continuous (§75): Routine/inevitable future course ("Will you be passing the depot?") or polite enquiry about plans without pressure.',
      'Future Perfect (§79): "By next month, the regiment will have completed ten years here" (pairs with "by + future time").',
      '"Be to", "Due to" & "Was to have done" (§76, §78, §80): Official orders ("The envoy is to visit..."), scheduled arrival ("due to land"), and unfulfilled past plan ("The convoy was to have left at dawn, but fog intervened").',
    ],
    relatedTopicId: 'tenses',
  },
  {
    id: 'oxford-ch-11',
    chapter: 11,
    title: 'Be, have and do',
    part: 'Verb forms',
    sectionRange: '§82–89',
    bookPage: 104,
    pdfPage: 111,
    summary:
      'Full and auxiliary uses of be, have, and do; "been vs gone"; "have (got)" for possession vs action; empty-verb expressions; and core "do vs make" collocations.',
    examRules: [
      'Been vs Gone (§84(6)): "She has gone to Pune" (still there); "She has been to Pune" (visited and returned).',
      'Never use "be" before state verbs (§84(5) Note b): "I agree / belong / depend", NEVER *"I am agree / I am belong to".',
      'Have (got) Possession vs Action (§85–86): Do not use "have got" or continuous for possession ("She has a car"); DO use continuous for actions ("They are having lunch / having a tough time").',
      'Empty Verbs & Do vs Make (§87, §89): "do" for work/tasks/harm/favour/duty/research; "make" for creation/speech/decisions/mistakes/noise/progress/arrangements.',
    ],
    relatedTopicId: 'has-have-had',
  },
  {
    id: 'oxford-ch-12',
    chapter: 12,
    title: 'Modal verbs',
    part: 'Verb forms',
    sectionRange: '§90–102',
    bookPage: 113,
    pdfPage: 120,
    summary:
      'Form and meaning of modal auxiliaries: necessity, obligation, permission, certainty, possibility, ability, habits, and key past-modal contrasts.',
    examRules: [
      'Modal Grammar (§91): Followed by bare infinitive (except "ought to"), no -s in 3rd person, and NEVER two modals together (*"will can" -> "will be able to", *"might must" -> "might have to").',
      'Needn\'t have done vs Didn\'t need to (§92(3c)): "needn\'t have bought" = bought it, but it proved unnecessary; "didn\'t need to buy" = knew it was unnecessary so probably didn\'t buy it.',
      'Mustn\'t vs Needn\'t (§92(4)): "mustn\'t" = prohibition; "needn\'t / don\'t have to" = lack of obligation.',
      'Could vs Was able to (§98(3)): Use "was/were able to" (or managed to) for a single successful achievement in the past ("He was able to swim ashore"); "couldn\'t" works for any negative.',
      'Used to vs Be used to (§100(2c)): "used to + V1" = past discontinued habit; "be/get used to + V-ing/noun" = accustomed to.',
    ],
  },
  {
    id: 'oxford-ch-13',
    chapter: 13,
    title: 'The passive',
    part: 'Verb forms',
    sectionRange: '§103–114',
    bookPage: 130,
    pdfPage: 137,
    summary:
      'Active-to-passive transformations across tenses, verbs that cannot take passive, prepositional/phrasal passives, two-object passives, reporting passives, causatives, and active gerunds with passive meaning.',
    examRules: [
      'No-Passive Verbs (§104(6)): Intransitive verbs (happen, arrive, die, sleep) and state verbs like have, lack, resemble, seem, suit, fit, become CANNOT be made passive.',
      'Bare Infinitive -> To-Infinitive in Passive (§110(1b)): Active "They made us wait" becomes Passive "We were made TO wait" ("let" usually changes to "allowed to").',
      'Keep Prepositions Attached (§105(3)): "The bridge was blown up", "The patient is being looked after", "She was laughed at".',
      'Reporting Passive (§109): "People say he is brave" -> "It is said that he is brave" OR "He is said to be brave".',
      'Gerund with Passive Sense (§113(1)): After need, want, require, deserve -> "The rifle needs cleaning" (= needs to be cleaned).',
    ],
  },

  // Part 3: Infinitive, gerund and participles
  {
    id: 'oxford-ch-14',
    chapter: 14,
    title: 'The infinitive',
    part: 'Infinitive, gerund and participles',
    sectionRange: '§115–127',
    bookPage: 144,
    pdfPage: 151,
    summary:
      'Continuous/perfect/passive infinitives, verb + to-infinitive vs gerund patterns, meaning-changing pairs, object + to-infinitive, for/of structures, and bare infinitive triggers.',
    examRules: [
      'Meaning-Changing Pairs (§121): "stop + to V" (pause to do) vs "stop + V-ing" (quit); "remember/forget + to V" (task ahead) vs "+ V-ing" (past memory); "try + to V" (attempt) vs "+ V-ing" (experiment).',
      'Advise / Allow / Permit / Recommend (§121(1) Note f): Without object -> "+ V-ing" ("We advise booking early"); WITH object -> "+ obj + to-V" ("We advise you to book early").',
      '"Suggest" Rule (§122(2b)): NEVER takes object + to-infinitive (*"He suggested me to go" is WRONG); use "suggested that I (should) go" or "suggested going".',
      'Bare Infinitive Triggers (§127): Modals, had better, would rather/sooner, make/let/have (active), help, see/hear (complete action), why not, rather than, except/but.',
    ],
  },
  {
    id: 'oxford-ch-15',
    chapter: 15,
    title: 'The gerund',
    part: 'Infinitive, gerund and participles',
    sectionRange: '§128–133',
    bookPage: 159,
    pdfPage: 166,
    summary:
      'Gerund (-ing noun) functions as subject, object, complement, possessive subject + gerund, fixed expressions ("worth", "no good"), and preposition + gerund rules.',
    examRules: [
      'Preposition + Gerund ALWAYS (§132(1)): After ANY preposition, use V-ing, NEVER a to-infinitive — high-frequency CDS traps where "to" is a preposition: "look forward to meeting", "accustomed to working", "object to paying", "used to driving", "with a view to improving", "in addition to", "be committed/devoted/prone/addicted to + V-ing".',
      'Verb + Preposition + Gerund (§132(2)): insist on, apologize for, succeed in, prevent/stop someone from, accuse someone of, congratulate on.',
      'Possessive Subject before Gerund (§130(2)): Formal exam grammar prefers possessive before gerund ("Do you mind MY opening the window?", "I appreciate HIS helping us").',
      'Fixed Gerund Expressions (§131(2)): "It\'s no use / no good worrying", "There\'s no point in waiting", "It\'s worth visiting" (passive sense: "worth reading").',
    ],
  },
  {
    id: 'oxford-ch-16',
    chapter: 16,
    title: 'Participles',
    part: 'Infinitive, gerund and participles',
    sectionRange: '§134–140',
    bookPage: 167,
    pdfPage: 174,
    summary:
      'Active (-ing) and passive (-ed) participles, unattached/dangling participle errors, prenominal participles, verbs of perception, and participle clauses of time/reason/condition.',
    examRules: [
      'Dangling / Unattached Participle Rule (§136(2)): The implied subject of an opening participle clause MUST match the main clause subject ("Walking down the road, I saw..." NOT *"Walking down the road, a snake bit me"). Exceptions: considering, regarding, following, generally/strictly speaking.',
      'Perception Verbs (§140): "see/hear/watch/notice + object + bare infinitive" = witnessed the whole event ("I saw him cross the road"); "+ V-ing" = witnessed it in progress ("I saw him crossing").',
      'Perfect Participle (§139(2)): "Having finished the drill, the cadets marched back" shows clear earlier completion.',
      'Special Past Participles (§137): sunken ship, fallen leaves, swollen ankle, molten lava, proven fact.',
    ],
  },

  // Part 4: The noun phrase
  {
    id: 'oxford-ch-17',
    chapter: 17,
    title: 'Nouns and noun phrases',
    part: 'The noun phrase',
    sectionRange: '§141–149',
    bookPage: 175,
    pdfPage: 182,
    summary:
      'Noun phrase modifier order, countable vs uncountable exam trap list, plural compound nouns, possessive "\'s" vs "of", double possessives, and singular noun modifiers.',
    examRules: [
      'Uncountable Exam Trap List (§144(4b)): NEVER add -s or a/an to: accommodation, advice, baggage, behaviour, bread, damage (vs damages = compensation), equipment, evidence, furniture, homework, information, jewellery, knowledge, luggage, machinery, news, permission, progress, proof, research, rubbish, scenery, traffic, travel, weather, work (vs works = factory). Use "a piece of advice/information/equipment".',
      'Plural of Compound Nouns (§145(1c)): Pluralize the head noun — mothers-in-law, passers-by, runners-up, commanders-in-chief, men-of-war, women doctors (both plural when first word is man/woman).',
      'Singular Noun Modifiers (§147(5)): Nouns modifying other nouns stay singular even with numbers: "a two-hour march", "a five-rupee note", "a ten-year-old boy". Exceptions: sports shop, customs officer, arms race, savings account.',
      'Joint vs Separate Possession (§146(3b)): "Rohit and Amit\'s room" (shared room) vs "Rohit\'s and Amit\'s rooms" (separate rooms); Double possessive: "a friend of my brother\'s".',
    ],
    relatedTopicId: 'singular-plural',
  },
  {
    id: 'oxford-ch-18',
    chapter: 18,
    title: 'Agreement',
    part: 'The noun phrase',
    sectionRange: '§150–157',
    bookPage: 191,
    pdfPage: 198,
    summary:
      'Subject-verb agreement rules: Rule of Proximity, additive connectors, quantities/titles, "a number of vs the number of", pair nouns, plural-in-form singular nouns, and collective/group nouns.',
    examRules: [
      'Rule of Proximity (§152(2, 4)): With "or", "either...or", "neither...nor", and "not only...but also", the verb agrees with the NEARER subject ("Neither the commander nor the cadets WERE ready").',
      'First-Subject Rule (§152(4)): With "as well as", "together with", "along with", "accompanied by", "in addition to", "besides", verb agrees with the FIRST subject ("The captain, as well as his men, WAS decorated").',
      'A number of vs The number of (§153(2)): "A number of cadets ARE absent" (plural) vs "The number of cadets IS increasing" (singular).',
      'Singular despite -s (§154(2)): news, mathematics, physics, statistics, politics, economics, ethics, athletics, gymnastics, billiards, measles, mumps take SINGULAR verbs.',
      'Pair Nouns (§155): binoculars, glasses, jeans, pants, pliers, pyjamas, scales, scissors, shorts, spectacles, tights, trousers, tweezers take PLURAL verbs unless preceded by "a pair of" ("A pair of scissors IS...").',
      'Collective / Group Nouns (§156): army, audience, committee, crew, family, government, jury, staff, team take SINGULAR when acting as one unit ("The jury has reached its verdict") and PLURAL when acting individually ("The jury are divided in their opinions"). Police, people, cattle, poultry are ALWAYS plural.',
    ],
    relatedTopicId: 'sva',
  },
  {
    id: 'oxford-ch-19',
    chapter: 19,
    title: 'The articles: a/an and the',
    part: 'The noun phrase',
    sectionRange: '§158–172',
    bookPage: 198,
    pdfPage: 205,
    summary:
      'Pronunciation rule for a/an, specific vs general reference, zero article with institutions/transport/meals/abstract nouns, and geographical names taking "the".',
    examRules: [
      'Sound, Not Spelling (§159): "a university / European / union / useful tool / one-rupee coin" (consonant /j/ or /w/ sound); "an hour / honest officer / heir / MA / NCC cadet" (vowel sound).',
      'Institutions Purpose vs Building (§168): Zero article for primary purpose ("go to school/hospital/prison/church/bed") vs "the" for visiting the building ("went to the hospital to visit him").',
      'Means of Transport (§168(4)): "by train / by air / by sea / on foot" (zero article), vs "in a car / on the 8:15 train".',
      'Geographical "the" (§171): Use "the" with plural/republic/kingdom countries (the USA, the UK, the Netherlands, the Philippines), mountain ranges (the Himalayas), rivers, seas, oceans, deserts, and newspapers; NO "the" with single peaks (Mount Everest), single islands, lakes, continents, or most countries.',
    ],
  },
  {
    id: 'oxford-ch-20',
    chapter: 20,
    title: 'Possessives and demonstratives',
    part: 'The noun phrase',
    sectionRange: '§173–175',
    bookPage: 213,
    pdfPage: 220,
    summary:
      'Possessive determiners vs pronouns (its vs it\'s), articles with parts of the body, "on my own" vs "of my own", and this/that/these/those distance & reference.',
    examRules: [
      'Its vs It\'s (§174(1) Note): "its" = possessive determiner ("The unit lost its flag"); "it\'s" = "it is" or "it has".',
      'No Possessive Determiner + Article Together (§174): Never *"a my friend" — say "a friend of mine" or "one of my friends".',
      'Body Parts (§174(2)): Use "the" after preposition + person object ("hit him on the shoulder", "took her by the arm"), possessive otherwise ("hurt his knee").',
    ],
    relatedTopicId: 'pronouns',
  },
  {
    id: 'oxford-ch-21',
    chapter: 21,
    title: 'Quantifiers',
    part: 'The noun phrase',
    sectionRange: '§176–182',
    bookPage: 219,
    pdfPage: 226,
    summary:
      'Usage contrasts among much/many/a lot of, few/a few/little/a little, all/whole/most/none, both/either/neither, each/every, some/any/no, and "another".',
    examRules: [
      'Few / A few / The few vs Little / A little / The little (§177): "few / little" = hardly any (negative); "a few / a little" = some (positive); "the few / the little" = whatever small number/amount exists. Few = countable plural; Little = uncountable.',
      'Both / Either / Neither (2 items) vs All / Any / None (3+ items) (§178): "Neither of the two candidates" (2) vs "None of the five candidates" (3+).',
      'Each vs Every (§178(5)): "Each" can stand alone or take "of" ("Each of them") and refers to 2+; "Every" is always a determiner for 3+ and pairs with "almost" ("almost every cadet", NOT *"almost each").',
      'Another + Number + Plural (§180(3b)): "another three days", "another twenty kilometres" (treats quantity as a single period/unit).',
    ],
  },
  {
    id: 'oxford-ch-22',
    chapter: 22,
    title: 'Pronouns',
    part: 'The noun phrase',
    sectionRange: '§183–189',
    bookPage: 233,
    pdfPage: 240,
    summary:
      'Subject vs object case (including after "between/but/except/than/as"), pronoun ordering, reflexive vs reciprocal pronouns, generic "one", and indefinite pronouns.',
    examRules: [
      'Case After Prepositions (§184(1c)): Always OBJECT pronoun after prepositions including "between" and "except": "between you and ME" (NEVER *"between you and I"), "everyone except HIM".',
      'Pronoun Ordering (2-3-1 vs 1-2-3): Good/neutral actions -> 2nd, 3rd, 1st ("You, he and I will attend"); faults/confessions or plural -> 1st, 2nd, 3rd ("I, you and he are to blame"; "We, you and they").',
      'Reflexive Traps (§186): Verbs like "enjoy, avail, exert, pride, acquit, absent, resign" take a reflexive when no other object is given ("enjoyed ourselves", "availed himself OF the chance"). Never use reflexive alone as Subject (*"Myself Rahul" is WRONG).',
      'Each other (2) vs One another (3+) (§186(4)): Reciprocal pronouns are distinct from plural reflexives ("They blamed each other" vs "They blamed themselves").',
      'Generic "One" Consistency (§185(2)): If a sentence begins with "One", keep "one / one\'s / oneself" throughout ("One must do ONE\'S duty", NOT *"his duty").',
    ],
    relatedTopicId: 'pronouns',
  },
  {
    id: 'oxford-ch-23',
    chapter: 23,
    title: 'Numbers and measurements',
    part: 'The noun phrase',
    sectionRange: '§190–196',
    bookPage: 245,
    pdfPage: 252,
    summary:
      'Cardinals, ordinals, fractions, decimals, percentages, telling the time, dates, and exact vs approximate large-number plurals.',
    examRules: [
      'Exact vs Approximate Numbers (§191(3)): Definite numeral + hundred/thousand/million/dozen stays SINGULAR ("three hundred cadets", "two dozen apples"); indefinite plural takes -s + of ("hundreds of cadets", "dozens of files").',
      'Ordinal before Cardinal: "the first three chapters" (NOT *"the three first chapters").',
      'Fraction Agreement: "One-third of the syllabus IS covered" (singular noun -> singular verb); "Two-thirds of the cadets ARE present" (plural noun -> plural verb).',
    ],
    relatedTopicId: 'singular-plural',
  },

  // Part 5: Adjectives, adverbs and prepositions
  {
    id: 'oxford-ch-24',
    chapter: 24,
    title: 'Adjectives',
    part: 'Adjectives, adverbs and prepositions',
    sectionRange: '§197–204',
    bookPage: 251,
    pdfPage: 258,
    summary:
      'Attributive-only vs predicative-only adjectives, position-dependent meaning shifts, strict adjective ordering, -ing vs -ed participles, and "the + adjective" groups.',
    examRules: [
      'Attributive-Only vs Predicative-Only (§200): Chief, elder, former, inner, main, mere, only, outer, principal, sheer, sole, upper, utter only precede nouns. Asleep, awake, alive, afraid, ashamed, alone, alike only follow linking verbs (*"an asleep child" is WRONG -> "a sleeping child").',
      'Meaning by Position (§201(2)): "the present members" (current) vs "the members present" (attending); "the concerned officer" (worried) vs "the officer concerned" (involved).',
      'OSASCOMP Adjective Order (§202): Opinion -> Size -> Quality -> Age -> Shape -> Colour -> Participle -> Origin -> Material -> Type -> Purpose ("a lovely small old round red French wooden table").',
      '"The + Adjective" (§204): "the poor, the wounded, the brave, the unemployed" refer to groups and ALWAYS take PLURAL verbs ("The wounded were evacuated").',
    ],
  },
  {
    id: 'oxford-ch-25',
    chapter: 25,
    title: 'Adverbials',
    part: 'Adjectives, adverbs and prepositions',
    sectionRange: '§205–216',
    bookPage: 260,
    pdfPage: 267,
    summary:
      'Adverb formation, tricky -ly vs non-ly pairs, M-P-T end-position order, mid-position adverbs, still/yet/already, degree modifiers, and focus/linking adverbs.',
    examRules: [
      'Adjectives ending in -ly (§207(2)): friendly, lovely, lonely, lively, silly, cowardly, miserly are ADJECTIVES, not adverbs! To modify a verb use "in a friendly/cowardly manner", NEVER *"acted cowardly" or *"friendlily".',
      'Meaning Pairs (§207(5)): hard (effort) vs hardly (scarcely); late (not early) vs lately (recently); near (close) vs nearly (almost); high (altitude) vs highly (very much); most (superlative) vs mostly (mainly).',
      'End-Position M-P-T Order (§208(4)): Manner -> Place -> Time ("spoke clearly at the parade yesterday"); after movement verbs (go/come/arrive), Place precedes Manner.',
      'Very vs Much (§212): "very" modifies positive adjectives & -ing participles ("very interesting"); "much / far" modifies comparatives ("much better") and passive past participles ("much appreciated", exceptions: very tired/pleased/surprised/interested).',
    ],
  },
  {
    id: 'oxford-ch-26',
    chapter: 26,
    title: 'Comparison',
    part: 'Adjectives, adverbs and prepositions',
    sectionRange: '§217–222',
    bookPage: 278,
    pdfPage: 285,
    summary:
      'Comparative and superlative rules, Latin -ior adjectives taking "to", fewer vs less, double comparatives, "more X than Y" for two qualities in one subject, and parallel comparison structures.',
    examRules: [
      'Latin Comparatives take "to" (§221(1) Note): senior, junior, superior, inferior, prior, anterior, posterior, preferable ALWAYS take "to", NEVER "than", and NEVER take "more" (*"more superior than" -> "superior to").',
      'Fewer vs Less (§220(2)): "fewer" with plural countables ("fewer mistakes"); "less" with uncountables ("less time / less traffic").',
      'Two Qualities in One Person (§218(2a) Note d): Use "more + adj1 + than + adj2", never -er ("He is MORE brave than wise", NOT *"braver than wise").',
      'Double Comparative Error & Parallel Escalation (§222): Never *"more taller". Use "The + comparative..., the + comparative..." ("The higher you climb, the colder it gets").',
      'Farther (distance) vs Further (additional/metaphorical) & Elder (family only, no "than") vs Older (§218(5)).',
    ],
    relatedTopicId: 'parallelism',
  },
  {
    id: 'oxford-ch-27',
    chapter: 27,
    title: 'Prepositions',
    part: 'Adjectives, adverbs and prepositions',
    sectionRange: '§223–229',
    bookPage: 286,
    pdfPage: 293,
    summary:
      'Preposition + gerund/noun rules, spatial prepositions (at/on/in, between/among, across/through), time prepositions (for/since, by/until, no prep before next/last), and fixed idioms.',
    examRules: [
      'Between vs Among (§226(8)): "between" for two or clearly distinct named entities ("treaty between India, Japan and Australia"); "among" for a general group of 3+.',
      'For vs Since (§227(5)): "for" + duration ("for three years"); "since" + starting point ("since 2022 / since Monday").',
      'Zero Preposition Before Time Modifiers (§227(2)): Omit at/on/in before this, last, next, every, yesterday, today, tomorrow ("See you next Friday", NOT *"on next Friday").',
      'Time Distinctions (§229): "in time" (before deadline / early enough) vs "on time" (punctual); "at the end" (final point) vs "in the end" (finally); "beside" (next to) vs "besides" (in addition to).',
      'Beside vs Besides & Into (motion) vs In (position) (§225).',
    ],
    relatedTopicId: 'prepositions',
  },
  {
    id: 'oxford-ch-28',
    chapter: 28,
    title: 'Phrasal verbs and patterns with prepositions',
    part: 'Adjectives, adverbs and prepositions',
    sectionRange: '§230–237',
    bookPage: 302,
    pdfPage: 309,
    summary:
      'Word order with phrasal vs prepositional verbs, verbs that take NO preposition, fixed verb + preposition, adjective + preposition, and noun + preposition collocations.',
    examRules: [
      'Pronoun Word Order (§231(4)): Separable phrasal verb puts pronoun BEFORE particle ("put it off", NOT *"put off it"); prepositional verb keeps pronoun AFTER ("look after it", NOT *"look it after").',
      'Verbs Taking NO Preposition (§233(4)): accompany, answer, approach, attack, control, demand, describe, discuss, emphasize, enter (place), investigate, lack, marry (active), obey, order, reach, resemble, resist, sign, violate — NEVER *"discuss about", *"enter into the room", *"resemble to", *"comprise of" (active).',
      'Core Fixed Prepositions (§233–237): die OF (disease) vs die FROM (wound/cause); angry WITH (person) / AT (thing); agree WITH (person) / TO (proposal) / ON (plan); differ FROM (unlike) / WITH (disagree); senior/inferior/preferable TO; key/solution/answer TO; rise/increase/decrease IN; reason FOR.',
      '3-Word Phrasal-Prepositional Verbs (§235): put up with, look forward to (+ V-ing), run out of, live up to, do away with, make up for.',
    ],
    relatedTopicId: 'prepositions',
  },

  // Part 6: Main clauses and sub clauses
  {
    id: 'oxford-ch-29',
    chapter: 29,
    title: 'Sentences with more than one clause',
    part: 'Main clauses and sub clauses',
    sectionRange: '§238–242',
    bookPage: 317,
    pdfPage: 324,
    summary:
      'Coordination vs subordination, Sequence of Tenses, "wish / if only", unreal past ("It\'s high time...", "as if"), and the formal Subjunctive mood.',
    examRules: [
      'Sequence of Tenses (§241(1)): Past main verb requires past tense in the subordinate clause ("He said he was ready") UNLESS stating a universal truth or scientific law ("The teacher said the earth revolves round the sun").',
      'Unreal Past Triggers (§241(2)–(3)): "It is (high/about) time + Past Simple" ("It\'s high time we left"); "I wish / If only + Past Simple" (present regret) or "+ Past Perfect" (past regret); "as if / as though + were/had".',
      'Mandative Subjunctive (§242): After insist, suggest, recommend, propose, demand, essential, imperative, vital -> use bare infinitive regardless of subject ("The commander ordered that the sentry BE relieved").',
    ],
    relatedTopicId: 'tenses',
  },
  {
    id: 'oxford-ch-30',
    chapter: 30,
    title: 'And, or, but, so etc',
    part: 'Main clauses and sub clauses',
    sectionRange: '§243–247',
    bookPage: 323,
    pdfPage: 330,
    summary:
      'Coordinating conjunctions, strict parallelism with correlative pairs, concession ("although/though" vs "in spite of/despite"), and contrast/result connectors.',
    examRules: [
      'Strict Correlative Pairing & Parallelism (§244): Always pair "both...and", "either...or", "neither...nor", "not only...but also", "scarcely/hardly...when", "no sooner...than", "although/though...yet/comma (NEVER but)". Place correlatives directly before grammatically equal units.',
      'Despite vs In spite of (§246(4)): "In spite of" takes "of"; "Despite" NEVER takes "of" (*"Despite of rain" is WRONG -> "Despite the rain"). Both take noun/gerund, whereas "although/even though" take a full clause.',
      'So...that vs Such...that (§247(3)): "so + adj/adv + that" ("so fast that...") vs "such + (a/an) + adj + noun + that" ("such a brave act that...").',
    ],
    relatedTopicId: 'parallelism',
  },
  {
    id: 'oxford-ch-31',
    chapter: 31,
    title: 'Adverbial clauses',
    part: 'Main clauses and sub clauses',
    sectionRange: '§248–254',
    bookPage: 327,
    pdfPage: 334,
    summary:
      'Adverbial clauses of time, reason (because/since/as/for), purpose (so that/in order to/lest), result, manner, and contrast/concession (whoever/however/no matter).',
    examRules: [
      'No sooner... than & Hardly/Scarcely... when (§250(5)): When fronted, invert auxiliary before subject ("No sooner HAD the whistle blown THAN the troops charged"; "Hardly HAD he arrived WHEN it rained").',
      'Lest + should (§252): "Lest" is already negative (never pair with "not") and takes "should + V1" or bare subjunctive ("Walk carefully lest you should fall").',
      'Because vs Because of / Due to (§251): "because/since/as" introduce a clause (S + V); "because of / due to / owing to" introduce a noun phrase. Also never pair "The reason why... is because" -> use "The reason is THAT...".',
    ],
  },
  {
    id: 'oxford-ch-32',
    chapter: 32,
    title: 'Conditional clauses',
    part: 'Main clauses and sub clauses',
    sectionRange: '§255–259',
    bookPage: 333,
    pdfPage: 340,
    summary:
      'Zero, First, Second, Third, and Mixed conditionals; inverted conditionals omitting "if"; and unless, provided (that), in case vs if, and "but for".',
    examRules: [
      'Conditional Types 0–3 (§257): Type 1: If + Present Simple -> will + V1; Type 2: If + Past Simple / were -> would + V1; Type 3: If + had + V3 -> would have + V3 (NEVER *"If I would have known...").',
      'Inverted Conditionals without "if" (§258(3)): "Should you need help...", "Were I in command...", "Had they arrived earlier, they would have caught the convoy".',
      'Unless = If... not (§259(4)): NEVER put "not" inside an "unless" clause (*"Unless you do not work hard" -> "Unless you work hard").',
      'In case vs If (§259(6)): "Take a torch in case it gets dark" (precaution beforehand) vs "Call me if it gets dark". "Supposing/If" never pair together (*"Suppose if").',
    ],
    relatedTopicId: 'tenses',
  },
  {
    id: 'oxford-ch-33',
    chapter: 33,
    title: 'Noun clauses',
    part: 'Main clauses and sub clauses',
    sectionRange: '§260–262',
    bookPage: 341,
    pdfPage: 348,
    summary:
      'That-clauses, wh-clauses, if/whether clauses as subject, object, complement, or apposition, transferred negation, and "the fact that".',
    examRules: [
      'Whether vs If (§261(3)): Use "whether" (NOT "if") after prepositions ("depends on whether..."), before to-infinitives ("decided whether to go"), as subject ("Whether he succeeds is uncertain"), and directly before "or not" ("whether or not").',
      'Preposition + Noun Clause (§262(5)): Prepositions CANNOT directly precede a "that"-clause (*"insisted on that..." -> "insisted that..." or "insisted on the fact that...").',
      'Transferred Negation (§262(1b)): Standard English prefers "I don\'t think he is coming" rather than "I think he isn\'t coming".',
    ],
  },
  {
    id: 'oxford-ch-34',
    chapter: 34,
    title: 'Direct and indirect speech',
    part: 'Main clauses and sub clauses',
    sectionRange: '§263–270',
    bookPage: 346,
    pdfPage: 353,
    summary:
      'Reporting verbs (say vs tell vs ask), tense backshift and no-backshift exceptions, time/place shifts, indirect questions, and reporting commands/requests/advice.',
    examRules: [
      'Say vs Tell (§266): "tell" MUST take a personal object without "to" ("He told ME that...", never *"told to me"); "say" takes no object or "to + person" ("He said to me that...").',
      'Reported Questions Word Order (§269): Drop "do/does/did", keep Subject BEFORE Verb, use "if/whether" for yes/no questions, and NEVER use "that" before a wh-word (*"asked that where..." is WRONG).',
      'Time & Distance Shifts (§267(2)): now->then, today->that day, yesterday->the previous day/day before, tomorrow->the next/following day, ago->before, here->there, this->that.',
      'Reporting Imperatives (§270): "ordered/requested/advised/warned + object + (not) to + V1".',
    ],
  },
  {
    id: 'oxford-ch-35',
    chapter: 35,
    title: 'Relative clauses',
    part: 'Main clauses and sub clauses',
    sectionRange: '§271–281',
    bookPage: 356,
    pdfPage: 363,
    summary:
      'Identifying (defining) vs adding (non-defining) relative clauses, who/whom/whose/which/that, "that"-only triggers, preposition + whom/which, participle/infinitive relatives, and "what" vs "that/which".',
    examRules: [
      'Identifying vs Adding (§272–274): Adding clauses take commas, CANNOT use "that", and CANNOT omit the object pronoun. Identifying clauses take NO commas and allow "that" or omitting object pronouns.',
      '"That"-Only Triggers: After superlatives ("the best cadet that..."), all, only, same, any, nothing, everything, and mixed person+thing antecedents.',
      'Preposition + Relative Pronoun (§274(3)): Preposition CANNOT come before "that" or "who" — must use "whom" or "which" ("the officer to WHOM I spoke", "the base in WHICH we stayed").',
      '"What" = "the thing(s) which" (§280): Never use "what" after an explicit antecedent (*"everything what he said" -> "everything THAT he said"; "What he said was true").',
      'Sentence-Relative "which" (§278): Refers to the whole preceding clause ("He passed the SSB, which delighted his family").',
    ],
    relatedTopicId: 'pronouns',
  },

  // Part 7: Word forms
  {
    id: 'oxford-ch-36',
    chapter: 36,
    title: 'Word-building',
    part: 'Word forms',
    sectionRange: '§282–288',
    bookPage: 367,
    pdfPage: 374,
    summary:
      'Compounding, negative/meaning prefixes (un-/in-/im-/il-/ir-/dis-/mis-/re-), derivational suffixes for nouns/verbs/adjectives/adverbs, spelling/sound shifts (advise/advice), stress shifts, and nationality words.',
    examRules: [
      'Noun vs Verb Pairs (§286): advice (n) / advise (v); practice (n) / practise (v GB); licence (n) / license (v); device (n) / devise (v); prophecy (n) / prophesy (v); belief (n) / believe (v); effect (n) / affect (v).',
      'Negative Prefixes (§284): il- before l (illegal), im- before b/m/p (impossible, immature), ir- before r (irregular), in-/un-/dis- elsewhere (disobey, unable, inaccurate).',
      'Stress-Shift Dual-Class Words (§287(2)): \'record (n) vs re\'cord (v), \'conduct (n) vs con\'duct (v), \'object (n) vs ob\'ject (v), \'protest (n) vs pro\'test (v).',
    ],
    relatedTopicId: 'confusing-words',
  },
  {
    id: 'oxford-ch-37',
    chapter: 37,
    title: 'Word endings: pronunciation and spelling',
    part: 'Word forms',
    sectionRange: '§289–294',
    bookPage: 376,
    pdfPage: 383,
    summary:
      'Rules for -s/-es, -ed (/t/, /d/, /ɪd/), -ing, -er/-est endings; silent-e retention vs dropping; consonant doubling in stressed syllables; and y -> i changes.',
    examRules: [
      'Final -e Exceptions (§292): Drop -e before vowel suffixes (hoping, writing), EXCEPT keep -e in "changeable, manageable, noticeable, courageous" (soft c/g) and "dyeing, singeing"; drop -e in "argument, truly, wholly, awful, ninth".',
      'Consonant Doubling (§293): Double final consonant only when final syllable is stressed + single vowel + single consonant (begin->beginning, occur->occurred, stop->stopped; NOT *benefitted or *developped -> benefited, developed).',
      'y -> i Rule (§294): Consonant + y changes to i (try->tries, happy->happily, beauty->beautiful); vowel + y stays y (play->played, obey->obeyed).',
    ],
  },
  {
    id: 'oxford-ch-38',
    chapter: 38,
    title: 'Irregular noun plurals',
    part: 'Word forms',
    sectionRange: '§295–298',
    bookPage: 380,
    pdfPage: 387,
    summary:
      'Vowel-change plurals, -f/-fe -> -ves vs -fs exceptions, unchanged singular/plural nouns, and Greek/Latin singular-plural pairs frequently tested in CDS & AFCAT.',
    examRules: [
      'Greek / Latin Exam Plurals (§298): criterion -> criteria; phenomenon -> phenomena; medium -> media; datum -> data; stimulus -> stimuli; radius -> radii; syllabus -> syllabi/syllabuses; formula -> formulae/formulas; analysis -> analyses; basis -> bases; crisis -> crises; diagnosis -> diagnoses; hypothesis -> hypotheses; oasis -> oases; thesis -> theses; index -> indices/indexes; appendix -> appendices.',
      'Zero-Change Plurals (§297): aircraft, spacecraft, sheep, deer, swine, salmon, trout, series, species, means, crossroads, barracks, headquarters (same spelling for singular and plural).',
      '-f/-fe Plurals (§296(2)): knife/knives, life/lives, loaf/loaves, shelf/shelves, thief/thieves, wolf/wolves; EXCEPT chiefs, beliefs, cliffs, proofs, roofs, safes, griefs.',
    ],
    relatedTopicId: 'singular-plural',
  },
  {
    id: 'oxford-ch-39',
    chapter: 39,
    title: 'Irregular verb forms',
    part: 'Word forms',
    sectionRange: '§299–301',
    bookPage: 382,
    pdfPage: 389,
    summary:
      'Master alphabetical list of irregular V1–V2–V3 forms, tricky transitive/intransitive verb pairs, dual-meaning past participles (hanged vs hung), and special attributive participles.',
    examRules: [
      'Top Exam Confusers (§300): hang -> hung/hung (object) vs hanged/hanged (execution); lie -> lay/lain (recline) vs lied/lied (untruth) vs lay -> laid/laid (put down); bear -> bore/born (give birth) vs borne (carry/endure); find -> found/found vs found -> founded/founded (establish); flow -> flowed/flowed vs fly -> flew/flown.',
      'Past Tense Same as Base (§300): broadcast, burst, cast, cost, cut, forecast, hit, hurt, let, put, quit, read (/red/), set, shed, shut, split, spread, thrust, upset — NEVER add -ed (*"costed", *"broadcasted", *"hurted" are WRONG).',
      'Special Attributive Adjectives (§301): drunken driver, shrunken head, sunken ship, molten metal, proven record, blessed event.',
    ],
    relatedTopicId: 'confusing-words',
  },

  // Part 8: Appendix & Reference
  {
    id: 'oxford-ch-40',
    chapter: 40,
    title: 'American English (vs British Standard)',
    part: 'Appendix & Reference',
    sectionRange: '§302–308',
    bookPage: 389,
    pdfPage: 396,
    summary:
      'Systematic contrast between British (UPSC/CDS standard) and American English across verb forms, group nouns, prepositions, vocabulary, and spelling.',
    examRules: [
      'Group Nouns & Subjunctive (§304): British English allows plural verbs with collective nouns ("The government are considering..."); US English prefers singular ("The government is...") and uses the mandative subjunctive more frequently.',
      'Preposition Differences (§306): GB "different from/to" vs US "different than"; GB "at the weekend" vs US "on the weekend"; GB "write to me" vs US "write me"; GB "fill in a form" vs US "fill out".',
      'Verb & Spelling Differences (§303, §308): GB "got" (past participle) vs US "gotten" (except possession); GB "-our / -re / -ce (noun) / -ll-" (colour, centre, practice/practise, travelled) vs US "-or / -er / -se / -l-" (color, center, traveled).',
    ],
  },
];

export const OXFORD_GRAMMAR_GLOSSARY: OxfordGlossaryTerm[] = [
  { term: 'Abstract noun', definition: 'A noun referring to a quality, idea, or state rather than a physical thing (e.g. bravery, knowledge, peace).', ref: '§144' },
  { term: 'Action verb', definition: 'A verb denoting an event, process, or deliberate activity that can normally be used in continuous tenses (e.g. march, write, examine). Contrast State verb.', ref: '§62' },
  { term: 'Active participle', definition: 'The -ing form of a verb used in active constructions ("Walking across the ridge, he spotted the camp").', ref: '§134–139' },
  { term: 'Active voice', definition: 'A clause pattern where the Subject performs the action of the verb ("The regiment captured the ridge").', ref: '§103' },
  { term: 'Adding relative clause', definition: 'A non-identifying (non-defining) relative clause separated by commas that adds extra information ("Major Rao, who won the medal, briefed us"). Cannot use "that".', ref: '§274' },
  { term: 'Adjective', definition: 'A word modifying a noun or functioning as a complement after a linking verb ("a brave officer", "looks calm").', ref: '§197' },
  { term: 'Adjective phrase', definition: 'An adjective together with its modifiers or complement ("very proud of the regiment", "easy to verify").', ref: '§4, §198' },
  { term: 'Adverb', definition: 'A word modifying a verb, adjective, another adverb, or whole clause ("spoke clearly", "extremely alert").', ref: '§205' },
  { term: 'Adverb phrase', definition: 'An adverb with modifiers such as "quite quickly" or "very carefully indeed".', ref: '§4, §206' },
  { term: 'Adverbial', definition: 'An adverb, prepositional phrase, or clause giving information about how, where, when, how often, or why something happens.', ref: '§205' },
  { term: 'Agent', definition: 'The doer of an action, often introduced by "by" in a passive clause ("rescued by the helicopter crew").', ref: '§104(5)' },
  { term: 'Agreement (Concord)', definition: 'Grammatical matching between Subject and finite Verb in person and number, or pronoun and antecedent.', ref: '§150–157' },
  { term: 'Antecedent', definition: 'The noun or noun phrase to which a following pronoun or relative pronoun refers back.', ref: '§271' },
  { term: 'Apposition', definition: 'Placing two noun phrases side by side where the second renames or defines the first ("Major Sen, the company commander").', ref: '§14' },
  { term: 'Article', definition: 'The definite determiner "the" or indefinite determiners "a/an".', ref: '§158–172' },
  { term: 'Aspect', definition: 'Verb category expressing how an action unfolds in time: continuous (in progress) and perfect (looking back from a reference point).', ref: '§63' },
  { term: 'Attributive adjective', definition: 'An adjective placed directly before a noun ("a mere rumour", "the chief reason"). Contrast Predicative adjective.', ref: '§199–200' },
  { term: 'Auxiliary verb', definition: 'A helping verb (be, have, do, or modals) used before a main verb to mark tense, aspect, passive voice, questions, or negation.', ref: '§60, §82' },
  { term: 'Bare infinitive', definition: 'The base form of a verb without "to", used after modals, "make/let", "had better", and "would rather".', ref: '§127' },
  { term: 'Base form', definition: 'The uninflected dictionary form of a verb without -s, -ed, or -ing (e.g. go, inspect, submit).', ref: '§58' },
  { term: 'Classifying relative clause', definition: 'An identifying relative clause without commas that specifies which person or thing is meant ("The cadet who scored highest led the march").', ref: '§272' },
  { term: 'Clause', definition: 'A grammatical unit containing a Subject and a Verb phrase (either a Main clause or a Subordinate clause).', ref: '§2, §238' },
  { term: 'Cleft sentence', definition: 'A focused structure splitting a clause into two parts: "It was X that..." or "What X did was...".', ref: '§51(3)–(4)' },
  { term: 'Collective (Group) noun', definition: 'A singular noun naming a group of people/animals (army, jury, committee, staff) that may take a singular or plural verb by sense.', ref: '§156' },
  { term: 'Comment adverb', definition: 'An adverbial giving the speaker\'s attitude or opinion about a whole statement ("Fortunately, no one was hurt").', ref: '§215' },
  { term: 'Comparative', definition: 'The -er or "more + adjective/adverb" form comparing two items or degrees ("faster", "more accurate").', ref: '§217–222' },
  { term: 'Complement', definition: 'A noun or adjective phrase completing a linking verb ("He became captain") or describing an object ("They painted the gate white").', ref: '§9, §11' },
  { term: 'Complex sentence', definition: 'A sentence containing one main clause and at least one subordinate clause.', ref: '§240' },
  { term: 'Compound sentence', definition: 'A sentence joining two or more main clauses with a coordinating conjunction such as "and", "but", or "or".', ref: '§239' },
  { term: 'Concrete noun', definition: 'A noun referring to a physical person, place, or material object (e.g. rifle, hangar, mountain). Contrast Abstract noun.', ref: '§144' },
  { term: 'Conditional clause', definition: 'A subordinate clause (typically with "if", "unless", "provided that") stating a condition on which the main clause depends.', ref: '§255–259' },
  { term: 'Conjunction', definition: 'A connecting word joining words, phrases, or clauses — either coordinating (and, but, or) or subordinating (although, because, when, if).', ref: '§243–254' },
  { term: 'Continuous infinitive', definition: '"to be + -ing" expressing an action in progress at the reference time ("He appears to be waiting").', ref: '§116' },
  { term: 'Co-ordinate clause', definition: 'One of two or more clauses of equal grammatical rank joined by "and", "but", or "or".', ref: '§239, §243' },
  { term: 'Countable noun', definition: 'A noun that can have singular and plural forms and take "a/an" or numerals ("an order / two orders"). Contrast Uncountable noun.', ref: '§144' },
  { term: 'Dangling (Unattached) participle', definition: 'An error where an opening participle phrase has a different implied subject from the main clause subject.', ref: '§136(2)' },
  { term: 'Degree adverb', definition: 'An adverb modifying the intensity of an adjective, adverb, or verb (very, quite, rather, fairly, extremely, absolutely).', ref: '§212' },
  { term: 'Demonstrative', definition: 'this, that, these, those — indicating nearness or distance in space, time, or discourse.', ref: '§175' },
  { term: 'Determiner', definition: 'A word opening a noun phrase before adjectives/nouns: articles (a/the), possessives (my), demonstratives (this), quantifiers (each, some).', ref: '§143' },
  { term: 'Direct object', definition: 'The person or thing directly affected by a transitive verb ("He wrote a report").', ref: '§8, §10' },
  { term: 'Echo question', definition: 'A question repeating part of what was just said to express surprise or ask for confirmation ("He resigned?").', ref: '§35(1)' },
  { term: 'Echo tag', definition: 'A short auxiliary + pronoun response echoing a statement ("It\'s freezing." — "Yes, isn\'t it?").', ref: '§35(2)' },
  { term: 'Ellipsis', definition: 'Leaving out recoverable words to avoid repetition ("She can swim, and I can too").', ref: '§37–42' },
  { term: 'Empty subject', definition: '"There" or "It" filling the subject slot when the real subject follows later ("There is a convoy waiting"; "It is vital to verify").', ref: '§50' },
  { term: 'Empty verb', definition: 'A common verb (have, take, give, make, do) paired with a noun to express an action ("have a rest", "take a look", "give a laugh").', ref: '§87' },
  { term: 'End position', definition: 'Adverbial placement at the end of a clause, normally ordered Manner -> Place -> Time.', ref: '§208(4)' },
  { term: 'Exclamation', definition: 'A clause expressing strong feeling using "What...!", "How...!", or a negative-question form ("Isn\'t it cold!").', ref: '§20' },
  { term: 'Finite verb', definition: 'A verb form marked for tense or imperative mood that can serve as the main verb of a clause ("speaks", "spoke").', ref: '§59' },
  { term: 'Focus adverbial', definition: 'An adverbial (only, even, also, especially, merely) highlighting one particular element in a clause.', ref: '§213' },
  { term: 'Formal / Informal', definition: 'Register contrast between official/written English ("to whom did you write?") and everyday conversational speech ("who did you write to?").', ref: '§53' },
  { term: 'Front position', definition: 'Placing an element or adverbial at the start of a sentence for linkage or emphasis.', ref: '§49, §208(1)' },
  { term: 'Fronting', definition: 'Moving a sentence element to the beginning for emphasis or linkage ("Into the valley marched the column").', ref: '§49' },
  { term: 'Future continuous', definition: '"will be + -ing" used for an action in progress at a future point or an expected routine event.', ref: '§75' },
  { term: 'Future perfect', definition: '"will have + past participle" viewing an action as completed before a specified future time ("by Friday").', ref: '§79' },
  { term: 'Gender', definition: 'Grammatical distinction of he/she/it; modern standard English favours neutral forms or "he or she / they" over biased forms.', ref: '§184(5)' },
  { term: 'Gerund', definition: 'The -ing form of a verb functioning grammatically as a noun ("Swimming builds stamina", "He insisted on coming").', ref: '§128–133' },
  { term: 'Gerund clause', definition: 'A non-finite clause built around a gerund ("Leaving the gate unlocked was careless").', ref: '§128–130' },
  { term: 'Gradable adjective', definition: 'An adjective that can vary in degree and take "very", "quite", or comparative forms ("cold -> very cold -> colder").', ref: '§212' },
  { term: 'Identifying relative clause', definition: 'A defining relative clause (no commas) essential to identify which person/thing is meant.', ref: '§272' },
  { term: 'Imperative', definition: 'A clause using the bare verb base to issue a command, instruction, or request ("Stand at ease!").', ref: '§19' },
  { term: 'Indirect object', definition: 'The recipient or beneficiary in a two-object clause ("She handed the cadet a map").', ref: '§10' },
  { term: 'Infinitive', definition: 'The base verb form, either with "to" ("to lead") or bare ("lead").', ref: '§115–127' },
  { term: 'Infinitive clause', definition: 'A non-finite clause headed by a to-infinitive ("To cross the gorge before dusk requires discipline").', ref: '§115–126' },
  { term: 'Intonation', definition: 'The rise and fall of pitch across a spoken clause, distinguishing statements, questions, and tag expectations.', ref: '§54' },
  { term: 'Intransitive verb', definition: 'A verb that does not take a direct object and cannot be made passive ("rise", "arrive", "sleep").', ref: '§8' },
  { term: 'Inversion', definition: 'Placing the auxiliary/verb before the subject, as in questions or after fronted negatives ("Seldom have I seen...").', ref: '§17(6c), §49(3)' },
  { term: 'Linking adverb', definition: 'An adverbial (however, therefore, consequently, besides, nevertheless) connecting ideas across sentences or main clauses.', ref: '§216' },
  { term: 'Linking verb', definition: 'A verb (be, seem, become, appear, feel, look) connecting the Subject to a Subject Complement.', ref: '§9' },
  { term: 'Main clause', definition: 'An independent clause capable of standing alone as a complete sentence.', ref: '§238' },
  { term: 'Main verb', definition: 'The final content verb in a verb phrase carrying the core lexical meaning (after any auxiliaries).', ref: '§57, §60' },
  { term: 'Mid position', definition: 'Adverbial slot inside the verb phrase — after the first auxiliary or "be", otherwise before the main verb ("always checks", "has never failed").', ref: '§208(3)' },
  { term: 'Modal verb', definition: 'Auxiliaries (can, could, may, might, must, shall, should, will, would, ought to) expressing necessity, possibility, permission, or deduction.', ref: '§90–102' },
  { term: 'Modifier', definition: 'A word or phrase describing or limiting a noun, adjective, or adverb ("the *steel* helmet", "*very* steep").', ref: '§147, §198' },
  { term: 'Nationality word', definition: 'An adjective or noun naming people from a country ("Indian", "the French", "a Dane", "the Dutch").', ref: '§288' },
  { term: 'Nominalization', definition: 'Expressing a verb/adjective idea as a noun phrase, common in formal writing ("Their arrival" instead of "When they arrived").', ref: '§149' },
  { term: 'Non-finite verb', definition: 'An infinitive, gerund, or participle not marked for tense and unable to form a standalone main clause.', ref: '§59' },
  { term: 'Object complement', definition: 'An adjective or noun describing/renaming the direct object ("They appointed her adjutant").', ref: '§11' },
  { term: 'Ordinary verb', definition: 'A lexical verb (unlike modal or auxiliary verbs) requiring "do/does/did" for questions and negatives ("inspect", "march").', ref: '§57, §82' },
  { term: 'Participle', definition: 'The -ing (active/present) or -ed/-en (passive/past) form used in continuous/perfect/passive verbs, adjectives, and reduced clauses.', ref: '§134–140' },
  { term: 'Participle clause', definition: 'A non-finite clause built with an active or passive participle ("Checked by radar, the airspace was declared safe").', ref: '§139' },
  { term: 'Passive gerund', definition: '"being + past participle" expressing a passive action as a noun ("Cadets disliked being woken at 0400").', ref: '§112, §129' },
  { term: 'Passive infinitive', definition: '"(to) be + past participle" used after modals or matrix verbs ("orders must be obeyed", "expects to be promoted").', ref: '§112, §116' },
  { term: 'Passive voice', definition: 'A clause pattern where the recipient becomes Subject using "be/get + past participle" ("The bridge was repaired").', ref: '§103–114' },
  { term: 'Past continuous', definition: '"was/were + -ing" showing an ongoing past background action interrupted by a past simple event.', ref: '§66' },
  { term: 'Past perfect', definition: 'had + past participle, expressing an action completed prior to a past reference point.', ref: '§68' },
  { term: 'Past simple', definition: 'The V2 past form used for finished actions at a stated or implied past time ("yesterday", "in 2021").', ref: '§65' },
  { term: 'Perfect infinitive', definition: '"(to) have + past participle" expressing an earlier completed state ("He seems to have crossed the pass").', ref: '§116' },
  { term: 'Perfect participle', definition: '"having + past participle" highlighting an earlier completed action before the main clause ("Having verified the map...").', ref: '§139(2)' },
  { term: 'Performative verb', definition: 'A verb that performs the action simply by being spoken in 1st person ("I promise", "I apologize", "I declare").', ref: '§16(3)' },
  { term: 'Phrasal verb', definition: 'Verb + adverb particle (put off, carry out, turn down) whose object pronoun must precede the particle.', ref: '§231' },
  { term: 'Phrasal-prepositional verb', definition: 'A 3-word combination of verb + adverb particle + preposition (put up with, look forward to, run out of).', ref: '§235' },
  { term: 'Possessive determiner / pronoun', definition: 'Determiners (my, your, his, her, its, our, their) before nouns vs standalone pronouns (mine, yours, his, hers, ours, theirs).', ref: '§173–174' },
  { term: 'Predicative adjective', definition: 'An adjective occurring after a linking verb rather than before a noun ("asleep", "afraid", "alone", "alive").', ref: '§200' },
  { term: 'Prefix / Suffix', definition: 'An affix attached at the start (un-, ir-, mis-) or end (-tion, -ize, -ly) of a word to alter meaning or word class.', ref: '§284–285' },
  { term: 'Prepositional phrase', definition: 'A preposition followed by a noun phrase, pronoun, or gerund ("across the valley", "without delaying").', ref: '§4, §224' },
  { term: 'Prepositional verb', definition: 'Verb + fixed preposition (look after, rely on, insist on) where the object always follows the preposition.', ref: '§233' },
  { term: 'Present perfect', definition: '"have/has + past participle" linking a past event or unbroken state up to the present moment.', ref: '§65' },
  { term: 'Proximity, Rule of', definition: 'Agreement rule where "or / either...or / neither...nor / not only...but also" matches the verb to the nearest subject.', ref: '§152(2)' },
  { term: 'Quantifier', definition: 'A determiner or pronoun indicating quantity (all, both, each, every, few, little, many, much, several, some, any).', ref: '§176–182' },
  { term: 'Question tag', definition: 'A short auxiliary + pronoun question added to the end of a statement ("You are ready, aren\'t you?").', ref: '§34' },
  { term: 'Reflexive pronoun', definition: 'myself, yourself, himself, herself, itself, ourselves, yourselves, themselves — used when Subject and Object are identical or for emphasis.', ref: '§186' },
  { term: 'Relative adverb', definition: 'where, when, or why introducing a relative clause referring to place, time, or reason ("the base where we trained").', ref: '§279' },
  { term: 'Relative clause', definition: 'A subordinate clause modifying a noun, introduced by who, whom, whose, which, that, where, when, or why.', ref: '§271–281' },
  { term: 'Reported (Indirect) speech', definition: 'Conveying someone\'s words inside a subordinate clause with necessary tense backshift and pronoun/time adjustments.', ref: '§263–270' },
  { term: 'Sequence of Tenses', definition: 'Principle aligning subordinate clause tenses to past time when the main reporting verb is in the past tense.', ref: '§241(1)' },
  { term: 's-form', definition: 'The 3rd-person singular present tense verb form ending in -s or -es (takes, watches, flies).', ref: '§58, §290' },
  { term: 'Split infinitive', definition: 'Placing an adverb between "to" and the verb ("to boldly go"); avoid in formal exam prose when an alternative sounds natural.', ref: '§117' },
  { term: 'State verb', definition: 'A verb describing a mental state, emotion, possession, or relation (know, own, resemble, belong) normally excluded from continuous tenses.', ref: '§62' },
  { term: 'Stress', definition: 'Vocal emphasis on one syllable over others, sometimes distinguishing nouns from verbs (\'export vs ex\'port).', ref: '§287(2)' },
  { term: 'Strong / Weak form', definition: 'Full vs reduced pronunciation of structural words (have, to, for, of) in connected speech.', ref: '§55' },
  { term: 'Subjunctive', definition: 'The bare base verb used after mandative verbs/adjectives ("insist that he resign") or "were" in hypothetical clauses ("If I were you").', ref: '§242' },
  { term: 'Subordinate (Sub) clause', definition: 'A clause acting as noun, adjective (relative), or adverbial inside a main clause.', ref: '§240' },
  { term: 'Superlative', definition: 'The -est or "most + adjective/adverb" form comparing one item against three or more ("tallest", "most reliable").', ref: '§217–222' },
  { term: 'Transitive verb', definition: 'A verb requiring a direct object ("She led the platoon"). Contrast Intransitive verb.', ref: '§8' },
  { term: 'Uncountable noun', definition: 'A mass/abstract noun having no plural form and taking singular verbs (advice, luggage, equipment, furniture, news).', ref: '§144(4)' },
  { term: 'Unreal past', definition: 'Past-tense forms used for present/future hypothetical wishes, conditions, or "It\'s time..." rather than past time.', ref: '§241(2)–(3)' },
  { term: 'Viewpoint adverbial', definition: 'An adverbial specifying the perspective from which a claim holds ("Tactically, the plan is sound"; "Geographically...").', ref: '§214' },
  { term: 'Wh-question', definition: 'An open question opening with who, whom, whose, what, which, where, when, why, or how.', ref: '§24–28' },
  { term: 'Yes/no question', definition: 'A closed question expecting Yes or No, formed by inverting auxiliary and subject ("Have the orders arrived?").', ref: '§22' },
];
