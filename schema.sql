create table movies(id uuid primary key default gen_random_uuid(),title text not null,original_title text default '',year int,genres text[] default '{}',duration int,director text default '',cast_members text default '',synopsis text default '',rating numeric default 0,review text default '',status text default 'watched',featured boolean default false,poster_url text,backdrop_url text,imdb text default '',position int default 0,created_at timestamptz default now());
create table settings(id int primary key default 1,title text,subtitle text,about text,hero_image text);
insert into settings values(1,'MY FAVORITE FILM','A personal collection of stories worth remembering.','This is my personal film collection. A place to keep stories, characters, and moments that leave an impression.',null);
alter table movies enable row level security;alter table settings enable row level security;
create policy "read" on movies for select using(true);create policy "read" on settings for select using(true);
create policy "admin" on movies for all to authenticated using(true) with check(true);
create policy "admin" on settings for all to authenticated using(true) with check(true);
insert into storage.buckets(id,name,public) values('media','media',true);
create policy "media read" on storage.objects for select using(bucket_id='media');
create policy "media write" on storage.objects for all to authenticated using(bucket_id='media') with check(bucket_id='media');
insert into movies(title,original_title,year,genres,duration,director,cast_members,synopsis,rating,review,status,featured,position) values
('Interstellar','Interstellar',2014,'{Sci-Fi,Drama}',169,'Christopher Nolan','Matthew McConaughey, Anne Hathaway','Sekelompok astronot menembus lubang cacing demi menyelamatkan umat manusia.',9,'Tentang cinta yang melampaui waktu.','watched',true,1),
('Parasite','기생충',2019,'{Thriller,Drama}',132,'Bong Joon-ho','Song Kang-ho, Choi Woo-shik','Dua keluarga dari kelas sosial berbeda saling terikat dalam satu rumah.',9,'Satir tajam yang terasa nyata.','watched',false,2),
('In the Mood for Love','花樣年華',2000,'{Romance,Drama}',98,'Wong Kar-wai','Tony Leung, Maggie Cheung','Dua tetangga menyadari pasangan mereka berselingkuh.',9,'Puisi visual tentang hal yang tak terucap.','watched',false,3),
('Whiplash','Whiplash',2014,'{Drama,Music}',106,'Damien Chazelle','Miles Teller, J.K. Simmons','Drummer muda berhadapan dengan mentor yang kejam.',0,'','want',false,4);
