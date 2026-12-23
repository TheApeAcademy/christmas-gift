# Fetches the free BlenderKit and Poly Haven models and textures: python3 assets.py <folder>. Keep that folder out of git.
import json,sys,os,urllib.request as u
from concurrent.futures import ThreadPoolExecutor as T
D=sys.argv[1]; H={'User-Agent':'asset-browser/1.0'}
o=lambda x:u.urlopen(u.Request(x,headers=H),timeout=60)
B=dict(gifts='39a4d54d-c048-4550-bf2d-c378229fd4c5',ribbongift='2c7bff55-172e-409c-aaf4-ac50a03c4bf8',giftbox='9220e00a-a4bd-48d1-b846-b58831ad910b',window='4c61fb17-7cc3-448d-86ea-7445e5f8bb5e',curtain='c535c3db-b7b4-4f6e-8ec8-96b1b747738f',fireset='18d8242a-625d-44a7-b524-d574457af411',fireplace='168c6e56-f504-47c4-8d9a-0ce1111513b3',mail='0d0861c8-828f-43b5-93aa-a18f3d7280f0',letter='0f178e99-e509-45e4-a232-8d337108fef1',wreath='371517db-ce9c-4f31-acfd-2f78f7b14ada',settee='4cdb2f29-a9f8-466b-97ab-d1d2596bedbe',garland='17d6b994-5057-41ea-a332-a3a44f2e2bbd')
def b(kv):
    k,v=kv
    try:
        j=json.load(o(f'https://www.blenderkit.com/api/v1/downloads/{v}/?scene_uuid=5b1c1f5e-0000-4000-8000-000000000001'))
        d=o(j['filePath']).read(); open(f'{D}/{k}.blend','wb').write(d); return k,len(d)
    except Exception as e: return k,str(e)[:90]
def ph(a):
    n,maps=a; r=[]
    try:
        f=json.load(o('https://api.polyhaven.com/files/'+n))
        if maps=='hdr': open(f'{D}/{n}.hdr','wb').write(o(f['hdri']['1k']['hdr']['url']).read()); return n,'ok'
        for m in ('Diffuse','Rough','nor_gl'):
            if m in f: open(f'{D}/{n}_{m}.jpg','wb').write(o(f[m]['2k']['jpg']['url']).read()); r.append(m)
        return n,r
    except Exception as e: return n,str(e)[:90]
with T(8) as t:
    a=t.map(b,B.items()); c=t.map(ph,[('herringbone_parquet','t'),('wood_floor','t'),('painted_plaster_wall','t'),('snow_02','t'),('velour_velvet','t'),('fireplace','hdr'),('horn-koppe_snow','hdr')])
    for x in list(a)+list(c): print(x)
