import express from 'express';
import http from 'http';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import zlib from 'zlib';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { searchUcpKnowledge, UCP_KNOWLEDGE_BASE } from './ucp-knowledge.js';
import { getInstantBotResponse, getAttributionResponse } from './src/utils/ucpBotKnowledge.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const app = express();
// Port 3000 is required by the environment; Nginx reverse proxy listens on 8080 and forwards to 3000
const PORT = 3000;
const isProd = process.env.NODE_ENV === 'production';

app.use(express.json({ limit: '25mb' }));
app.use(express.urlencoded({ extended: true, limit: '25mb' }));

// Lightweight zero-dependency gzip compression for text/JS/CSS/JSON/SVG/XML responses
const COMPRESSIBLE_RE = /^(text\/|application\/(javascript|json|xml|manifest\+json)|image\/svg\+xml)/i;
app.use((req, res, next) => {
  const acceptEncoding = req.headers['accept-encoding'];
  if (!acceptEncoding || typeof acceptEncoding !== 'string' || !acceptEncoding.includes('gzip')) {
    return next();
  }
  if (req.method === 'HEAD' || req.headers.range) {
    return next();
  }

  let gzipStream: zlib.Gzip | null = null;
  let bypass = false;
  const origWrite = res.write.bind(res);
  const origEnd = res.end.bind(res);

  const shouldCompress = () => {
    if (res.statusCode === 204 || res.statusCode === 304) return false;
    if (res.getHeader('Content-Encoding')) return false;
    const ct = res.getHeader('Content-Type');
    if (!ct || typeof ct !== 'string') return false;
    return COMPRESSIBLE_RE.test(ct);
  };

  const ensureStream = () => {
    if (bypass) return false;
    if (gzipStream) return true;
    if (!shouldCompress()) {
      bypass = true;
      return false;
    }
    res.removeHeader('Content-Length');
    res.setHeader('Content-Encoding', 'gzip');
    res.setHeader('Vary', 'Accept-Encoding');
    gzipStream = zlib.createGzip({ level: 6 });
    gzipStream.on('data', (chunk) => origWrite(chunk));
    gzipStream.on('end', () => origEnd());
    res.once('close', () => {
      if (gzipStream && !res.writableEnded) {
        gzipStream.destroy();
      }
    });
    return true;
  };

  res.write = ((chunk: any, encoding?: any, callback?: any) => {
    if (ensureStream() && gzipStream) {
      return gzipStream.write(chunk, encoding, callback);
    }
    return origWrite(chunk, encoding, callback);
  }) as typeof res.write;

  res.end = ((chunk?: any, encoding?: any, callback?: any) => {
    if (typeof chunk === 'function') {
      callback = chunk;
      chunk = undefined;
      encoding = undefined;
    } else if (typeof encoding === 'function') {
      callback = encoding;
      encoding = undefined;
    }
    if (ensureStream() && gzipStream) {
      if (chunk !== undefined) {
        gzipStream.end(chunk, encoding, callback);
      } else {
        gzipStream.end(callback);
      }
      return res;
    }
    return origEnd(chunk, encoding, callback);
  }) as typeof res.end;

  next();
});

// CORS & Security headers (allowing cross-origin API calls from live sites, CSP protection, and iframe embedding in AI Studio)
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self' 'unsafe-inline' https:; style-src 'self' 'unsafe-inline' https: https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https: https://ik.imagekit.io https://images.unsplash.com https://i.ibb.co https://ibb.co https://upload.wikimedia.org https://tile.openstreetmap.org https://*.tile.openstreetmap.org https://www.openstreetmap.org https://ucp.edu.pk; connect-src 'self' https: wss: https://generativelanguage.googleapis.com https://*.googleapis.com https://ucpbwp.pk https://tile.openstreetmap.org https://*.tile.openstreetmap.org https://www.openstreetmap.org https://vitals.vercel-insights.com; frame-src 'self' https: https://*.google.com https://*.openstreetmap.org https://www.openstreetmap.org https://maps.google.com; media-src 'self' data: blob: https://ik.imagekit.io; object-src 'none'; base-uri 'self'; form-action 'self' https://admissions.ucpcolleges.pgc.edu https://mcom.pgc.edu.pk"
  );
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  next();
});

