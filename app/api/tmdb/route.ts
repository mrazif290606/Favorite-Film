import {NextRequest,NextResponse} from 'next/server'
import {createClient} from '@supabase/supabase-js'
export async function GET(r:NextRequest){
const t=r.headers.get('authorization')?.replace('Bearer ','')||''
const sb=createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!)
const{data}=await sb.auth.getUser(t);if(!data.user)return NextResponse.json({error:'unauthorized'},{status:401})
const k=process.env.TMDB_KEY,b='https://api.themoviedb.org/3',id=r.nextUrl.searchParams.get('id'),q=r.nextUrl.searchParams.get('q')||''
if(id){const d=await(await fetch(`${b}/movie/${id}?api_key=${k}&append_to_response=credits`)).json()
const img=(p:string)=>p?`https://image.tmdb.org/t/p/w780${p}`:null
return NextResponse.json({title:d.title,original_title:d.original_title,year:+(d.release_date||'0').slice(0,4),duration:d.runtime,synopsis:d.overview,genres:(d.genres||[]).map((g:any)=>g.name),director:d.credits.crew.filter((c:any)=>c.job=='Director').map((c:any)=>c.name).join(', '),cast_members:d.credits.cast.slice(0,6).map((c:any)=>c.name).join(', '),poster_url:img(d.poster_path),backdrop_url:img(d.backdrop_path),imdb:d.vote_average?d.vote_average.toFixed(1):''})}
const d=await(await fetch(`${b}/search/movie?api_key=${k}&query=${encodeURIComponent(q)}`)).json()
return NextResponse.json((d.results||[]).slice(0,6).map((m:any)=>({id:m.id,title:m.title,year:(m.release_date||'').slice(0,4)})))}
