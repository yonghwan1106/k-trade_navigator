'use client';

import { Suspense } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { StatsCard } from "@/components/ui/stats-card"
import { BuyerCard } from "@/components/ui/buyer-card"
import { EnhancedCard, EnhancedCardContent, EnhancedCardHeader, EnhancedCardTitle } from "@/components/ui/enhanced-card"
import { EnhancedButton } from "@/components/ui/enhanced-button"
import { Target, TrendingUp, Users, MessageCircle, ArrowRight, Star, Globe, BarChart3, Zap, Clock, Award } from "lucide-react"
import { ClaudeTest } from "@/components/claude-test"
import { AiChat } from "@/components/ai-chat"

function getDashboardData() {
  // Mock data for dashboard
  const buyers = [
    {
      id: 1,
      name: "GlobalTech Solutions",
      country: "미국",
      description: "첨단 기술 제품 전문 바이어로 한국 IT 제품에 높은 관심을 보이고 있습니다."
    },
    {
      id: 2,
      name: "EuroFashion Group",
      country: "독일",
      description: "유럽 패션 시장의 선도 기업으로 K-뷰티 제품 수입을 희망합니다."
    },
    {
      id: 3,
      name: "Asian Beauty Corp",
      country: "싱가포르",
      description: "아시아 태평양 지역 화장품 유통업체로 한국 브랜드에 관심이 높습니다."
    }
  ];

  const marketData = [
    {
      id: 1,
      country: "베트남",
      industry: "전자제품",
      marketSize: "$2.5B",
      growthRate: 15.2,
      trends: "스마트폰과 가전제품 수요 급증으로 한국 제품 진출 기회 확대"
    },
    {
      id: 2,
      country: "태국",
      industry: "화장품",
      marketSize: "$1.8B",
      growthRate: 12.8,
      trends: "K-뷰티 열풍으로 프리미엄 화장품 시장 성장세 지속"
    },
    {
      id: 3,
      country: "인도네시아",
      industry: "식품",
      marketSize: "$3.2B",
      growthRate: 9.5,
      trends: "중산층 확대로 가공식품과 건강식품 수요 증가"
    }
  ];

  return { buyers, marketData };
}

function DashboardSkeleton() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <EnhancedCard key={i} className="animate-pulse">
            <EnhancedCardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-20"></div>
                  <div className="h-8 bg-gray-200 rounded w-16"></div>
                  <div className="h-3 bg-gray-200 rounded w-24"></div>
                </div>
                <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
              </div>
              <div className="h-4 bg-gray-200 rounded w-16"></div>
            </EnhancedCardContent>
          </EnhancedCard>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {[1, 2].map((i) => (
          <EnhancedCard key={i} className="animate-pulse">
            <EnhancedCardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-lg"></div>
                  <div className="h-6 bg-gray-200 rounded w-32"></div>
                </div>
                <div className="h-8 bg-gray-200 rounded w-20"></div>
              </div>
            </EnhancedCardHeader>
            <EnhancedCardContent className="space-y-4">
              {[1, 2, 3].map((j) => (
                <div key={j} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                      <div className="space-y-2">
                        <div className="h-4 bg-gray-200 rounded w-24"></div>
                        <div className="h-3 bg-gray-200 rounded w-16"></div>
                      </div>
                    </div>
                    <div className="text-right space-y-1">
                      <div className="h-6 bg-gray-200 rounded w-12"></div>
                      <div className="h-3 bg-gray-200 rounded w-8"></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-3 bg-gray-200 rounded w-full"></div>
                    <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <div className="h-8 bg-gray-200 rounded flex-1"></div>
                    <div className="h-8 bg-gray-200 rounded flex-1"></div>
                  </div>
                </div>
              ))}
            </EnhancedCardContent>
          </EnhancedCard>
        ))}
      </div>
    </div>
  )
}

