'use client'
import {useEffect,useState} from 'react';import {useParams} from 'next/navigation';import Link from 'next/link';import {sb,Movie,Poster} from '@/lib'
export default function Film(){const{id}=useParams();const[m,setM]=useState<Movie|null>(null);const[nf,setNf]=useState(false)
useEffect(()=>{sb.from('movies').select('*').eq('id',id).single().then(r=>r.data?setM(r.data):setNf(true))},[id])
if(nf)return <p className="pt-40 text-center text-mute">Film not found.</p>;if(!m)return null
const row=(k:string,v:any)=>v?<div className="flex gap-4 py-3 border-b border-white/10 text-sm"><span className="w-28 text-mute shrink-0">{k}</span><span>{v}</span></div>:null
return(<main className="fade"><div className="h-[45vh] md:h-[60vh] relative bg-panel">{m.backdrop_url&&<img src={m.backdrop_url} className="w-full h-full object-cover opacity-60" alt=""/>}<div className="absolute inset-x-0 bottom-0 h-1/3 bg-ink/60"/></div>
<div className="max-w-6xl mx-auto px-5 -mt-32 relative grid md:grid-cols-[280px_1fr] gap-10 pb-24">
<div className="border border-white/10 shadow-2xl"><Poster m={m}/></div>
<div className="md:pt-32"><Link href="/" className="text-xs text-mute tracking-widest uppercase">← Back</Link>
<h1 className="font-serif text-4xl md:text-6xl mt-4">{m.title}</h1><p className="text-mute mt-2">{m.original_title!==m.title&&m.original_title} {m.year}</p>
<p className="text-gold mt-4">★ {m.rating||'—'} <span className="text-mute text-sm">· {m.status=='watched'?'Watched':'Want to Watch'}</span></p>
<p className="mt-8 leading-relaxed text-[#ccc]">{m.synopsis}</p>
<div className="mt-8">{row('Genre',m.genres?.join(', '))}{row('Durasi',m.duration&&`${m.duration} min`)}{row('Sutradara',m.director)}{row('Pemeran',m.cast_members)}{row('IMDb',m.imdb)}</div>
{m.review&&<blockquote className="mt-10 border-l-2 border-gold pl-6"><p className="text-gold text-xs tracking-[.3em] uppercase mb-3">Personal Review</p><p className="font-serif text-lg leading-relaxed">{m.review}</p></blockquote>}</div></div></main>)}
