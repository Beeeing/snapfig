import { UploadCloud, ScanSearch, CuboidIcon as Cube, Printer, PackageCheck, ArrowDown } from "lucide-react"

const steps = [
  {
    icon: <UploadCloud className="h-10 w-10 sm:h-12 sm:w-12 text-brand-turquoise" />,
    title: "1. 写真アップロード",
    description: "お気に入りの写真を1枚選んで、専用フォームから簡単送信！",
  },
  {
    icon: <ScanSearch className="h-10 w-10 sm:h-12 sm:w-12 text-brand-turquoise" />,
    title: "2. AI解析処理",
    description: "最新AIがあなたの写真の特徴を解析します。",
  },
  {
    icon: <Cube className="h-10 w-10 sm:h-12 sm:w-12 text-brand-turquoise" />,
    title: "3. 3Dモデリング",
    description: "解析データから3DデータをAIが自動でモデリングします。",
  },
  {
    icon: <Printer className="h-10 w-10 sm:h-12 sm:w-12 text-brand-turquoise" />,
    title: "4. 3Dプリント",
    description: "最新鋭の3Dプリンターで、細部までこだわった精密造形。",
  },
  {
    icon: <PackageCheck className="h-10 w-10 sm:h-12 sm:w-12 text-brand-turquoise" />,
    title: "5. 完成・発送",
    description: "スピーディーに製作し、最短3日で発送！世界でひとつのフィギュアがご自宅へ。",
  },
]

export default function ProcessSection() {
  return (
    <section id="process-section" className="py-12 sm:py-16 lg:py-20 xl:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-center mb-8 sm:mb-12 lg:mb-16 xl:mb-20 text-gray-800">
          簡単<span className="text-brand-turquoise">5ステップ</span>でオリジナルフィギュアをGET！
        </h2>

        {/* Horizontal scroll on mobile, grid on desktop */}
        <div className="relative">
          {/* Dashed line for desktop */}
          <div
            className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-repeat-x bg-center -z-10"
            style={{ 
              backgroundImage: `linear-gradient(to right, #A8E6CF 50%, transparent 50%)`,
              backgroundSize: '20px 2px',
              width: '90%',
              transform: 'translateY(-50%)',
              marginLeft: '5%',
              marginRight: '5%',
            }}
          ></div>
          
          <div className="flex overflow-x-auto sm:grid sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6 lg:gap-8 pb-4 sm:pb-0">
            {steps.map((step, index) => (
              <div key={step.title} className="flex-shrink-0 w-64 sm:w-auto flex flex-col items-center text-center p-3 sm:p-4 lg:p-5">
                <div className="bg-brand-lime/20 rounded-full p-4 sm:p-5 lg:p-6 mb-3 sm:mb-4 lg:mb-5 relative z-10 bg-white shadow-sm">{step.icon}</div>
                <h3 className="text-base sm:text-lg lg:text-xl font-semibold mb-2 sm:mb-3 text-gray-800 px-1">{step.title}</h3>
                <p className="text-gray-600 text-sm sm:text-base lg:text-lg px-2 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
