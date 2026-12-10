import { EditorialDossier, ReadingPassage } from '../types';

export const READING_PASSAGES: ReadingPassage[] = [
  {
    id: 'rc-cds-1',
    title: 'Deterrence in the Autonomous Era',
    level: 'CDS',
    sourceLabel: 'CDS-Level Analytical Passage',
    passage:
      'For decades, strategic deterrence rested on visible arsenals and predictable human doctrines. Today, autonomous sensors, low-cost loitering munitions, and algorithmic intelligence fusion have compressed decision timelines from days to minutes. While technology multiplies tactical reach, over-reliance on automated threat scoring introduces a subtle fragility: systems trained on historical skirmishes may misread ambiguous signals during a diplomatic thaw. True deterrence therefore demands not merely faster hardware, but calibrated human restraint and transparent crisis communication.',
    centralIdea:
      'Autonomous defence technology speeds up tactical decisions, yet durable deterrence still depends on human judgment and clear crisis communication.',
    authorViewpoint:
      'Cautiously analytical — acknowledges technological advantages while warning against blind faith in automated escalation.',
    connectivityNotes: [
      'Sentence 1 -> 2 ("For decades... Today..."): Contrast marker shifting from Cold War stability to modern compressed timelines.',
      'Sentence 3 ("While technology... fragility:"): Concessive clause balancing benefit ("multiplies reach") against risk ("subtle fragility").',
      'Sentence 4 ("True deterrence therefore..."): Logical conclusion ("therefore") synthesizing hardware speed with human restraint.',
    ],
    difficultVocab: [
      { word: 'Deterrence', meaningEn: 'Discouraging hostile action through credible defence capability', meaningHi: 'भय या सक्षम रक्षा के माध्यम से आक्रमण रोकना' },
      { word: 'Fragility', meaningEn: 'Vulnerability to breaking or failing under unexpected conditions', meaningHi: 'नाज़ुकपन / कमज़ोरी' },
      { word: 'Ambiguous', meaningEn: 'Open to more than one interpretation; unclear', meaningHi: 'अस्पष्ट / दोहरे अर्थ वाला' },
    ],
    questions: [
      {
        id: 'rc-cds-1-q1',
        type: 'Central Idea',
        prompt: 'What is the primary argument of the passage?',
        options: [
          'Autonomous weapons have rendered human commanders obsolete.',
          'Technological speed must be paired with human restraint and crisis communication for stable deterrence.',
          'Historical skirmishes are irrelevant to modern military planning.',
          'Low-cost munitions guarantee absolute strategic peace.',
        ],
        correctIndex: 1,
        explanation: 'The final sentence directly synthesizes the passage: true deterrence demands calibrated human restraint alongside hardware.',
      },
      {
        id: 'rc-cds-1-q2',
        type: 'Inference',
        prompt: 'Why does the author call automated threat scoring a "subtle fragility"?',
        options: [
          'Because sensors cannot operate in coastal climates.',
          'Because algorithms built on past conflicts might misinterpret non-hostile or ambiguous moves.',
          'Because loitering munitions are too expensive to maintain.',
          'Because diplomats refuse to use modern computers.',
        ],
        correctIndex: 1,
        explanation: 'Sentence 3 explains that systems trained on historical skirmishes may misread ambiguous signals during diplomatic thaws.',
      },
      {
        id: 'rc-cds-1-q3',
        type: 'Synonym',
        prompt: 'In the context of the passage, "compressed" most nearly means:',
        options: ['Expanded', 'Shortened', 'Cancelled', 'Decorated'],
        correctIndex: 1,
        explanation: '"Compressed decision timelines from days to minutes" clearly means shortened or condensed.',
      },
      {
        id: 'rc-cds-1-q4',
        type: 'Antonym',
        prompt: 'Which word is most opposite in meaning to "ambiguous" as used in the passage?',
        options: ['Vague', 'Explicit', 'Hostile', 'Automated'],
        correctIndex: 1,
        explanation: 'Ambiguous means unclear or open to multiple meanings; its opposite is Explicit (clear and unambiguous).',
      },
    ],
  },
  {
    id: 'rc-afcat-1',
    title: 'High-Altitude Logistics and Green Aviation',
    level: 'AFCAT',
    sourceLabel: 'AFCAT-Level Factual & Inference Passage',
    passage:
      'Operating transport aircraft across the Himalayan ridges presents a twin test of thin air and sudden crosswinds. Heavy fuel payloads reduce cargo capacity, forcing planners to schedule multiple sorties for remote outposts. Recent trials blending Sustainable Aviation Fuel (SAF) with conventional jet fuel have demonstrated cleaner combustion without sacrificing thrust at high-altitude airfields. Combined with solar microgrids at forward bases, energy efficiency is steadily transforming logistics into a resilient operational advantage.',
    centralIdea:
      'Sustainable aviation fuel trials and solar microgrids are improving both payload reliability and resilience in harsh high-altitude air logistics.',
    authorViewpoint:
      'Constructive and pragmatic — highlights measurable operational gains rather than purely environmental slogans.',
    connectivityNotes: [
      'Sentences 1–2 establish the operational problem (thin air + heavy fuel penalty).',
      'Sentences 3–4 present the dual solution (SAF blends + solar microgrids) and its tactical outcome.',
    ],
    difficultVocab: [
      { word: 'Sorties', meaningEn: 'Individual operational flights by a military aircraft', meaningHi: 'सैन्य विमान की उड़ानें' },
      { word: 'Combustion', meaningEn: 'The process of burning fuel inside an engine', meaningHi: 'ईंधन का दहन' },
      { word: 'Resilient', meaningEn: 'Able to withstand or recover quickly from difficult conditions', meaningHi: 'लचीला एवं मज़बूत' },
    ],
    questions: [
      {
        id: 'rc-afcat-1-q1',
        type: 'Inference',
        prompt: 'Why did remote Himalayan outposts traditionally require multiple sorties?',
        options: [
          'Solar microgrids restricted runway lighting.',
          'Heavy fuel loads and thin air lowered the net cargo carried per flight.',
          'Pilots preferred shorter flights for sightseeing.',
          'SAF was banned at high-altitude airfields.',
        ],
        correctIndex: 1,
        explanation: 'Sentence 2 states that heavy fuel payloads reduce cargo capacity, forcing multiple sorties.',
      },
      {
        id: 'rc-afcat-1-q2',
        type: 'Tone',
        prompt: 'What is the author’s tone toward green aviation technologies?',
        options: ['Skeptical and dismissive', 'Optimistic and practical', 'Indifferent', 'Satirical'],
        correctIndex: 1,
        explanation: 'The author emphasizes proven thrust retention and resilient operational advantage.',
      },
      {
        id: 'rc-afcat-1-q3',
        type: 'Synonym',
        prompt: 'The word "sacrificing" in the passage is closest in meaning to:',
        options: ['Compromising', 'Enhancing', 'Measuring', 'Fueling'],
        correctIndex: 0,
        explanation: '"Without sacrificing thrust" means without compromising or losing engine thrust.',
      },
    ],
  },
  {
    id: 'rc-nda-1',
    title: 'Character Under Pressure: The Essence of Officer Leadership',
    level: 'NDA',
    sourceLabel: 'NDA-Level Passage',
    passage:
      'Technical competence opens the door to command, yet character determines whether a leader inspires trust when plans unravel. In the calm of the academy classroom, decisions appear linear; on an unfamiliar terrain at dusk, information is incomplete and fatigue clouds judgment. Cadets who cultivate intellectual honesty—admitting what they do not know and listening to subordinates before acting—build cohesive teams capable of adapting swiftly without panic.',
    centralIdea:
      'While technical skill is necessary, intellectual honesty and composure under uncertainty define true officer leadership.',
    authorViewpoint:
      'Didactic and inspiring — contrasts classroom theory with real-world uncertainty.',
    connectivityNotes: [
      'Sentence 1 sets up the contrast ("Technical competence... yet character...").',
      'Sentence 2 uses semicolon contrast ("classroom... linear; unfamiliar terrain... incomplete").',
      'Sentence 3 defines the actionable habit ("intellectual honesty").',
    ],
    difficultVocab: [
      { word: 'Unravel', meaningEn: 'Come undone or fail to proceed as planned', meaningHi: 'बिखर जाना / योजना विफल होना' },
      { word: 'Cohesive', meaningEn: 'United and working together effectively', meaningHi: 'एकजुट और संगठित' },
      { word: 'Swiftly', meaningEn: 'Rapidly and smoothly', meaningHi: 'तेज़ी से' },
    ],
    questions: [
      {
        id: 'rc-nda-1-q1',
        type: 'Central Idea',
        prompt: 'According to the passage, what builds cohesive teams during crises?',
        options: [
          'Memorising classroom manuals word-for-word',
          'Intellectual honesty and listening to subordinates before acting',
          'Ignoring fatigue and refusing advice',
          'Avoiding unfamiliar terrain altogether',
        ],
        correctIndex: 1,
        explanation: 'Sentence 3 explicitly links intellectual honesty and listening to subordinates with cohesive, adaptable teams.',
      },
      {
        id: 'rc-nda-1-q2',
        type: 'Antonym',
        prompt: 'Choose the antonym of "cohesive":',
        options: ['Unified', 'Fragmented', 'Loyal', 'Disciplined'],
        correctIndex: 1,
        explanation: 'Cohesive means united; Fragmented means broken apart or divided.',
      },
    ],
  },
];