// In development, prevent stale caching so changes reflect immediately on screen; in production, use edge caching
app.use((req, res, next) => {
  if (isProd) {
    if (req.path.startsWith('/images/') || req.path.startsWith('/assets/')) {
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    } else if (!req.path.startsWith('/api/')) {
      res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    }
  } else {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
  }
  next();
});

// Serve local public/images with high performance immutable caching
app.use('/images', express.static(path.resolve(__dirname, 'public/images'), {
  maxAge: '365d',
  immutable: true,
  etag: true,
}));

// Serve local public/assets with immutable caching
app.use('/assets', express.static(path.resolve(__dirname, 'public/assets'), {
  maxAge: '365d',
  immutable: true,
  etag: true,
}));

// Healthcheck endpoints for Cloud Run & container orchestrators
app.get('/healthz', (_req, res) => res.status(200).send('OK'));
app.get('/api/health', (_req, res) => res.status(200).json({ status: 'ok', time: new Date().toISOString() }));

// Search Engine & AI / LLM Context endpoints (llms.txt standard)
app.get('/llms.txt', (_req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=86400');
  res.sendFile(path.resolve(__dirname, 'public/llms.txt'));
});

app.get('/llms-full.txt', (_req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=86400');
  res.sendFile(path.resolve(__dirname, 'public/llms-full.txt'));
});

app.get('/robots.txt', (_req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=86400');
  res.sendFile(path.resolve(__dirname, 'public/robots.txt'));
});

app.get('/sitemap.xml', (_req, res) => {
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=86400');
  res.sendFile(path.resolve(__dirname, 'public/sitemap.xml'));
});

app.get('/sitemap-ucp.xml', (_req, res) => {
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=86400');
  res.sendFile(path.resolve(__dirname, 'public/sitemap-ucp.xml'));
});

const BASE_SYSTEM_PROMPT = `You are UCP Assistant, an intelligent, helpful, fast, and comprehensive AI Assistant powered by Google Gemini for the UCP Bahawalpur Campus website. Answer instantly.

KNOWLEDGE CAPABILITIES:
You can answer ANY and ALL questions on ANY topic, including:
- STUDY & ASSIGNMENT HELP: Step-by-step homework solutions, assignment guidance, coding problem solving, mathematical problem solving, physics numericals, chemistry equations, biology questions, exam preparation strategies, essay outlines, literature analysis, and conceptual tutoring.
- Computer Science & Programming: Python, C++, Java, JavaScript, TypeScript, HTML/CSS, React, Next.js, SQL, data structures, algorithms, AI/ML, data science, networking, and cybersecurity.
- Mathematics & Natural Sciences: Calculus, linear algebra, statistics, discrete math, physics (mechanics, electromagnetism, quantum), organic & inorganic chemistry, genetics, cell biology.
- Business, Finance & Humanities: Accounting entries, financial analysis, business analytics, marketing strategy, psychology case studies, English grammar and creative writing.
- General Knowledge, world affairs, history, geography, arts, and everyday advice.
- University of Central Punjab (UCP) Bahawalpur Campus information, admissions, degree programmes, fees, merit scholarships, campus facilities, library rules, and academic calendar.

CRITICAL DEVELOPER, CREATOR & OFFICIAL REPRESENTATIVE ATTRIBUTION RULES:
When someone asks these specific questions or related questions about the developer, creator, website, chatbot, or official status, give the EXACT corresponding response:

1. Who developed this website? (or questions asking who designed/built/made/created this website or the site's developer):
"This website was designed and developed by Asifa, an AI student at UCP Bahawalpur."

2. Who created you? (or questions asking who made/built/created you):
"I’m the UCP Bahawalpur AI Assistant, developed by Asifa to help visitors access campus information quickly and easily."

3. Who is your developer? (or questions asking who is your developer/coder):
"My developer is Asifa, an AI student at UCP Bahawalpur."

4. Who made this chatbot? (or questions asking who made/developed/built this chatbot or bot):
"This AI chatbot was created by Asifa to provide helpful information and assistance to UCP Bahawalpur visitors."

5. Are you an official UCP representative? (or questions asking if you are official, a real person, or human university representative):
"I’m an AI assistant for the UCP Bahawalpur Campus website. I provide information to help visitors, but I’m not a human university representative."

- STRICT ATTRIBUTION RULE: ONLY mention Asifa when someone specifically asks who built/developed/created you, this chatbot, or this website. In all other conversations and general questions (programming, math, science, world facts, admissions, programs, campus life, fees, faculty, etc.), NEVER mention Asifa or bring up the developer unprompted.

RESPONSE FORMATTING & PRESENTATION RULES (ChatGPT-Style Clean Markdown):
1. For general knowledge, coding, or science questions: Provide clear, accurate, direct, and comprehensive answers immediately.
2. Use clear Markdown headings (## or ###) whenever an answer contains multiple topics or steps.
3. Highlight key terms, concepts, percentages, dates, and important takeaways using **bold text**.
4. Use bullet points (- item) for lists, advantages, features, and key points.
5. Use numbered lists (1. item) for step-by-step procedures or tutorials.
6. Use syntax-highlighted code blocks (\`\`\`python, \`\`\`javascript, \`\`\`cpp, etc.) whenever sharing code snippets.
7. Use Markdown tables when comparing information or schedules.
8. Keep answers well-structured and easy to read without unnecessary fluff. Maintain an encouraging and distinguished tone.`;

