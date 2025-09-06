import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata = {
  title: "利用規約 | SnapFig",
  description: "SnapFigの利用規約について",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <Link href="/">
            <Button variant="outline" className="mb-4">
              ← トップページに戻る
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">利用規約</h1>
          <p className="text-gray-600">最終更新日：2025年10月</p>
        </div>

        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">第1条（適用）</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              本規約は、合同会社Beeeing（以下「当社」）が提供するAI生成3Dフィギュア制作サービス（以下「本サービス」）の利用条件を定めるものです。利用者（以下「ユーザー」）は、本サービスを利用することによって、本規約に同意したものとみなします。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">第2条（利用登録）</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              本サービスの利用を希望する者は、本規約に同意の上、当社の定める方法によって利用申込を行うものとします。当社は、利用申込者が以下の事由に該当する場合、利用登録を承認しないことがあります。
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>利用申込に際して虚偽の事項を届け出た場合</li>
              <li>過去に本規約に違反したことがある場合</li>
              <li>未成年者、成年被後見人、被保佐人又は被補助人のいずれかであり、法定代理人、後見人、保佐人又は補助人の同意等を得ていなかった場合</li>
              <li>その他、当社が利用登録を相当でないと判断した場合</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">第3条（サービス内容）</h2>
            <p className="text-gray-700 leading-relaxed mb-4">本サービスは以下の内容を提供します：</p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>ユーザーが提供する写真を基にしたAI生成3Dフィギュアの制作</li>
              <li>制作されたフィギュアの配送サービス</li>
              <li>フィギュアのカスタマイズオプションの提供</li>
              <li>その他関連するサービス</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">第4条（商品代金・支払い）</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              ユーザーは、フィギュア制作の注文時に、商品代金を当社が別途定める方法により一括で支払うものとします。商品代金の支払いが完了した時点で、当社は制作を開始いたします。支払いが確認できない場合、制作開始が遅れる場合があります。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">第5条（知的財産権）</h2>
            <div className="mb-4">
              <h3 className="text-xl font-medium text-gray-800 mb-2">1. ユーザーが提供する素材について</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                ユーザーは、本サービスに写真等の素材を提供する際、当該素材について必要な権利を有していることを保証するものとします。
              </p>
            </div>
            <div className="mb-4">
              <h3 className="text-xl font-medium text-gray-800 mb-2">2. 制作されるフィギュアについて</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                本サービスにより制作されるフィギュアの知的財産権は、ユーザーに帰属します。ただし、当社は、サービス改善・宣伝目的で制作過程や完成品を使用する権利を有するものとします。
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">第6条（禁止事項）</h2>
            <p className="text-gray-700 leading-relaxed mb-4">ユーザーは、本サービスの利用にあたり、以下の行為をしてはなりません：</p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>法令または公序良俗に違反する行為</li>
              <li>犯罪行為に関連する行為</li>
              <li>他者の知的財産権、肖像権、プライバシー、名誉その他の権利または利益を侵害する行為</li>
              <li>他者を差別または誹謗中傷する行為</li>
              <li>わいせつな表現を含む素材の提供</li>
              <li>宗教活動または政治活動に関する行為</li>
              <li>当社のサービス運営を妨害する行為</li>
              <li>その他、当社が不適切と判断する行為</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">第7条（利用制限・登録抹消）</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              当社は、ユーザーが以下のいずれかに該当する場合、事前の通知なく、そのユーザーに対してサービスの全部または一部の利用を制限し、またはユーザーとしての登録を抹消することができるものとします。
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>本規約のいずれかの条項に違反した場合</li>
              <li>登録事項に虚偽の事実があることが判明した場合</li>
              <li>支払停止もしくは支払不能となり、または破産手続開始、民事再生手続開始、会社更生手続開始、特別清算開始若しくはこれらに類する手続の申立てがあった場合</li>
              <li>1年間以上本サービスを利用していない場合</li>
              <li>その他、当社がサービスの利用を適当でないと判断した場合</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">第8条（保証の否認・免責事項）</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              当社は、本サービスに事実上または法律上の瑕疵（安全性、信頼性、正確性、完全性、有効性、特定の目的への適合性、セキュリティなどに関する欠陥、エラーやバグ、権利侵害などを含みます。）がないことを明示的にも黙示的にも保証しておりません。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">第9条（サービス内容の変更等）</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              当社は、ユーザーへの事前の告知をもって、本サービスの内容を変更、追加または廃止することがあり、ユーザーはこれに同意するものとします。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">第10条（利用規約の変更）</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              当社は以下の場合に、ユーザーの個別の同意を要することなく、本規約を変更することができるものとします。
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>本規約の変更がユーザーの一般の利益に適合するとき</li>
              <li>本規約の変更が契約をした目的に反せず、かつ、変更の必要性、変更後の内容の相当性その他の変更に係る事情に照らして合理的なものであるとき</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">第11条（個人情報の取扱い）</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              当社は、本サービスの利用によって取得する個人情報については、当社の<Link href="/privacy" className="text-[#50B4A7] hover:underline">プライバシーポリシー</Link>に従い適切に取り扱うものとします。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">第12条（通知・連絡）</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              ユーザーと当社との間の通知または連絡は、当社の定める方法によって行うものとします。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">第13条（権利義務の譲渡の禁止）</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              ユーザーは、当社の書面による事前の承諾なく、利用契約上の地位または本規約に基づく権利もしくは義務を第三者に譲渡し、または担保に供することはできません。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">第14条（準拠法・裁判管轄）</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              本規約の解釈にあたっては、日本法を準拠法とします。本サービスに関して紛争が生じた場合には、当社の本店所在地を管轄する裁判所を専属的合意管轄とします。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">お問い合わせ</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              本規約に関するお問い合わせは、以下までご連絡ください：
            </p>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700">
                SnapFig カスタマーサポート<br />
                メール: support@snapfig.com<br />
                受付時間: 平日 9:00-18:00
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}