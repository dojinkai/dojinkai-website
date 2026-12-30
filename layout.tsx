import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
export const metadata: Metadata = { title:{default:'全日本空手道松濤館野口会 同仁会｜川崎市高津区の空手教室',template:'%s｜同仁会'}, description:'川崎市高津区の全日本空手道松濤館野口会 同仁会。幼児から大人・シニアまで、年齢を問わず空手を学べます。見学・無料体験受付中。', ...(process.env.NEXT_PUBLIC_SITE_URL ? {metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL)} : {}), openGraph:{title:'全日本空手道松濤館野口会 同仁会',description:'空手に先手なし。何歳からでも、始められる。',type:'website',locale:'ja_JP'} };
export default function RootLayout({children}:{children:ReactNode}){return <html lang="ja"><body><a className="skip-link" href="#main">本文へスキップ</a><Header/><main id="main">{children}</main><Footer/></body></html>}