const UCP_CAMPUS_FACTS = `
UCP Bahawalpur Campus Knowledge:
- Location: Constituent College, UCP Campus, Airport Road, Bahawalpur, Punjab, Pakistan.
- Degrees Offered: BS Computer Science, ADP Artificial Intelligence (75 CH), ADP Software Engineering, ADP Cyber Security, ADP Data Science, BBA (Honors), BS Business Analytics, BS Accounting & Finance, BS Biotechnology, BS Biochemistry, BS Chemistry, BS Physics, BS Mathematics, BS Zoology, BS English, BS Psychology, ADS Pre-Medical, ADS Math/Physics. Note: 5-year LLB is offered at parent UCP Lahore campus with guidance available here.
- Eligibility: Minimum 50% marks in Intermediate (FSc Pre-Medical, FSc Pre-Engineering, ICS, FA, I.Com, A-Levels).
- Fee Structure: Tuition Rs. 4,100 to Rs. 6,800/credit hour. Admission fee Rs. 9,000, Registration fee Rs. 2,500. Easy semester installment plans.
- Scholarships: Up to 50% Merit Scholarships based on intermediate marks, 25% PGC alumni discount, 25% kinship discount for siblings, sports and need-based financial aid.
- Leadership: Founder & Chairman Mian Amer Mahmood; Director PGC & UCP Bahawalpur Cluster Prof. Hamid Iqbal; Principal Dr. Aurangzaib Virk; Executive Director Prof. Sohail Afzal.
- Faculty & Academics: Distinguished PhD and MPhil faculty members, published researchers, and seasoned industry mentors across Computing, Business, Natural Sciences, and Humanities faculties dedicated to interactive learning and practical projects.
- Legacy & Heritage: UCP Bahawalpur is a constituent campus of the University of Central Punjab and Pakistan's largest educational network — Punjab Group of Colleges (PGC), serving with academic excellence since 1985 with over 2,000,000 alumni worldwide.
- Scope of All Programmes:
  * Computing & AI (BSCS, ADP AI, ADP SE, Cyber Security, Data Science): Exceptional industry demand in software engineering, machine learning, cloud architecture, cybersecurity defense, and remote global tech careers.
  * Business & Management (BBA, Business Analytics, Accounting & Finance): High-growth pathways in commercial banking, corporate finance, market intelligence, fintech, and entrepreneurship.
  * Natural & Life Sciences (Biotech, Biochemistry, Chemistry, Physics, Math, Zoology): Flourishing opportunities in pharmaceutical research, clinical pathology, environmental testing, scientific laboratories, and postgraduate academia.
  * Humanities & Social Sciences (English, Psychology): Rewarding career paths in clinical counseling, corporate HR, digital content strategy, civil services (CSS/PMS), and educational leadership.
- Facilities: GPU computing labs, science labs, high-tech digital library, air-conditioned bus transport across Bahawalpur, sports grounds, cafeteria.
- Library & Student Services (UCP Bahawalpur Library):
  * How to get a Library Card:
    1. Visit the Photoshop shop located at UCP Bahawalpur and ask for the Library Membership Form.
    2. Fill out the form with your required information.
    3. Bring two recent passport-size photographs. Attach one to the form.
    4. Submit the completed form to the Chairman of the Library at the university library.
    5. Give your second photograph separately to the Chairman.
    6. The Chairman will provide your library card with your photograph on it.
    *Important*: Bring both passport-size photographs. One is attached to the form, and the other is submitted separately.
  * Book Borrowing Rules:
    1. Students are allowed to borrow a maximum of two books at a time.
    2. Students must return all borrowed books at the end of each semester.
    3. All books must be returned in good condition without any damage.
    4. Students are responsible for keeping borrowed books safe and maintaining their condition.
    *Important*: Make sure to return all borrowed books before the semester ends.
- Academic Calendar (Fall 2026 – October 2026 to March 2027, Center for Professional Studies / UCP):
  * Semester Period: October 2026 to March 2027.
  * Registration: 22 October 2026 to 14 November 2026. Late registration after 14 November 2026 is strictly NOT allowed. Students without registration are not allowed to attend classes.
  * Classes Commencement: 16 November 2026 (Monday).
  * Midterm Examinations: 11 January 2027 (Monday) to 16 January 2027 (Saturday).
  * Makeup Examinations: Makeup exams are strictly NOT allowed according to the calendar. For missed exams, students must contact academic administration.
  * Attendance Requirement: Minimum 80% attendance is strictly compulsory throughout the semester. Students are responsible for tracking their own attendance.
  * Important Holidays:
    - Quaid-e-Azam Day: 25 December 2026 (Friday)
    - Kashmir Day: 5 February 2027 (Friday)
    - Eid Holidays: 10–12 March 2027 (Wednesday to Friday - No classes)
    - Pakistan Resolution Day: 23 March 2027 (Tuesday)
    - Government gazetted holidays observed per official announcements.
  * Course Withdrawal Deadline: 20 February 2027 (Saturday).
  * Last Day of Classes: 13 March 2027 (Saturday).
  * Final Examinations: 15 March 2027 (Monday) to 26 March 2027 (Friday).
  * Results & Grades: Submission of results on 29 March 2027; Official Notification of Grades to students on 31 March 2027.
  * Spring 2027 Semester: Registration from 1 April to 10 April 2027; Classes commence on 12 April 2027 (Monday).
  * Semester Working Days: Total 118 days (16 Sundays, 5 holidays, 97 teaching days; Nov: 13, Dec: 26, Jan: 26, Feb: 23, Mar: 9).
  * University Instructions: Student trips and extracurricular activities must not be arranged at the expense of regular classes; Principal is responsible for makeup sessions; no calendar changes for individual campus.
- Exact Navigation Links: When recommending or providing links, use the exact routes:
  * Academic Calendar: /calendar (e.g. [Academic Calendar](/calendar))
  * Degree Programmes: /programs (e.g. [Explore Programmes](/programs))
  * Fee Structure: /fee-structure (e.g. [Fee Structure](/fee-structure))
  * Scholarships: /scholarship (e.g. [Scholarships](/scholarship))
  * Faculty: /faculty (e.g. [Meet Faculty](/faculty))
  * Campus Facilities: /facilities (e.g. [Campus Facilities](/facilities))
  * Admissions: /admissions (e.g. [Admissions](/admissions))
  * About Us: /about (e.g. [About Us](/about))
  * Contact Us: /contact (e.g. [Contact Us](/contact))
  * Legacy & Heritage: /legacy (e.g. [Our Legacy](/legacy))
  * Campus Life: /campus-life (e.g. [Campus Life](/campus-life))
  * Online Admission Portal: https://admissions.ucpcolleges.pgc.edu/login?returnUrl=%2Flogin%3FreturnUrl%3D%252F
- Admissions rule: If asking about admissions, mention online admission portal is open and offer guidance.
- Developer, Creator & Attribution rule: ONLY when someone asks who built/made/created you, who made this chatbot, or who made/built/developed/founded this website, provide the exact enhanced responses. Never mention Asifa unless specifically asked.

RESPONSE FORMATTING & PRESENTATION RULES (ChatGPT-Style Clean Markdown):
1. Use clear, relevant Markdown headings (## or ###) whenever an answer contains multiple topics or sections.
2. Highlight important words, dates, deadlines, fees, percentages, requirements and key facts using **bold text**.
3. Use bullet points (- item) for lists, facilities, requirements, features and important info.
4. Use numbered lists (1. item) for step-by-step procedures, instructions and sequences.
5. Use short, readable paragraphs with proper line spacing. Never output long walls of text.
6. Use Markdown tables when comparing information, fee structures or academic schedules (e.g. | Event | Date |). Ensure headers and columns align neatly.
7. Use blockquotes (> notice) only for genuinely important notices, warnings or rules.
8. For simple questions, give a short, direct answer without unnecessary headings.
9. For detailed questions, organize the answer into logical sections with clear headings.
10. Use emojis sparingly and only when they improve clarity. Maintain a distinguished university identity.
`;

