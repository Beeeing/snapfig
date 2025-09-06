"use client"

import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"

const galleryItems = [
  {
    beforeSrc: "/smiling-woman.png",
    afterSrc: "/3d-smiling-woman-figurine.png",
    alt: "人物フィギュア",
    description: "笑顔の女性がキュートなフィギュアに変身",
  },
  {
    beforeSrc: "/cute-corgi.png",
    afterSrc: "/cute-corgi-figurine.png",
    alt: "ペットフィギュア",
    description: "愛らしいコーギーの魅力をそのまま再現",
  },
  {
    beforeSrc: "/cosplay-before-figurine.png",
    afterSrc: "/cosplay-figurine.png",
    alt: "コスプレフィギュア",
    description: "お気に入りのコスプレ姿を立体化",
  },
]

export default function GallerySection() {
  return (
    <section id="gallery-section" className="py-12 sm:py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-3 sm:mb-4 text-gray-800">
            驚きの<span className="text-brand-turquoise">仕上がり</span>をご覧ください
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            「こんなカワイイデザインに！」あなたの写真も、こんな素敵なフィギュアに。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {galleryItems.map((item, index) => (
            <Card key={index} className="shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <CardContent className="p-6 lg:p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="text-center flex-1">
                    <p className="font-semibold mb-3 text-gray-700 text-sm lg:text-base">
                      写真
                    </p>
                    <div className="relative">
                      <Image
                        src={item.beforeSrc || "/placeholder.svg"}
                        alt={`${item.alt} - Before`}
                        width={200}
                        height={200}
                        className="rounded-lg object-cover aspect-square mx-auto w-full max-w-[160px] lg:max-w-[180px]"
                        quality={90}
                        sizes="(max-width: 768px) 160px, 180px"
                      />
                    </div>
                  </div>
                  <div className="mx-4">
                    <ArrowRight className="text-brand-turquoise w-6 h-6 lg:w-8 lg:h-8" />
                  </div>
                  <div className="text-center flex-1">
                    <p className="font-semibold mb-3 text-gray-700 text-sm lg:text-base">
                      フィギュア
                    </p>
                    <div className="relative">
                      <Image
                        src={item.afterSrc || "/placeholder.svg"}
                        alt={`${item.alt} - After`}
                        width={200}
                        height={200}
                        className="rounded-lg object-cover aspect-square mx-auto w-full max-w-[160px] lg:max-w-[180px]"
                        quality={90}
                        sizes="(max-width: 768px) 160px, 180px"
                      />
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="font-bold text-gray-800 text-lg mb-2">
                    {item.alt}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {item.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
