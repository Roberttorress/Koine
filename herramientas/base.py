"""Paso 1. Secciones, colonias, resultados 2024 y calles de los 51 municipios de Nuevo León -> ../datos/base.pkl
Fuentes: cartografía INE (dic. 2023) y resultados IEEPCNL por casilla (corte 10/06/2024)."""
import collections, math, pickle, sys, openpyxl
import numpy as np
from scipy.spatial import cKDTree
import shpread as S
SHP='/tmp/stgo/shp/'
D=lambda n:(S.read_dbf(SHP+n+'.DBF')[1],S.read_shp(SHP+n+'.shp'))
def utf(s):  # el DBF viene en UTF-8 leído como latin1
    try:return s.encode('latin1').decode('utf-8')
    except Exception:return s
NOM={1:'Abasolo',2:'Agualeguas',3:'Los Aldamas',4:'Allende',5:'Anáhuac',6:'Apodaca',7:'Aramberri',8:'Bustamante',9:'Cadereyta Jiménez',10:'El Carmen',11:'Cerralvo',12:'Ciénega de Flores',13:'China',14:'Doctor Arroyo',15:'Doctor Coss',16:'Doctor González',17:'Galeana',18:'García',19:'San Pedro Garza García',20:'General Bravo',21:'General Escobedo',22:'General Terán',23:'General Treviño',24:'General Zaragoza',25:'General Zuazua',26:'Guadalupe',27:'Los Herreras',28:'Hidalgo',29:'Higueras',30:'Hualahuises',31:'Iturbide',32:'Juárez',33:'Lampazos de Naranjo',34:'Linares',35:'Marín',36:'Melchor Ocampo',37:'Mier y Noriega',38:'Mina',39:'Montemorelos',40:'Monterrey',41:'Parás',42:'Pesquería',43:'Los Ramones',44:'Rayones',45:'Sabinas Hidalgo',46:'Salinas Victoria',47:'San Nicolás de los Garza',48:'Santa Catarina',49:'Santiago',50:'Vallecillo',51:'Villaldama'}
_c={}
def W(x,y):
    k=(x,y)
    if k not in _c:lo,la=S.utm14n_to_wgs84(x,y);_c[k]=(round(lo,6),round(la,6))
    return _c[k]
def pip(px,py,rings):
    ins=np.zeros(len(px),bool)
    for rg in rings:
        r=np.asarray(rg);x1,y1=r[:,0],r[:,1];x2,y2=np.roll(x1,-1),np.roll(y1,-1)
        for a,b,c,d in zip(x1,y1,x2,y2):
            if b!=d:ins^=((b>py)!=(d>py))&(px<a+(py-b)*(c-a)/(d-b))
    return ins
bb=lambda R:(min(p[0] for r in R for p in r),min(p[1] for r in R for p in r),max(p[0] for r in R for p in r),max(p[1] for r in R for p in r))
# ---- secciones
sr,ss=D('SECCION');mr,ms=D('MUNICIPIO')
for r in mr:assert utf(r['NOMBRE'])[:3]
SEC={}
for r,g in zip(sr,ss):
    SEC[r['SECCION']]={'mun':r['MUNICIPIO'],'dl':r['DISTRITO_L'],'df':r['DISTRITO'],'tipo':r['TIPO'],'utm':g,'bb':bb(g),'cols':{}}
print('secciones',len(SEC))
IDS=list(SEC);BB=np.array([SEC[s]['bb'] for s in IDS])
def secs_en(b):return [IDS[i] for i in np.where((BB[:,0]<=b[2])&(BB[:,2]>=b[0])&(BB[:,1]<=b[3])&(BB[:,3]>=b[1]))[0]]
# ---- colonias por muestreo de área
cr,cs=D('COLONIA')
for r,g in zip(cr,cs):
    n=utf(r['NOMBRE']).strip()
    if not g or not n or n=='SIN NOMBRE':continue
    b=bb(g);st=max(20,min(150,math.sqrt(max(1,(b[2]-b[0])*(b[3]-b[1])))/22))
    gx,gy=np.meshgrid(np.arange(b[0]+st/2,b[2],st),np.arange(b[1]+st/2,b[3],st));gx,gy=gx.ravel(),gy.ravel()
    if len(gx):m=pip(gx,gy,g);gx,gy=gx[m],gy[m]
    if not len(gx):gx,gy=np.array([np.mean([p[0] for p in g[0]])]),np.array([np.mean([p[1] for p in g[0]])])
    for s in secs_en(b):
        k=int(pip(gx,gy,SEC[s]['utm']).sum())
        if k and k*st*st>1200:SEC[s]['cols'][n]=SEC[s]['cols'].get(n,0)+k*st*st
