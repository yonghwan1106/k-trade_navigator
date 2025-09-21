export function Footer() {
  return (
    <footer className="border-t bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">
              K-Trade Navigator
            </h3>
            <p className="text-sm text-gray-600">
              AI 기반 한국 중소기업 글로벌 진출 지원 플랫폼
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">서비스</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>바이어 매칭</li>
              <li>시장 분석</li>
              <li>문화 가이드</li>
              <li>AI 상담</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">지원</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>도움말</li>
              <li>문의하기</li>
              <li>개인정보처리방침</li>
              <li>이용약관</li>
            </ul>
          </div>
        </div>

        <div className="border-t pt-8 mt-8">
          <p className="text-center text-sm text-gray-600">
            © 2024 K-Trade Navigator. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}