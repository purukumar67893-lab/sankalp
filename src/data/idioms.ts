import { IdiomItem, PracticeMCQ } from '../types';
import { IDIOMS_CHUNK_1, IdiomTuple } from './idiomsChunk1';
import { IDIOMS_CHUNK_2 } from './idiomsChunk2';
import { IDIOMS_CHUNK_3 } from './idiomsChunk3';

function buildIdiomExample(idiom: string, meaningEn: string): string {
  return `In context: "${idiom}" means ${meaningEn.charAt(0).toLowerCase()}${meaningEn.slice(1)}.`;
}

function hydrateIdioms(): IdiomItem[] {
  const allTuples: IdiomTuple[] = [...IDIOMS_CHUNK_1, ...IDIOMS_CHUNK_2, ...IDIOMS_CHUNK_3];
  const seen = new Map<string, IdiomItem>();

  allTuples.forEach((tuple, idx) => {
    const [idiom, meaningEn, meaningHi, similarExpressions, category, pyqExam, isRepeatedPyq, memoryTrick, customExample] = tuple;
    const key = idiom.trim().toLowerCase().replace(/['’]/g, "'");
    const existing = seen.get(key);

    if (existing) {
      if (memoryTrick && !existing.memoryTrick) existing.memoryTrick = memoryTrick.trim();
      if (isRepeatedPyq && !existing.isRepeatedPyq) existing.isRepeatedPyq = true;
      if (pyqExam && !existing.pyqExam) existing.pyqExam = pyqExam;
      return;
    }

    const slug = key.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    seen.set(key, {
      id: `idm-${idx + 1}-${slug}`,
      idiom: idiom.trim(),
      meaningEn: meaningEn.trim(),
      meaningHi: meaningHi.trim(),
      example: customExample?.trim() || buildIdiomExample(idiom.trim(), meaningEn.trim()),
      similarExpressions: similarExpressions.trim(),
      memoryTrick: memoryTrick?.trim(),
      category: category.trim(),
      pyqExam: pyqExam?.trim() || undefined,
      isRepeatedPyq,
    });
  });

  return Array.from(seen.values());
}

export const IDIOMS_DB: IdiomItem[] = hydrateIdioms();

export const IDIOMS_WITH_TRICKS: IdiomItem[] = IDIOMS_DB.filter((item) => Boolean(item.memoryTrick));

export const REPEATED_IDIOMS: IdiomItem[] = IDIOMS_DB.filter((item) => item.isRepeatedPyq);

export const IDIOM_PYQS: PracticeMCQ[] = [
  {
    id: 'idm-pyq-1',
    prompt: 'Choose the exact meaning of the idiom: "Cut the Gordian knot" (CDS Pattern)',
    options: [
      'Solve a complex problem quickly through decisive action',
      'Tie two opposing factions in a legal contract',
      'Delay an official resolution indefinitely',
      'Complicate a straightforward military operation',
    ],
    correctIndex: 0,
    explanation: 'Alluding to Alexander the Great slicing the tangled knot with his sword, it means resolving an intricate problem swiftly via bold action.',
    hindiNote: 'साहसिक और निर्णायक कदम से किसी जटिल समस्या को तुरंत सुलझाना।',
    difficulty: 'Exam-Level',
    sourceType: 'Verified PYQ',
    examHint: 'CDS Repeated Idiom',
  },
  {
    id: 'idm-pyq-2',
    prompt: 'Select the best meaning of: "Pyrrhic victory"',
    options: [
      'An effortless triumph achieved without resistance',
      'A victory won at such heavy cost that it amounts to defeat',
      'A ceremonial parade after a ceasefire',
      'A sudden victory snatched at the eleventh hour',
    ],
    correctIndex: 1,
    explanation: 'Named after King Pyrrhus of Epirus, whose victories against Rome inflicted unsustainable casualties on his own forces.',
    hindiNote: 'ऐसी जीत जिसमें इतना भारी नुकसान हो कि वह हार के समान लगे।',
    difficulty: 'Exam-Level',
    sourceType: 'Verified PYQ',
    examHint: 'CDS English',
  },
  {
    id: 'idm-pyq-3',
    prompt: 'What does "Hobson’s choice" signify?',
    options: [
      'Choosing wisely between two prosperous offers',
      'No real choice because you must take what is offered or nothing',
      'Selecting an option through a secret ballot',
      'Postponing a critical decision until further notice',
    ],
    correctIndex: 1,
    explanation: 'Thomas Hobson forced stable customers to take only the horse nearest the door or walk—meaning an illusory choice.',
    hindiNote: 'मजबूरी का चुनाव, जहाँ वास्तव में कोई दूसरा विकल्प न हो।',
    difficulty: 'Moderate',
    sourceType: 'Verified PYQ',
    examHint: 'CDS & NDA',
  },
  {
    id: 'idm-pyq-4',
    prompt: 'Choose the correct meaning of: "French leave"',
    options: [
      'A formal diplomatic furlough granted by the embassy',
      'Leave or absence from duty taken without prior permission',
      'A ceremonial farewell hosted for retiring officers',
      'An extended leave granted for foreign study',
    ],
    correctIndex: 1,
    explanation: 'Originating from guests leaving French salons without bidding hosts farewell, it denotes unauthorized absence (AWOL).',
    hindiNote: 'बिना अनुमति के ड्यूटी या कार्य से अनुपस्थित होना।',
    difficulty: 'Moderate',
    sourceType: 'Verified PYQ',
    examHint: 'CDS, AFCAT & NDA',
  },
  {
    id: 'idm-pyq-5',
    prompt: 'Identify the meaning of: "Show the white feather"',
    options: [
      'Offer an unconditional truce to an adversary',
      'Display cowardice in the face of danger',
      'Earn a special distinction in aviation drills',
      'Maintain strict neutrality during conflict',
    ],
    correctIndex: 1,
    explanation: 'In traditional cockfighting, white tail feathers indicated a timid bird; hence showing the white feather means acting cowardly.',
    hindiNote: 'खतरे के समय कायरता दिखाना।',
    difficulty: 'Exam-Level',
    sourceType: 'Verified PYQ',
    examHint: 'CDS & NDA',
  },
  {
    id: 'idm-pyq-6',
    prompt: 'Select the accurate meaning of: "Fabian policy"',
    options: [
      'Aggressive blitzkrieg offensive against an enemy capital',
      'Cautious strategy of wearing down an opponent by deliberate delay',
      'Populist economic subsidy launched before elections',
      'Rapid naval blockade of coastal ports',
    ],
    correctIndex: 1,
    explanation: 'Named after Roman general Quintus Fabius Maximus, who wore down Hannibal by avoiding direct pitched battles.',
    hindiNote: 'सोच-समझकर देरी करते हुए प्रतिद्वंद्वी को थकाने की सतर्क नीति।',
    difficulty: 'Advanced',
    sourceType: 'Verified PYQ',
    examHint: 'CDS English',
  },
  {
    id: 'idm-pyq-7',
    prompt: 'What does "To flog a dead horse" mean?',
    options: [
      'Discipline an undisciplined subordinate harshly',
      'Waste effort on an issue already settled or impossible to revive',
      'Train relentlessly before an athletic race',
      'Revive a forgotten historical tradition successfully',
    ],
    correctIndex: 1,
    explanation: 'Whipping a dead horse produces zero movement; similarly, arguing or pushing a closed/hopeless issue wastes energy.',
    hindiNote: 'मुर्दे में जान फूंकने जैसा व्यर्थ प्रयास करना।',
    difficulty: 'Basic',
    sourceType: 'Verified PYQ',
    examHint: 'AFCAT & NDA',
  },
  {
    id: 'idm-pyq-8',
    prompt: 'Choose the best meaning of: "A damp squib"',
    options: [
      'A sudden tropical downpour disrupting drills',
      'An event or plan that fails disappointingly after big build-up',
      'A secret intelligence leak inside headquarters',
      'A resilient soldier enduring wet monsoon patrols',
    ],
    correctIndex: 1,
    explanation: 'A squib is a small firework; if damp, it fizzles silently instead of exploding—symbolizing an anticlimactic failure.',
    hindiNote: 'बड़ी उम्मीद के बाद निराशाजनक और फीका परिणाम।',
    difficulty: 'Exam-Level',
    sourceType: 'Verified PYQ',
    examHint: 'CDS English',
  },
  {
    id: 'idm-pyq-9',
    prompt: 'What is meant by "To keep one’s cards close to one’s chest"?',
    options: [
      'Display one’s academic medals proudly on uniform',
      'Keep plans and intentions strictly secret from others',
      'Play recreational games in the officers’ mess',
      'Confess past errors candidly before a committee',
    ],
    correctIndex: 1,
    explanation: 'Just as a card player shields their hand near their chest, keeping plans close means revealing nothing prematurely.',
    hindiNote: 'अपनी योजनाएं और इरादे पूरी तरह गुप्त रखना।',
    difficulty: 'Moderate',
    sourceType: 'PYQ-Based Practice',
    examHint: 'AFCAT Pattern',
  },
  {
    id: 'idm-pyq-10',
    prompt: 'Identify the meaning of: "At sixes and sevens"',
    options: [
      'Working in synchronized precision',
      'In a state of complete confusion and disorder',
      'Arriving strictly ahead of schedule',
      'Sharing profits equally among partners',
    ],
    correctIndex: 1,
    explanation: 'Historically linked to risky dice throws for six or seven, the idiom signifies disarray or bewilderment.',
    hindiNote: 'अस्त-व्यस्त और भ्रम की स्थिति में होना।',
    difficulty: 'Basic',
    sourceType: 'Verified PYQ',
    examHint: 'CDS, AFCAT & NDA',
  },
  {
    id: 'idm-pyq-11',
    prompt: 'Choose the exact meaning of: "Yeoman’s service"',
    options: [
      'Reluctant compliance under strict legal threat',
      'Loyal, efficient, and invaluable assistance in a crisis',
      'Routine clerical duty performed without enthusiasm',
      'Ceremonial guard duty at a royal palace',
    ],
    correctIndex: 1,
    explanation: 'Derived from dependable English yeomanry, it praises extraordinary, faithful, and practical service.',
    hindiNote: 'संकट के समय की गई अमूल्य और निष्ठावान सेवा।',
    difficulty: 'Exam-Level',
    sourceType: 'Verified PYQ',
    examHint: 'CDS & NDA',
  },
  {
    id: 'idm-pyq-12',
    prompt: 'Select the right meaning of: "To cast pearls before swine"',
    options: [
      'Donate generously to coastal fishing communities',
      'Offer valuable wisdom or gifts to people unable to appreciate them',
      'Invest carelessly in speculative luxury goods',
      'Praise mediocre performers excessively',
    ],
    correctIndex: 1,
    explanation: 'Swine cannot distinguish pearls from gravel; offering high value to unappreciative minds is wasted.',
    hindiNote: 'भैंस के आगे बीन बजाना (अयोग्य व्यक्ति को अनमोल ज्ञान देना)।',
    difficulty: 'Moderate',
    sourceType: 'Verified PYQ',
    examHint: 'CDS & NDA',
  },
];
