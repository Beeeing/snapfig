"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { AlertCircle, ShoppingCart, UploadCloud, CheckCircle, Loader2 } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function OrderSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null
    message: string
  }>({ type: null, message: '' })
  const [selectedPhoto, setSelectedPhoto] = useState<File | null>(null)

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedPhoto(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus({ type: null, message: '' })

    try {
      const formData = new FormData(e.currentTarget)
      
      const response = await fetch('/api/order', {
        method: 'POST',
        body: formData,
      })

      const result = await response.json()

      if (response.ok) {
        setSubmitStatus({
          type: 'success',
          message: result.message || 'ご注文を承りました。確認メールをお送りしましたのでご確認ください。'
        })
        // Reset form
        e.currentTarget.reset()
        setSelectedPhoto(null)
      } else {
        setSubmitStatus({
          type: 'error',
          message: result.error || 'エラーが発生しました。'
        })
      }
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message: 'ネットワークエラーが発生しました。しばらく時間をおいて再度お試しください。'
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="order-section" className="py-12 sm:py-16 lg:py-24 bg-brand-turquoise/10">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-800 mb-4 sm:mb-6">
              <span className="text-brand-turquoise">SnapFig</span>を注文する
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              写真1枚で、あなただけのオリジナルフィギュアを手に入れよう！
            </p>
            <p className="mt-4 sm:mt-6 font-bold text-lg sm:text-xl lg:text-2xl text-red-500 animate-pulse">
              【残りわずか】今月分は限定生産です！
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white p-4 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl lg:rounded-3xl shadow-xl space-y-4 sm:space-y-6"
          >
            <div className="space-y-2 sm:space-y-3">
              <Label htmlFor="name" className="text-base sm:text-lg font-semibold">お名前</Label>
              <Input 
                id="name" 
                name="name" 
                type="text" 
                placeholder="例: 山田 太郎" 
                required 
                className="py-4 sm:py-5 lg:py-6 text-base sm:text-lg"
              />
            </div>

            <div className="space-y-2 sm:space-y-3">
              <Label htmlFor="email" className="text-base sm:text-lg font-semibold">メールアドレス</Label>
              <Input 
                id="email" 
                name="email" 
                type="email" 
                placeholder="例: snapfig@example.com" 
                required 
                className="py-4 sm:py-5 lg:py-6 text-base sm:text-lg"
              />
            </div>

            <div className="space-y-2 sm:space-y-3">
              <Label htmlFor="email-confirm" className="text-base sm:text-lg font-semibold">メールアドレス（確認）</Label>
              <Input 
                id="email-confirm" 
                name="emailConfirm" 
                type="email" 
                placeholder="例: snapfig@example.com" 
                required 
                className="py-4 sm:py-5 lg:py-6 text-base sm:text-lg"
              />
            </div>

            <div className="space-y-2 sm:space-y-3">
              <Label htmlFor="photo" className="text-base sm:text-lg font-semibold">写真アップロード</Label>
              <div 
                className="border-2 border-dashed border-gray-300 rounded-md sm:rounded-lg p-4 sm:p-6 lg:p-8 text-center cursor-pointer hover:border-brand-turquoise bg-gray-50 hover:bg-gray-100 transition-all duration-200"
                onClick={() => document.getElementById('photo')?.click()}
              >
                <UploadCloud className="mx-auto h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12 text-gray-400" />
                <p className="mt-2 sm:mt-3 text-sm sm:text-base lg:text-lg text-gray-600">
                  {selectedPhoto ? selectedPhoto.name : 'クリックしてファイルを選択'}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-gray-500">
                  JPG, PNG, HEIC対応
                </p>
                <Input 
                  id="photo" 
                  name="photo" 
                  type="file" 
                  accept="image/*"
                  required 
                  className="hidden" 
                  onChange={handlePhotoChange}
                />
              </div>
            </div>

            <div className="space-y-2 sm:space-y-3">
              <Label htmlFor="notes" className="text-base sm:text-lg font-semibold">ご要望・その他</Label>
              <Textarea 
                id="notes" 
                name="notes" 
                placeholder="（任意）服装やポーズに関するご希望、その他特記事項があればご記入ください。" 
                rows={4}
                className="text-base sm:text-lg"
              />
            </div>

            {submitStatus.type && (
              <Alert className={`${
                submitStatus.type === 'success' 
                  ? 'border-green-500 bg-green-50' 
                  : 'border-red-500 bg-red-50'
              }`}>
                {submitStatus.type === 'success' ? (
                  <CheckCircle className="h-5 w-5 text-green-600" />
                ) : (
                  <AlertCircle className="h-5 w-5 text-red-600" />
                )}
                <AlertTitle className={`font-bold ${
                  submitStatus.type === 'success' ? 'text-green-700' : 'text-red-700'
                }`}>
                  {submitStatus.type === 'success' ? '送信完了' : 'エラー'}
                </AlertTitle>
                <AlertDescription className={`${
                  submitStatus.type === 'success' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {submitStatus.message}
                </AlertDescription>
              </Alert>
            )}

            <Alert className="border-brand-lime bg-brand-lime/10">
              <AlertCircle className="h-5 w-5 text-brand-lime-darker" />
              <AlertTitle className="font-bold text-brand-lime-darker">お支払いについて</AlertTitle>
              <AlertDescription className="text-brand-lime-darker">
                フォーム送信後、ご入力のメールアドレス宛にSTORES決済用のリンクをお送りします。
                決済完了をもって正式なご注文受付となります。
              </AlertDescription>
            </Alert>

            <Button
              type="submit"
              size="lg"
              className="w-full bg-brand-lime hover:bg-brand-lime/90 text-gray-900 font-bold text-lg sm:text-xl lg:text-2xl py-4 sm:py-6 lg:py-7 shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 sm:mr-3 h-5 w-5 sm:h-6 sm:w-6 animate-spin" />
                  送信中...
                </>
              ) : (
                <>
                  <ShoppingCart className="mr-2 sm:mr-3 h-5 w-5 sm:h-6 sm:w-6" />
                  注文を確定する
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
