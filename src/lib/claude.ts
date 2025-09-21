export type ClaudeRequestType =
  | 'general'
  | 'buyer-matching'
  | 'market-analysis'
  | 'culture-guide'
  | 'trade-support';

export interface ClaudeRequest {
  message: string;
  type?: ClaudeRequestType;
}

export interface ClaudeResponse {
  response: string;
  type: string;
  error?: string;
  details?: string;
}

export async function callClaude(message: string, type: ClaudeRequestType = 'general'): Promise<ClaudeResponse> {
  try {
    const response = await fetch('/api/claude', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message,
        type,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error calling Claude API:', error);
    return {
      response: '',
      type,
      error: 'Failed to get response from Claude',
      details: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

// 특화된 함수들
export const claudeServices = {
  // 바이어 매칭 서비스
  findBuyers: async (productInfo: string, targetMarkets?: string[]) => {
    const message = `
제품 정보: ${productInfo}
${targetMarkets ? `관심 시장: ${targetMarkets.join(', ')}` : ''}

위 제품에 적합한 해외 바이어를 찾아주세요. 다음 정보를 포함해주세요:
1. 추천 지역/국가와 이유
2. 해당 지역의 주요 바이어 특성
3. 시장 진출 전략
4. 예상 거래 규모
5. 주의사항
    `;
    return callClaude(message, 'buyer-matching');
  },

  // 시장 분석 서비스
  analyzeMarket: async (market: string, product?: string) => {
    const message = `
시장: ${market}
${product ? `제품 분야: ${product}` : ''}

해당 시장에 대한 상세 분석을 제공해주세요:
1. 시장 규모와 성장률
2. 주요 트렌드와 기회
3. 경쟁 현황
4. 진입 장벽과 요구사항
5. 성공 요인
6. 리스크 요소
    `;
    return callClaude(message, 'market-analysis');
  },

  // 문화 가이드 서비스
  getCultureGuide: async (country: string, businessContext?: string) => {
    const message = `
국가: ${country}
${businessContext ? `비즈니스 상황: ${businessContext}` : ''}

해당 국가의 비즈니스 문화 가이드를 제공해주세요:
1. 기본적인 비즈니스 예절
2. 커뮤니케이션 스타일
3. 회의 문화와 의사결정 방식
4. 관계 구축 방법
5. 피해야 할 행동
6. 선물 문화와 접대 방식
7. 협상 전략
    `;
    return callClaude(message, 'culture-guide');
  },

  // 무역 지원 서비스
  getTradeSupport: async (question: string) => {
    const message = `
무역 관련 질문: ${question}

위 질문에 대해 정확하고 실용적인 답변을 제공해주세요. 가능한 경우 다음을 포함해주세요:
1. 관련 법규나 규정
2. 필요한 서류나 절차
3. 예상 비용과 시간
4. 주의사항
5. 추가 리소스나 연락처
    `;
    return callClaude(message, 'trade-support');
  },

  // 일반 상담 서비스
  getAdvice: async (question: string) => {
    return callClaude(question, 'general');
  }
};