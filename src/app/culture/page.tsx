import { EnhancedCard, EnhancedCardContent, EnhancedCardHeader, EnhancedCardTitle, EnhancedCardDescription } from '@/components/ui/enhanced-card';
import { EnhancedButton } from '@/components/ui/enhanced-button';
import { Globe, Users, BookOpen, MessageSquare, Calendar, MapPin, CheckCircle, XCircle, Lightbulb, Target } from 'lucide-react';

export default function CulturePage() {
  const cultureGuides = [
    {
      country: "미국",
      flag: "🇺🇸",
      businessStyle: "직접적이고 효율성 중시",
      communication: ["명확하고 직설적인 소통", "시간 엄수 필수", "개인주의 문화"],
      doAndDont: {
        do: ["정시 도착", "확고한 악수", "아이컨택 유지", "명확한 의사표현"],
        dont: ["개인적 질문", "과도한 침묵", "모호한 답변", "지나친 겸손"]
      },
      giftGiving: "실용적인 선물, 회사 로고 제품 선호",
      meetings: "효율성과 결과 중심, 사전 아젠다 필수",
      tips: "ROI와 성과를 구체적인 수치로 제시하세요"
    },
    {
      country: "일본",
      flag: "🇯🇵",
      businessStyle: "신중하고 관계 중시",
      communication: ["간접적 소통", "하모니와 조화 중시", "계층 문화 존중"],
      doAndDont: {
        do: ["정중한 인사", "명함 양손으로 받기", "침묵 존중", "집단 의사결정 이해"],
        dont: ["큰 목소리", "급한 결정 요구", "개인 공로 강조", "직접적 거절"]
      },
      giftGiving: "포장이 중요, 홀수 개수 피하기",
      meetings: "사전 관계 구축 중요, 장기적 파트너십 강조",
      tips: "품질과 신뢰성을 강조하고 인내심을 가지세요"
    },
    {
      country: "독일",
      flag: "🇩🇪",
      businessStyle: "체계적이고 전문성 중시",
      communication: ["논리적이고 사실 기반", "정확성과 품질 중시", "규칙과 절차 존중"],
      doAndDont: {
        do: ["정확한 데이터 제시", "전문성 입증", "계획적 접근", "품질 강조"],
        dont: ["즉흥적 제안", "과장된 표현", "개인적 친밀감", "규칙 무시"]
      },
      giftGiving: "고품질 선물, 지나친 사치 피하기",
      meetings: "철저한 준비, 기술적 세부사항 중요",
      tips: "환경 친화적이고 지속가능한 측면을 강조하세요"
    },
    {
      country: "중국",
      flag: "🇨🇳",
      businessStyle: "관계 중심과 장기적 시각",
      communication: ["관시(관계) 중시", "체면 존중", "인내심과 지속성"],
      doAndDont: {
        do: ["관계 구축", "체면 세워주기", "선물 교환", "인내심 갖기"],
        dont: ["공개적 비판", "급한 결정 요구", "개인적 실패 지적", "전통 무시"]
      },
      giftGiving: "상호주의, 빨간색 포장 선호",
      meetings: "비공식 만남부터 시작, 서열 존중",
      tips: "중국 시장의 규모와 성장 잠재력을 강조하세요"
    },
    {
      country: "아랍에미리트",
      flag: "🇦🇪",
      businessStyle: "전통과 현대의 조화",
      communication: ["개인적 관계 중시", "존경과 예의", "가족과 전통 존중"],
      doAndDont: {
        do: ["이슬람 문화 존중", "가족 안부 묻기", "정중한 태도", "인내심"],
        dont: ["종교 무시", "왼손 사용", "급한 비즈니스", "개인적 생활 간섭"]
      },
      giftGiving: "할랄 준수, 금이나 실버 선호",
      meetings: "라마단 기간 고려, 금요일 오후 피하기",
      tips: "럭셔리와 품질을 강조하고 장기적 파트너십을 제안하세요"
    },
    {
      country: "브라질",
      flag: "🇧🇷",
      businessStyle: "인간관계 중심의 따뜻한 문화",
      communication: ["개인적 유대감", "감정 표현 자유", "유연한 시간 개념"],
      doAndDont: {
        do: ["개인적 관계 구축", "열정적 표현", "신체 접촉 수용", "파티 참여"],
        dont: ["너무 형식적", "아르헨티나 비교", "급한 결정", "개인 공간 침해"]
      },
      giftGiving: "브랜드 제품 선호, 자주색 꽃 피하기",
      meetings: "비공식적 분위기, 관계 형성 시간 필요",
      tips: "열정과 창의성을 보여주고 사회적 가치를 강조하세요"
    }
  ];

  const culturalTips = [
    {
      category: "시차 관리",
      icon: "🌍",
      tips: [
        "주요 거래 상대국의 근무시간을 파악하세요",
        "화상회의 시간을 상대방 기준으로 제안하세요",
        "긴급한 업무는 현지 시간을 고려해 연락하세요"
      ]
    },
    {
      category: "언어 예절",
      icon: "💬",
      tips: [
        "현지어로 간단한 인사말을 배워두세요",
        "전문 통역사를 활용해 정확한 소통을 하세요",
        "문화적 뉘앙스가 담긴 표현을 이해하세요"
      ]
    },
    {
      category: "식사 문화",
      icon: "🍽️",
      tips: [
        "종교적 제약사항을 미리 확인하세요",
        "현지 식사 예절과 매너를 숙지하세요",
        "비즈니스 식사의 의미와 중요성을 이해하세요"
      ]
    },
    {
      category: "협상 스타일",
      icon: "🤝",
      tips: [
        "각 문화권의 의사결정 프로세스를 이해하세요",
        "서두르지 말고 충분한 시간을 확보하세요",
        "현지 비즈니스 파트너의 조언을 구하세요"
      ]
    }
  ];

  const holidays = [
    { country: "미국", holiday: "추수감사절", date: "11월 넷째 목요일", impact: "4일간 휴무" },
    { country: "중국", holiday: "춘절", date: "1-2월 (음력)", impact: "1-2주 공장 휴무" },
    { country: "독일", holiday: "크리스마스", date: "12월 24-26일", impact: "연말 휴무 연장" },
    { country: "일본", holiday: "골든위크", date: "4월 말-5월 초", impact: "1주일 휴무" },
    { country: "UAE", holiday: "라마단", date: "이슬람력 9월", impact: "근무시간 단축" },
    { country: "브라질", holiday: "카니발", date: "2-3월", impact: "1주일 축제기간" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white">
      <div className="container mx-auto px-4 py-8">
        {/* Enhanced Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-gradient-to-r from-purple-600 to-purple-700 rounded-full">
              <Globe className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-purple-700 bg-clip-text text-transparent">
            글로벌 비즈니스 문화
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            성공적인 국제 비즈니스를 위한 문화적 이해와 실전 가이드로 전 세계 시장에서 성공하세요
          </p>
        </div>

        {/* Enhanced 문화 통계 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <EnhancedCard variant="gradient" className="text-white">
            <EnhancedCardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-white/80 text-sm font-medium">주요 교역국</h3>
                  <p className="text-3xl font-bold">50+</p>
                  <p className="text-white/70 text-sm mt-1">문화 가이드 제공</p>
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
                  <h3 className="text-gray-600 text-sm font-medium">성공 사례</h3>
                  <p className="text-3xl font-bold text-green-600">92%</p>
                  <p className="text-green-600 text-sm mt-1">문화 이해 후 성과</p>
                </div>
                <div className="p-3 bg-green-100 rounded-lg">
                  <Target className="h-8 w-8 text-green-600" />
                </div>
              </div>
            </EnhancedCardContent>
          </EnhancedCard>

          <EnhancedCard variant="bordered" hover>
            <EnhancedCardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-gray-600 text-sm font-medium">언어 지원</h3>
                  <p className="text-3xl font-bold text-purple-600">30+</p>
                  <p className="text-purple-600 text-sm mt-1">개 언어</p>
                </div>
                <div className="p-3 bg-purple-100 rounded-lg">
                  <MessageSquare className="h-8 w-8 text-purple-600" />
                </div>
              </div>
            </EnhancedCardContent>
          </EnhancedCard>

          <EnhancedCard variant="elevated" hover>
            <EnhancedCardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-gray-600 text-sm font-medium">문화 교육</h3>
                  <p className="text-3xl font-bold text-korean-blue">1,250+</p>
                  <p className="text-korean-blue text-sm mt-1">기업 교육 완료</p>
                </div>
                <div className="p-3 bg-korean-blue/10 rounded-lg">
                  <Users className="h-8 w-8 text-korean-blue" />
                </div>
              </div>
            </EnhancedCardContent>
          </EnhancedCard>
        </div>

        {/* Enhanced 국가별 문화 가이드 */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">국가별 비즈니스 문화 가이드</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              전 세계 주요 교역국의 비즈니스 문화와 관습을 이해하여 성공적인 글로벌 비즈니스를 시작하세요
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {cultureGuides.map((guide, index) => (
              <EnhancedCard key={index} variant="elevated" hover className="group">
                <EnhancedCardHeader>
                  <div className="flex items-center gap-4">
                    <div className="text-4xl bg-gray-100 p-3 rounded-xl group-hover:scale-110 transition-transform duration-200">
                      {guide.flag}
                    </div>
                    <div>
                      <EnhancedCardTitle className="text-xl group-hover:text-purple-600 transition-colors">
                        {guide.country}
                      </EnhancedCardTitle>
                      <EnhancedCardDescription className="text-base">
                        {guide.businessStyle}
                      </EnhancedCardDescription>
                    </div>
                  </div>
                </EnhancedCardHeader>

                <EnhancedCardContent>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold mb-3 flex items-center">
                        <MessageSquare className="h-4 w-4 mr-2 text-purple-600" />
                        소통 특성
                      </h4>
                      <ul className="text-sm text-gray-600 space-y-2">
                        {guide.communication.map((item, i) => (
                          <li key={i} className="flex items-start">
                            <span className="text-purple-600 mr-2">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-green-50 p-4 rounded-lg">
                        <h4 className="font-semibold mb-3 text-green-700 flex items-center">
                          <CheckCircle className="h-4 w-4 mr-2" />
                          해야 할 것
                        </h4>
                        <ul className="text-sm space-y-2">
                          {guide.doAndDont.do.map((item, i) => (
                            <li key={i} className="flex items-start">
                              <CheckCircle className="h-3 w-3 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-red-50 p-4 rounded-lg">
                        <h4 className="font-semibold mb-3 text-red-700 flex items-center">
                          <XCircle className="h-4 w-4 mr-2" />
                          피해야 할 것
                        </h4>
                        <ul className="text-sm space-y-2">
                          {guide.doAndDont.dont.map((item, i) => (
                            <li key={i} className="flex items-start">
                              <XCircle className="h-3 w-3 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-4 rounded-lg">
                      <h4 className="font-semibold mb-2 flex items-center text-purple-700">
                        <Lightbulb className="h-4 w-4 mr-2" />
                        핵심 팁
                      </h4>
                      <p className="text-sm text-gray-700">{guide.tips}</p>
                    </div>
                  </div>
                </EnhancedCardContent>
              </EnhancedCard>
            ))}
          </div>
        </div>

        {/* Enhanced 문화적 팁 */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">글로벌 비즈니스 실전 팁</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              문화적 차이를 극복하고 성공적인 글로벌 비즈니스를 위한 실용적인 가이드
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {culturalTips.map((tip, index) => (
              <EnhancedCard key={index} variant="bordered" hover className="group">
                <EnhancedCardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-3xl p-3 bg-purple-100 rounded-xl group-hover:bg-purple-200 transition-colors">
                      {tip.icon}
                    </div>
                    <EnhancedCardTitle className="group-hover:text-purple-600 transition-colors">
                      {tip.category}
                    </EnhancedCardTitle>
                  </div>
                  <ul className="space-y-3">
                    {tip.tips.map((item, i) => (
                      <li key={i} className="text-sm flex items-start">
                        <CheckCircle className="h-4 w-4 text-purple-600 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </EnhancedCardContent>
              </EnhancedCard>
            ))}
          </div>
        </div>

        {/* Enhanced 주요 휴일 정보 */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">주요 국가별 휴일 정보</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              비즈니스 일정 계획 시 고려해야 할 주요 국가별 휴일과 영향을 확인하세요
            </p>
          </div>
          <EnhancedCard variant="elevated">
            <EnhancedCardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-purple-50 to-blue-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-2" />
                          국가
                        </div>
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-2" />
                          주요 휴일
                        </div>
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">기간</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">비즈니스 영향</th>
                    </tr>
                  </thead>
                  <tbody>
                    {holidays.map((holiday, index) => (
                      <tr key={index} className="border-t border-gray-100 hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 font-medium text-gray-900">{holiday.country}</td>
                        <td className="px-6 py-4 text-gray-700">{holiday.holiday}</td>
                        <td className="px-6 py-4 text-gray-600">{holiday.date}</td>
                        <td className="px-6 py-4">
                          <span className="bg-yellow-100 text-yellow-800 text-xs px-3 py-1 rounded-full font-medium">
                            {holiday.impact}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </EnhancedCardContent>
          </EnhancedCard>
        </div>

        {/* Enhanced 문화 교육 안내 */}
        <div className="relative bg-gradient-to-r from-purple-600 via-purple-700 to-purple-600 rounded-2xl p-12 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-pulse"></div>
            <div className="absolute bottom-10 right-10 w-32 h-32 bg-white/5 rounded-full animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-white/10 rounded-full animate-pulse delay-500"></div>
          </div>
          <div className="relative z-10 text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-white/20 rounded-full">
                <BookOpen className="h-12 w-12 text-white" />
              </div>
            </div>
            <h3 className="text-4xl font-bold mb-6">맞춤형 문화 교육 프로그램</h3>
            <p className="text-xl mb-10 opacity-90 leading-relaxed">
              전문 강사진과 함께하는 국가별 맞춤 문화 교육으로 글로벌 비즈니스 성공률을 극대화하세요. 실무에 바로 적용 가능한 문화 인텔리전스를 습득하고 국제 시장에서 경쟁력을 확보하세요.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <EnhancedButton
                size="lg"
                className="bg-white text-purple-700 hover:bg-gray-100 min-w-[180px]"
              >
                <Users className="h-5 w-5 mr-2" />
                1:1 문화 코칭
              </EnhancedButton>
              <EnhancedButton
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-purple-700 min-w-[180px]"
              >
                <Target className="h-5 w-5 mr-2" />
                팀 단위 교육
              </EnhancedButton>
              <EnhancedButton
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-purple-700 min-w-[180px]"
              >
                <BookOpen className="h-5 w-5 mr-2" />
                온라인 과정
              </EnhancedButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}