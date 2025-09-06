import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY || 'dummy-key-for-build')

export async function POST(request: NextRequest) {
  try {
    // Check if required environment variables are set
    if (!process.env.RESEND_API_KEY || process.env.RESEND_API_KEY === 'dummy-key-for-build') {
      return NextResponse.json(
        { error: 'メール機能が設定されていません。管理者にお問い合わせください。' },
        { status: 500 }
      )
    }

    const formData = await request.formData()
    
    const name = formData.get('name') as string
    const email = formData.get('email') as string
    const emailConfirm = formData.get('emailConfirm') as string
    const notes = formData.get('notes') as string
    const photo = formData.get('photo') as File

    // Basic validation
    if (!name || !email || !emailConfirm || !photo) {
      return NextResponse.json(
        { error: '必須項目が入力されていません。' },
        { status: 400 }
      )
    }

    if (email !== emailConfirm) {
      return NextResponse.json(
        { error: 'メールアドレスが一致しません。' },
        { status: 400 }
      )
    }

    // Convert photo to buffer for email attachment
    const photoBuffer = Buffer.from(await photo.arrayBuffer())
    
    // Fixed pricing
    const price = '¥4,980'
    const productDetails = '高さ約7cm のオリジナルフィギュア'

    // Send confirmation email to customer
    const customerEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #50B4A7;">SnapFig ご注文ありがとうございます！</h2>
        <p>この度は、SnapFigにご注文いただき、誠にありがとうございます。</p>
        
        <h3>ご注文内容</h3>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px; background-color: #f9f9f9;"><strong>お名前</strong></td>
            <td style="border: 1px solid #ddd; padding: 8px;">${name}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px; background-color: #f9f9f9;"><strong>メールアドレス</strong></td>
            <td style="border: 1px solid #ddd; padding: 8px;">${email}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px; background-color: #f9f9f9;"><strong>商品</strong></td>
            <td style="border: 1px solid #ddd; padding: 8px;">${productDetails}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px; background-color: #f9f9f9;"><strong>料金</strong></td>
            <td style="border: 1px solid #ddd; padding: 8px;">${price}</td>
          </tr>
          ${notes ? `
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px; background-color: #f9f9f9;"><strong>ご要望</strong></td>
            <td style="border: 1px solid #ddd; padding: 8px;">${notes}</td>
          </tr>
          ` : ''}
        </table>
        
        <div style="background-color: #A4D855; color: #000; padding: 15px; margin: 20px 0; border-radius: 5px;">
          <h3 style="margin-top: 0;">お支払いについて</h3>
          <p>後日、STORES決済用のリンクをこちらのメールアドレス宛にお送りいたします。決済完了をもって正式なご注文受付となります。</p>
        </div>
        
        <p>ご不明な点がございましたら、お気軽にお問い合わせください。</p>
        <p>SnapFigチーム</p>
      </div>
    `

    // Send notification email to admin
    const adminEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #50B4A7;">新しいSnapFigの注文が届きました</h2>
        
        <h3>注文詳細</h3>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px; background-color: #f9f9f9;"><strong>お名前</strong></td>
            <td style="border: 1px solid #ddd; padding: 8px;">${name}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px; background-color: #f9f9f9;"><strong>メールアドレス</strong></td>
            <td style="border: 1px solid #ddd; padding: 8px;">${email}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px; background-color: #f9f9f9;"><strong>商品</strong></td>
            <td style="border: 1px solid #ddd; padding: 8px;">${productDetails}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px; background-color: #f9f9f9;"><strong>料金</strong></td>
            <td style="border: 1px solid #ddd; padding: 8px;">${price}</td>
          </tr>
          ${notes ? `
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px; background-color: #f9f9f9;"><strong>ご要望</strong></td>
            <td style="border: 1px solid #ddd; padding: 8px;">${notes}</td>
          </tr>
          ` : ''}
        </table>
        
        <p><strong>写真は添付ファイルをご確認ください。</strong></p>
        <p>STORES決済リンクを顧客に送信してください。</p>
      </div>
    `

    // Send customer confirmation email
    console.log('Sending customer email to:', email)
    console.log('From email:', process.env.RESEND_FROM_EMAIL || 'noreply@yourdomain.com')
    const customerEmailResult = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'noreply@yourdomain.com',
      to: email,
      subject: 'SnapFig ご注文確認',
      html: customerEmailHtml,
    })
    console.log('Customer email result:', customerEmailResult)

    // Send admin notification email with photo attachment
    console.log('Sending admin email to:', process.env.ADMIN_EMAIL || 'admin@yourdomain.com')
    const adminEmailResult = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'noreply@yourdomain.com',
      to: process.env.ADMIN_EMAIL || 'admin@yourdomain.com',
      subject: `新しいSnapFig注文 - ${name}様`,
      html: adminEmailHtml,
      attachments: [
        {
          filename: `order_photo_${Date.now()}.${photo.name.split('.').pop()}`,
          content: photoBuffer,
        },
      ],
    })
    console.log('Admin email result:', adminEmailResult)

    return NextResponse.json({ 
      success: true, 
      message: 'ご注文を承りました。確認メールをお送りしましたのでご確認ください。' 
    })

  } catch (error) {
    console.error('Order submission error:', error)
    
    // より詳細なエラー情報をログに出力
    if (error instanceof Error) {
      console.error('Error message:', error.message)
      console.error('Error stack:', error.stack)
    }
    
    return NextResponse.json(
      { error: 'メールの送信に失敗しました。しばらく時間をおいて再度お試しください。' },
      { status: 500 }
    )
  }
}