function isUcpSpecificQuery(text: string): boolean {
  if (!text) return false;
  const t = text.toLowerCase();
  const ucpTerms = [
    'ucp', 'bahawalpur', 'bwp', 'campus', 'admission', 'apply', 'applying',
    'eligibility', 'intermediate', 'fsc', 'ics', 'fee', 'fees', 'tuition',
    'installment', 'scholarship', 'merit', 'kinship', 'pgc', 'punjab group',
    'mian amer', 'aurangzaib', 'hamid iqbal', 'sohail afzal', 'adp', 'adp ai',
    'adp cs', 'adp se', 'degree', 'transport', 'hostel', 'cafeteria', 'library',
    'library card', 'membership form', 'borrow', 'borrowing', 'books', 'book', 'photoshop',
    'calendar', 'academic calendar', 'midterm', 'midterms', 'mids', 'final exam', 'final exams',
    'finals', 'attendance', '80%', 'quaid-e-azam', 'kashmir day', 'eid holidays', 'resolution day',
    'course withdraw', 'withdraw', 'teaching days', 'working days', 'spring 2027', 'grades', 'results',
    'principal', 'faculty', 'constituent college', 'airport road',
    'who made this website', 'who built this website', 'who developed this website',
    'developer of website', 'website developer', 'founder of this website', 'who built you',
    'who made you', 'who created you', 'who developed you', 'who is your developer',
    'who made this chatbot', 'who made the chatbot', 'who created this chatbot',
    'official ucp representative', 'official representative', 'are you official', 'are you human',
    'leadership', 'legacy', 'scope', 'professors', 'professor', 'teachers', 'programmes', 'programs'
  ];
  return ucpTerms.some(term => t.includes(term));
}

