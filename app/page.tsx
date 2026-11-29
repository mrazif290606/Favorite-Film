'use client'
import Link from 'next/link';import {useEffect,useState} from 'react';import {sb,Movie,useSettings} from '@/lib';import Collection from '@/components/Collection'
export default function Home(){const s=useSettings();const[f,setF]=useState<Movie|null>(null);const[st,setSt]=useState<any[]>([]);useEffect(()=>{sb.from('movies').select('status').then(r=>setSt(r.data||[]))},[])
useEffect(()=>{sb.from('movies').select('*').eq('featured',true).limit(1).then(r=>setF(r.data?.[0]||null))},[])
return(<main>
<section className="relative h-screen flex items-center justify-center text-center px-6 overflow-hidden">
{(s?.hero_image||f?.backdrop_url)&&<img src={s?.hero_image||f?.backdrop_url} className="absolute inset-0 w-full h-full object-cover opacity-30" alt=""/>}
<div className="relative fade"><h1 className="font-serif text-4xl md:text-7xl tracking-[.15em]">{s?.title||'MY FAVORITE FILM'}</h1>
<p className="text-mute mt-6 tracking-wide">{s?.subtitle}</p>{s?.owner_name&&<p className="mt-7 text-[11px] tracking-[.3em] uppercase text-mute">Curated by <span className="text-gold">{s.owner_name}</span></p>}<Link href="/#collection" className="btn mt-10">Explore Collection</Link></div></section>
{s?.owner_name&&<section className="max-w-4xl mx-auto px-5 py-20 border-y border-white/10 flex flex-col md:flex-row items-center gap-8 md:gap-14 text-center md:text-left">
<div className="w-28 h-28 rounded-full border border-gold overflow-hidden flex items-center justify-center font-serif text-5xl text-gold bg-panel shrink-0">{s.owner_photo?<img src={s.owner_photo} className="w-full h-full object-cover" alt=""/>:s.owner_name[0]}</div>
<div><p className="text-gold text-xs tracking-[.3em] uppercase">Curator</p><h2 className="font-serif text-3xl md:text-4xl tracking-wider mt-2 uppercase">{s.owner_name}</h2><p className="text-[#ccc] leading-relaxed mt-4 max-w-lg">{s.owner_bio}</p>
<div className="flex gap-9 mt-6 justify-center md:justify-start">{[['Films',st.length],['Watched',st.filter(x=>x.status=='watched').length],['Watchlist',st.filter(x=>x.status=='want').length]].map(([l,n])=><div key={l as string}><b className="block font-serif text-3xl font-normal">{n}</b><span className="text-[10px] tracking-[.2em] uppercase text-mute">{l}</span></div>)}</div></div></section>}
{f&&<section className="max-w-6xl mx-auto px-5 py-24 grid md:grid-cols-2 gap-12 items-center"><div className="border border-white/10">{f.backdrop_url?<img src={f.backdrop_url} className="w-full aspect-video object-cover" alt=""/>:f.poster_url&&<img src={f.poster_url} className="w-full max-h-[70vh] object-contain" alt=""/>}</div>
<div><p className="text-gold text-xs tracking-[.3em] uppercase">Featured Film</p><h2 className="font-serif text-4xl mt-3">{f.title}</h2>
<p className="text-mute text-sm mt-3">{f.year} · {f.genres?.join(', ')} · <span className="text-gold">★ {f.rating}</span></p><p className="mt-6 text-[#ccc] leading-relaxed line-clamp-4">{f.synopsis}</p><Link href={`/film/${f.id}`} className="btn mt-8">View Details</Link></div></section>}
<section id="collection" className="max-w-7xl mx-auto px-5 py-24"><h2 className="font-serif text-3xl mb-10">Collection</h2><Collection/></section>
<section id="about" className="max-w-2xl mx-auto px-5 py-24 text-center border-t border-white/10"><p className="text-gold text-xs tracking-[.3em] uppercase mb-6">About</p><p className="font-serif text-xl leading-relaxed">{s?.about}</p></section></main>)}
