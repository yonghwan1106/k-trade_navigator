'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { claudeServices } from '@/lib/claude';

export function ClaudeTest() {
  const [response, setResponse] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const testClaudeAPI = async () => {
    setLoading(true);
    try {
      const result = await claudeServices.getAdvice('안녕하세요! K-Trade Navigator의 Claude API 연결 테스트입니다. 간단한 인사말로 응답해 주세요.');
      setResponse(result.response || result.error || '응답을 받지 못했습니다.');
    } catch (error) {
      setResponse(`에러 발생: ${error instanceof Error ? error.message : '알 수 없는 에러'}`);
    } finally {
      setLoading(false);
    }
  };

  const testBuyerMatching = async () => {
    setLoading(true);
    try {
      const result = await claudeServices.findBuyers(
        'K-뷰티 화장품 (스킨케어 제품, 천연 성분 위주)',
        ['동남아시아', '북미']
      );
      setResponse(result.response || result.error || '응답을 받지 못했습니다.');
    } catch (error) {
      setResponse(`에러 발생: ${error instanceof Error ? error.message : '알 수 없는 에러'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Claude API 테스트</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Button
            onClick={testClaudeAPI}
            disabled={loading}
            variant="outline"
          >
            {loading ? '처리 중...' : '기본 테스트'}
          </Button>
          <Button
            onClick={testBuyerMatching}
            disabled={loading}
            variant="outline"
          >
            {loading ? '처리 중...' : '바이어 매칭 테스트'}
          </Button>
        </div>

        {response && (
          <div className="mt-4 p-4 bg-gray-100 rounded-lg">
            <h4 className="font-semibold mb-2">Claude 응답:</h4>
            <pre className="whitespace-pre-wrap text-sm">{response}</pre>
          </div>
        )}
      </CardContent>
    </Card>
  );
}