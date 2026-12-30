import { NextResponse } from 'next/server';

export async function GET() {
  const gemini = Boolean(process.env.GEMINI_API_KEY && !process.env.GEMINI_API_KEY.includes('your-'));
  const groq = Boolean(process.env.GROQ_API_KEY && !process.env.GROQ_API_KEY.includes('your-'));
  const openai = Boolean(process.env.OPENAI_API_KEY && !process.env.OPENAI_API_KEY.includes('your-'));

  return NextResponse.json({
    ok: true,
    service: 'monospec',
    providers: { gemini, groq, openai },
    mode: gemini || groq || openai ? 'live-ai' : 'offline-template',
    timestamp: new Date().toISOString(),
  });
}
