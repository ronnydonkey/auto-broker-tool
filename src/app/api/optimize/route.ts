import { NextRequest, NextResponse } from 'next/server';
import { generateWithAI, isAIConfigured } from '@/lib/llm';
import { validateInput, generatePrompt, parseOutput } from '@/lib/prompts';
import { trackUsage } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  try {
    // Check if AI is configured
    if (!isAIConfigured()) {
      return NextResponse.json(
        { error: 'AI service not configured' },
        { status: 500 }
      );
    }

    const body = await request.json();
    const { input } = body;

    // Validate input
    const validation = validateInput(input);
    if (!validation.valid) {
      return NextResponse.json(
        { error: validation.error },
        { status: 400 }
      );
    }

    // Generate prompt and call AI
    const prompt = generatePrompt(input);
    const aiResponse = await generateWithAI(prompt);
    
    // Parse outputs
    const outputs = parseOutput(aiResponse);

    // Track usage (async, don't wait)
    trackUsage({
      input,
      outputs,
      timestamp: new Date().toISOString(),
    }).catch(console.error);

    return NextResponse.json({ outputs });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Failed to generate output' },
      { status: 500 }
    );
  }
}