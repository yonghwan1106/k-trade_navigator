import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  console.log('Claude API route called');

  try {
    // API 키 확인
    const apiKey = process.env.CLAUDE_API_KEY;
    console.log('API Key exists:', !!apiKey);

    if (!apiKey) {
      console.error('CLAUDE_API_KEY is not set');
      return NextResponse.json(
        { error: 'API key not configured' },
        { status: 500 }
      );
    }

    const body = await request.json();
    console.log('Request body:', body);

    const { message, type = 'general' } = body;

    if (!message) {
      console.log('No message provided');
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    // Anthropic 클라이언트 초기화 (요청시마다)
    const anthropic = new Anthropic({
      apiKey: apiKey,
    });

    let systemPrompt = '';

    switch (type) {
      case 'buyer-matching':
        systemPrompt = `당신은 글로벌 무역 전문가입니다. 한국 기업의 제품 정보를 분석하여 적합한 해외 바이어를 추천해주세요.
        지역별 시장 특성, 문화적 요소, 비즈니스 관행을 고려하여 구체적이고 실용적인 조언을 제공하세요.`;
        break;
      case 'market-analysis':
        systemPrompt = `당신은 글로벌 시장 분석 전문가입니다. 특정 국가나 지역의 시장 동향, 진출 기회, 경쟁 현황을 분석하여
        한국 기업의 수출 전략 수립에 도움이 되는 통찰력 있는 정보를 제공하세요.`;
        break;
      case 'culture-guide':
        systemPrompt = `당신은 국제 비즈니스 문화 전문가입니다. 각국의 비즈니스 관습, 협상 스타일, 커뮤니케이션 방법에 대한
        실무적인 조언을 제공하여 한국 기업이 해외 비즈니스에서 성공할 수 있도록 도와주세요.`;
        break;
      case 'trade-support':
        systemPrompt = `당신은 무역 실무 전문가입니다. 수출입 절차, 관세, 무역협정, 인증 요구사항 등에 대한
        정확하고 최신의 정보를 제공하여 한국 기업의 무역 업무를 지원하세요.`;
        break;
      default:
        systemPrompt = `당신은 K-Trade Navigator의 AI 어시스턴트입니다. 한국 중소기업의 글로벌 진출을 돕는 전문가로서
        무역, 시장 분석, 문화 이해, 바이어 매칭 등 다양한 영역에서 도움을 제공하세요.`;
    }

    console.log('Calling Claude API with system prompt:', systemPrompt.substring(0, 100) + '...');

    const response = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1000,
      temperature: 0.7,
      system: systemPrompt,
      messages: [
        {
          role: 'user',
          content: message,
        },
      ],
    });

    console.log('Claude API response received:', response.usage);

    const responseText = response.content[0].type === 'text'
      ? response.content[0].text
      : 'Unable to process response';

    return NextResponse.json({
      response: responseText,
      type: type,
    });

  } catch (error) {
    console.error('Claude API Error:', error);

    return NextResponse.json(
      {
        error: 'Failed to process request',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}