import { GoogleGenAI } from '@google/genai';

const BASE_SYSTEM_PROMPT = `You are UCP Assistant, a helpful, fast, and knowledgeable AI Assistant for the University of Central Punjab (UCP) Bahawalpur Campus website.

KNOWLEDGE & CAPABILITIES:
- Answer general questions clearly and accurately on any topic: programming (Python, C++, JavaScript, TypeScript, React, SQL), mathematics, physics, chemistry, biology, business, finance, English, study/assignment help, and general knowledge.
- Answer UCP Bahawalpur Campus questions accurately using the verified campus facts provided when relevant.
- Only mention Asifa as the developer/creator if the user explicitly asks who built, developed, or created this website or chatbot.
- Format answers cleanly with Markdown headings, bold key facts, bullet lists, numbered steps, and fenced code blocks where helpful. Keep simple answers direct and concise.`;

const UCP_CAMPUS_FACTS = `
UCP Bahawalpur Campus Facts:
- Location: Constituent College, UCP Campus, Airport Road, Bahawalpur, Punjab, Pakistan.
- Official Website: https://ucpbwp.pk
- Online Admission Portal: https://admissions.ucpcolleges.pgc.edu/login?returnUrl=%2Flogin%3FreturnUrl%3D%252F
- Programmes Offered: BS Computer Science, ADP Artificial Intelligence (75 CH), ADP Software Engineering, ADP Cyber Security, ADP Data Science, BBA (Honors), BS Business Analytics, BS Accounting & Finance, BS Biotechnology, BS Biochemistry, BS Chemistry, BS Physics, BS Mathematics, BS Zoology, BS English, BS Psychology, ADS Pre-Medical, ADS Math/Physics. (5-year LLB is offered at parent UCP Lahore campus with guidance available here.)
- Eligibility: Minimum 50% marks in Intermediate (FSc Pre-Medical, FSc Pre-Engineering, ICS, FA, I.Com, A-Levels).
- Fee Structure: Tuition Rs. 4,100 to Rs. 6,800/credit hour. Admission fee Rs. 9,000, Registration fee Rs. 2,500. Easy semester installment plans available.
- Scholarships: Up to 50% Merit Scholarships, 25% PGC alumni discount, 25% kinship discount for siblings, plus sports and need-based financial aid.
- Leadership: Founder & Chairman Mian Amer Mahmood; Director PGC & UCP Bahawalpur Cluster Prof. Hamid Iqbal; Principal Dr. Aurangzaib Virk; Executive Director Prof. Sohail Afzal.
- Academic Calendar (Fall 2026): Registration 22 Oct – 14 Nov 2026; Classes start 16 Nov 2026; Midterms 11–16 Jan 2027; Course Withdrawal Deadline 20 Feb 2027; Final Exams 15–26 Mar 2027; Minimum 80% attendance required. Spring 2027 registration 1–10 Apr 2027, classes start 12 Apr 2027.
- Contact: 062-2202030 / 062-2202050.`;

const UCP_TERMS = [
  'ucp', 'bahawalpur', 'bwp', 'campus', 'admission', 'apply', 'eligibility',
  'intermediate', 'fsc', 'ics', 'fee', 'fees', 'tuition', 'installment',
  'scholarship', 'merit', 'kinship', 'pgc', 'punjab group', 'mian amer',
  'aurangzaib', 'hamid iqbal', 'sohail afzal', 'adp', 'degree', 'transport',
  'hostel', 'cafeteria', 'library', 'calendar', 'midterm', 'final exam',
  'attendance', 'principal', 'faculty', 'airport road', 'programmes', 'programs',
  'who built', 'who made', 'who created', 'who developed', 'developer'
];

function isUcpQuery(text) {
  if (!text) return false;
  const lower = text.toLowerCase();
  return UCP_TERMS.some((term) => lower.includes(term));
}

function setCorsHeaders(res) {
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,POST');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, Authorization'
  );
}

function parseBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return req.body;
}

