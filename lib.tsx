import { createClient } from '@supabase/supabase-js'
import { useEffect, useState } from 'react'
export const sb=createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!)
export type Movie={id:string;title:string;original_title:string;year:number;genres:string[];duration:number;director:string;cast_members:string;synopsis:string;rating:number;review:string;status:'watched'|'want';featured:boolean;poster_url:string|null;backdrop_url:string|null;imdb:string;position:number;category?:string}
export const useSettings=()=>{const[s,setS]=useState<any>(null);useEffect(()=>{sb.from('settings').select('*').eq('id',1).single().then(r=>setS(r.data))},[]);return s}
export const Poster=({m}:{m:Movie})=>m.poster_url?<img src={m.poster_url} alt={m.title} className="w-full aspect-[2/3] object-cover"/>:<div className="w-full aspect-[2/3] bg-panel border border-white/10 flex items-center justify-center p-4 text-center font-serif text-mute">{m.title}</div>
