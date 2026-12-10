import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in environment secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, timestamp: new Date().toISOString() });
  });

  interface DailyLiveBriefing {
    dateKey: string;
    generatedAt: string;
    headline: string;
    defenceUpdates: {
      title: string;
      category: string;
      summary: string;
      hindiNote: string;
      examRelevance: string;
    }[];
    editorialTheme: {
      title: string;
      source: string;
      summary: string;
      centralIdea: string;
    };
    sources: { uri: string; title: string }[];
  }

  const dailyBriefingCache = new Map<string, DailyLiveBriefing>();

  app.post('/api/daily-briefing', async (req, res) => {
    const requestedDate =
      typeof req.body?.dateKey === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(req.body.dateKey)
        ? req.body.dateKey
        : new Date().toISOString().slice(0, 10);
    const forceRefresh = Boolean(req.body?.force);

    if (!forceRefresh && dailyBriefingCache.has(requestedDate)) {
      res.json({ briefing: dailyBriefingCache.get(requestedDate), cached: true });
      return;
    }

    try {
      const ai = getAiClient();

      // Step 1: Google Search grounding for today's verified Defence & National developments
      const searchRes = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Find verified current affairs updates around ${requestedDate} relevant for UPSC CDS, AFCAT, and NDA aspirants in India: Indian Defence exercises/acquisitions/DRDO tests, major national appointments, international summits, awards, and key editorial themes in The Hindu or Indian Express.`,
        config: {
          tools: [{ googleSearch: {} }],
        },
      });

      const groundedText = searchRes.text ?? '';
      const chunks = searchRes.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
      const sources = chunks
        .map((c) => c.web)
        .filter((w): w is { uri?: string; title?: string } => Boolean(w && w.uri))
        .map((w) => ({ uri: w.uri ?? '', title: w.title ?? w.uri ?? 'Verified Source' }))
        .slice(0, 6);

      // Step 2: Structure into bilingual exam dossier JSON
      const structuredRes = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Using ONLY the verified context below for date ${requestedDate}, create a concise Daily Defence & Editorial Briefing for CDS/AFCAT/NDA aspirants with easy Hindi notes:

${groundedText}`,
        config: {
          systemInstruction:
            'You are a defence exam editor. Convert verified news facts into concise, accurate exam briefs with simple Hindi notes. Never invent facts not present in the context.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              headline: { type: Type.STRING },
              defenceUpdates: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    category: { type: Type.STRING },
                    summary: { type: Type.STRING },
                    hindiNote: { type: Type.STRING },
                    examRelevance: { type: Type.STRING },
                  },
                  required: ['title', 'category', 'summary', 'hindiNote', 'examRelevance'],
                },
              },
              editorialTheme: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  source: { type: Type.STRING },
                  summary: { type: Type.STRING },
                  centralIdea: { type: Type.STRING },
                },
                required: ['title', 'source', 'summary', 'centralIdea'],
              },
            },
            required: ['headline', 'defenceUpdates', 'editorialTheme'],
          },
        },
      });

      const parsed = JSON.parse((structuredRes.text ?? '{}').trim());
      const briefing: DailyLiveBriefing = {
        dateKey: requestedDate,
        generatedAt: new Date().toISOString(),
        headline: String(parsed.headline ?? `Daily Defence Briefing (${requestedDate})`),
        defenceUpdates: Array.isArray(parsed.defenceUpdates) ? parsed.defenceUpdates.slice(0, 4) : [],
        editorialTheme: parsed.editorialTheme ?? {
          title: 'Daily Strategic & Policy Theme',
          source: 'The Hindu / Indian Express',
          summary: '',
          centralIdea: '',
        },
        sources,
      };

      dailyBriefingCache.set(requestedDate, briefing);
      res.json({ briefing, cached: false });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch daily briefing';
      console.error('Error in /api/daily-briefing:', err);
      res.status(500).json({ error: message });
    }
  });

  // Generate PYQ-based practice questions (strictly tagged as PYQ-Based Practice, never Verified PYQ)
  app.post('/api/gemini/practice-questions', async (req, res) => {
    try {
      const { exam = 'CDS', topic = 'Subject-Verb Agreement', difficulty = 'Exam-Level', count = 5 } = req.body ?? {};
      const safeCount = Math.min(Math.max(Number(count) || 5, 1), 10);
      const ai = getAiClient();

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Generate ${safeCount} original ${exam} (${difficulty}) English practice MCQs on the topic "${topic}" modelled on UPSC CDS / AFCAT / NDA 2024-2026 patterns.
Each question MUST have 4 options, 1 correctIndex (0-3), a clear English explanation of why the correct option is right and why wrong options fail, and an easy Hindi explanation (hindiNote) in simple Devanagari/Hinglish.
Important: These are AI-generated PYQ-based practice questions, NOT actual past papers.`,
        config: {
          systemInstruction:
            'You are a senior UPSC CDS, AFCAT, and NDA English educator. Return accurate, exam-calibrated MCQs with bilingual (English + easy Hindi) explanations.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                prompt: { type: Type.STRING },
                options: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                correctIndex: { type: Type.INTEGER },
                explanation: { type: Type.STRING },
                hindiNote: { type: Type.STRING },
                patternTag: { type: Type.STRING },
              },
              required: ['prompt', 'options', 'correctIndex', 'explanation', 'hindiNote', 'patternTag'],
            },
          },
        },
      });

      const raw = (response.text ?? '[]').trim();
      const parsed = JSON.parse(raw);
      const questions = Array.isArray(parsed)
        ? parsed.map((q, idx) => ({
            id: `ai_${Date.now()}_${idx}`,
            exam,
            topic,
            difficulty,
            sourceType: 'PYQ-Based Practice' as const,
            prompt: String(q.prompt ?? ''),
            options: Array.isArray(q.options) ? q.options.slice(0, 4).map(String) : ['A', 'B', 'C', 'D'],
            correctIndex: Number.isInteger(q.correctIndex) ? Math.min(Math.max(q.correctIndex, 0), 3) : 0,
            explanation: String(q.explanation ?? ''),
            hindiNote: String(q.hindiNote ?? ''),
            patternTag: String(q.patternTag ?? topic),
          }))
        : [];

      res.json({ questions });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to generate practice questions';
      console.error('Error in /api/gemini/practice-questions:', err);
      res.status(500).json({ error: message });
    }
  });

  // Daily Editorial Analysis generator (original summary + vocab + grammar + 5 MCQs; never reproduces full copyrighted text)
  app.post('/api/gemini/editorial', async (req, res) => {
    try {
      const { source = 'The Hindu', topic = 'India’s Maritime Security & Indo-Pacific Strategy' } = req.body ?? {};
      const ai = getAiClient();

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Create a CDS/AFCAT/NDA exam-focused Daily Editorial Analysis dossier inspired by ${source} editorial themes on: "${topic}".
Do NOT reproduce any copyrighted article verbatim. Write an original 180-word analytical editorial brief suitable for UPSC defence aspirants, plus:
- 6 high-frequency editorial vocabulary words (word, englishMeaning, hindiMeaning, synonym, antonym, usage)
- 4 key phrases/idioms with meanings
- 3 grammar patterns illustrated from the editorial brief (rule, sentence, breakdown)
- 5 exam-level MCQs (central idea, inference, tone/viewpoint, synonym in context, antonym in context) each with 4 options, correctIndex (0-3), and explanation.`,
        config: {
          systemInstruction:
            'You are an editorial analyst for CDS, AFCAT, and NDA aspirants. Produce original analytical briefs without copying copyrighted text.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              source: { type: Type.STRING },
              dateLabel: { type: Type.STRING },
              centralIdea: { type: Type.STRING },
              authorViewpoint: { type: Type.STRING },
              summaryBrief: { type: Type.STRING },
              vocabulary: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    word: { type: Type.STRING },
                    englishMeaning: { type: Type.STRING },
                    hindiMeaning: { type: Type.STRING },
                    synonym: { type: Type.STRING },
                    antonym: { type: Type.STRING },
                    usage: { type: Type.STRING },
                  },
                  required: ['word', 'englishMeaning', 'hindiMeaning', 'synonym', 'antonym', 'usage'],
                },
              },
              phrases: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    phrase: { type: Type.STRING },
                    meaning: { type: Type.STRING },
                    hindiMeaning: { type: Type.STRING },
                  },
                  required: ['phrase', 'meaning', 'hindiMeaning'],
                },
              },
              grammarExamples: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    rule: { type: Type.STRING },
                    sentence: { type: Type.STRING },
                    breakdown: { type: Type.STRING },
                  },
                  required: ['rule', 'sentence', 'breakdown'],
                },
              },
              mcqs: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    prompt: { type: Type.STRING },
                    options: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    correctIndex: { type: Type.INTEGER },
                    explanation: { type: Type.STRING },
                  },
                  required: ['prompt', 'options', 'correctIndex', 'explanation'],
                },
              },
            },
            required: ['title', 'source', 'dateLabel', 'centralIdea', 'authorViewpoint', 'summaryBrief', 'vocabulary', 'phrases', 'grammarExamples', 'mcqs'],
          },
        },
      });

      const data = JSON.parse((response.text ?? '{}').trim());
      res.json({ editorial: data });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to generate editorial analysis';
      console.error('Error in /api/gemini/editorial:', err);
      res.status(500).json({ error: message });
    }
  });

  // Grounded 2026 Current Affairs Verification via Google Search
  app.post('/api/gemini/current-affairs-verify', async (req, res) => {
    try {
      const { queryText = 'Indian Defence military exercises appointments awards 2026', category = 'Defence Current Affairs' } = req.body ?? {};
      const ai = getAiClient();

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Verify and summarize key 2026 facts for CDS/AFCAT/NDA aspirants in the category "${category}" for query: "${queryText}".
Include exact dates, verified locations, participating nations/forces (for exercises), constitutional/ministry references (including India Year Book 2026 context where relevant), and 3 quick exam-style takeaways. Explicitly state the verification date for every fact. Only state verified information.`,
        config: {
          tools: [{ googleSearch: {} }],
        },
      });

      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
      const sources = chunks
        .map((c) => c.web)
        .filter((w): w is { uri?: string; title?: string } => Boolean(w && w.uri))
        .map((w) => ({ uri: w.uri ?? '', title: w.title ?? w.uri ?? 'Verified Source' }));

      res.json({
        summary: response.text ?? '',
        sources,
        verifiedAt: new Date().toISOString().slice(0, 10),
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to verify current affairs';
      console.error('Error in /api/gemini/current-affairs-verify:', err);
      res.status(500).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
