import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata = {
  title: "特定商取引法に基づく表記 | SnapFig",
  description: "SnapFigの特定商取引法に基づく表記について",
};

export default function CommercialLawPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <Link href="/">
            <Button variant="outline" className="mb-4">
              ← トップページに戻る
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">特定商取引法に基づく表記</h1>
          <p className="text-gray-600">最終更新日：2025年10月</p>
        </div>

        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">販売業者</h2>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700">
                合同会社Beeeing
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">代表責任者</h2>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700">
                代表取締役 飛矢智希
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">所在地</h2>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700">
                〒114-0011 東京都北区昭和町2-5-5グレイスノース東京602号室<br />
          
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">連絡先</h2>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700">
                電話番号：08024048270<br />
                メールアドレス：admin@llc-beeeing.com
                <br />
                受付時間：平日 9:00～18:00（土日祝日除く）
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">販売価格</h2>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700">
                各商品ページに表示された価格（消費税込み）<br />
                ※価格は予告なく変更する場合があります
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">商品代金以外の必要料金</h2>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700">
                送料：全国一律 800円（税込）<br />
                ※10,000円以上のご注文で送料無料<br />
                決済手数料：ご利用の決済方法により異なります
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">お支払い方法</h2>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700">
                ・クレジットカード（VISA、MasterCard、JCB、American Express、Diners Club）<br />
                ・銀行振込（前払い）<br />
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">お支払い時期</h2>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700">
                ・クレジットカード：注文確定時<br />
                ・銀行振込：注文確定後7日以内<br />
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">商品の引き渡し時期</h2>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700">
                注文確定・決済完了後、通常2～4週間でお届けいたします。<br />
                ※オーダーメイド商品のため、制作状況により納期が前後する場合があります。<br />
                ※詳細な納期については、注文確定後にメールにてご連絡いたします。
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">返品・交換について</h2>
            <div className="mb-4">
              <h3 className="text-xl font-medium text-gray-800 mb-2">返品・交換可能な場合</h3>
              <div className="bg-gray-50 p-4 rounded-lg mb-4">
                <p className="text-gray-700">
                  ・商品に明らかな不具合・破損がある場合<br />
                  ・ご注文内容と異なる商品が届いた場合<br />
                  ・配送中の事故により商品が破損した場合
                </p>
              </div>
            </div>
            <div className="mb-4">
              <h3 className="text-xl font-medium text-gray-800 mb-2">返品・交換不可の場合</h3>
              <div className="bg-gray-50 p-4 rounded-lg mb-4">
                <p className="text-gray-700">
                  ・お客様のご都合による返品・交換<br />
                  ・オーダーメイド商品の性質上、イメージの相違による返品・交換<br />
                  ・商品受取から8日以上経過した場合<br />
                  ・お客様による商品の破損・汚損がある場合
                </p>
              </div>
            </div>
            <div className="mb-4">
              <h3 className="text-xl font-medium text-gray-800 mb-2">返品・交換の手続き</h3>
              <div className="bg-gray-50 p-4 rounded-lg mb-4">
                <p className="text-gray-700">
                  商品受取後7日以内に、下記連絡先までご連絡ください。<br />
                  返品・交換にかかる送料は、当社都合の場合は当社負担、お客様都合の場合はお客様負担となります。
                </p>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">キャンセルについて</h2>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700">
                制作開始前であれば、キャンセルを承ることができます。<br />
                制作開始後のキャンセルはお受けできませんので、あらかじめご了承ください。<br />
                キャンセルをご希望の場合は、お早めにご連絡ください。
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">個人情報の取り扱い</h2>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700">
                当社は、お客様の個人情報を大切に保護し、個人情報保護法に基づいて適切に取り扱います。<br />
                詳細は<Link href="/privacy" className="text-[#50B4A7] hover:underline">プライバシーポリシー</Link>をご覧ください。
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">その他</h2>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700">
                本表記に記載のない事項については、<Link href="/terms" className="text-[#50B4A7] hover:underline">利用規約</Link>に従うものとします。
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">お問い合わせ</h2>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700">
                ご不明な点がございましたら、お気軽にお問い合わせください。<br />
                <br />
                SnapFig カスタマーサポート<br />
                メール: admin@llc-beeeing.com                <br />
                電話: 08024048270<br />
                受付時間: 平日 9:00-18:00（土日祝日除く）
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}