"use client"

export default function PricingIntroSection() {
  return (
    <section id="pricing" className="py-12 sm:py-16 lg:py-24 bg-brand-turquoise/5">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-800 mb-4 sm:mb-6">
              <span className="text-brand-turquoise">SnapFig</span>の料金
            </h2>
          </div>
          
          <div className="bg-white p-6 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-xl max-w-4xl mx-auto">
            <div className="text-center mb-6 sm:mb-8 lg:mb-12">
              <div className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-brand-turquoise mb-3 sm:mb-4 lg:mb-6">
                ¥4,980
              </div>
              <p className="text-lg sm:text-xl lg:text-2xl text-gray-700 font-semibold">
                高さ約7cm のオリジナルフィギュア
              </p>
            </div>
            
            <div className="bg-brand-turquoise/10 p-4 sm:p-6 lg:p-8 rounded-xl lg:rounded-2xl mb-6 sm:mb-8">
              <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800 mb-4 sm:mb-6 text-center">
                料金に含まれるもの
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 bg-brand-turquoise rounded-full flex-shrink-0"></div>
                  <span className="text-sm sm:text-base lg:text-lg text-gray-700">AI による3Dモデル作成</span>
                </div>
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 bg-brand-turquoise rounded-full flex-shrink-0"></div>
                  <span className="text-sm sm:text-base lg:text-lg text-gray-700">高品質3Dプリント</span>
                </div>
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 bg-brand-turquoise rounded-full flex-shrink-0"></div>
                  <span className="text-sm sm:text-base lg:text-lg text-gray-700">丁寧な仕上げ・塗装</span>
                </div>
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 bg-brand-turquoise rounded-full flex-shrink-0"></div>
                  <span className="text-sm sm:text-base lg:text-lg text-gray-700">専用ケース付き</span>
                </div>
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 bg-brand-turquoise rounded-full flex-shrink-0"></div>
                  <span className="text-sm sm:text-base lg:text-lg text-gray-700">全国送料無料</span>
                </div>
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 bg-brand-turquoise rounded-full flex-shrink-0"></div>
                  <span className="text-sm sm:text-base lg:text-lg text-gray-700">製作期間：約2-3週間</span>
                </div>
              </div>
            </div>
            
            <div className="bg-brand-lime/20 p-4 sm:p-6 lg:p-8 rounded-xl lg:rounded-2xl">
              <div className="flex items-center justify-center space-x-2 sm:space-x-3 mb-2 sm:mb-3">
                <span className="text-xl sm:text-2xl lg:text-3xl">🎯</span>
                <h4 className="text-base sm:text-lg lg:text-xl font-bold text-gray-800">特別価格</h4>
              </div>
              <p className="text-sm sm:text-base lg:text-lg text-gray-700 text-center leading-relaxed">
                通常価格 ¥6,980 から <strong className="text-brand-turquoise text-base sm:text-lg lg:text-xl">¥2,000 OFF</strong>
              </p>
              <p className="text-xs sm:text-sm text-gray-600 text-center mt-2 sm:mt-3">
                ※限定期間のキャンペーン価格です
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}