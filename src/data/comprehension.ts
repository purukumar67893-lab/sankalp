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
  {
    id: 'rc-cds-2',
    title: 'Subsea Infrastructure: The Hidden Frontier of Maritime Security',
    level: 'CDS',
    sourceLabel: 'CDS-Level Strategic & Economics Passage',
    passage:
      'Over ninety-five percent of global intercontinental data—ranging from financial clearing traffic to diplomatic cables—travels not through satellites overhead, but through fibre-optic cables laid across the ocean floor. While naval strategy historically focused on surface choke points and sea lanes of communication, shallow continental shelves and deep seabed corridors now represent critical vulnerabilities. Because repair vessels are scarce and attribution of seabed sabotage remains notoriously difficult, coastal states are investing in autonomous underwater gliders and joint acoustic monitoring grids. Protecting this invisible digital spine is no longer a telecom niche; it is a foundational pillar of national resilience.',
    centralIdea:
      'Because nearly all global data relies on vulnerable seabed fibre-optic cables with limited repair capacity, subsea monitoring has become essential to national security.',
    authorViewpoint:
      'Analytical and urgent — highlights a blind spot in traditional surface-centric naval doctrine.',
    connectivityNotes: [
      'Sentence 1 establishes scale ("Over ninety-five percent...") via contrast ("not through satellites... but through fibre-optic cables").',
      'Sentence 2 shifts from historical naval doctrine ("While naval strategy historically...") to modern seabed vulnerability.',
      'Sentence 3 presents cause-and-effect ("Because repair vessels are scarce... coastal states are investing...").',
      'Sentence 4 delivers the thesis conclusion ("no longer a telecom niche; it is a foundational pillar").',
    ],
    difficultVocab: [
      { word: 'Attribution', meaningEn: 'Identifying and proving who is responsible for an action or attack', meaningHi: 'जिम्मेदारी या कर्ता की पहचान करना' },
      { word: 'Notoriously', meaningEn: 'Widely and unfavourably known for a difficulty or flaw', meaningHi: 'कुख्यात रूप से / विशेष कठिनाई के लिए प्रसिद्ध' },
      { word: 'Scarce', meaningEn: 'Insufficient in quantity or hard to find', meaningHi: 'दुर्लभ / सीमित संख्या में' },
    ],
    questions: [
      {
        id: 'rc-cds-2-q1',
        type: 'Central Idea',
        prompt: 'Which statement best captures the central idea of the passage?',
        options: [
          'Satellites carry over ninety-five percent of intercontinental financial data.',
          'Securing vulnerable undersea fibre-optic cables has become central to modern national security.',
          'Traditional naval choke points no longer matter in maritime trade.',
          'Repair vessels are too inexpensive for coastal states to operate.',
        ],
        correctIndex: 1,
        explanation: 'The passage argues that seabed fibre-optic cables carry 95%+ of global data and require acoustic monitoring and underwater protection as a pillar of national resilience.',
      },
      {
        id: 'rc-cds-2-q2',
        type: 'Inference',
        prompt: 'Why is subsea cable disruption particularly challenging to manage?',
        options: [
          'Repair ships are limited in number and proving responsibility for damage is difficult.',
          'Ocean cables cannot transmit diplomatic information.',
          'Satellites automatically intercept all seabed traffic.',
          'Deep seabed corridors are only found in landlocked nations.',
        ],
        correctIndex: 0,
        explanation: 'Sentence 3 explicitly states both constraints: repair vessels are scarce and attribution of sabotage is notoriously difficult.',
      },
      {
        id: 'rc-cds-2-q3',
        type: 'Synonym',
        prompt: 'In the passage, "foundational" is closest in meaning to:',
        options: ['Superficial', 'Fundamental', 'Temporary', 'Optional'],
        correctIndex: 1,
        explanation: '"Foundational pillar" means basic, core, or fundamental support.',
      },
      {
        id: 'rc-cds-2-q4',
        type: 'Antonym',
        prompt: 'Choose the ANTONYM of "scarce" as used in the passage:',
        options: ['Rare', 'Plentiful', 'Fragile', 'Covert'],
        correctIndex: 1,
        explanation: 'Scarce means rare/insufficient; Plentiful means abundant or numerous.',
      },
    ],
  },
  {
    id: 'rc-afcat-2',
    title: 'Precision Weather Forecasting for Mountain Air Operations',
    level: 'AFCAT',
    sourceLabel: 'AFCAT-Level Aviation & Meteorology Passage',
    passage:
      'In rugged Himalayan valleys, visibility can plunge from clear sunshine to dense rotor clouds within fifteen minutes. Standard satellite imagery often misses micro-scale wind shear trapped below narrow ridgelines, creating acute hazards for helicopter supply missions. To close this gap, meteorological wings are pairing Doppler weather radars with high-density automatic surface stations along feeder passes. Accurate forty-minute nowcasting allows aircrew to time their approach windows safely, cutting aborted sorties while conserving precious airframe fatigue life.',
    centralIdea:
      'Combining Doppler radars with dense surface weather stations gives mountain aircrew short-range nowcasts that improve safety and cut wasted sorties.',
    authorViewpoint:
      'Practical and solution-focused — links meteorological technology directly to sortie efficiency.',
    connectivityNotes: [
      'Sentences 1–2 identify the operational gap (micro-scale wind shear missed by standard satellites).',
      'Sentence 3 introduces the engineering response ("To close this gap...").',
      'Sentence 4 quantifies the operational payoff ("cutting aborted sorties while conserving...").',
    ],
    difficultVocab: [
      { word: 'Plunge', meaningEn: 'Drop or fall suddenly and steeply', meaningHi: 'अचानक तेजी से गिरना' },
      { word: 'Acute', meaningEn: 'Severe, intense, or critical', meaningHi: 'तीव्र / गंभीर' },
      { word: 'Aborted', meaningEn: 'Ended or called off before completion due to safety or fault', meaningHi: 'बीच में रद्द किया गया' },
    ],
    questions: [
      {
        id: 'rc-afcat-2-q1',
        type: 'Inference',
        prompt: 'What limitation of standard satellite imagery is mentioned in the passage?',
        options: [
          'It cannot detect daytime sunshine in valleys.',
          'It frequently fails to capture localized wind shear tucked beneath narrow ridgelines.',
          'It wears out helicopter airframe life prematurely.',
          'It prevents surface stations from transmitting data.',
        ],
        correctIndex: 1,
        explanation: 'Sentence 2 notes that standard satellites often miss micro-scale wind shear trapped below narrow ridgelines.',
      },
      {
        id: 'rc-afcat-2-q2',
        type: 'Synonym',
        prompt: 'The word "conserving" in the final sentence is nearest in meaning to:',
        options: ['Wasting', 'Preserving', 'Inspecting', 'Replacing'],
        correctIndex: 1,
        explanation: '"Conserving precious airframe fatigue life" means preserving or saving structural service life.',
      },
      {
        id: 'rc-afcat-2-q3',
        type: 'Tone',
        prompt: 'The tone of the passage is best described as:',
        options: ['Alarmist and pessimistic', 'Informative and pragmatic', 'Mocking and critical', 'Nostalgic'],
        correctIndex: 1,
        explanation: 'The passage calmly explains a meteorological hazard and its practical technological solution.',
      },
    ],
  },
  {
    id: 'rc-nda-2',
    title: 'Reading Deeply in an Age of Algorithmic Feeds',
    level: 'NDA',
    sourceLabel: 'NDA-Level Reflective Passage',
    passage:
      'Continuous scrolling trains the mind to sample fragments rather than follow a sustained chain of reasoning. When a student skims twenty unrelated headlines in three minutes, curiosity feels satisfied even though comprehension remains shallow. Deep reading, by contrast, forces the reader to pause, challenge assumptions, and reconcile unfamiliar arguments across pages. Just as physical endurance grows only under steady resistance rather than brief sprints, analytical stamina matures through patient, uninterrupted engagement with complex texts.',
    centralIdea:
      'Sustained deep reading builds analytical stamina that fragmented algorithmic scrolling cannot replicate.',
    authorViewpoint:
      'Reflective and persuasive — uses a fitness analogy to defend patient reading habits.',
    connectivityNotes: [
      'Sentences 1–2 diagnose the cognitive effect of fast scrolling ("shallow comprehension").',
      'Sentence 3 uses "by contrast" to define deep reading.',
      'Sentence 4 reinforces the claim with an analogy ("Just as physical endurance grows...").',
    ],
    difficultVocab: [
      { word: 'Sustained', meaningEn: 'Continuing steadily for an extended period', meaningHi: 'निरंतर / लंबे समय तक चलने वाला' },
      { word: 'Reconcile', meaningEn: 'Bring opposing ideas into harmony or logical understanding', meaningHi: 'सामंजस्य बैठाना / मिलान करना' },
      { word: 'Stamina', meaningEn: 'Ability to sustain prolonged mental or physical effort', meaningHi: 'सहनशक्ति / टिकने की क्षमता' },
    ],
    questions: [
      {
        id: 'rc-nda-2-q1',
        type: 'Central Idea',
        prompt: 'Why does the author compare deep reading to physical endurance training?',
        options: [
          'To show that reading requires expensive gym equipment',
          'To illustrate that mental analytical stamina develops only through steady, sustained effort',
          'To prove that brief sprints are useless for athletes',
          'To argue that students should avoid reading altogether',
        ],
        correctIndex: 1,
        explanation: 'The final sentence draws a parallel between physical endurance under steady resistance and analytical stamina from patient reading.',
      },
      {
        id: 'rc-nda-2-q2',
        type: 'Antonym',
        prompt: 'Which word is most opposite in meaning to "shallow" in the passage?',
        options: ['Superficial', 'Profound', 'Fragile', 'Brief'],
        correctIndex: 1,
        explanation: '"Shallow comprehension" means surface-level; its opposite is "Profound" (deep and thorough).',
      },
      {
        id: 'rc-nda-2-q3',
        type: 'Inference',
        prompt: 'According to the author, skimming twenty headlines quickly creates:',
        options: [
          'A false sense of satisfied curiosity despite weak understanding',
          'Immediate mastery of complex philosophy',
          'Stronger patience for long books',
          'Higher physical stamina',
        ],
        correctIndex: 0,
        explanation: 'Sentence 2 explicitly states that "curiosity feels satisfied even though comprehension remains shallow."',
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
  {
    id: 'ed-hindu-2',
    title: 'Atmanirbhar Defence R&D: Bridging Labs and Start-ups',
    source: 'The Hindu',
    dateLabel: 'December 2026 · Editorial Brief',
    topicTag: 'Defence Indigenisation & iDEX',
    centralIdea:
      'Sustained defence self-reliance requires shifting from license-assembled imports to co-funded domestic R&D with assured long-term procurement orders.',
    authorViewpoint:
      'Constructive and policy-oriented — applauds iDEX grants while urging faster field trials and intellectual property retention in India.',
    summaryBrief:
      'India’s defence manufacturing push has accelerated dramatically through positive indigenisation lists and iDEX innovation challenges. Yet genuine strategic autonomy cannot rest on licensed screw-driver assembly of foreign kits; true resilience lies in owning core propulsion, sensor, and semiconductor intellectual property. Small agile start-ups frequently produce prototypes faster than legacy laboratories, but face a brutal "valley of death" between successful trials and bulk orders. Creating multi-year spiral procurement contracts will give private innovators the confidence to invest in deep-tech testing facilities.',
    vocabulary: [
      {
        word: 'Autonomy',
        englishMeaning: 'Freedom to act independently without external control or coercion',
        hindiMeaning: 'स्वायत्तता / आत्मनिर्भरता',
        synonym: 'Self-governance',
        antonym: 'Dependence',
        usage: 'Owning jet-engine metallurgy secures long-term strategic autonomy.',
      },
      {
        word: 'Agile',
        englishMeaning: 'Able to move, adapt, and innovate quickly and efficiently',
        hindiMeaning: 'फुर्तीला / त्वरित अनुकूलनशील',
        synonym: 'Nimble',
        antonym: 'Sluggish',
        usage: 'Agile private firms delivered counter-drone radars within twelve months.',
      },
      {
        word: 'Procurement',
        englishMeaning: 'The formal process of acquiring equipment or supplies for public/defence use',
        hindiMeaning: 'खरीद / अधिग्रहण प्रक्रिया',
        synonym: 'Acquisition',
        antonym: 'Divestment',
        usage: 'Faster defence procurement cycles shorten modernization delays.',
      },
    ],
    phrases: [
      {
        phrase: 'Valley of death (in R&D)',
        meaning: 'The funding/adoption gap where promising prototypes fail to reach commercial mass production',
        hindiMeaning: 'प्रोटोटाइप से थोक उत्पादन के बीच की कठिन बाधा',
      },
      {
        phrase: 'Spiral procurement',
        meaning: 'Iterative buying in upgraded batches while incorporating field feedback',
        hindiMeaning: 'क्रमिक सुधार के साथ चरणबद्ध रक्षा खरीद',
      },
    ],
    grammarExamples: [
      {
        rule: 'Noun Clause / Infinitive Balance',
        sentence: 'Creating multi-year procurement contracts gives private innovators the confidence to invest in testing facilities.',
        breakdown: 'Gerund phrase "Creating multi-year procurement contracts" acts as a singular subject taking the singular verb "gives".',
      },
    ],
    mcqs: [
      {
        prompt: 'What does the editorial identify as a major hurdle for agile defence start-ups?',
        options: [
          'Lack of engineering talent in universities',
          'The gap ("valley of death") between prototype trials and bulk orders',
          'Too many multi-year contracts',
          'Absence of positive indigenisation lists',
        ],
        correctIndex: 1,
        explanation: 'Sentence 4 explicitly states start-ups face a "valley of death" between trials and bulk orders.',
      },
      {
        prompt: 'Which word is closest in meaning to "agile" in the passage?',
        options: ['Nimble', 'Rigid', 'Outdated', 'Bureaucratic'],
        correctIndex: 0,
        explanation: 'Agile means quick and adaptable, matching "Nimble".',
      },
      {
        prompt: 'Choose the ANTONYM of "autonomy":',
        options: ['Independence', 'Sovereignty', 'Dependence', 'Self-rule'],
        correctIndex: 2,
        explanation: 'Autonomy means independence; Dependence is its direct opposite.',
      },
      {
        prompt: 'Why is licensed assembly alone insufficient for strategic autonomy?',
        options: [
          'Because genuine resilience requires owning core propulsion, sensor, and chip IP',
          'Because foreign kits have zero maintenance costs',
          'Because start-ups prefer imports',
          'Because iDEX challenges ban exports',
        ],
        correctIndex: 0,
        explanation: 'Sentence 2 stresses that true resilience lies in owning core intellectual property.',
      },
      {
        prompt: 'In "Spiral procurement", the approach focuses on:',
        options: [
          'Cancelling all upgrades after purchase',
          'Iterative batch upgrades informed by real operational feedback',
          'Importing second-hand hardware',
          'Eliminating field testing',
        ],
        correctIndex: 1,
        explanation: 'Spiral procurement buys upgraded batches iteratively as field feedback matures.',
      },
    ],
  },
  {
    id: 'ed-ie-2',
    title: 'Space Situational Awareness & Orbital Deterrence',
    source: 'The Indian Express',
    dateLabel: 'December 2026 · Editorial Brief',
    topicTag: 'Space Security & ISRO–Defence Synergy',
    centralIdea:
      'As low-Earth orbit grows congested with dual-use constellations, continuous tracking and rapid satellite replenishment are vital to protect navigation and defence links.',
    authorViewpoint:
      'Forward-looking — emphasizes passive defence (tracking, redundancy, encryption) over destabilizing kinetic anti-satellite escalation.',
    summaryBrief:
      'Modern military precision—from artillery targeting to maritime reconnaissance—relies silently on satellites orbiting hundreds of kilometres above Earth. However, surging commercial mega-constellations and rising anti-satellite tests have made low-Earth orbit increasingly congested and contested. Rather than relying solely on costly retaliatory weapons, resilient space powers prioritise Space Situational Awareness (SSA): ground-based optical telescopes, tracking radars, and rapid-launch micro-satellites capable of replacing disabled assets within days. Safeguarding orbital infrastructure requires close civil-military coordination and transparent international debris norms.',
    vocabulary: [
      {
        word: 'Congested',
        englishMeaning: 'Overcrowded or blocked with excessive traffic or objects',
        hindiMeaning: 'भीड़भाड़ वाला / अत्यधिक भरा हुआ',
        synonym: 'Crowded',
        antonym: 'Unobstructed',
        usage: 'Low-Earth orbit is becoming congested with thousands of broadband satellites.',
      },
      {
        word: 'Replenishment',
        englishMeaning: 'The act of restoring or refilling depleted stock or capacity',
        hindiMeaning: 'पुनः पूर्ति / प्रतिस्थापन',
        synonym: 'Restoration',
        antonym: 'Depletion',
        usage: 'Rapid-launch rockets allow swift satellite replenishment after failures.',
      },
      {
        word: 'Retaliatory',
        englishMeaning: 'Done in response to an injury or attack to hit back',
        hindiMeaning: 'जवाबी / प्रतिशोधात्मक',
        synonym: 'Reprisal',
        antonym: 'Conciliatory',
        usage: 'Passive resilience reduces pressure for risky retaliatory strikes.',
      },
    ],
    phrases: [
      {
        phrase: 'Congested and contested',
        meaning: 'Simultaneously crowded with traffic and subject to geopolitical rivalry',
        hindiMeaning: 'अत्यधिक भीड़ और रणनीतिक प्रतिस्पर्धा से घिरा क्षेत्र',
      },
      {
        phrase: 'Dual-use constellation',
        meaning: 'Satellite network serving both civilian commerce and military support',
        hindiMeaning: 'सैन्य व असैन्य दोनों उद्देश्यों वाला उपग्रह समूह',
      },
    ],
    grammarExamples: [
      {
        rule: 'Rather than + Gerund Contrast',
        sentence: 'Rather than relying solely on costly retaliatory weapons, resilient powers prioritise tracking radars.',
        breakdown: '"Rather than" followed by a gerund ("relying") contrasts an inferior option cleanly with the main clause verb "prioritise".',
      },
    ],
    mcqs: [
      {
        prompt: 'What does Space Situational Awareness (SSA) primarily emphasize according to the brief?',
        options: [
          'Destroying civilian broadband networks',
          'Tracking orbital objects via radars/telescopes and enabling rapid satellite replacement',
          'Abandoning maritime reconnaissance',
          'Halting all commercial rocket launches',
        ],
        correctIndex: 1,
        explanation: 'Sentence 3 defines SSA resilience as ground telescopes, tracking radars, and rapid-launch replacement micro-satellites.',
      },
      {
        prompt: 'Which word is an ANTONYM of "congested"?',
        options: ['Crowded', 'Jammed', 'Unobstructed', 'Contested'],
        correctIndex: 2,
        explanation: 'Congested means overcrowded; Unobstructed means clear and open.',
      },
      {
        prompt: 'Choose the closest synonym of "replenishment":',
        options: ['Depletion', 'Restoration', 'Sabotage', 'Surveillance'],
        correctIndex: 1,
        explanation: 'Replenishment means refilling or restoring capacity (Restoration).',
      },
      {
        prompt: 'Why has low-Earth orbit grown both "congested and contested"?',
        options: [
          'Because of surging mega-constellations and anti-satellite tests',
          'Because artillery ranges have shrunk',
          'Because oceans no longer need monitoring',
          'Because optical telescopes have disappeared',
        ],
        correctIndex: 0,
        explanation: 'Sentence 2 explicitly links congestion and contestation to commercial mega-constellations and anti-satellite tests.',
      },
      {
        prompt: 'In "Rather than relying solely on...", "relying" functions grammatically as:',
        options: ['A finite main verb', 'A gerund object of the prepositional phrase', 'An adverb of frequency', 'A relative pronoun'],
        correctIndex: 1,
        explanation: '"Relying" is a gerund (V-ing acting as a noun) following "rather than".',
      },
    ],
  },
  {
    id: 'ed-hindu-3',
    title: 'All-Weather Himalayan Arteries & Dual-Use Connectivity',
    source: 'The Hindu',
    dateLabel: 'December 2026 · Editorial Brief',
    topicTag: 'Border Roads & Strategic Infrastructure',
    centralIdea:
      'All-weather tunnels and resilient bridges along Himalayan frontiers compress troop mobilisation timelines while uplifting remote border communities.',
    authorViewpoint:
      'Balanced — champions strategic connectivity while stressing geological fragility and slope-stabilisation engineering.',
    summaryBrief:
      'For decades, winter snow blocked high Himalayan passes for nearly half the year, isolating border villages and complicating forward garrison sustainment. Modern deep-rock tunnels, modular steel bridges, and widened feeder highways now ensure uninterrupted all-weather mobility regardless of blizzards. Beyond rapid logistics for the armed forces, reliable roads cut agricultural spoilage, boost eco-tourism, and connect border citizens to timely medical care. Yet engineering in young fold mountains demands disciplined slope-stabilisation and hydrological caution so that strategic speed never triggers avoidable landslides.',
    vocabulary: [
      {
        word: 'Sustainment',
        englishMeaning: 'Continuous provision of logistics, food, fuel, and maintenance to deployed forces',
        hindiMeaning: 'निरंतर रसद और संचालन सहयोग',
        synonym: 'Maintenance',
        antonym: 'Deprivation',
        usage: 'Winter tunnels dramatically ease forward garrison sustainment.',
      },
      {
        word: 'Spoilage',
        englishMeaning: 'Deterioration or decay of perishable goods such as fruits and vegetables',
        hindiMeaning: 'खराब होना / सड़न (विशेषकर कृषि उपज)',
        synonym: 'Decay',
        antonym: 'Preservation',
        usage: 'Faster highway transit prevents apple crop spoilage in border valleys.',
      },
      {
        word: 'Fragility',
        englishMeaning: 'Delicate physical susceptibility to cracking or landslides',
        hindiMeaning: 'भंगुरता / संवेदनशीलता',
        synonym: 'Delicacy',
        antonym: 'Sturdiness',
        usage: 'Slope fragility requires careful drainage alongside highway widening.',
      },
    ],
    phrases: [
      {
        phrase: 'Dual-use connectivity',
        meaning: 'Infrastructure built to serve both civilian economic life and military mobility',
        hindiMeaning: 'नागरिक व सैन्य दोनों उपयोगों वाली संपर्क सुविधा',
      },
      {
        phrase: 'Young fold mountains',
        meaning: 'Geologically recent, tectonically active mountain ranges such as the Himalayas',
        hindiMeaning: 'नवीन वलित पर्वत (जैसे हिमालय)',
      },
    ],
    grammarExamples: [
      {
        rule: 'Purpose Clause with "So that"',
        sentence: 'Engineering demands disciplined slope-stabilisation so that strategic speed never triggers avoidable landslides.',
        breakdown: '"So that + subject + present modal/verb" expresses intended safeguard or purpose clearly.',
      },
    ],
    mcqs: [
      {
        prompt: 'What civilian benefit of all-weather border roads is highlighted in the brief?',
        options: [
          'Increasing winter snow blockage',
          'Reducing agricultural spoilage and improving medical access',
          'Replacing modular bridges with ferries',
          'Stopping eco-tourism completely',
        ],
        correctIndex: 1,
        explanation: 'Sentence 3 explicitly notes lower agricultural spoilage, boosted eco-tourism, and timely medical care.',
      },
      {
        prompt: 'Which cautionary point does the author raise in the final sentence?',
        options: [
          'Tunnels should be closed during summer',
          'Slope-stabilisation and hydrological care are essential to prevent landslides',
          'Young fold mountains require zero drainage planning',
          'Highways cannot support modular steel bridges',
        ],
        correctIndex: 1,
        explanation: 'The final sentence urges slope-stabilisation and hydrological caution in fragile mountain geology.',
      },
      {
        prompt: 'Select the closest synonym of "sustainment":',
        options: ['Abandonment', 'Maintenance', 'Erosion', 'Blockade'],
        correctIndex: 1,
        explanation: 'Sustainment refers to ongoing supply and maintenance.',
      },
      {
        prompt: 'Choose the ANTONYM of "fragility":',
        options: ['Brittleness', 'Sturdiness', 'Weakness', 'Instability'],
        correctIndex: 1,
        explanation: 'Fragility means delicacy/brittleness; Sturdiness means strength and durability.',
      },
      {
        prompt: 'Historically, why were border villages and garrisons isolated for half the year?',
        options: [
          'Modular steel bridges were restricted',
          'Winter snow closed high mountain passes',
          'Medical teams refused to travel',
          'Tunnels blocked river drainage',
        ],
        correctIndex: 1,
        explanation: 'Sentence 1 notes winter snow blocked high Himalayan passes for nearly half the year.',
      },
    ],
  },
];
