import { NextRequest, NextResponse } from 'next/server';
import { auth, clerkClient } from '@clerk/nextjs/server';
import { SYSTEM_PROMPT, buildUserPrompt } from '@/lib/prompts';
import { getUsage, incrementUsage, FREE_LIMIT, saveGeneration } from '@/lib/usage';

export async function POST(req: NextRequest) {
  try {
    const { userId } = auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { idea } = await req.json();
    if (!idea || idea.length < 10) {
      return NextResponse.json({ error: 'Please provide a clearer idea' }, { status: 400 });
    }

    // Check Pro status from Clerk public metadata
    const user = await clerkClient.users.getUser(userId);
    const isPro = user.publicMetadata?.isPro === true;

    const used = await getUsage(userId);

    if (!isPro && used >= FREE_LIMIT) {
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

    if (!isPro) await incrementUsage(userId);
    await saveGeneration(userId, idea, result);

    return NextResponse.json({ 
      result, 
      remaining: isPro ? 'unlimited' : FREE_LIMIT - used - 1,
      isPro
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Generation failed' }, { status: 500 });
  }
}