lr,_=D('LOCALIDAD')
for r in lr:
    if r.get('SECCION') in SEC:SEC[r['SECCION']]['cols'].setdefault(utf(r['NOMBRE']).strip(),0)
print('sin colonia ni localidad:',[s for s in SEC if not SEC[s]['cols']][:30])
# ---- resultados
def res(f,campo):
    ws=openpyxl.load_workbook('../datos/NL_%s_2024.xlsx'%f,read_only=True).worksheets[0];it=ws.iter_rows(values_only=True)
    for r in it:
        if r and str(r[0]).strip()=='CLAVE_CASILLA':h=[str(c).strip() for c in r];break
    p0,p1=h.index('PAN'),h.index('TOTAL_VOTOS_CALCULADO')
    por=collections.defaultdict(collections.Counter);terr=collections.defaultdict(collections.Counter);cas=collections.defaultdict(list);ln=collections.Counter();anti=0;err=0;nc=0
    for r in it:
        if not r or r[2]!=19:continue
        q=dict(zip(h,r));v={p:int(q[p] or 0) for p in h[p0:p1]};t=int(q['TOTAL_VOTOS_CALCULADO'] or 0)
        if sum(v.values())!=t:err+=1
        if q['CONTABILIZADA']!=1:nc+=1
        terr[q[campo]].update(v)
        s=q['SECCION']
        if s=='N/A':anti+=t;terr[q[campo]]['_sin_seccion']+=t;continue
        por[s].update(v);por[s]['_tot']+=t;ln[s]+=int(q['LISTA_NOMINAL'] or 0);cas[s].append((q['TIPO_CASILLA'],int(q['ID_CASILLA']),int(q['EXT_CONTIGUA'] or 0)))
    print(f,'casillas',sum(map(len,cas.values())),'votos',sum(a['_tot'] for a in por.values()),'sin sección',anti,'actas que no suman',err,'no contab.',nc)
    return dict(por),dict(terr),dict(cas),ln
RA,TA,CA,LA=res('AYUN','ID_MUNICIPIO');RD,TD,CD,LD=res('DIP_LOC','ID_DISTRITO_LOCAL')
# ---- calles: cada tramo queda en la sección de su punto medio
nodes={};nid={};E=[];mx=[];my=[]
def node(p):
    k=(round(p[0]),round(p[1]))
    if k not in nid:nid[k]=len(nid);nodes[nid[k]]=W(*p)
    return nid[k]
for capa in ('VIALIDAD','PAVIMENTADA','TERRACERIA'):
    vr,vs=D(capa)
    for r,g in zip(vr,vs):
        n=utf(str(r.get('NOMBRE') or '')).strip();cat=r.get('CATEGORIA',0) if capa=='VIALIDAD' else 9
        for part in g or []:
            ids=[node(p) for p in part]
            for i,(a,b) in enumerate(zip(ids,ids[1:])):
                if a!=b:E.append([a,b,None,n,cat]);mx.append((part[i][0]+part[i+1][0])/2);my.append((part[i][1]+part[i+1][1])/2)
mx,my=np.array(mx),np.array(my);own=np.zeros(len(E),int);o=np.argsort(mx);mxs=mx[o]
for s in SEC:
    b=SEC[s]['bb'];i=o[np.searchsorted(mxs,b[0]):np.searchsorted(mxs,b[2],'right')];i=i[(my[i]>=b[1])&(my[i]<=b[3])]
    if len(i):own[i[pip(mx[i],my[i],SEC[s]['utm'])]]=s
for e,s in zip(E,own):e[2]=int(s)
E=[e for e in E if e[2]]
print('tramos',len(E),'nodos',len(nodes),'cat',collections.Counter(e[4] for e in E))
con=collections.Counter(e[2] for e in E if e[4]!=9);print('secciones sin calles urbanas',len([s for s in SEC if not con[s]]),'sin nada',len(set(SEC)-{e[2] for e in E}))
for s in SEC.values():s['r']=[[W(*p) for p in g] for g in s['utm']];del s['bb']
dr,dg=D('DISTRITO_LOCAL')
esc,esg=D('ESCUELA')
pickle.dump({'SEC':SEC,'NOM':NOM,'MUNR':{r['MUNICIPIO']:g for r,g in zip(mr,ms)},'DLR':{r['DISTRITO_L']:g for r,g in zip(dr,dg)},'RA':RA,'TA':TA,'CA':CA,'LA':LA,'RD':RD,'TD':TD,'CD':CD,'LD':LD,'nodes':nodes,'E':E,'ESC':[(utf(str(r.get('NOMBRE') or '')),W(*g)) for r,g in zip(esc,esg) if g and not isinstance(g[0],(list,tuple))],'ENT':D('ENTIDAD')[1]},open('../datos/base.pkl','wb'))
print({NOM[r['MUNICIPIO']]:utf(r['NOMBRE']) for r in mr})
