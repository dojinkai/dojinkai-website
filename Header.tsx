'use client';
import Link from 'next/link';
import { useState } from 'react';
const links = [{href:'/',label:'ホーム'},{href:'/about',label:'同仁会について'},{href:'/program',label:'稽古内容'},{href:'/schedule',label:'稽古場所・時間'},{href:'/contact',label:'お問い合わせ'}];
export default function Header(){
 const [open,setOpen]=useState(false);
 return <header className="site-header"><div className="header-inner"><Link href="/" className="brand" onClick={()=>setOpen(false)}><span className="brand-mark">同</span><span><b>全日本空手道松濤館野口会</b><strong>同仁会</strong></span></Link><button className="menu-toggle" aria-label="メニューを開閉" aria-expanded={open} onClick={()=>setOpen(!open)}><span/><span/><span/></button><nav className={open?'nav open':'nav'} aria-label="メインナビゲーション">{links.map(l=><Link key={l.href} href={l.href} onClick={()=>setOpen(false)}>{l.label}</Link>)}<Link className="nav-cta" href="/contact" onClick={()=>setOpen(false)}>無料体験・見学</Link></nav></div></header>
}
