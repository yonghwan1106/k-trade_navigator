'use client';

import { useState } from 'react';
import { claudeServices } from '@/lib/claude';
import { EnhancedCard, EnhancedCardContent, EnhancedCardHeader, EnhancedCardTitle, EnhancedCardDescription } from '@/components/ui/enhanced-card';
import { EnhancedButton } from '@/components/ui/enhanced-button';
import { Globe, MapPin, Users, TrendingUp, Star, Search, Filter, Zap } from 'lucide-react';

export default function BuyersPage() {
  const [isMatching, setIsMatching] = useState(false);
  const [matchingResult, setMatchingResult] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedFilters, setSelectedFilters] = useState({
    region: '',
    category: '',
    volume: ''
  });
  const [showFilters, setShowFilters] = useState(false);

  const handleBuyerMatching = async () => {
    setIsMatching(true);
    try {
      const result = await claudeServices.findBuyers(
        '한국 중소기업 제품 (IT, 화장품, 전자제품, 생활용품)',
        ['북미', '유럽', '동남아시아']
      );
      setMatchingResult(result.response || result.error || '매칭 결과를 가져올 수 없습니다.');
    } catch (error) {
      setMatchingResult('매칭 서비스에 일시적인 문제가 발생했습니다.');
    } finally {
      setIsMatching(false);
    }
  };

  const handleDatabaseView = () => {
    alert('바이어 데이터베이스 기능은 준비 중입니다. 곧 출시될 예정입니다!');
  };

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      alert('검색어를 입력해주세요.');
      return;
    }

    // Filter buyers based on search query
    const searchResults = topBuyers.filter(buyer =>
      buyer.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      buyer.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      buyer.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    alert(`"${searchQuery}"에 대한 검색 결과: ${searchResults.length}개의 바이어를 찾았습니다.`);
  };

  const handleFilterChange = (filterType: string, value: string) => {
    setSelectedFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const clearFilters = () => {
    setSelectedFilters({
      region: '',
      category: '',
      volume: ''
    });
  };

  const applyFilters = () => {
    const activeFilters = Object.entries(selectedFilters).filter(([key, value]) => value !== '');
    if (activeFilters.length === 0) {
      alert('적용할 필터를 선택해주세요.');
      return;
    }

    let filteredBuyers = [...topBuyers];

    if (selectedFilters.region) {
      filteredBuyers = filteredBuyers.filter(buyer => buyer.country === selectedFilters.region);
    }
    if (selectedFilters.category) {
      filteredBuyers = filteredBuyers.filter(buyer => buyer.category === selectedFilters.category);
    }
    if (selectedFilters.volume) {
      // Simple volume filter logic
      filteredBuyers = filteredBuyers.filter(buyer => {
        const volume = parseFloat(buyer.volume.replace('$', '').replace('M', ''));
        if (selectedFilters.volume === 'high') return volume >= 3;
        if (selectedFilters.volume === 'medium') return volume >= 1.5 && volume < 3;
        if (selectedFilters.volume === 'low') return volume < 1.5;
        return true;
      });
    }

    alert(`필터 적용 결과: ${filteredBuyers.length}개의 바이어를 찾았습니다.`);
    setShowFilters(false);
  };

  const regions = [
    {
      name: "북미",
      countries: ["미국", "캐나다", "멕시코"],
      buyers: 1247,
      trend: "+12%",
      description: "IT, 자동차, 화장품 분야의 바이어가 활발히 활동 중"
    },
    {
      name: "유럽",
      countries: ["독일", "프랑스", "영국", "이탈리아"],
      buyers: 892,
      trend: "+8%",
      description: "친환경 제품과 프리미엄 브랜드에 대한 수요 증가"
    },
    {
      name: "동남아시아",
      countries: ["싱가포르", "태국", "베트남", "인도네시아"],
      buyers: 654,
      trend: "+25%",
      description: "전자제품, 생활용품, 패션 분야 바이어 급증"
    },
    {
      name: "중동",
      countries: ["UAE", "사우디아라비아", "카타르"],
      buyers: 423,
      trend: "+18%",
      description: "럭셔리 상품과 건설자재 분야에서 높은 관심"
    }
  ];

  const topBuyers = [
    {
      company: "GlobalTech Solutions",
      country: "미국",
      category: "전자제품",
      volume: "$2.5M",
      established: "2019년부터 거래",
      rating: 5
    },
    {
      company: "EuroFashion Group",
      country: "독일",
      category: "패션/의류",
      volume: "$1.8M",
      established: "2020년부터 거래",
      rating: 4
    },
    {
      company: "Asian Beauty Corp",
      country: "싱가포르",
      category: "화장품",
      volume: "$3.2M",
      established: "2018년부터 거래",
      rating: 5
    },
    {
      company: "Middle East Trading",
      country: "UAE",
      category: "건설자재",
      volume: "$4.1M",
      established: "2021년부터 거래",
      rating: 4
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <div className="container mx-auto px-4 py-8">
        {/* Enhanced Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-gradient-to-r from-korean-blue to-blue-700 rounded-full">
              <Globe className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-korean-blue to-blue-700 bg-clip-text text-transparent">
            글로벌 바이어 네트워크
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            AI 기반 지능형 매칭 시스템으로 전 세계 검증된 바이어들과 연결하여 수출 기회를 극대화하세요
          </p>

          {/* Search and Filter Bar */}
          <div className="mt-8 max-w-2xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  placeholder="상품명, 국가, 업종을 검색하세요..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-korean-blue focus:border-transparent"
                />
              </div>
              <EnhancedButton
                variant="outline"
                className="whitespace-nowrap"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter className="h-4 w-4 mr-2" />
                필터
              </EnhancedButton>
              <EnhancedButton
                variant="gradient"
                onClick={handleSearch}
              >
                <Search className="h-4 w-4 mr-2" />
                검색
              </EnhancedButton>
            </div>

            {/* Filter Panel */}
            {showFilters && (
              <div className="mt-4 p-6 bg-white border border-gray-200 rounded-lg shadow-lg">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">지역</label>
                    <select
                      value={selectedFilters.region}
                      onChange={(e) => handleFilterChange('region', e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-korean-blue focus:border-transparent"
                    >
                      <option value="">모든 지역</option>
                      <option value="미국">미국</option>
                      <option value="독일">독일</option>
                      <option value="싱가포르">싱가포르</option>
                      <option value="UAE">UAE</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">카테고리</label>
                    <select
                      value={selectedFilters.category}
                      onChange={(e) => handleFilterChange('category', e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-korean-blue focus:border-transparent"
                    >
                      <option value="">모든 카테고리</option>
                      <option value="전자제품">전자제품</option>
                      <option value="패션/의류">패션/의류</option>
                      <option value="화장품">화장품</option>
                      <option value="건설자재">건설자재</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">거래 규모</label>
                    <select
                      value={selectedFilters.volume}
                      onChange={(e) => handleFilterChange('volume', e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-korean-blue focus:border-transparent"
                    >
                      <option value="">모든 규모</option>
                      <option value="high">고액 ($3M+)</option>
                      <option value="medium">중간 ($1.5M-$3M)</option>
                      <option value="low">소액 ($1.5M 미만)</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end gap-3">
                  <EnhancedButton variant="outline" onClick={clearFilters}>
                    초기화
                  </EnhancedButton>
                  <EnhancedButton variant="gradient" onClick={applyFilters}>
                    필터 적용
                  </EnhancedButton>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Enhanced 통계 카드 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <EnhancedCard variant="gradient" className="text-white">
            <EnhancedCardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-white/80 text-sm font-medium">총 등록 바이어</h3>
                  <p className="text-3xl font-bold">3,216</p>
                  <p className="text-white/70 text-sm mt-1">+15% 이번 달</p>
                </div>
                <div className="p-3 bg-white/20 rounded-lg">
                  <Users className="h-8 w-8 text-white" />
                </div>
              </div>
            </EnhancedCardContent>
          </EnhancedCard>

          <EnhancedCard variant="elevated" hover>
            <EnhancedCardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-gray-600 text-sm font-medium">활성 바이어</h3>
                  <p className="text-3xl font-bold text-green-600">2,847</p>
                  <p className="text-green-600 text-sm mt-1">+8% 이번 달</p>
                </div>
                <div className="p-3 bg-green-100 rounded-lg">
                  <Zap className="h-8 w-8 text-green-600" />
                </div>
              </div>
            </EnhancedCardContent>
          </EnhancedCard>

          <EnhancedCard variant="bordered" hover>
            <EnhancedCardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-gray-600 text-sm font-medium">신규 등록</h3>
                  <p className="text-3xl font-bold text-korean-blue">156</p>
                  <p className="text-korean-blue text-sm mt-1">이번 주</p>
                </div>
                <div className="p-3 bg-korean-blue/10 rounded-lg">
                  <TrendingUp className="h-8 w-8 text-korean-blue" />
                </div>
              </div>
            </EnhancedCardContent>
          </EnhancedCard>

          <EnhancedCard variant="elevated" hover>
            <EnhancedCardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-gray-600 text-sm font-medium">성사 거래</h3>
                  <p className="text-3xl font-bold text-purple-600">$24.7M</p>
                  <p className="text-purple-600 text-sm mt-1">이번 달</p>
                </div>
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Star className="h-8 w-8 text-purple-600" />
                </div>
              </div>
            </EnhancedCardContent>
          </EnhancedCard>
        </div>

        {/* Enhanced 지역별 바이어 현황 */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">지역별 바이어 현황</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              전 세계 주요 지역별 바이어 현황과 시장 트렌드를 확인하세요
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {regions.map((region, index) => (
              <EnhancedCard key={index} variant="elevated" hover className="group">
                <EnhancedCardHeader>
                  <div className="flex justify-between items-start">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-korean-blue/10 rounded-lg group-hover:bg-korean-blue/20 transition-colors">
                        <MapPin className="h-6 w-6 text-korean-blue" />
                      </div>
                      <EnhancedCardTitle className="group-hover:text-korean-blue transition-colors">
                        {region.name}
                      </EnhancedCardTitle>
                    </div>
                    <span className="text-sm bg-green-100 text-green-800 px-3 py-1 rounded-full font-medium">
                      {region.trend}
                    </span>
                  </div>
                </EnhancedCardHeader>
                <EnhancedCardContent>
                  <div className="mb-4">
                    <div className="flex items-baseline space-x-2">
                      <p className="text-3xl font-bold text-korean-blue">{region.buyers}</p>
                      <span className="text-gray-500 text-sm">명의 바이어</span>
                    </div>
                  </div>
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-2">
                      <span className="font-medium">주요 국가:</span>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {region.countries.map((country, idx) => (
                        <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-sm">
                          {country}
                        </span>
                      ))}
                    </div>
                  </div>
                  <EnhancedCardDescription className="mb-4">
                    {region.description}
                  </EnhancedCardDescription>
                  <EnhancedButton variant="outline" size="sm" className="w-full">
                    <Globe className="h-4 w-4 mr-2" />
                    {region.name} 바이어 보기
                  </EnhancedButton>
                </EnhancedCardContent>
              </EnhancedCard>
            ))}
          </div>
        </div>

        {/* Enhanced 주요 바이어 */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">주요 파트너 바이어</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              신뢰성이 검증된 글로벌 파트너들과 함께 성공적인 무역 거래를 이어가세요
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {topBuyers.map((buyer, index) => (
              <EnhancedCard key={index} variant="bordered" hover className="group">
                <EnhancedCardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start space-x-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-korean-blue to-blue-700 rounded-xl flex items-center justify-center text-white font-bold text-xl">
                        {buyer.company.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-gray-900 group-hover:text-korean-blue transition-colors">
                          {buyer.company}
                        </h3>
                        <div className="flex items-center space-x-2 mt-1">
                          <MapPin className="h-4 w-4 text-gray-400" />
                          <span className="text-gray-600">{buyer.country}</span>
                        </div>
                        <div className="flex items-center space-x-1 mt-2">
                          {[...Array(buyer.rating)].map((_, i) => (
                            <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                          ))}
                          <span className="text-sm text-gray-500 ml-2">({buyer.rating}.0)</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-korean-blue">{buyer.volume}</div>
                      <div className="text-sm text-gray-500">거래규모</div>
                    </div>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">카테고리:</span>
                      <span className="text-sm font-medium">{buyer.category}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">거래기간:</span>
                      <span className="text-sm font-medium">{buyer.established}</span>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <EnhancedButton size="sm" variant="outline" className="flex-1">
                      상세 정보
                    </EnhancedButton>
                    <EnhancedButton size="sm" variant="gradient" className="flex-1">
                      연락하기
                    </EnhancedButton>
                  </div>
                </EnhancedCardContent>
              </EnhancedCard>
            ))}
          </div>
        </div>

        {/* Enhanced 바이어 찾기 CTA */}
        <div className="relative bg-gradient-to-r from-korean-blue via-blue-700 to-korean-blue rounded-2xl p-12 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-pulse"></div>
            <div className="absolute bottom-10 right-10 w-32 h-32 bg-white/5 rounded-full animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-white/10 rounded-full animate-pulse delay-500"></div>
          </div>
          <div className="relative z-10 text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-white/20 rounded-full">
                <Search className="h-12 w-12 text-white" />
              </div>
            </div>
            <h3 className="text-4xl font-bold mb-6">새로운 바이어를 찾고 계신가요?</h3>
            <p className="text-xl mb-8 opacity-90 leading-relaxed">
              AI 기반 지능형 매칭 시스템을 통해 귀하의 제품과 비즈니스 목표에 최적화된 글로벌 바이어를 자동으로 발견하고 연결해드립니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <EnhancedButton
                onClick={handleBuyerMatching}
                loading={isMatching}
                size="lg"
                className="bg-white text-korean-blue hover:bg-gray-100 min-w-[220px]"
              >
                {!isMatching && <Zap className="h-5 w-5 mr-2" />}
                바이어 매칭 시작하기
              </EnhancedButton>
              <EnhancedButton
                onClick={handleDatabaseView}
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-korean-blue min-w-[220px]"
              >
                <Users className="h-5 w-5 mr-2" />
                바이어 데이터베이스 보기
              </EnhancedButton>
            </div>
          </div>
        </div>

        {/* Enhanced 매칭 결과 */}
        {matchingResult && (
          <div className="mt-12">
            <EnhancedCard variant="elevated" className="border-korean-blue/20">
              <EnhancedCardHeader>
                <div className="flex items-center justify-between">
                  <EnhancedCardTitle className="flex items-center text-korean-blue">
                    <div className="p-2 bg-korean-blue/10 rounded-lg mr-3">
                      <Zap className="h-6 w-6 text-korean-blue" />
                    </div>
                    AI 바이어 매칭 결과
                  </EnhancedCardTitle>
                  <EnhancedButton
                    onClick={() => setMatchingResult('')}
                    variant="ghost"
                    size="sm"
                  >
                    결과 닫기
                  </EnhancedButton>
                </div>
              </EnhancedCardHeader>
              <EnhancedCardContent>
                <div className="bg-gradient-to-r from-korean-blue/5 to-blue-50 p-6 rounded-lg">
                  <pre className="whitespace-pre-wrap text-sm leading-relaxed text-gray-800">
                    {matchingResult}
                  </pre>
                </div>
                <div className="mt-6 flex justify-center">
                  <EnhancedButton variant="gradient">
                    <Users className="h-4 w-4 mr-2" />
                    추천 바이어와 연락하기
                  </EnhancedButton>
                </div>
              </EnhancedCardContent>
            </EnhancedCard>
          </div>
        )}
      </div>
    </div>
  );
}