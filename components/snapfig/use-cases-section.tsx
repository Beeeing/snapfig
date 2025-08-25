import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Gift, User, Heart, PawPrint } from "lucide-react"

const useCases = [
  {
    icon: <Gift className="h-8 w-8 text-brand-turquoise" />,
    title: "大切な人へのギフトに",
    description:
      "誕生日や記念日のサプライズプレゼントとして。世界に一つの贈り物は、きっと忘れられない思い出になります。",
    imageSrc: "/gift-figurine-scene.png",
  },
  {
    icon: <User className="h-8 w-8 text-brand-turquoise" />,
    title: "自分へのご褒美に",
    description:
      "お気に入りのアバターや、理想の自分をフィギュアに。デスクに飾れば、毎日のモチベーションがアップします。",
    imageSrc: "/desk-figurine-motivation.png",
  },
  {
    icon: <Heart className="h-8 w-8 text-brand-turquoise" />,
    title: "思い出を形に",
    description:
      "結婚式や旅行など、特別な瞬間の服装やポーズをそのままフィギュアに。色褪せない思い出を、いつでもそばに。",
    imageSrc: "/wedding-memory-figurine.png",
  },
  {
    icon: <PawPrint className="h-8 w-8 text-brand-turquoise" />,
    title: "愛するペットを再現",
    description: "かわいいペットの姿を、いつでも撫でられるフィギュアに。虹の橋を渡った子のメモリアルとしても。",
    imageSrc: "/cute-corgi-figurine.png",
  },
]

export default function UseCasesSection() {
  return (
    <section id="use-cases" className="py-12 sm:py-16 lg:py-20 xl:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-center mb-8 sm:mb-12 lg:mb-16 text-gray-800">
          <span className="text-brand-turquoise">SnapFig</span>は、こんなシーンで選ばれています
        </h2>
        <div className="flex overflow-x-auto sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 pb-4 sm:pb-0">
          {useCases.map((useCase) => (
            <Card
              key={useCase.title}
              className="flex-shrink-0 w-72 sm:w-auto shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={useCase.imageSrc || "/placeholder.svg"}
                  alt={useCase.title}
                  fill
                  className="object-cover transition-transform duration-300 hover:scale-105"
                  quality={85}
                  sizes="(max-width: 640px) 288px, (max-width: 1024px) 300px, (max-width: 1280px) 350px, 400px"
                />
              </div>
              <CardContent className="p-4 sm:p-5 lg:p-6">
                <div className="flex items-center mb-3 sm:mb-4">
                  <div className="bg-brand-lime/20 rounded-full p-2 sm:p-2.5 mr-3 sm:mr-4 flex-shrink-0">{useCase.icon}</div>
                  <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-800 leading-tight">{useCase.title}</h3>
                </div>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{useCase.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
