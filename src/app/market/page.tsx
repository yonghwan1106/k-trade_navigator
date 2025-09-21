import { EnhancedCard, EnhancedCardContent, EnhancedCardHeader, EnhancedCardTitle, EnhancedCardDescription } from '@/components/ui/enhanced-card';
import { EnhancedButton } from '@/components/ui/enhanced-button';
import { TrendingUp, BarChart3, Globe, AlertCircle, CheckCircle, Info, Zap } from 'lucide-react';

export default function MarketPage() {
  const marketData = [
    {
      region: "북미",
      growth: "+5.2%",
      volume: "$847B",
      trending: ["AI/ML 솔루션", "친환경 에너지", "바이오테크"],
      opportunities: "디지털 전환과 지속가능성 중심의 혁신 제품"
    },
    {
      region: "유럽",
      growth: "+3.8%",
      volume: "$623B",
      trending: ["그린테크", "디지털 헬스", "스마트 모빌리티"],
      opportunities: "EU 그린딜 정책에 따른 친환경 기술 수요 급증"
    },
    {
      region: "아시아-태평양",
      growth: "+7.1%",
      volume: "$1.2T",
      trending: ["전자상거래", "핀테크", "스마트 시티"],
      opportunities: "빠른 디지털화와 중산층 확대로 인한 소비재 성장"
    },
    {
      region: "중동-아프리카",
      growth: "+6.3%",
      volume: "$289B",
      trending: ["건설/인프라", "에너지", "헬스케어"],
      opportunities: "인프라 투자 확대와 젊은 인구층의 소비 증가"
    }
  ];

  const hotSectors = [
    {
      sector: "전자/IT",
      growth: "+12.4%",
      marketSize: "$3.2T",
      keyTrends: ["5G 기술", "IoT 디바이스", "AI 칩셋"],
      forecast: "2024년까지 연평균 11% 성장 예상"
    },
    {
      sector: "헬스케어",
      growth: "+8.7%",
      marketSize: "$1.8T",
      keyTrends: ["디지털 헬스", "원격의료", "개인화 의료"],
      forecast: "고령화 사회로 인한 지속적 성장 전망"
    },
    {
      sector: "그린에너지",
      growth: "+15.2%",
      marketSize: "$1.1T",
      keyTrends: ["태양광", "풍력", "에너지 저장"],
      forecast: "탄소중립 정책으로 급속한 성장 중"
    },
    {
      sector: "식품/농업",
      growth: "+4.9%",
      marketSize: "$2.4T",
      keyTrends: ["대체식품", "스마트 농업", "기능성 식품"],
      forecast: "지속가능한 식품 시스템으로의 전환"
    }
  ];

  const tradeAlerts = [
    {
      type: "기회",
      title: "EU, 한국산 화장품 수입 관세 인하",
      date: "2024-09-20",
      impact: "고급 화장품 수출 기회 확대"
    },
    {
      type: "주의",
      title: "미국 FDA 의료기기 규제 강화",
      date: "2024-09-18",
      impact: "의료기기 수출 시 추가 인증 필요"
    },
    {
      type: "기회",
      title: "중동 스마트시티 프로젝트 입찰 공고",
      date: "2024-09-15",
      impact: "IoT, 보안 솔루션 공급업체 모집"
    },
    {
      type: "정보",
      title: "베트남 전자상거래 시장 급성장",
      date: "2024-09-12",
      impact: "온라인 판매 채널 진출 기회"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white">
      <div className="container mx-auto px-4 py-8">
        {/* Enhanced Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-gradient-to-r from-green-500 to-green-600 rounded-full">
              <BarChart3 className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-green-600 to-green-700 bg-clip-text text-transparent">
            글로벌 시장 인텔리전스
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            AI 기반 실시간 시장 분석과 다이내믹한 무역 인사이트로 성공적인 글로벌 수출 전략을 수립하세요
          </p>
        </div>

        {/* Enhanced 시장 개요 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <EnhancedCard variant="gradient" className="text-white">
            <EnhancedCardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-white/80 text-sm font-medium">글로벌 무역량</h3>
                  <p className="text-3xl font-bold">$28.5T</p>
                  <p className="text-white/70 text-sm mt-1">+6.2% YoY</p>
                </div>
                <div className="p-3 bg-white/20 rounded-lg">
                  <Globe className="h-8 w-8 text-white" />
                </div>
              </div>
            </EnhancedCardContent>
          </EnhancedCard>

          <EnhancedCard variant="elevated" hover>
            <EnhancedCardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-gray-600 text-sm font-medium">한국 수출액</h3>
                  <p className="text-3xl font-bold text-korean-blue">$695B</p>
                  <p className="text-green-600 text-sm mt-1">+4.8% YoY</p>
                </div>
                <div className="p-3 bg-korean-blue/10 rounded-lg">
                  <TrendingUp className="h-8 w-8 text-korean-blue" />
                </div>
              </div>
            </EnhancedCardContent>
          </EnhancedCard>

          <EnhancedCard variant="bordered" hover>
            <EnhancedCardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-gray-600 text-sm font-medium">신흥시장 성장률</h3>
                  <p className="text-3xl font-bold text-green-600">+8.3%</p>
                  <p className="text-green-600 text-sm mt-1">선진국 대비 2배</p>
                </div>
                <div className="p-3 bg-green-100 rounded-lg">
                  <Zap className="h-8 w-8 text-green-600" />
                </div>
              </div>
            </EnhancedCardContent>
          </EnhancedCard>

          <EnhancedCard variant="elevated" hover>
            <EnhancedCardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-gray-600 text-sm font-medium">디지털 무역</h3>
                  <p className="text-3xl font-bold text-purple-600">45%</p>
                  <p className="text-purple-600 text-sm mt-1">전체 무역 중</p>
                </div>
                <div className="p-3 bg-purple-100 rounded-lg">
                  <BarChart3 className="h-8 w-8 text-purple-600" />
                </div>
              </div>
            </EnhancedCardContent>
          </EnhancedCard>
        </div>

        {/* Enhanced 지역별 시장 현황 */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">지역별 시장 현황</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              전 세계 주요 지역의 시장 규모와 성장 동향을 실시간으로 분석합니다
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {marketData.map((market, index) => (
              <EnhancedCard key={index} variant="elevated" hover className="group">
                <EnhancedCardHeader>
                  <div className="flex justify-between items-start">
                    <EnhancedCardTitle className="flex items-center group-hover:text-green-600 transition-colors">
                      <div className="p-2 bg-green-100 rounded-lg mr-3 group-hover:bg-green-200 transition-colors">
                        <Globe className="h-5 w-5 text-green-600" />
                      </div>
                      {market.region}
                    </EnhancedCardTitle>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">성장률</p>
                      <p className="text-lg font-bold text-green-600">{market.growth}</p>
                    </div>
                  </div>
                </EnhancedCardHeader>
                <EnhancedCardContent>
                  <div className="mb-4">
                    <p className="text-3xl font-bold text-korean-blue">{market.volume}</p>
                    <p className="text-sm text-gray-500">시장 규모</p>
                  </div>
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">트렌딩 분야:</p>
                    <div className="flex flex-wrap gap-2">
                      {market.trending.map((trend, i) => (
                        <span key={i} className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full font-medium">
                          {trend}
                        </span>
                      ))}
                    </div>
                  </div>
                  <EnhancedCardDescription className="mb-4">
                    {market.opportunities}
                  </EnhancedCardDescription>
                  <EnhancedButton variant="outline" size="sm" className="w-full">
                    상세 분석 보기
                  </EnhancedButton>
                </EnhancedCardContent>
              </EnhancedCard>
            ))}
          </div>
        </div>

      {/* 산업별 분석 */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">핫 섹터 분석</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {hotSectors.map((sector, index) => (
            <div key={index} className="bg-card rounded-lg p-6 border">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-semibold">{sector.sector}</h3>
                <span className="bg-green-100 text-green-800 text-sm px-2 py-1 rounded">
                  {sector.growth}
                </span>
              </div>
              <p className="text-xl font-bold text-korean-blue mb-3">{sector.marketSize}</p>
              <div className="mb-3">
                <p className="text-sm font-medium mb-1">주요 트렌드:</p>
                <ul className="text-sm text-muted-foreground">
                  {sector.keyTrends.map((trend, i) => (
                    <li key={i}>• {trend}</li>
                  ))}
                </ul>
              </div>
              <p className="text-sm font-medium">{sector.forecast}</p>
            </div>
          ))}
        </div>
      </div>

        {/* Enhanced 무역 알림 */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">무역 알림 & 기회</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              실시간 무역 알림과 비즈니스 기회를 놀치지 마세요
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tradeAlerts.map((alert, index) => {
              const getAlertIcon = (type: string) => {
                switch(type) {
                  case '기회': return <CheckCircle className="h-5 w-5 text-green-600" />;
                  case '주의': return <AlertCircle className="h-5 w-5 text-yellow-600" />;
                  default: return <Info className="h-5 w-5 text-blue-600" />;
                }
              };
              const getAlertColor = (type: string) => {
                switch(type) {
                  case '기회': return 'border-green-200 bg-green-50';
                  case '주의': return 'border-yellow-200 bg-yellow-50';
                  default: return 'border-blue-200 bg-blue-50';
                }
              };
              return (
                <EnhancedCard key={index} variant="bordered" hover className={`group ${getAlertColor(alert.type)}`}>
                  <EnhancedCardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className={`p-2 rounded-lg ${
                        alert.type === '기회' ? 'bg-green-100' :
                        alert.type === '주의' ? 'bg-yellow-100' :
                        'bg-blue-100'
                      }`}>
                        {getAlertIcon(alert.type)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                            alert.type === '기회' ? 'bg-green-100 text-green-800' :
                            alert.type === '주의' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-blue-100 text-blue-800'
                          }`}>
                            {alert.type}
                          </span>
                          <span className="text-sm text-gray-500">{alert.date}</span>
                        </div>
                        <h4 className="font-semibold text-gray-900 mb-2 group-hover:text-korean-blue transition-colors">
                          {alert.title}
                        </h4>
                        <p className="text-sm text-gray-600">{alert.impact}</p>
                      </div>
                    </div>
                  </EnhancedCardContent>
                </EnhancedCard>
              );
            })}
          </div>
        </div>

        {/* Enhanced CTA */}
        <div className="relative bg-gradient-to-r from-green-600 via-green-700 to-green-600 rounded-2xl p-12 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-pulse"></div>
            <div className="absolute bottom-10 right-10 w-32 h-32 bg-white/5 rounded-full animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-white/10 rounded-full animate-pulse delay-500"></div>
          </div>
          <div className="relative z-10 text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-white/20 rounded-full">
                <BarChart3 className="h-12 w-12 text-white" />
              </div>
            </div>
            <h3 className="text-4xl font-bold mb-6">맞춤형 시장 분석 서비스</h3>
            <p className="text-xl mb-8 opacity-90 leading-relaxed">
              AI 기반 시장 분석 도구와 빅데이터 인사이트로 귀하의 제품에 최적화된 시장 기회를 발견하고 성공적인 진출 전략을 수립하세요.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <EnhancedButton size="lg" className="bg-white text-green-700 hover:bg-gray-100">
                <BarChart3 className="h-5 w-5 mr-2" />
                시장 기회 분석
              </EnhancedButton>
              <EnhancedButton size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-700">
                <TrendingUp className="h-5 w-5 mr-2" />
                경쟁사 분석
              </EnhancedButton>
              <EnhancedButton size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-700">
                <Globe className="h-5 w-5 mr-2" />
                진출 전략 수립
              </EnhancedButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}