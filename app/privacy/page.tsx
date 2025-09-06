import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata = {
  title: "プライバシーポリシー | SnapFig",
  description: "SnapFigのプライバシーポリシーについて",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <Link href="/">
            <Button variant="outline" className="mb-4">
              ← トップページに戻る
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">プライバシーポリシー</h1>
          <p className="text-gray-600">最終更新日：2025年10月</p>
        </div>

        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">1. はじめに</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              合同会社Beeeing（以下「当社」）は、お客様の個人情報の保護を重要視し、個人情報保護法をはじめとする関連法令を遵守し、適切な取り扱いを行います。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">2. 収集する個人情報</h2>
            <p className="text-gray-700 leading-relaxed mb-4">当社は以下の個人情報を収集する場合があります：</p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>お名前、メールアドレス、電話番号</li>
              <li>住所、郵便番号</li>
              <li>フィギュア制作のためにアップロードされた写真・画像</li>
              <li>お支払い情報（クレジットカード情報は決済代行会社が管理）</li>
              <li>サービス利用に関する履歴・ログ情報</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">3. 個人情報の利用目的</h2>
            <p className="text-gray-700 leading-relaxed mb-4">収集した個人情報は以下の目的で利用します：</p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>AI生成3Dフィギュアの制作・発送</li>
              <li>お客様からのお問い合わせへの対応</li>
              <li>サービスの提供・運営・改善</li>
              <li>重要なお知らせの配信</li>
              <li>マーケティング・販売促進活動（同意をいただいた場合のみ）</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">4. 個人情報の第三者提供</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              当社は、以下の場合を除き、お客様の同意なく個人情報を第三者に提供することはありません：
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>法令に基づく場合</li>
              <li>人の生命、身体または財産の保護のために必要がある場合</li>
              <li>公衆衛生の向上または児童の健全な育成の推進のために特に必要がある場合</li>
              <li>国の機関もしくは地方公共団体またはその委託を受けた者が法令の定める事務を遂行することに対して協力する必要がある場合</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">5. 個人情報の管理・保護</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              当社は、個人情報の紛失、破壊、改ざんおよび漏洩等を防止するため、適切なセキュリティ対策を実施します。また、個人情報へのアクセスは必要最小限の担当者に限定します。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">6. お客様の権利</h2>
            <p className="text-gray-700 leading-relaxed mb-4">お客様は、当社が保有する個人情報について以下の権利を有します：</p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>個人情報の開示・訂正・削除の請求</li>
              <li>個人情報の利用停止・消去の請求</li>
              <li>第三者提供の停止の請求</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mb-4">
              これらの請求をされる場合は、下記お問い合わせ先までご連絡ください。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">7. Cookie等の利用</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              当社では、サービスの利便性向上のためCookieを使用する場合があります。Cookieの利用を希望されない場合は、ブラウザの設定で無効にすることができます。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">8. プライバシーポリシーの変更</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              当社は、必要に応じて本プライバシーポリシーを変更することがあります。変更した場合は、当サイトに掲載してお知らせします。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">9. お問い合わせ</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              個人情報の取り扱いに関するお問い合わせは、以下までご連絡ください：
            </p>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700">
                SnapFig カスタマーサポート<br />
                メール: admin@llc-beeeing.com<br />
                受付時間: 平日 9:00-18:00
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}