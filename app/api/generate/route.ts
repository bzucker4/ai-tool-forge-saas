import { NextRequest, NextResponse } from 'next/server';
import { SYSTEM_PROMPT, buildUserPrompt } from '@/lib/prompts';
import { getUsage, incrementUsage, FREE_LIMIT } from '@/lib/usage';

export async function POST(req: NextRequest) {
  try {
    const { idea } = await req.json();
    if (!idea || idea.length < 10) {
      return NextResponse.json({ error: 'Please provide a clearer idea' }, { status: 400 });
    }

    // Simple IP-based limit for free tier (replace with real auth)
    const ip = req.headers.get('x-forwarded-for') || 'anonymous';
    const used = getUsage(ip);

    if (used >= FREE_LIMIT) {
      return NextResponse.json({
        error: 'Free limit reached. Upgrade to Pro for unlimited generations.',
        upgrade: true
      }, { status: 402 });
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: buildUserPrompt(idea) },
        ],
        temperature: 0.7,
      }),
    });

    const data = await response.json();
    const result = data.choices?.[0]?.message?.content || 'No response';

    incrementUsage(ip);

    return NextResponse.json({ result, remaining: FREE_LIMIT - used - 1 });
  } catch (error) {
    return NextResponse.json({ error: 'Generation failed' }, { status: 500 });
  }
}
