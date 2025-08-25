"use client"

import Image from "next/image"
import Link from "next/link"
import { Twitter, Instagram, Facebook } from "lucide-react"

const navLinks = [
  { href: "#value-props", label: "SnapFigの特徴" },
  { href: "#use-cases", label: "利用シーン" },
  { href: "#pricing", label: "料金プラン" },
  { href: "#faq", label: "よくある質問" },
]

const legalLinks = [
    { href: "#", label: "プライバシーポリシー" },
    { href: "#", label: "特定商取引法に基づく表記" },
    { href: "#", label: "利用規約" },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const sectionId = href.substring(1)
    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
          
          {/* About Section */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" passHref>
              <Image
                src="/snapfig-logo.png"
                alt="SnapFig Logo"
                width={120}
                height={34}
                className="brightness-0 invert"
                quality={90}
                sizes="120px"
              />
            </Link>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-gray-400 leading-relaxed max-w-xs">
              大切な思い出を、AIで世界にひとつのフィギュアに。
            </p>
          </div>

          {/* Site Links */}
          <div>
            <h3 className="font-semibold text-white tracking-wider text-sm sm:text-base mb-3 sm:mb-4">サイトマップ</h3>
            <ul className="space-y-2 sm:space-y-3">
              {navLinks.map(link => (
                <li key={link.href}>
                  <a href={link.href} onClick={(e) => scrollToSection(e, link.href)} className="hover:text-brand-lime transition-colors text-sm sm:text-base block py-1">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Legal Links */}
          <div>
            <h3 className="font-semibold text-white tracking-wider text-sm sm:text-base mb-3 sm:mb-4">規約等</h3>
            <ul className="space-y-2 sm:space-y-3">
              {legalLinks.map(link => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-brand-lime transition-colors text-sm sm:text-base block py-1">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="font-semibold text-white tracking-wider text-sm sm:text-base mb-3 sm:mb-4">フォローする</h3>
            <div className="flex space-x-3 sm:space-x-4">
              <a href="#" className="text-gray-400 hover:text-brand-lime transition-colors p-1">
                <Twitter size={20} className="sm:w-6 sm:h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-brand-lime transition-colors p-1">
                <Instagram size={20} className="sm:w-6 sm:h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-brand-lime transition-colors p-1">
                <Facebook size={20} className="sm:w-6 sm:h-6" />
              </a>
            </div>
          </div>

        </div>

        <div className="mt-8 sm:mt-12 lg:mt-16 border-t border-gray-800 pt-6 sm:pt-8 text-center">
          <p className="text-xs sm:text-sm text-gray-500">&copy; {currentYear} SnapFig. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  )
}