export const DAILY_EDITORIALS: EditorialDossier[] = [
  {
    id: 'ed-hindu-1',
    title: 'Blue Economy & Maritime Chokepoint Resilience',
    source: 'The Hindu',
    dateLabel: 'December 2026 · Editorial Brief',
    topicTag: 'Indo-Pacific & Maritime Security',
    centralIdea:
      'Securing sea lanes of communication requires balancing naval deterrence with multilateral coastal infrastructure and merchant-ship protection.',
    authorViewpoint:
      'Strategic and multilateral — urges deeper hydrographic cooperation and indigenous shipbuilding alongside naval patrol readiness.',
    summaryBrief:
      'Recent disruptions near strategic maritime chokepoints have underscored how tightly global supply chains depend on uninterrupted sea lanes. For India, situated astride key Indian Ocean trade arteries, maritime security cannot rely solely on episodic naval escorts. Instead, sustained Maritime Domain Awareness (MDA), real-time satellite data sharing with partner littorals, and domestic shipbuilding capacity form the backbone of credible maritime resilience. Expanding port turnaround efficiency while safeguarding undersea cables and offshore energy assets turns geography into enduring strategic leverage.',
    vocabulary: [
      {
        word: 'Astride',
        englishMeaning: 'Extending across or positioned over a key corridor',
        hindiMeaning: 'के आर-पार / प्रमुख मार्ग पर स्थित',
        synonym: 'Spanning',
        antonym: 'Peripheral to',
        usage: 'India sits astride the busiest east-west sea lanes of the Indian Ocean.',
      },
      {
        word: 'Episodic',
        englishMeaning: 'Occurring occasionally rather than continuously',
        hindiMeaning: 'कभी-कभार होने वाला / अनियमित',
        synonym: 'Sporadic',
        antonym: 'Sustained',
        usage: 'Maritime security requires sustained patrols rather than episodic responses.',
      },
      {
        word: 'Littoral',
        englishMeaning: 'Relating to or situated on the shore of the sea',
        hindiMeaning: 'तटीय / समुद्रतट से संबंधित',
        synonym: 'Coastal',
        antonym: 'Landlocked',
        usage: 'Information fusion centres link partner littoral nations across the region.',
      },
      {
        word: 'Enduring',
        englishMeaning: 'Continuing or long-lasting despite pressure',
        hindiMeaning: 'दीर्घकालिक / स्थायी',
        synonym: 'Abiding',
        antonym: 'Ephemeral',
        usage: 'Port modernization creates enduring economic and strategic leverage.',
      },
      {
        word: 'Underscore',
        englishMeaning: 'To emphasize or highlight the importance of',
        hindiMeaning: 'रेखांकित करना / महत्व पर ज़ोर देना',
        synonym: 'Accentuate',
        antonym: 'Downplay',
        usage: 'Supply delays underscore the value of diversified maritime routes.',
      },
    ],
    phrases: [
      {
        phrase: 'Sea lanes of communication (SLOCs)',
        meaning: 'Primary maritime routes used by naval and commercial shipping',
        hindiMeaning: 'समुद्री व्यापार और नौसैनिक संचार के प्रमुख मार्ग',
      },
      {
        phrase: 'Form the backbone of',
        meaning: 'Provide the essential strength or main support for something',
        hindiMeaning: 'मुख्य आधार या रीढ़ बनना',
      },
      {
        phrase: 'Strategic leverage',
        meaning: 'Advantageous position used to influence diplomatic or security outcomes',
        hindiMeaning: 'रणनीतिक बढ़त / प्रभाव',
      },
    ],
    grammarExamples: [
      {
        rule: 'Compound Subject + Singular/Plural Verb',
        sentence: 'Maritime Domain Awareness, satellite data sharing, and shipbuilding capacity form the backbone of resilience.',
        breakdown: 'Three distinct noun phrases joined by "and" require the plural verb "form" (not "forms").',
      },
      {
        rule: 'Present Perfect for Past Event with Present Relevance',
        sentence: 'Recent disruptions have underscored how tightly supply chains depend on open waters.',
        breakdown: '"Have underscored" links recent maritime incidents directly to present policy urgency.',
      },
    ],
    mcqs: [
      {
        prompt: 'What does the editorial argue is insufficient on its own for maritime security?',
        options: [
          'Indigenous shipbuilding',
          'Episodic naval escorts alone',
          'Protecting undersea cables',
          'Port efficiency upgrades',
        ],
        correctIndex: 1,
        explanation: 'The brief states maritime security cannot rely solely on episodic naval escorts; it requires sustained awareness and infrastructure.',
      },
      {
        prompt: 'Which word is closest in meaning to "littoral"?',
        options: ['Alpine', 'Coastal', 'Subterranean', 'Arid'],
        correctIndex: 1,
        explanation: 'Littoral refers to coastal regions bordering a sea or ocean.',
      },
      {
        prompt: 'Choose the antonym of "episodic" in this context:',
        options: ['Occasional', 'Sustained', 'Intermittent', 'Fragmented'],
        correctIndex: 1,
        explanation: 'Episodic means occasional/sporadic; Sustained means continuous and steady.',
      },
      {
        prompt: 'What converts India’s Indian Ocean geography into "enduring strategic leverage"?',
        options: [
          'Closing commercial ports to foreign trade',
          'Improving port efficiency while securing undersea cables and offshore energy',
          'Suspending satellite data sharing',
          'Relying only on land corridors',
        ],
        correctIndex: 1,
        explanation: 'The concluding sentence explicitly connects port turnaround efficiency and asset protection to strategic leverage.',
      },
      {
        prompt: 'Identify the grammatical role of "situated astride key trade arteries" in sentence 2:',
        options: [
          'Past participle modifier describing "India"',
          'Main finite verb of the clause',
          'Subordinating conjunction',
          'Gerund subject',
        ],
        correctIndex: 0,
        explanation: '"Situated..." is a participial phrase modifying the proper noun "India".',
      },
    ],
  },
  {
    id: 'ed-ie-1',
    title: 'Theatre Commands & Jointness in Modern Warfare',
    source: 'The Indian Express',
    dateLabel: 'December 2026 · Editorial Brief',
    topicTag: 'Defence Reform & Joint Logistics',
    centralIdea:
      'True tri-service integration requires unified logistics, interoperable communications, and shared operational doctrine rather than merely redrawing map boundaries.',
    authorViewpoint:
      'Reform-oriented — supports theaterisation while cautioning that cultural and doctrinal alignment takes sustained effort.',
    summaryBrief:
      'Modern conflicts rarely unfold in isolated domains; air superiority, ground manoeuvre, and cyber defence now overlap within a single operational grid. Moving toward integrated theatre commands promises to eliminate duplicated supply chains and speed up joint decision-making. Yet structural consolidation alone cannot generate jointness if each service retains incompatible communications or narrow promotion incentives. Harmonising training syllabi, pooling maintenance depots, and testing joint doctrines in realistic exercises will determine whether reform translates into decisive combat readiness.',
    vocabulary: [
      {
        word: 'Interoperable',
        englishMeaning: 'Able to exchange information and work seamlessly across different systems',
        hindiMeaning: 'परस्पर कार्य करने योग्य (विभिन्न प्रणालियों के बीच तालमेल)',
        synonym: 'Compatible',
        antonym: 'Incompatible',
        usage: 'Forces need interoperable radio links across land, sea, and air.',
      },
      {
        word: 'Consolidation',
        englishMeaning: 'Combining separate units into a single more effective whole',
        hindiMeaning: 'एकीकरण / सुदृढ़ीकरण',
        synonym: 'Unification',
        antonym: 'Fragmentation',
        usage: 'Logistics consolidation prevents duplicate spare-parts inventories.',
      },
      {
        word: 'Decisive',
        englishMeaning: 'Settling an issue quickly and effectively',
        hindiMeaning: 'निर्णायक',
        synonym: 'Conclusive',
        antonym: 'Indecisive',
        usage: 'Shared doctrine fosters decisive action during emergencies.',
      },
    ],
    phrases: [
      {
        phrase: 'Operational grid',
        meaning: 'Integrated network of sensors, shooters, and command nodes',
        hindiMeaning: 'समेकित युद्ध-संचालन नेटवर्क',
      },
      {
        phrase: 'Narrow incentives',
        meaning: 'Policies that reward single-branch interests over collective goals',
        hindiMeaning: 'सीमित या एकांगी प्रोत्साहन',
      },
    ],
    grammarExamples: [
      {
        rule: 'Gerund Phrase as Subject',
        sentence: 'Harmonising training syllabi, pooling depots, and testing doctrines will determine readiness.',
        breakdown: 'Three parallel gerund phrases act cleanly as the compound subject of "will determine".',
      },
    ],
    mcqs: [
      {
        prompt: 'What does the author warn against regarding theatre commands?',
        options: [
          'Using cyber defence in modern conflicts',
          'Assuming structural mergers alone create jointness without compatible systems and shared doctrine',
          'Holding joint exercises',
          'Pooling maintenance depots',
        ],
        correctIndex: 1,
        explanation: 'Sentence 3 notes structural consolidation alone fails if communications and incentives stay incompatible.',
      },
      {
        prompt: 'Which word is synonymous with "consolidation"?',
        options: ['Division', 'Unification', 'Postponement', 'Erosion'],
        correctIndex: 1,
        explanation: 'Consolidation means combining into a single effective whole (Unification).',
      },
      {
        prompt: 'What is the opposite of "interoperable"?',
        options: ['Compatible', 'Unified', 'Incompatible', 'Cohesive'],
        correctIndex: 2,
        explanation: 'Incompatible directly opposes interoperable.',
      },
      {
        prompt: 'According to the brief, integrated theatre commands aim to:',
        options: [
          'Duplicate supply chains',
          'Eliminate redundant supply chains and accelerate joint decisions',
          'Isolate air and land operations',
          'Eliminate officer training',
        ],
        correctIndex: 1,
        explanation: 'Sentence 2 explicitly states these two benefits.',
      },
      {
        prompt: 'In sentence 1, "seldom/rarely unfold in isolated domains" implies:',
        options: [
          'Land, air, and cyber operations are tightly interconnected today.',
          'Wars only occur in coastal areas.',
          'Technology has stopped evolving.',
          'Ground forces no longer require air support.',
        ],
        correctIndex: 0,
        explanation: 'The sentence explicitly adds that domains overlap within a single grid.',
      },
    ],
  },
];
