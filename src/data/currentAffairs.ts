import { CurrentAffairItem } from '../types';

export const CURRENT_AFFAIRS_2026: CurrentAffairItem[] = [
  // DEFENCE CURRENT AFFAIRS
  {
    id: 'ca-def-1',
    category: 'Defence Current Affairs',
    subCategory: 'Military Exercises',
    title: 'Exercise Dharma Guardian & Yudh Abhyas (Joint Army Drills)',
    dateOfInfo: 'Updated Reference · Dec 2026',
    reference: 'Ministry of Defence & India Year Book 2026',
    summary:
      'Bilateral Indian Army exercises validating sub-conventional, mountain, and semi-urban counter-terrorism interoperability with partner armies (Japan for Dharma Guardian; USA for Yudh Abhyas).',
    hindiNote: 'धर्म गार्जियन (भारत-जापान) और युद्ध अभ्यास (भारत-अमेरिका) थल सेना के प्रमुख संयुक्त अभ्यास हैं।',
    examRelevance: 'CDS & AFCAT GK regularly test country-pair + service-arm matching.',
    structuredMeta: {
      force: 'Indian Army',
      countries: 'India – Japan (Dharma Guardian) · India – USA (Yudh Abhyas)',
      where: 'Mahajan Field Firing Ranges (Rajasthan) / Rotating Host Stations',
      objective: 'Counter-terrorism drills, UN peacekeeping interoperability, and tactical drone integration.',
    },
  },
  {
    id: 'ca-def-2',
    category: 'Defence Current Affairs',
    subCategory: 'Naval Exercises',
    title: 'MILAN, MALABAR & VARUNA Naval Interoperability',
    dateOfInfo: 'Updated Reference · Dec 2026',
    reference: 'Indian Navy Press Releases & India Year Book 2026',
    summary:
      'MILAN (multilateral hosted by Indian Navy at Visakhapatnam), MALABAR (Quad navies: India, USA, Japan, Australia), and VARUNA (India–France bilateral) strengthen blue-water anti-submarine warfare and sea-lane security.',
    hindiNote: 'MILAN विशाखापत्तनम में आयोजित बहुपक्षीय नौसैनिक अभ्यास है; MALABAR Quad देशों का और VARUNA भारत-फ्रांस का अभ्यास है।',
    examRelevance: 'High-yield for CDS & NDA Geography-Defence intersections.',
    structuredMeta: {
      force: 'Indian Navy',
      countries: 'Multilateral (MILAN) · India–US–Japan–Australia (MALABAR) · India–France (VARUNA)',
      where: 'Bay of Bengal / Visakhapatnam / Arabian Sea',
      objective: 'Anti-submarine warfare, carrier operations, maritime domain awareness.',
    },
  },
  {
    id: 'ca-def-3',
    category: 'Defence Current Affairs',
    subCategory: 'Air Force & Aircraft',
    title: 'IAF Fleet Modernisation: LCA Tejas Mk-1A, C-295 & LCH Prachand',
    dateOfInfo: 'Updated Reference · Dec 2026',
    reference: 'HAL / Airbus Defence / India Year Book 2026',
    summary:
      'HAL LCA Tejas Mk-1A (indigenous 4.5-gen fighter with AESA radar and BVR capability), C-295 tactical transport aircraft (Tata–Airbus Vadodara final assembly line replacing legacy Avro-748), and LCH Prachand (world’s only attack helicopter certified for high-altitude Siachen-class combat).',
    hindiNote: 'तेजस Mk-1A (स्वदेशी फाइटर), C-295 (टाटा-एयरबस वडोदरा ट्रांसपोर्ट विमान), और प्रचंड (उच्च-ऊंचाई हमलावर हेलीकॉप्टर) IAF आधुनिकीकरण के स्तंभ हैं।',
    examRelevance: 'Frequently tested in AFCAT Aviation & Defence Tech questions.',
    structuredMeta: {
      force: 'Indian Air Force',
      objective: 'Atmanirbhar aerospace manufacturing and high-altitude strike capability.',
    },
  },
  {
    id: 'ca-def-4',
    category: 'Defence Current Affairs',
    subCategory: 'Defence Technology',
    title: 'DRDO Strategic Systems: Agni-V MIRV (Mission Divyastra) & Akash-NG',
    dateOfInfo: 'Updated Reference · Dec 2026',
    reference: 'DRDO & PIB Public Briefs',
    summary:
      'Mission Divyastra validated Multiple Independently Targetable Re-entry Vehicle (MIRV) technology on Agni-V, enabling a single missile to deploy multiple warheads accurately. Akash-NG upgrades surface-to-air interception against high-manoeuvrability aerial threats.',
    hindiNote: 'मिशन दिव्यास्त्र के तहत अग्नि-V में MIRV तकनीक का सफल परीक्षण हुआ, जिससे एक मिसाइल कई लक्ष्यों को भेद सकती है।',
    examRelevance: 'Direct CDS & NDA Science & Defence Tech staple.',
    structuredMeta: {
      force: 'DRDO / Strategic Forces Command',
      objective: 'Indigenous MIRV deterrence and next-generation layered air defence.',
    },
  },
  {
    id: 'ca-def-5',
    category: 'Defence Current Affairs',
    subCategory: 'Military Operations',
    title: 'Key Humanitarian & Evacuation Operations: Operation Ajay, Kaveri & Brahma',
    dateOfInfo: 'Updated Reference · Dec 2026',
    reference: 'MEA & MoD Verified Public Records',
    summary:
      'Operation Kaveri evacuated Indian citizens from conflict-hit Sudan via Port Sudan (INS Sumedha & IAF C-130J). Operation Ajay facilitated safe return from Israel. Operation Dost/Karuna/Brahma exemplify India’s HADR (Humanitarian Assistance & Disaster Relief) rapid response across neighbouring regions.',
    hindiNote: 'ऑपरेशन कावेरी (सूडान), ऑपरेशन अजय (इज़राइल) और ऑपरेशन दोस्त/करुणा भारत के प्रमुख निकासी व मानवीय सहायता अभियान हैं।',
    examRelevance: 'Who / Where / When / Objective matching in all three exams.',
    structuredMeta: {
      who: 'Indian Armed Forces & Ministry of External Affairs',
      where: 'Sudan (Kaveri), Israel (Ajay), Neighbouring Disaster Zones (HADR)',
      when: '2023–2026 Operational Cycles',
      objective: 'Non-combatant evacuation (NEO) and rapid HADR airlift/sealift.',
    },
  },
  {
    id: 'ca-def-6',
    category: 'Defence Current Affairs',
    subCategory: 'Ranks & Regiments',
    title: 'Tri-Service Rank Equivalence & Historic Indian Army Regiments',
    dateOfInfo: 'Core Static + Current · Dec 2026',
    reference: 'India Year Book 2026 — Defence Chapter',
    summary:
      'Rank Equivalence: Lieutenant (Army) = Sub-Lieutenant (Navy) = Flying Officer (IAF); Colonel = Captain (Navy) = Group Captain (IAF); General = Admiral = Air Chief Marshal. Historic Regiments: Madras Regiment (oldest, raised 1758), Gorkha Rifles, Rajputana Rifles, Sikh Regiment, Maratha Light Infantry, and Parachute Regiment.',
    hindiNote: 'तीनों सेनाओं के समकक्ष रैंक और मद्रास रेजिमेंट (सबसे पुरानी, 1758) जैसी ऐतिहासिक रेजिमेंट्स से सीधे प्रश्न आते हैं।',
    examRelevance: 'Guaranteed 1–2 questions in AFCAT & CDS.',
  },
  // AWARDS
  {
    id: 'ca-awd-1',
    category: 'Awards',
    subCategory: 'Defence & Gallantry Awards',
    title: 'Wartime vs Peacetime Gallantry Awards Hierarchy',
    dateOfInfo: 'Verified Constitutional Order · Dec 2026',
    reference: 'Gallantry Awards Portal & India Year Book 2026',
    summary:
      'Wartime Gallantry (in order of precedence): Param Vir Chakra (PVC), Maha Vir Chakra (MVC), Vir Chakra (VrC). Peacetime Gallantry: Ashoka Chakra (AC), Kirti Chakra (KC), Shaurya Chakra (SC). Sena/Nao Sena/Vayu Sena Medals recognize exceptional devotion to duty.',
    hindiNote: 'युद्धकालीन: परमवीर चक्र > महावीर चक्र > वीर चक्र। शांतिकालीन: अशोक चक्र > कीर्ति चक्र > शौर्य चक्र।',
    examRelevance: 'Chronological/precedence ordering tested in NDA & AFCAT.',
  },
  {
    id: 'ca-awd-2',
    category: 'Awards',
    subCategory: 'National & Literary Awards',
    title: 'Bharat Ratna, Padma Vibhushan, Jnanpith & Dadasaheb Phalke',
    dateOfInfo: 'Updated Reference · Dec 2026',
    reference: 'Ministry of Home Affairs & PIB',
    summary:
      'India’s highest civilian honours (Bharat Ratna, Padma awards announced on Republic Day eve) and highest literary/cinema honours (Jnanpith Award in 22 Eighth Schedule languages + English; Dadasaheb Phalke Award for lifetime cinema contribution).',
    hindiNote: 'पद्म पुरस्कार गणतंत्र दिवस की पूर्व संध्या पर घोषित होते हैं; ज्ञानपीठ साहित्य का सर्वोच्च पुरस्कार है।',
    examRelevance: 'AFCAT Static + Current Awards section.',
  },
  // SUMMITS
  {
    id: 'ca-sum-1',
    category: 'Summits',
    subCategory: 'International Summits',
    title: 'BRICS, SCO, Quad & G20 Multilateral Groupings',
    dateOfInfo: 'Updated Reference · Dec 2026',
    reference: 'Ministry of External Affairs',
    summary:
      'Key multilateral architecture: Quad (India, USA, Japan, Australia) focusing on Indo-Pacific maritime and tech resilience; BRICS+ expanded membership; SCO (Shanghai Cooperation Organisation) regional security; BIMSTEC connecting South and Southeast Asia.',
    hindiNote: 'Quad (4 देश), BRICS+, SCO और BIMSTEC के सदस्य देशों और मेज़बान स्थानों पर प्रश्न बनते हैं।',
    examRelevance: 'Host cities, founding treaties, and new members.',
  },
  // APPOINTMENTS
  {
    id: 'ca-app-1',
    category: 'Appointments',
    subCategory: 'Constitutional & Defence Appointments',
    title: 'Constitutional Authorities & Service Chiefs Framework',
    dateOfInfo: 'Updated Reference · Dec 2026',
    reference: 'India Year Book 2026',
    summary:
      'Under Article 53(2), the President of India is the Supreme Commander of the Armed Forces. Key statutory/constitutional offices include Chief of Defence Staff (CDS, Secretary DMA), CAG (Art. 148), Election Commission (Art. 324), UPSC Chairperson (Art. 315), and Attorney General (Art. 76).',
    hindiNote: 'अनुच्छेद 53(2) के तहत राष्ट्रपति सशस्त्र बलों के सर्वोच्च कमांडर हैं। Live Google Search से नवीनतम पदाधिकारियों की पुष्टि करें।',
    examRelevance: 'Use the live verification panel to pull the exact current officeholders as of today.',
  },
  // INTERNATIONAL AFFAIRS
  {
    id: 'ca-int-1',
    category: 'International Affairs',
    subCategory: 'United Nations & Capitals',
    title: 'UN Principal Organs, Headquarters & Strategic Capitals',
    dateOfInfo: 'Verified Reference · Dec 2026',
    reference: 'UN Charter & India Year Book 2026',
    summary:
      'UN Organs: General Assembly, Security Council (5 permanent + 10 non-permanent), ECOSOC, ICJ (The Hague, Netherlands — only organ outside New York), Secretariat. Strategic capitals frequently tested: Astana (Kazakhstan), Naypyidaw (Myanmar), Canberra (Australia), Ottawa (Canada), Bern (Switzerland).',
    hindiNote: 'ICJ (अंतर्राष्ट्रीय न्यायालय) का मुख्यालय हेग (नीदरलैंड) में है, बाकी सभी UN अंग न्यूयॉर्क में हैं।',
    examRelevance: 'Capitals, currencies, and UN headquarters appear in AFCAT & CDS.',
  },
  // POLITY & ECONOMY
  {
    id: 'ca-pol-1',
    category: 'Indian Polity & Economy',
    subCategory: 'Constitutional Articles & Schemes',
    title: 'High-Yield Articles (Fundamental Rights, Writs & Emergency) & Flagship Schemes',
    dateOfInfo: 'India Year Book 2026 Reference',
    reference: 'Constitution of India & India Year Book 2026',
    summary:
      'Key Articles: Art. 14–18 (Equality), Art. 21 (Life & Liberty), Art. 32 (Constitutional Remedies — 5 Writs), Art. 44 (UCC), Art. 51A (Fundamental Duties), Art. 352/356/360 (Emergencies). Key Defence/Economic Schemes: iDEX (Innovations for Defence Excellence), PM Gati Shakti, Production Linked Incentive (PLI).',
    hindiNote: 'अनुच्छेद 32 (5 रिट), 51A (मौलिक कर्तव्य), और रक्षा नवाचार योजना iDEX परीक्षा के लिए अत्यंत महत्वपूर्ण हैं।',
    examRelevance: 'Core CDS Polity & Economics GK.',
  },
  // ENVIRONMENT
  {
    id: 'ca-env-1',
    category: 'Environment',
    subCategory: 'Ramsar Sites, National Parks & Treaties',
    title: 'India’s Ramsar Wetlands, Biosphere Reserves & Global Treaties',
    dateOfInfo: 'Updated Reference · Dec 2026',
    reference: 'MoEFCC & India Year Book 2026',
    summary:
      'Ramsar Convention (1971, Iran) protects wetlands of international importance; India holds Asia’s largest network of Ramsar sites (including Chilika, Keoladeo, Loktak, Sundarbans, and recent additions). Key Parks: Kaziranga (Assam), Dachigam (J&K), Silent Valley (Kerala), Similipal (Odisha). Treaties: Montreal Protocol (Ozone), Kigali Amendment (HFCs), Paris Agreement (Climate).',
    hindiNote: 'रामसर कन्वेंशन (आर्द्रभूमि संरक्षण), मॉन्ट्रियल प्रोटोकॉल (ओजोन), और प्रमुख राष्ट्रीय उद्यानों से मैचिंग प्रश्न आते हैं।',
    examRelevance: 'CDS & NDA Geography/Environment scoring area.',
  },
];
