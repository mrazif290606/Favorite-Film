'use client'
import Link from 'next/link';import {useEffect,useState} from 'react';import {sb,Movie,Poster} from '@/lib'
export default function Collection({status}:{status?:string}){
const[all,setAll]=useState<Movie[]|null>(null);const[q,setQ]=useState('');const[g,setG]=useState('');const[y,setY]=useState('');const[s,setS]=useState('position');const[c,setC]=useState('')
useEffect(()=>{let r=sb.from('movies').select('*');if(status)r=r.eq('status',status);r.order('position').then(x=>setAll((x.data as Movie[])||[]))},[status])
if(!all)return <p className="text-mute py-20 text-center">Loading…</p>
const cats=[...new Set(all.map(m=>m.category).filter(Boolean))].sort();const genres=[...new Set(all.flatMap(m=>m.genres||[]))].sort();const years=[...new Set(all.map(m=>m.year))].sort((a,b)=>b-a)
let list=all.filter(m=>m.title.toLowerCase().includes(q.toLowerCase())&&(!g||m.genres?.includes(g))&&(!y||m.year==+y)&&(!c||m.category==c))
if(s!='position')list=[...list].sort((a,b)=>s=='rating'?b.rating-a.rating:s=='year'?b.year-a.year:a.year-b.year)
return(<div>
<div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-10"><input className="inp col-span-2 md:col-span-1" placeholder="Search film…" value={q} onChange={e=>setQ(e.target.value)}/>
<select className="inp" value={g} onChange={e=>setG(e.target.value)}><option value="">All genres</option>{genres.map(x=><option key={x}>{x}</option>)}</select>
<select className="inp" value={y} onChange={e=>setY(e.target.value)}><option value="">All years</option>{years.map(x=><option key={x}>{x}</option>)}</select>
<select className="inp" value={c} onChange={e=>setC(e.target.value)}><option value="">All categories</option>{cats.map(x=><option key={x}>{x}</option>)}</select>
<select className="inp" value={s} onChange={e=>setS(e.target.value)}><option value="position">Curated order</option><option value="rating">Rating ↓</option><option value="year">Year (newest)</option><option value="old">Year (oldest)</option></select></div>
{list.length==0?<p className="text-mute text-center py-20 font-serif text-xl">No films yet.</p>:
<div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-x-5 gap-y-10">{list.map(m=>(
<Link key={m.id} href={`/film/${m.id}`} className="group fade"><div className="overflow-hidden border border-white/10 group-hover:border-gold/60 transition"><div className="transition duration-700 group-hover:scale-105"><Poster m={m}/></div></div>
<h3 className="font-serif mt-3 leading-tight">{m.title}</h3><p className="text-xs text-mute mt-1">{m.year} · {m.genres?.join(', ')}</p>
<p className="text-xs mt-1"><span className="text-gold">{m.rating>0?`★ ${m.rating}`:'—'}</span> <span className="text-mute">· {m.status=='watched'?'Watched':'Want to Watch'}</span></p></Link>))}</div>}
</div>)}