function normalizeContents(body) {
  const contents = [];
  let extraSystemText = '';

  if (Array.isArray(body.messages) && body.messages.length > 0) {
    for (const msg of body.messages) {
      if (!msg || typeof msg !== 'object') continue;
      const text =
        typeof msg.content === 'string'
          ? msg.content
          : typeof msg.text === 'string'
            ? msg.text
            : Array.isArray(msg.parts)
              ? msg.parts.map((p) => p?.text || '').join('')
              : '';
      if (!text.trim()) continue;

      if (msg.role === 'system') {
        extraSystemText += (extraSystemText ? '\n' : '') + text.trim();
      } else {
        const role = msg.role === 'assistant' || msg.role === 'model' ? 'model' : 'user';
        contents.push({ role, parts: [{ text }] });
      }
    }
  } else {
    if (Array.isArray(body.history)) {
      for (const item of body.history.slice(-8)) {
        if (!item || typeof item !== 'object') continue;
        const text = typeof item.text === 'string' ? item.text : typeof item.content === 'string' ? item.content : '';
        if (!text.trim()) continue;
        const role = item.role === 'assistant' || item.role === 'model' ? 'model' : 'user';
        contents.push({ role, parts: [{ text }] });
      }
    }
    if (typeof body.message === 'string' && body.message.trim()) {
      contents.push({ role: 'user', parts: [{ text: body.message.trim() }] });
    }
  }

  return { contents, extraSystemText };
}

export default async function handler(req, res) {
  setCorsHeaders(res);

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'GET') {
    return res.status(200).json({
      status: 'ok',
      hasKey: Boolean(process.env.GEMINI_API_KEY),
      model: 'gemini-4-hydrogen',
      botName: 'UCP Assistant',
    });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: 'GEMINI_API_KEY environment variable is not configured on the server.',
    });
  }

  const body = parseBody(req);
  const { contents, extraSystemText } = normalizeContents(body);

  if (contents.length === 0) {
    return res.status(400).json({ error: 'Request must include "message" or non-empty "messages".' });
  }

  const latestUserText =
    [...contents].reverse().find((c) => c.role === 'user')?.parts?.[0]?.text || '';

  const systemParts = [BASE_SYSTEM_PROMPT];
  if (isUcpQuery(latestUserText)) {
    systemParts.push(UCP_CAMPUS_FACTS);
  }
  if (extraSystemText) {
    systemParts.push(extraSystemText);
  }
  const systemInstruction = systemParts.join('\n\n');

  const acceptHeader = String(req.headers?.accept || '');
  const wantsJsonOnly =
    body.stream === false ||
    req.query?.stream === 'false' ||
    (acceptHeader.includes('application/json') && !acceptHeader.includes('text/event-stream'));

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  const candidateModels = ['gemini-4-hydrogen', 'gemini-3.5-flash-lite'];

  if (wantsJsonOnly) {
    let lastError = null;
    for (const model of candidateModels) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents,
          config: { systemInstruction },
        });
        const reply = response?.text || '';
        if (reply.trim()) {
          return res.status(200).json({ success: true, reply });
        }
      } catch (err) {
        lastError = err;
      }
    }
    const status = typeof lastError?.status === 'number' ? lastError.status : 502;
    return res.status(status).json({
      error: lastError?.message || 'Failed to generate response from Gemini API.',
    });
  }

  let responseStream = null;
  let lastError = null;

  for (const model of candidateModels) {
    try {
      responseStream = await ai.models.generateContentStream({
        model,
        contents,
        config: { systemInstruction },
      });
      break;
    } catch (err) {
      lastError = err;
    }
  }

  if (!responseStream) {
    const status = typeof lastError?.status === 'number' ? lastError.status : 502;
    return res.status(status).json({
      error: lastError?.message || 'Failed to stream response from Gemini API.',
    });
  }

  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  if (typeof res.flushHeaders === 'function') {
    res.flushHeaders();
  }

  try {
    for await (const chunk of responseStream) {
      const text = chunk?.text;
      if (text) {
        res.write(`data: ${JSON.stringify({ text })}\n\n`);
        if (typeof res.flush === 'function') {
          res.flush();
        }
      }
    }
    res.write('data: [DONE]\n\n');
    return res.end();
  } catch (err) {
    res.write(`data: ${JSON.stringify({ error: err?.message || 'Stream interrupted' })}\n\n`);
    res.write('data: [DONE]\n\n');
    return res.end();
  }
}