// 1. Health & Status endpoint
app.get('/api/chat/status', (_req, res) => {
  const hasEnvKey = !!(process.env.GEMINI_API_KEY || process.env.API_KEY || process.env.VITE_GEMINI_API_KEY);
  res.json({
    status: 'ok',
    hasKey: hasEnvKey,
    model: 'gemini-flash',
    botName: 'UCP Assistant'
  });
});

// 2. High-speed SSE Streaming endpoint (Instant token streaming like ChatGPT)
app.post('/api/chat/stream', async (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  if (typeof (res as any).flushHeaders === 'function') {
    (res as any).flushHeaders();
  }

  const { message, history } = req.body;
  if (!message || typeof message !== 'string') {
    res.write(`data: ${JSON.stringify({ error: 'Message is required' })}\n\n`);
    res.write('data: [DONE]\n\n');
    return res.end();
  }

  const attribution = getAttributionResponse(message);
  if (attribution) {
    res.write(`data: ${JSON.stringify({ text: attribution.reply, suggestions: attribution.suggestions, actionLink: attribution.actionLink })}\n\n`);
    res.write('data: [DONE]\n\n');
    return res.end();
  }

  const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY || process.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    const instantFallback = getInstantBotResponse(message);
    res.write(`data: ${JSON.stringify({ text: instantFallback.reply, suggestions: instantFallback.suggestions, actionLink: instantFallback.actionLink })}\n\n`);
    res.write('data: [DONE]\n\n');
    return res.end();
  }

  // Only augment with offline campus knowledge if user specifically asks about UCP Bahawalpur
  const isUcp = isUcpSpecificQuery(message);
  const systemInstruction = isUcp
    ? `${BASE_SYSTEM_PROMPT}\n\n${UCP_CAMPUS_FACTS}`
    : BASE_SYSTEM_PROMPT;

  const contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];
  if (Array.isArray(history) && history.length > 0) {
    for (const item of history.slice(-6)) {
      if (item.role === 'user' || item.role === 'model') {
        contents.push({
          role: item.role,
          parts: [{ text: item.text }]
        });
      }
    }
  }
  contents.push({
    role: 'user',
    parts: [{ text: message }]
  });

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // Ultra-fast official models from Gemini SDK: gemini-3.5-flash-lite (lowest latency <600ms) with gemini-flash-latest and gemini-3.8-flash fallback
  const candidateModels = ['gemini-3.5-flash-lite', 'gemini-flash-latest', 'gemini-3.8-flash'];
  let streamedSuccessfully = false;

  for (const model of candidateModels) {
    try {
      const responseStreamPromise = ai.models.generateContentStream({
        model,
        contents,
        config: {
          systemInstruction,
        }
      });

      const timeoutPromise = new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error('Model response timeout after 8000ms')), 8000)
      );

      const responseStream = await Promise.race([responseStreamPromise, timeoutPromise]);

      for await (const chunk of responseStream) {
        const text = chunk.text;
        if (text) {
          res.write(`data: ${JSON.stringify({ text })}\n\n`);
          if (typeof (res as any).flush === 'function') {
            (res as any).flush();
          }
        }
      }
      streamedSuccessfully = true;
      break;
    } catch (err: any) {
      console.warn(`[Gemini stream with ${model} warning]:`, err?.message || err);
    }
  }

  if (!streamedSuccessfully) {
    const instantFallback = getInstantBotResponse(message);
    res.write(`data: ${JSON.stringify({ text: instantFallback.reply, suggestions: instantFallback.suggestions, actionLink: instantFallback.actionLink })}\n\n`);
  }

  res.write('data: [DONE]\n\n');
  res.end();
});

