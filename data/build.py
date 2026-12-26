import json,os,re,shutil,collections,sys
BASE=sys.argv[1]  # public base URL, no trailing slash
assert '.invalid' not in BASE or len(sys.argv)>2,'test address: give a separate output folder, not a public address'
OUT=sys.argv[2] if len(sys.argv)>2 else '/tmp/catalog/site'; shutil.rmtree(OUT,ignore_errors=True); os.makedirs(OUT+'/addon/catalog/movie'); os.makedirs(OUT+'/addon/catalog/series'); os.makedirs(OUT+'/tiles')
db=json.load(open('dbx.json')); db['m310301'][0]='方世玉大破梅花桩'
picks=collections.OrderedDict()
for l in open('picks.txt'):
    p=l.split()
    if not p: continue
    picks.setdefault(p[0],[]).append((p[1],p[2:]))
# dramas that play from an official YouTube channel get their own id, details page and play data
YT=json.load(open('youtube.json')); ytid={str(y['tmdb']) if y['tmdb'] else y['id']:y['id'] for y in YT}
for y in YT:
    if not y['tmdb']: db['t'+y['id']]=[y['name'],y['year'],y['poster'],'8']
SC=json.load(open('scores.json'))
WAIT=set()  # titles without a source: shown last, grey poster (grey/), 暂无片源
def info(k,x,y):
    # the line under a poster: the year, then a score or a best-film award where there is one worth showing
    s=SC.get(('m' if k=='m' else 't')+x); return f'{y} · {s}' if y and s else y
def item(k,x):
    t,y,po,_=db[('m' if k=='m' else 't')+x]
    d={'id':ytid[x] if k=='s' and x in ytid else 'tmdb:'+x,'type':'movie' if k=='m' else 'series','name':t.replace('\u200e','').strip()}
    if po and po.startswith('L:'): d['poster']=BASE+'/'+po[2:]
    elif po: d['poster']=('https://artworks.thetvdb.com/banners/'+po[2:]+'.jpg') if po.startswith('T:') else f'https://image.tmdb.org/t/p/w500/{po}.jpg'
    d['posterShape']='poster'
    if y: d['releaseInfo']=info(k,x,y)
    if (k,x) in WAIT: d['poster']=f"{BASE}/grey/{'m' if k=='m' else 't'}{x}.jpg"; d['releaseInfo']=(y+' · ' if y else '')+'暂无片源'
    return d
# decades come from the same hand-picked films, most-picked first
cnt=collections.Counter(); first={}
for n,(tid,g) in enumerate(picks.items()):
    for k,ids in g:
        if k=='m':
            for i,x in enumerate(ids): cnt[x]+=1; first[x]=min(first.get(x,999),i)
for tid,a,b in (('era-60',1950,1969),('era-70',1970,1979),('era-80',1980,1989),('era-90',1990,1999),('era-00',2000,2009)):
    xs=[x for x in cnt if a<=int(db['m'+x][1] or 0)<=b]; xs.sort(key=lambda x:(-cnt[x],first[x],-float(db['m'+x][3] or 0)))
    picks[tid]=[('m',xs[:120])]
# after the decades, so those hold playable films only
have={(k,x) for g in picks.values() for k,ids in g for x in ids}
for l in open('waiting.txt'):
    p=l.split()
    if not p or p[0]=='#': continue
    new=[x for x in p[2:] if (p[1],x) not in have]; WAIT|={(p[1],x) for x in new}
    g=next((n for n,(k,_) in enumerate(picks[p[0]]) if k==p[1]),None)
    assert g is not None,l; picks[p[0]][g]=(p[1],picks[p[0]][g][1]+new)
