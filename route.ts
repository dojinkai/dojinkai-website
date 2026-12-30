import {NextResponse} from 'next/server';
export async function POST(request:Request){
 const body=await request.json().catch(()=>null);
 if(!body||!body.name||!body.email||!body.requestType)return NextResponse.json({error:'必須項目をご確認ください。'},{status:400});
 // メール送信先と配信サービスが未設定の場合、送信したように見せず明確にエラーを返す。
 if(!process.env.CONTACT_TO_EMAIL||!process.env.RESEND_API_KEY)return NextResponse.json({error:'お問い合わせの送信先がまだ設定されていません。恐れ入りますが、管理者にお問い合わせください。'},{status:503});
 // Resend REST APIを利用。環境変数を設定すると実送信されます。
 const result=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({from:process.env.CONTACT_FROM_EMAIL||'同仁会ウェブサイト <onboarding@resend.dev>',to:[process.env.CONTACT_TO_EMAIL],reply_to:body.email,subject:`【同仁会お問い合わせ】${body.requestType}：${body.name}`,text:[`お名前：${body.name}`,`年齢・学年：${body.age||'未入力'}`,`メール：${body.email}`,`電話：${body.phone||'未入力'}`,`希望内容：${body.requestType}`,`希望連絡方法：${body.contactMethod||'未指定'}`,`メッセージ：${body.message||'なし'}`].join('\n')})});
 if(!result.ok)return NextResponse.json({error:'メール送信に失敗しました。時間をおいて再度お試しください。'},{status:502});
 return NextResponse.json({ok:true});
}