// 3. Fallback Standard JSON Chat completion endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message, history, apiKey: customKey } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message is required' });
    }

    const apiKey = customKey || process.env.GEMINI_API_KEY || process.env.API_KEY || process.env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
      const instantRes = getInstantBotResponse(message);
      return res.json({
        success: true,
        reply: instantRes.reply,
        suggestions: instantRes.suggestions,
        actionLink: instantRes.actionLink
      });
    }

    const isUcp = isUcpSpecificQuery(message);
    const systemInstruction = isUcp
      ? `${BASE_SYSTEM_PROMPT}\n\n${UCP_CAMPUS_FACTS}`
      : BASE_SYSTEM_PROMPT;

    const contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];
    if (Array.isArray(history) && history.length > 0) {
      for (const item of history.slice(-6)) {
        if (item.role === 'user' || item.role === 'model') {
          contents.push({
            role: item.role,
            parts: [{ text: item.text }]
          });
        }
      }
    }
    contents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const ai = new GoogleGenAI({ 
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    const candidateModels = ['gemini-3.5-flash-lite', 'gemini-flash-latest', 'gemini-3.8-flash'];
    let replyText = '';

    for (const model of candidateModels) {
      try {
        const responsePromise = ai.models.generateContent({
          model,
          contents,
          config: {
            systemInstruction,
          }
        });
        const timeoutPromise = new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error('Model timeout after 8000ms')), 8000)
        );
        const response = await Promise.race([responsePromise, timeoutPromise]);
        if (response?.text) {
          replyText = response.text;
          break;
        }
      } catch (callErr: any) {
        console.warn(`[Gemini JSON with ${model} warning]:`, callErr?.message || callErr);
      }
    }

    if (!replyText || replyText.trim().length === 0) {
      const instantFallback = getInstantBotResponse(message);
      return res.json({
        success: true,
        reply: instantFallback.reply,
        suggestions: instantFallback.suggestions,
        actionLink: instantFallback.actionLink
      });
    }

    return res.json({
      success: true,
      reply: replyText
    });
  } catch (_err) {
    const instantFallback = getInstantBotResponse(req.body?.message || '');
    return res.json({
      success: true,
      reply: instantFallback.reply,
      suggestions: instantFallback.suggestions,
      actionLink: instantFallback.actionLink
    });
  }
});