function DashboardContent() {
  const { buyers, marketData } = getDashboardData()

  const buyersWithScores = buyers.map(buyer => ({
    ...buyer,
    matchScore: Math.floor(Math.random() * 20) + 80 // 80-99% 매칭률
  }))

  return (
    <div className="space-y-6">
      {/* Enhanced Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <EnhancedCard variant="gradient" className="text-white">
          <EnhancedCardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm font-medium">추천 바이어</p>
                <p className="text-3xl font-bold">{buyers.length}</p>
                <p className="text-white/70 text-xs mt-1">새로운 매칭 결과</p>
              </div>
              <div className="p-3 bg-white/20 rounded-lg">
                <Target className="h-8 w-8 text-white" />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <div className="flex items-center text-white/80 text-sm">
                <TrendingUp className="h-4 w-4 mr-1" />
                +12% 이번 주
              </div>
            </div>
          </EnhancedCardContent>
        </EnhancedCard>

        <EnhancedCard variant="elevated" hover>
          <EnhancedCardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">시장 기회</p>
                <p className="text-3xl font-bold text-green-600">15</p>
                <p className="text-gray-500 text-xs mt-1">유망 시장 발견</p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <BarChart3 className="h-8 w-8 text-green-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <div className="flex items-center text-green-600 text-sm">
                <TrendingUp className="h-4 w-4 mr-1" />
                +8% 이번 달
              </div>
            </div>
          </EnhancedCardContent>
        </EnhancedCard>

        <EnhancedCard variant="bordered" hover>
          <EnhancedCardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">연락한 바이어</p>
                <p className="text-3xl font-bold text-korean-blue">7</p>
                <p className="text-gray-500 text-xs mt-1">진행 중인 협상</p>
              </div>
              <div className="p-3 bg-korean-blue/10 rounded-lg">
                <Users className="h-8 w-8 text-korean-blue" />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <div className="flex items-center text-korean-blue text-sm">
                <TrendingUp className="h-4 w-4 mr-1" />
                +25% 지난 주 대비
              </div>
            </div>
          </EnhancedCardContent>
        </EnhancedCard>

        <EnhancedCard variant="elevated" hover>
          <EnhancedCardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">성사 거래</p>
                <p className="text-3xl font-bold text-purple-600">$2.3M</p>
                <p className="text-gray-500 text-xs mt-1">이번 달 총액</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-lg">
                <Award className="h-8 w-8 text-purple-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <div className="flex items-center text-purple-600 text-sm">
                <TrendingUp className="h-4 w-4 mr-1" />
                +35% 지난 달 대비
              </div>
            </div>
          </EnhancedCardContent>
        </EnhancedCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Enhanced 추천 바이어 섹션 */}
        <EnhancedCard variant="elevated">
          <EnhancedCardHeader>
            <div className="flex items-center justify-between">
              <EnhancedCardTitle className="flex items-center">
                <div className="p-2 bg-korean-blue/10 rounded-lg mr-3">
                  <Target className="h-5 w-5 text-korean-blue" />
                </div>
                AI 추천 바이어
              </EnhancedCardTitle>
              <Link href="/buyers">
                <EnhancedButton variant="ghost" size="sm">
                  전체 보기
                  <ArrowRight className="h-4 w-4 ml-1" />
                </EnhancedButton>
              </Link>
            </div>
          </EnhancedCardHeader>
          <EnhancedCardContent className="space-y-4">
            {buyersWithScores.map((buyer, index) => (
              <EnhancedCard key={buyer.id} variant="bordered" hover className="group">
                <EnhancedCardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-korean-blue to-blue-700 rounded-full flex items-center justify-center text-white font-bold">
                        {buyer.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 group-hover:text-korean-blue transition-colors">
                          {buyer.name}
                        </h4>
                        <div className="flex items-center space-x-2 mt-1">
                          <Globe className="h-4 w-4 text-gray-400" />
                          <p className="text-sm text-gray-600">{buyer.country}</p>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`h-4 w-4 ${i < 4 ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                        ))}
                      </div>
                      <span className="text-lg font-bold text-korean-blue mt-1 block">
                        {buyer.matchScore}%
                      </span>
                      <p className="text-xs text-gray-500">매칭률</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {buyer.description}
                  </p>
                  <div className="flex gap-2">
                    <EnhancedButton size="sm" variant="outline" className="flex-1">
                      상세 정보
                    </EnhancedButton>
                    <EnhancedButton size="sm" variant="gradient" className="flex-1">
                      <MessageCircle className="h-4 w-4 mr-1" />
                      연락하기
                    </EnhancedButton>
                  </div>
                </EnhancedCardContent>
              </EnhancedCard>
            ))}

            {buyers.length === 0 && (
              <div className="text-center py-8">
                <Target className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">아직 추천 바이어가 없습니다.</p>
                <p className="text-sm text-gray-400 mt-1">AI 매칭을 시작해보세요!</p>
              </div>
            )}
          </EnhancedCardContent>
        </EnhancedCard>

        {/* Enhanced 시장 트렌드 섹션 */}
        <EnhancedCard variant="elevated">
          <EnhancedCardHeader>
            <div className="flex items-center justify-between">
              <EnhancedCardTitle className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg mr-3">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                </div>
                실시간 시장 트렌드
              </EnhancedCardTitle>
              <Link href="/market">
                <EnhancedButton variant="ghost" size="sm">
                  상세 분석
                  <ArrowRight className="h-4 w-4 ml-1" />
                </EnhancedButton>
              </Link>
            </div>
          </EnhancedCardHeader>
          <EnhancedCardContent className="space-y-4">
            {marketData.map((market, index) => (
              <EnhancedCard key={market.id} variant="bordered" hover className="group">
                <EnhancedCardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-gradient-to-r from-green-500 to-green-600 rounded-lg">
                        <BarChart3 className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 group-hover:text-green-600 transition-colors">
                          {market.country} {market.industry}
                        </h4>
                        <div className="flex items-center space-x-2 mt-1">
                          <Clock className="h-4 w-4 text-gray-400" />
                          <p className="text-sm text-gray-600">
                            시장 규모: {market.marketSize}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-1 mb-1">
                        <Zap className="h-4 w-4 text-green-500" />
                        <span className="text-xs text-green-600 font-medium">HOT</span>
                      </div>
                      <span className="text-lg font-bold text-green-600">
                        +{market.growthRate}%
                      </span>
                      <p className="text-xs text-gray-500">성장률</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                    {market.trends}
                  </p>
                  <div className="flex justify-between items-center">
                    <div className="flex space-x-2">
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                        성장세
                      </span>
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                        진출 기회
                      </span>
                    </div>
                    <EnhancedButton size="sm" variant="outline">
                      분석 보기
                    </EnhancedButton>
                  </div>
                </EnhancedCardContent>
              </EnhancedCard>
            ))}

            {marketData.length === 0 && (
              <div className="text-center py-8">
                <TrendingUp className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">시장 데이터를 불러오는 중...</p>
                <p className="text-sm text-gray-400 mt-1">잠시만 기다려 주세요</p>
              </div>
            )}
          </EnhancedCardContent>
        </EnhancedCard>
      </div>

      {/* AI 상담 섹션 */}
      <div id="ai-chat-section">
        <AiChat />
      </div>

      {/* Claude API 테스트 섹션 */}
      <EnhancedCard variant="elevated">
        <EnhancedCardHeader>
          <EnhancedCardTitle>Claude AI 테스트</EnhancedCardTitle>
        </EnhancedCardHeader>
        <EnhancedCardContent>
          <ClaudeTest />
        </EnhancedCardContent>
      </EnhancedCard>
    </div>
  )
}

export default function DashboardPage() {
  const router = useRouter();

  const handleBuyerExploration = () => {
    router.push('/buyers');
  };

  const handleMarketAnalysis = () => {
    router.push('/market');
  };

  const handleAiConsultation = () => {
    // Scroll to the AI Chat section on the same page
    const aiChatSection = document.getElementById('ai-chat-section');
    if (aiChatSection) {
      aiChatSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      // If the section doesn't exist, show a message
      alert('AI 상담 기능은 아래 AI 채팅 섹션에서 이용하실 수 있습니다.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 py-8">
        {/* Enhanced Header */}
        <div className="mb-12">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-korean-blue to-blue-700 bg-clip-text text-transparent">
                대시보드
              </h1>
              <p className="text-gray-600 mt-3 text-lg">
                김수출님, 안녕하세요! 🌟 오늘도 새로운 무역 기회를 발견해보세요.
              </p>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <Link href="/market">
                <EnhancedButton variant="outline">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  분석 리포트
                </EnhancedButton>
              </Link>
              <Link href="/buyers">
                <EnhancedButton variant="gradient">
                  <Target className="h-4 w-4 mr-2" />
                  새 매칭 시작
                </EnhancedButton>
              </Link>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-6 flex flex-wrap gap-3">
            <EnhancedButton
              size="sm"
              variant="ghost"
              className="text-korean-blue"
              onClick={handleBuyerExploration}
            >
              <Globe className="h-4 w-4 mr-2" />
              바이어 탐색
            </EnhancedButton>
            <EnhancedButton
              size="sm"
              variant="ghost"
              className="text-green-600"
              onClick={handleMarketAnalysis}
            >
              <TrendingUp className="h-4 w-4 mr-2" />
              시장 분석
            </EnhancedButton>
            <EnhancedButton
              size="sm"
              variant="ghost"
              className="text-purple-600"
              onClick={handleAiConsultation}
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              AI 상담
            </EnhancedButton>
          </div>
        </div>

        <Suspense fallback={<DashboardSkeleton />}>
          <DashboardContent />
        </Suspense>
      </div>
    </div>
  )
}