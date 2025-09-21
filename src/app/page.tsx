import Link from "next/link"
import { EnhancedButton } from "@/components/ui/enhanced-button"
import { EnhancedCard, EnhancedCardContent, EnhancedCardHeader, EnhancedCardTitle, EnhancedCardDescription } from "@/components/ui/enhanced-card"
import { Target, TrendingUp, MessageCircle, FileText, ArrowRight, CheckCircle, Star, Globe, Award, Users } from "lucide-react"

export default function Home() {
  const features = [
    {
      icon: Target,
      title: "AI 바이어 매칭",
      description: "기업 정보를 분석하여 최적의 해외 바이어를 추천합니다",
      href: "/buyers"
    },
    {
      icon: TrendingUp,
      title: "시장 분석",
      description: "실시간 시장 트렌드와 진출 기회를 AI가 분석해드립니다",
      href: "/market"
    },
    {
      icon: MessageCircle,
      title: "문화지능 가이드",
      description: "국가별 비즈니스 문화와 커뮤니케이션 방법을 안내합니다",
      href: "/culture"
    },
    {
      icon: FileText,
      title: "무역협정 체커",
      description: "RCEP, CPTPP 등 관세 혜택을 자동으로 계산해드립니다",
      href: "/demo"
    }
  ]

  const successStories = [
    {
      company: "삼성전자부품",
      result: "베트남 바이어 매칭 성공",
      value: "$500K 계약"
    },
    {
      company: "한국IoT솔루션",
      result: "태국 시장 진출",
      value: "3개월 만에 매출 200% 증가"
    },
    {
      company: "스마트제조",
      result: "필리핀 파트너십",
      value: "장기 공급계약 체결"
    }
  ]

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-korean-blue/5 via-white to-blue-100/30 py-20">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-4 relative">
          <div className="text-center max-w-5xl mx-auto">
            <div className="mb-6">
              <span className="inline-flex items-center gap-2 bg-gradient-to-r from-korean-blue to-blue-700 text-white text-sm font-medium px-6 py-3 rounded-full shadow-lg transform hover:scale-105 transition-all duration-200">
                <Award className="h-4 w-4" />
                KOTRA AI·공공데이터 활용 아이디어 공모전 출품작
              </span>
            </div>
            <h1 className="text-6xl font-bold text-gray-900 mb-8 leading-tight">
              AI로 찾는{" "}
              <span className="bg-gradient-to-r from-korean-blue to-blue-700 bg-clip-text text-transparent">
                글로벌 바이어
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed">
              한국 중소기업이 AI와 문화지능을 활용하여 글로벌 시장에 성공적으로 진출할 수 있도록 지원하는 원스톱 무역 플랫폼
            </p>

            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-8 mb-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-korean-blue">3,200+</div>
                <div className="text-sm text-gray-600">글로벌 바이어</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-korean-blue">156</div>
                <div className="text-sm text-gray-600">국가 커버</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-korean-blue">$24.7M</div>
                <div className="text-sm text-gray-600">총 거래액</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/dashboard">
                <EnhancedButton size="xl" variant="gradient" className="min-w-[200px]">
                  무료로 시작하기
                  <ArrowRight className="ml-2 h-5 w-5" />
                </EnhancedButton>
              </Link>
              <Link href="/demo">
                <EnhancedButton variant="outline" size="xl" className="min-w-[200px]">
                  데모 보기
                </EnhancedButton>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              핵심 기능
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              AI 기술로 무역 업무를 혁신하고 글로벌 시장에서의 성공을 가속화하세요
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Link key={index} href={feature.href}>
                <EnhancedCard variant="elevated" hover className="text-center group cursor-pointer h-full">
                  <EnhancedCardContent className="p-8">
                    <div className="p-4 bg-gradient-to-r from-korean-blue to-blue-700 rounded-xl w-fit mx-auto mb-6 group-hover:scale-110 transition-transform duration-200">
                      <feature.icon className="h-8 w-8 text-white" />
                    </div>
                    <EnhancedCardTitle size="lg" className="mb-4 group-hover:text-korean-blue transition-colors">
                      {feature.title}
                    </EnhancedCardTitle>
                    <EnhancedCardDescription className="text-base leading-relaxed">
                      {feature.description}
                    </EnhancedCardDescription>
                  </EnhancedCardContent>
                </EnhancedCard>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
              ))}
            </div>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            성공 사례
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            이미 많은 기업들이 K-Trade Navigator로 글로벌 시장에서 성공하고 있습니다
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {successStories.map((story, index) => (
            <EnhancedCard key={index} variant="bordered" hover className="group">
              <EnhancedCardHeader>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="p-2 bg-green-100 rounded-lg mr-3">
                      <CheckCircle className="h-6 w-6 text-green-600" />
                    </div>
                    <EnhancedCardTitle size="md" className="group-hover:text-korean-blue transition-colors">
                      {story.company}
                    </EnhancedCardTitle>
                  </div>
                </div>
              </EnhancedCardHeader>
              <EnhancedCardContent>
                <p className="text-gray-600 mb-4 leading-relaxed">{story.result}</p>
                <div className="p-4 bg-korean-blue/5 rounded-lg">
                  <p className="text-xl font-bold text-korean-blue text-center">
                    {story.value}
                  </p>
                </div>
              </EnhancedCardContent>
            </EnhancedCard>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative bg-gradient-to-r from-korean-blue via-blue-700 to-korean-blue text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-32 h-32 bg-white/5 rounded-full animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-white/10 rounded-full animate-pulse delay-500"></div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-white/20 rounded-full">
              <Globe className="h-12 w-12 text-white" />
            </div>
          </div>
          <h2 className="text-4xl font-bold mb-6">
            글로벌 시장의 문을 열어보세요
          </h2>
          <p className="text-xl mb-10 opacity-90 max-w-2xl mx-auto">
            AI 기반 바이어 매칭과 문화 인텔리전스로 전 세계 시장에서 성공하세요
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard">
              <EnhancedButton size="xl" variant="secondary" className="min-w-[200px] bg-white text-korean-blue hover:bg-gray-100">
                무료 시작하기
                <ArrowRight className="ml-2 h-5 w-5" />
              </EnhancedButton>
            </Link>
            <Link href="/buyers">
              <EnhancedButton size="xl" variant="outline" className="min-w-[200px] border-white text-white hover:bg-white hover:text-korean-blue">
                바이어 탐색하기
                <Users className="ml-2 h-5 w-5" />
              </EnhancedButton>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}