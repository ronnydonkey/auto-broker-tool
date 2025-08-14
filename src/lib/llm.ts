import Anthropic from '@anthropic-ai/sdk';
import OpenAI from 'openai';
import { TOOL_CONFIG } from '@/config/tool-config';

// Initialize clients
const anthropic = process.env.ANTHROPIC_API_KEY 
  ? new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
  : null;

const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

export async function generateWithAI(prompt: string): Promise<string> {
  const model = TOOL_CONFIG.apiModel;
  
  // Use Claude
  if (model.includes('claude') && anthropic) {
    const response = await anthropic.messages.create({
      model: model,
      max_tokens: 1024,
      temperature: TOOL_CONFIG.temperature || 0.7,
      messages: [{ role: 'user', content: prompt }]
    });
    
    return response.content[0].type === 'text' 
      ? response.content[0].text 
      : '';
  }
  
  // Use GPT
  if (model.includes('gpt') && openai) {
    const response = await openai.chat.completions.create({
      model: model,
      messages: [{ role: 'user', content: prompt }],
      temperature: TOOL_CONFIG.temperature || 0.7,
      max_tokens: 1024,
    });
    
    return response.choices[0]?.message?.content || '';
  }
  
  throw new Error('No AI provider configured. Please set ANTHROPIC_API_KEY or OPENAI_API_KEY.');
}

export function isAIConfigured(): boolean {
  return !!(anthropic || openai);
}