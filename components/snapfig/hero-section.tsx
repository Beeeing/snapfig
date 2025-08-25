"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Sparkles, ShoppingCart } from "lucide-react"

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-brand-turquoise/10">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        {/* Floating circles */}
        <div className="absolute top-[5%] left-[10%] w-24 h-24 bg-brand-lime/30 rounded-full animate-float blur-sm" style={{ animationDelay: "0s" }} />
        <div className="absolute top-[20%] right-[15%] w-20 h-20 bg-brand-turquoise/30 rounded-full animate-float blur-sm" style={{ animationDelay: "1s" }} />
        <div className="absolute bottom-[15%] left-[20%] w-32 h-32 bg-brand-lime/30 rounded-full animate-float blur-sm" style={{ animationDelay: "2s" }} />
        
        {/* Rotating circles */}
        <div className="absolute top-[30%] right-[25%] w-72 h-72 border-4 border-brand-turquoise/40 rounded-full animate-rotate-slow blur-[2px]" />
        <div className="absolute bottom-[20%] left-[15%] w-56 h-56 border-4 border-brand-lime/40 rounded-full animate-rotate-slow blur-[2px]" style={{ animationDirection: "reverse" }} />
        
        {/* Additional decorative elements */}
        <div className="absolute top-[40%] left-[40%] w-16 h-16 bg-brand-turquoise/20 rotate-45 animate-pulse-scale blur-sm" />
        <div className="absolute bottom-[30%] right-[35%] w-20 h-20 bg-brand-lime/20 rotate-45 animate-pulse-scale blur-sm" style={{ animationDelay: "1.5s" }} />
      </div>

      <div className="absolute top-1/2 right-0 transform -translate-y-1/2 translate-x-1/2 sm:translate-x-1/3 w-[60vw] h-[60vw] sm:w-[50vw] sm:h-[50vw] lg:w-[40vw] lg:h-[40vw] max-w-lg max-h-lg bg-brand-turquoise/30 rounded-full animate-pulse-scale blur-sm" />
      
      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div
            className="text-left animate-fade-in-up lg:order-1"
            style={{ animationDelay: "0.2s", animationFillMode: "backwards" }}
          >
            <div className="inline-block bg-brand-lime/90 rounded-full px-3 sm:px-4 py-2 mb-4 sm:mb-6">
              <p className="text-sm sm:text-base lg:text-lg font-bold text-gray-900">#SnapFig で話題沸騰中</p>
            </div>
            <h1 className="mt-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-800 tracking-tight leading-tight">
              大切な思い出を<br/>
              <span className="text-brand-turquoise">AIでフィギュアに。</span>
            </h1>
            <p className="mt-4 sm:mt-6 text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl leading-relaxed">
              あなたの大切な一枚が、AI技術で世界にひとつのオリジナル3Dフィギュアに。最新技術で、思い出をもっと身近に、もっと特別に。
            </p>
            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Button
                size="lg"
                className="bg-brand-lime hover:bg-brand-lime/90 text-gray-900 font-bold text-base sm:text-lg w-full sm:w-auto px-6 sm:px-8 lg:px-10 py-4 sm:py-5 lg:py-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                onClick={() => document.getElementById("order-section")?.scrollIntoView({ behavior: "smooth" })}
              >
                <ShoppingCart className="mr-2 sm:mr-3 h-5 w-5 sm:h-6 sm:w-6" />
                今すぐ注文する
              </Button>
            </div>
            <p className="text-brand-turquoise font-semibold text-base sm:text-lg lg:text-xl mt-4 sm:mt-6">写真1枚で、あなただけのフィギュアを。</p>
          </div>
          <div
            className="lg:order-2 mt-8 lg:mt-0 animate-fade-in-up relative z-10"
            style={{ animationDelay: "0.4s", animationFillMode: "backwards" }}
          >
            <div className="relative">
              <Image
                src="/person-holding-3d-figurine.png"
                alt="SnapFig AIでオリジナル3Dフィギュア作成 - 写真1枚からパーソナルフィギュアを手に持つ様子"
                width={600}
                height={450}
                className="rounded-xl sm:rounded-2xl shadow-2xl mx-auto object-cover w-full h-auto max-w-md sm:max-w-lg lg:max-w-full"
                priority
                quality={90}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
                loading="eager"
                placeholder="blur"
                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
