import { NextResponse } from 'next/server';
import { generateLibriAIResponse } from '@/lib/aiService';

export async function POST(req: Request) {
  try {
    const { query, userContext } = await req.json();

    if (!query) {
      return NextResponse.json({ error: 'Query prompt is required' }, { status: 400 });
    }

    const response = await generateLibriAIResponse(query, userContext);
    return NextResponse.json(response);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
