"use client"

import { useState, useEffect } from "react"
import { PlayCircle, MessageCircle, Heart, Share2, Music2, ExternalLink, Loader2 } from "lucide-react"
import Image from "next/image"

// TikTok oEmbed APIのレスポンス型
interface TikTokOEmbedResponse {
  version: string
  type: string
  title: string
  author_name: string
  author_url: string
  width: number
  height: number
  html: string
  thumbnail_url: string
  thumbnail_width: number
  thumbnail_height: number
  provider_name: string
  provider_url: string
}

// TikTok動画の情報を管理
const tiktokVideos = [
  {
    id: "7542627092068830477",
    url: "https://www.tiktok.com/@koheiikeda1/video/7542627092068830477",
    username: "@koheiikeda1",
    description: "SnapFigで作ったオリジナルフィギュアが届きました！✨ クオリティが想像以上に高くて感動😍 #SnapFig #3Dフィギュア #オリジナルグッズ",
    thumbnail: "/tiktok-figurine-video.png",
    likes: "2.1K",
    comments: "45",
    shares: "23",
    music: "オリジナル楽曲 - SnapFig",
    avatar: "/diverse-user-avatars.png"
  }
]

export default function TiktokEmbedSection() {
  const [currentVideo, setCurrentVideo] = useState(0)
  const [isClient, setIsClient] = useState(false)
  const [videoData, setVideoData] = useState<TikTokOEmbedResponse | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [useEmbed, setUseEmbed] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)

  // TikTok oEmbed APIから動画データを取得
  const fetchTikTokData = async (videoUrl: string) => {
    setIsLoading(true)
    try {
      const response = await fetch(`/api/tiktok-oembed?url=${encodeURIComponent(videoUrl)}`)
      if (response.ok) {
        const data = await response.json()
        setVideoData(data)
      } else {
        console.log('oEmbed API failed, using fallback')
      }
    } catch (error) {
      console.log('Error fetching TikTok data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    setIsClient(true)
    
    // TikTok動画データを取得
    if (tiktokVideos[currentVideo]) {
      fetchTikTokData(tiktokVideos[currentVideo].url)
    }
    
    // 動画が1つしかない場合はインターバルを設定しない
    if (tiktokVideos.length > 1) {
      const interval = setInterval(() => {
        setCurrentVideo((prev) => (prev + 1) % tiktokVideos.length)
      }, 8000) // 8秒ごとに動画を切り替え

      return () => clearInterval(interval)
    }
  }, [currentVideo])

  const handleVideoClick = () => {
    if (useEmbed && videoData) {
      // 埋め込み表示の場合は再生状態を切り替え
      setIsPlaying(!isPlaying)
    } else {
      // 通常表示の場合はTikTokページを開く
      if (typeof window !== 'undefined') {
        window.open(tiktokVideos[currentVideo].url, '_blank', 'noopener,noreferrer')
      }
    }
  }

  const handlePlayInSite = () => {
    setUseEmbed(true)
    setIsPlaying(true)
  }

  const handleTikTokAccountClick = () => {
    if (typeof window !== 'undefined') {
      window.open('https://www.tiktok.com/@koheiikeda1', '_blank', 'noopener,noreferrer')
    }
  }

  if (!isClient) {
    return null // SSR時は何も表示しない
  }

  const video = tiktokVideos[currentVideo]

  return (
    <section className="py-8 sm:py-12 lg:py-16 bg-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6 sm:mb-8 lg:mb-10">
          <h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold mb-3 sm:mb-4 text-gray-800">
            <span className="text-brand-turquoise">#SnapFig</span> で話題沸騰中！TikTok投稿をチェック
          </h2>
          <button
            onClick={handleTikTokAccountClick}
            className="inline-flex items-center space-x-2 text-brand-turquoise hover:text-brand-turquoise/80 transition-colors font-semibold text-sm sm:text-base"
          >
            <span>@koheiikeda1 をフォロー</span>
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>

        <div className="max-w-xs sm:max-w-sm mx-auto bg-black rounded-xl shadow-xl overflow-hidden p-1 sm:p-1.5">
          {isLoading ? (
            /* ローディング表示 */
            <div className="relative aspect-[9/16] bg-gray-700 rounded-lg overflow-hidden flex items-center justify-center">
              <div className="text-center text-white">
                <Loader2 className="w-8 h-8 animate-spin mx-auto mb-2" />
                <p className="text-sm">動画を読み込み中...</p>
              </div>
            </div>
          ) : useEmbed && videoData ? (
            /* TikTok埋め込み表示 */
            <div className="relative aspect-[9/16] rounded-lg overflow-hidden bg-black">
              {isPlaying ? (
                /* TikTok iframe埋め込み */
                <iframe
                  src={`https://www.tiktok.com/embed/v2/${tiktokVideos[currentVideo].id}?autoplay=1&muted=0`}
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="rounded-lg"
                />
              ) : (
                /* プレビュー表示 */
                <div 
                  className="relative w-full h-full cursor-pointer group"
                  onClick={() => setIsPlaying(true)}
                >
                  <Image
                    src={videoData.thumbnail_url}
                    alt="TikTok Video Thumbnail"
                    fill
                    className="object-cover group-hover:opacity-80 transition-opacity"
                    quality={85}
                    sizes="(max-width: 640px) 320px, 384px"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
                    <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 group-hover:bg-white/30 transition-all transform group-hover:scale-110">
                      <PlayCircle className="w-16 h-16 text-white drop-shadow-lg" fill="white" />
                    </div>
                  </div>
                  <div className="absolute top-3 left-3">
                    <div className="bg-black/60 text-white px-2 py-1 rounded-full text-xs font-semibold">
                      サイト内で再生
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* フォールバック表示（従来のモックアップ） */
            <div 
              className="relative aspect-[9/16] bg-gray-700 rounded-lg overflow-hidden cursor-pointer group transition-transform hover:scale-[1.02]"
              onClick={handleVideoClick}
            >
              <Image
                src={videoData?.thumbnail_url || video.thumbnail}
                alt="TikTok Video Thumbnail"
                fill
                className="opacity-70 object-cover group-hover:opacity-80 transition-opacity"
                quality={85}
                sizes="(max-width: 640px) 320px, 384px"
              />
              
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-black/30 rounded-full p-2 group-hover:bg-black/40 transition-colors">
                  <PlayCircle className="w-14 h-14 sm:w-18 sm:h-18 text-white drop-shadow-lg" />
                </div>
              </div>

              {/* サイト内再生オプション */}
              <div className="absolute top-3 right-3">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handlePlayInSite()
                  }}
                  className="bg-brand-turquoise/90 hover:bg-brand-turquoise text-white px-2 py-1 rounded-full text-xs font-semibold transition-colors"
                >
                  ▶ サイト内再生
                </button>
              </div>

              {/* 動画インジケーター（複数動画がある場合のみ表示） */}
              {tiktokVideos.length > 1 && (
                <div className="absolute top-3 left-3">
                  <div className="flex space-x-1">
                    {tiktokVideos.map((_, index) => (
                      <div
                        key={index}
                        className={`w-2 h-2 rounded-full transition-colors ${
                          index === currentVideo ? 'bg-white' : 'bg-white/40'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* TikTok UI オーバーレイ */}
              <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 text-white bg-gradient-to-t from-black/70 via-black/40 to-transparent">
                <div className="flex items-end justify-between">
                  <div className="w-3/4 pr-2">
                    <p className="font-semibold text-xs sm:text-sm">
                      {videoData?.author_name || video.username}
                    </p>
                    <p className="text-xs sm:text-sm mt-1 line-clamp-2">
                      {videoData?.title || video.description}
                    </p>
                    <div className="flex items-center mt-1 sm:mt-1.5">
                      <Music2 className="w-2.5 h-2.5 sm:w-3 sm:h-3 mr-1 sm:mr-1.5 flex-shrink-0" />
                      <p className="text-xs truncate">{video.music}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-center space-y-2 sm:space-y-3">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white overflow-hidden mb-1">
                        <Image 
                          src={video.avatar} 
                          alt="Kohei Ikeda Avatar" 
                          width={40} 
                          height={40} 
                          className="object-cover"
                          quality={85}
                          sizes="40px"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col items-center">
                      <Heart className="w-5 h-5 sm:w-7 sm:h-7" fill="white" />
                      <span className="text-xs mt-0.5">{video.likes}</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <MessageCircle className="w-5 h-5 sm:w-7 sm:h-7" />
                      <span className="text-xs mt-0.5">{video.comments}</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <Share2 className="w-5 h-5 sm:w-7 sm:h-7" />
                      <span className="text-xs mt-0.5">{video.shares}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* クリック促進のオーバーレイ */}
              <div className="absolute inset-0 bg-transparent group-hover:bg-black/10 transition-colors" />
            </div>
          )}
        </div>

        <div className="text-center mt-4 sm:mt-6">
          <div className="space-y-2">
            {useEmbed && videoData ? (
              <div className="space-y-1">
                {isPlaying ? (
                  <p className="text-xs sm:text-sm text-green-600 font-semibold">
                    🎬 サイト内で再生中
                  </p>
                ) : (
                  <p className="text-xs sm:text-sm text-brand-turquoise">
                    ▶️ 再生ボタンを押してサイト内で視聴
                  </p>
                )}
                <button
                  onClick={() => window.open(tiktokVideos[currentVideo].url, '_blank')}
                  className="text-xs text-gray-500 hover:text-gray-700 underline"
                >
                  TikTokアプリで開く
                </button>
              </div>
            ) : (
              <div className="space-y-1">
                <p className="text-xs sm:text-sm text-gray-600">
                  クリックしてTikTokで視聴 または 「サイト内再生」ボタンでここで再生
                </p>
                <button
                  onClick={() => setUseEmbed(true)}
                  className="text-xs text-brand-turquoise hover:text-brand-turquoise/80 underline"
                >
                  埋め込み表示に切り替える
                </button>
              </div>
            )}
            {useEmbed && !videoData && (
              <p className="text-xs text-red-500">
                埋め込み表示に失敗しました（フォールバック表示中）
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
