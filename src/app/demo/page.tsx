'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Target, TrendingUp, MessageCircle, FileText, ArrowRight, Play, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { claudeServices } from '@/lib/claude';

export default function DemoPage() {
  const [activeDemo, setActiveDemo] = useState<string | null>(null);
  const [demoResult, setDemoResult] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const demos = [
    {
      id: 'buyer-matching',
      title: 'AI 바이어 매칭',
      icon: Target,
      description: '제품 정보를 입력하면 AI가 최적의 해외 바이어를 추천합니다',
      sampleInput: 'K-뷰티 스킨케어 제품 (천연 성분, 안티에이징)',
      action: 'K-뷰티 바이어 찾기'
    },
    {
      id: 'market-analysis',
      title: '시장 분석',
      icon: TrendingUp,
      description: '특정 시장의 동향과 진출 기회를 실시간으로 분석합니다',
      sampleInput: '베트남 화장품 시장',
      action: '시장 분석 실행'
    },
    {
      id: 'culture-guide',
      title: '문화지능 가이드',
      icon: MessageCircle,
      description: '국가별 비즈니스 문화와 협상 전략을 제공합니다',
      sampleInput: '일본과의 비즈니스 미팅',
      action: '문화 가이드 보기'
    },
    {
      id: 'trade-support',
      title: '무역 지원',
      icon: FileText,
      description: '관세, 인증, 수출입 절차에 대한 전문적인 조언을 받습니다',
      sampleInput: '화장품 수출 시 필요한 인증',
      action: '무역 정보 확인'
    }
  ];

  const runDemo = async (demoId: string) => {
    setActiveDemo(demoId);
    setLoading(true);

    try {
      let result;
      const demo = demos.find(d => d.id === demoId)!;

      switch (demoId) {
        case 'buyer-matching':
          result = await claudeServices.findBuyers(demo.sampleInput, ['동남아시아']);
          break;
        case 'market-analysis':
          result = await claudeServices.analyzeMarket(demo.sampleInput);
          break;
        case 'culture-guide':
          result = await claudeServices.getCultureGuide('일본', demo.sampleInput);
          break;
        case 'trade-support':
          result = await claudeServices.getTradeSupport(demo.sampleInput);
          break;
        default:
          result = { response: '데모를 준비 중입니다.' };
      }

      setDemoResult(result.response || result.error || '결과를 가져올 수 없습니다.');
    } catch (error) {
      setDemoResult('데모 실행 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="mb-4">
          <span className="inline-block bg-korean-blue/10 text-korean-blue text-sm font-medium px-4 py-2 rounded-full">
            인터랙티브 데모
          </span>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          K-Trade Navigator <span className="text-korean-blue">체험하기</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          실제 AI 기능들을 직접 체험해보세요. 아래 버튼을 클릭하면 각 기능의 데모를 실행할 수 있습니다.
        </p>
      </div>

      {/* Demo Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {demos.map((demo) => (
          <Card key={demo.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-korean-blue/10 rounded-lg">
                  <demo.icon className="h-6 w-6 text-korean-blue" />
                </div>
                <CardTitle className="text-lg">{demo.title}</CardTitle>
              </div>
              <p className="text-gray-600">{demo.description}</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="bg-gray-50 p-3 rounded">
                  <p className="text-sm text-gray-600 mb-1">데모 시나리오:</p>
                  <p className="font-medium">&ldquo;{demo.sampleInput}&rdquo;</p>
                </div>
                <Button
                  onClick={() => runDemo(demo.id)}
                  disabled={loading}
                  className="w-full"
                  size="lg"
                >
                  {loading && activeDemo === demo.id ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                      분석 중...
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 mr-2" />
                      {demo.action}
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Demo Result */}
      {demoResult && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              AI 분석 결과
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-50 p-4 rounded-lg">
              <pre className="whitespace-pre-wrap text-sm leading-relaxed">
                {demoResult}
              </pre>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Key Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="text-center">
          <CardContent className="p-6">
            <div className="bg-green-100 text-green-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
              <CheckCircle className="h-6 w-6" />
            </div>
            <h3 className="font-semibold mb-2">실시간 AI 분석</h3>
            <p className="text-sm text-gray-600">
              Claude AI를 활용한 실시간 무역 정보 분석
            </p>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardContent className="p-6">
            <div className="bg-blue-100 text-blue-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
              <Target className="h-6 w-6" />
            </div>
            <h3 className="font-semibold mb-2">정확한 매칭</h3>
            <p className="text-sm text-gray-600">
              빅데이터 기반 최적 바이어 추천 시스템
            </p>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardContent className="p-6">
            <div className="bg-purple-100 text-purple-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
              <TrendingUp className="h-6 w-6" />
            </div>
            <h3 className="font-semibold mb-2">시장 인사이트</h3>
            <p className="text-sm text-gray-600">
              글로벌 시장 동향과 기회 발굴
            </p>
          </CardContent>
        </Card>
      </div>

      {/* CTA Section */}
      <Card className="bg-gradient-to-r from-korean-blue to-blue-700 text-white">
        <CardContent className="p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">
            더 많은 기능을 경험해보세요
          </h3>
          <p className="mb-6 opacity-90">
            실제 서비스에서는 더욱 상세한 분석과 맞춤형 추천을 받을 수 있습니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard">
              <Button size="lg" variant="secondary" className="text-korean-blue">
                무료로 시작하기
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-korean-blue">
                메인으로 돌아가기
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}