TIT=dict(l.rstrip('\n').split('|') for l in open('titles.txt'))
F=lambda **k:k
AUTO={
'new-movies':[('新片','MOVIE','primary_release_date.desc',F(withOriginalLanguage='zh|cn',voteCountGte=10)),('热门','MOVIE','popularity.desc',F(withOriginalLanguage='zh|cn',voteCountGte=20,releaseDateGte='2024-01-01'))],
'new-dramas':[('新剧','TV','first_air_date.desc',F(withOriginalLanguage='zh|cn',withGenres='18',voteCountGte=3)),('热播','TV','popularity.desc',F(withOriginalLanguage='zh|cn',withGenres='18',releaseDateGte='2024-01-01'))],
'top-movies':[('自动更新','MOVIE','vote_average.desc',F(withOriginalLanguage='zh|cn',voteCountGte=150))]}
ROWS=[('xin','新片新剧',['today','new-movies','new-dramas','top-movies','top-dramas','family','tv-singing']),
('shaw','邵氏经典',['shaw-wuxia','shaw-kungfu','zhangche','chuyuan','liujialiang','hujinquan','huangmei','shaw-musical','shaw-comedy']),
('stars','明星',['star-chenglong','star-zhourunfa','star-zhouxingchi','star-dilong','star-wangyu','star-hongjinbao','star-lixiaolong','star-lilianjie','star-linzhengying','star-xuguanwen']),
('hk','港片',['hk-kungfucomedy','hk-golden','hk-kungfu','hk-wuxia','hk-comedy','hk-cops','hk-gamble','ghosts','myth-movies']),
('tv','剧集',['tv-judge','tv-history','tv-myth','tv-hk','tv-jinyong','tv-palace','tv-singapore','tv-taiwan','tv-korean','tv-crime','tv-modern']),
('lang','方言',['lang-cantonese','lang-hokkien','lang-mandarin','lang-sgmy']),
('era','年代回忆',['era-60','era-70','era-80','era-90','era-00'])]
FILMS_FIRST={'lang-sgmy','lang-cantonese'}
AID='org.huayu.cinema'; ANAME='华语影院'
cats=[]; cols=[]
for rid,rt,tiles in ROWS:
    fo=[]
    for t in tiles:
        src=[]
        if t=='today':  # chosen every morning by tools/daily.mjs; a build keeps what is there
            for ty,cid,nm in (('movie','today-film','今日推荐 电影'),('series','today-tv','今日推荐 剧集')):
                shutil.copy(f'../addon/catalog/{ty}/{cid}.json',f'{OUT}/addon/catalog/{ty}/{cid}.json')
                cats.append({'type':ty,'id':cid,'name':nm,'showInHome':False,'extra':[]})
                src.append({'provider':'addon','addonId':AID,'addonBaseUrl':BASE+'/addon','addonName':ANAME,'type':ty,'catalogId':cid,'catalogName':nm,'title':nm[5:],'genre':None})
        for k,ids in picks.get(t,[]):
            # tiles that had films only keep their old list id, so an older import still works
            ty='movie' if k=='m' else 'series'; cid=t+('' if len(picks[t])==1 or (k=='m' and t in FILMS_FIRST) else '-'+('film' if k=='m' else 'tv')); nm=TIT[t]+('' if len(picks[t])==1 else (' 电影' if k=='m' else ' 剧集'))
            json.dump({'metas':[item(k,x) for x in ids]},open(f'{OUT}/addon/catalog/{ty}/{cid}.json','w'),ensure_ascii=False,separators=(',',':'))
            cats.append({'type':ty,'id':cid,'name':nm,'showInHome':False,'extra':[]})
            src.append({'provider':'addon','addonId':AID,'addonBaseUrl':BASE+'/addon','addonName':ANAME,'type':ty,'catalogId':cid,'catalogName':nm,'title':nm,'genre':None})
        for nm,mt,so,fi in AUTO.get(t,[]):
            src.append({'provider':'tmdb','title':nm,'tmdbSourceType':'DISCOVER','mediaType':mt,'sortBy':so,'filters':fi})
        assert src,t
        fo.append({'id':'huayu-'+t,'title':TIT[t],'coverImageUrl':f'{BASE}/tiles/{t}.jpg','focusGifEnabled':False,'tileShape':'LANDSCAPE','hideTitle':True,'heroBackdropUrl':f'{BASE}/tiles/{t}-bg.jpg','sources':src,'catalogSources':[{k:v for k,v in s.items() if k!='provider'} for s in src if s['provider']=='addon']})
    cols.append({'id':'huayu-'+rid,'title':rt,'pinToTop':False,'focusGlowEnabled':True,'viewMode':'TABBED_GRID','showAllTab':False,'folders':fo})
J=lambda o,f: json.dump(o,open(f,'w'),ensure_ascii=False,separators=(',',':'))
os.makedirs(OUT+'/addon/meta/series'); os.makedirs(OUT+'/addon/stream/series')
for y in YT:
    th=lambda v:f'https://i.ytimg.com/vi/{v}/hqdefault.jpg'
    m=item('s',str(y['tmdb']) if y['tmdb'] else y['id'])
    m.update(releaseInfo=y['year'],description=y['about'],cast=y['cast'],background=y.get('bg') or BASE+'/tiles/'+next((t for t in list(picks) if any(str(y['tmdb'] or y['id']) in ids for k,ids in picks[t] if k=='s')),'tv-hk')+'-bg.jpg')
    m['videos']=[]
    for se,eps in y['seasons'].items():
        n=0
        for e in eps:
            n=e[3] if len(e)>3 else n+1  # a show with missing episodes keeps the real numbers
            v,mins=e[:2]; t=e[2] if len(e)>2 else f'第{n}集'; i=f"{y['id']}:{se}:{n}"
            st=[{'name':'YouTube '+y['lang'],'title':f"{t}\n{y['channel']}",'ytId':v,'behaviorHints':{'bingeGroup':y['id']}},{'name':'YouTube 应用','title':'在 YouTube 应用中打开','externalUrl':'https://www.youtube.com/watch?v='+v}]
            # the play data is also in the details page, so a new show plays before Nuvio has re-read the manifest
            m['videos'].append({'id':i,'title':t,'season':int(se),'episode':n,'thumbnail':th(v),'runtime':f'{mins} min','streams':st})
            J({'streams':st},f"{OUT}/addon/stream/series/{i}.json")
    J({'meta':m},f"{OUT}/addon/meta/series/{y['id']}.json")
own=[{'name':r,'types':['series'],'idPrefixes':['huayu-']} for r in ('meta','stream')]
json.dump({'id':AID,'version':'1.1.0','name':ANAME,'description':'Hand-picked Chinese, Cantonese and Hokkien films and dramas. Some dramas play from official YouTube channels. Metadata and posters: TMDB and TheTVDB.','types':['movie','series'],'resources':['catalog']+own,'idPrefixes':['tmdb:','huayu-'],'catalogs':cats},open(OUT+'/addon/manifest.json','w'),ensure_ascii=False,indent=1)
json.dump(cols,open(OUT+'/collections.json','w'),ensure_ascii=False,indent=1)
print(len(cats),'lists',len(cols),'rows',sum(len(c['folders']) for c in cols),'tiles; entries',sum(len(json.load(open(f'{OUT}/addon/catalog/{c["type"]}/{c["id"]}.json'))['metas']) for c in cats))
for t in ('era-60','era-70','era-80','era-90','era-00'): print(t,len(picks[t][0][1]),' '.join(db['m'+x][0] for x in picks[t][0][1][:10]))
import subprocess; subprocess.run([sys.executable,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../tools/end-pages.py'),OUT+'/addon'],check=True)
