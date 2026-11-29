import './globals.css'
import Link from 'next/link'
import { Playfair_Display, Inter } from 'next/font/google'
const serif=Playfair_Display({subsets:['latin'],variable:'--serif'})
const sans=Inter({subsets:['latin'],variable:'--sans'})
export const metadata={title:'MY FAVORITE FILM',description:'A personal collection of stories worth remembering.'}
export default function L({children}:{children:React.ReactNode}){return(<html lang="id"><body className={`${serif.variable} ${sans.variable} font-sans`}>
<nav className="fixed top-0 inset-x-0 z-20 flex items-center justify-between px-4 md:px-12 h-16 bg-ink/80 backdrop-blur border-b border-white/10 text-[10px] md:text-xs tracking-widest uppercase">
<Link href="/" className="font-serif tracking-[.25em] hidden sm:block">MY FAVORITE FILM</Link>
<div className="flex gap-4 md:gap-8 items-center text-mute"><Link href="/">Home</Link><Link href="/#collection">Collection</Link><Link href="/watchlist">Watchlist</Link><Link href="/#about">About</Link><Link href="/admin" className="text-gold">Admin Login</Link></div></nav>
{children}<footer className="text-center text-[10px] text-mute py-10 border-t border-white/10">Movie data & images courtesy of TMDB.</footer></body></html>)}
