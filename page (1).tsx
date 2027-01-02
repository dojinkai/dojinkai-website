import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/content/site';

export const metadata: Metadata = { title: 'お問い合わせ・無料体験のお申し込み' };

export default function Contact() {
  const emailLink = 'mailto:' + site.contactEmail;
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow light">CONTACT</p>
          <h1>お問い合わせ</h1>
          <p>見学・無料体験のお申し込みはこちら。</p>
        </div>
      </section>
      <section className="section section-paper">
        <div className="container contact-layout">
          <div>
            <p className="eyebrow">GET IN TOUCH</p>
            <h2 className="section-title">まずはお気軽に<br />ご相談ください。</h2>
            <p>幼児から大人まで、見学・無料体験・入会相談を受け付けています。</p>
            <div className="contact-aside">
              <b>稽古場所</b>
              <p>{site.venue}<br />{site.address}</p>
              <b>稽古日時</b>
              {site.schedule.map(s => <p key={s.day}>{s.day} {s.time}</p>)}
            </div>
          </div>
          <div className="email-contact">
            <h2>メールでお問い合わせ</h2>
            <p>見学・無料体験をご希望の方は、下記のメールアドレスまでお気軽にお問い合わせください。</p>
            <a className="email-address" href={emailLink}>{site.contactEmail}</a>
            <a className="button button-red" href={emailLink}>メールでお問い合わせ <span aria-hidden="true">→</span></a>
            <p className="small-note">メールアプリが開きます。開かない場合はメールアドレスをコピーし、ご利用のメールサービスからご連絡ください。</p>
            <h3>メールにご記載いただきたいこと</h3>
            <ul>
              <li>お名前</li>
              <li>年齢・学年</li>
              <li>希望内容（見学・無料体験・入会相談）</li>
              <li>希望日・ご質問など</li>
            </ul>
            <Link className="text-link" href="/privacy">個人情報の取り扱い</Link>
          </div>
        </div>
      </section>
    </>
  );
}