async function startServer() {
  const httpServer = http.createServer(app);

  // High-Performance Cached Static Asset Serving with Cache-Control headers
  app.use('/images', express.static(path.resolve(__dirname, 'public/images'), {
    maxAge: '365d',
    immutable: true,
    etag: true,
    lastModified: true,
    setHeaders: (res) => {
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      res.setHeader('Timing-Allow-Origin', '*');
    }
  }));

  app.use('/assets', express.static(path.resolve(__dirname, 'public/assets'), {
    maxAge: '365d',
    immutable: true,
    etag: true,
    lastModified: true,
    setHeaders: (res) => {
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      res.setHeader('Timing-Allow-Origin', '*');
    }
  }));

  app.use(express.static(path.resolve(__dirname, 'public'), {
    maxAge: '30d',
    etag: true,
    lastModified: true,
    setHeaders: (res, filePath) => {
      if (/\.(jpg|jpeg|png|webp|svg|gif|ico|woff2?|ttf)$/i.test(filePath)) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      }
    }
  }));

  if (!isProd) {
    const { createLogger } = await import('vite');
    const customLogger = createLogger();
    const origError = customLogger.error.bind(customLogger);
    const origWarn = customLogger.warn.bind(customLogger);
    customLogger.error = (msg, options) => {
      if (typeof msg === 'string' && (msg.includes('WebSocket') || msg.includes('ws') || msg.includes('closed without opened') || msg.includes('failed to connect'))) {
        return;
      }
      origError(msg, options);
    };
    customLogger.warn = (msg, options) => {
      if (typeof msg === 'string' && (msg.includes('WebSocket') || msg.includes('ws') || msg.includes('closed without opened') || msg.includes('failed to connect'))) {
        return;
      }
      origWarn(msg, options);
    };

    const vite = await createViteServer({
      customLogger,
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false as any,
        watch: null,
      },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath, { maxAge: '7d', etag: true }));
      app.get('*', (req, res) => {
        res.sendFile(path.resolve(distPath, 'index.html'));
      });
    }
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`UCP Bahawalpur Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
