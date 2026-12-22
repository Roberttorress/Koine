"""Paso 4. Un paquete por territorio (51 municipios, 26 distritos locales y el estado) -> ../sitio/datos/<id>.js y catálogo ../src/js/00-territorios.js
Municipios: ayuntamiento 2024. Distritos y estado: diputación local 2024."""
import pickle,math,json,collections,datetime as dt,bisect,os,sys,hashlib
import numpy as np
B=pickle.load(open('../datos/base.pkl','rb'));C=pickle.load(open('../datos/caminatas.pkl','rb'));CAS=pickle.load(open('../datos/casillas.pkl','rb'))
SEC,NOM,N,W,M=B['SEC'],B['NOM'],B['nodes'],C['W'],C['M'];sys.path.insert(0,'.');import shpread as S
OUT='../sitio/datos/';os.makedirs(OUT,exist_ok=True)
J=lambda o:json.dumps(o,ensure_ascii=False,separators=(',',':'))
def enc(P):
    o=[];px=py=0
    for lo,la in P:x=round(lo*1e5);y=round(la*1e5);o+=[x-px,y-py];px,py=x,y
    return o
kx=lambda la:111320*math.cos(math.radians(la))
def dm(p,q):return math.hypot((p[0]-q[0])*kx(p[1]),(p[1]-q[1])*110574)
CEN={}
for s,v in SEC.items():
    r=max(v['r'],key=len);CEN[s]=((min(p[0] for p in r)+max(p[0] for p in r))/2,(min(p[1] for p in r)+max(p[1] for p in r))/2)
adj=collections.defaultdict(dict)
for a,b,s,n,c in B['E']:
    if a!=b:adj[a].setdefault(b,n);adj[b].setdefault(a,n)
# ---------- votos: cada coalición de 2024 cuenta como una sola fuerza donde sí existió
COL={'PAN':'#1f5fbf','PRI':'#0b7a4b','PRD':'#e0b400','FyC':'#1d4f9c','MC':'#f07d00','MORENA':'#8a1538','SHH':'#8a1538','PVEM':'#5fae2e','PT':'#d52b1e','VIDA':'#7b4fa0','ESO':'#4a5fa5','PL':'#1b98a8','PES':'#8a6d3b','PJ':'#6b7280','IND':'#3f4a59'}
NM={'MC':'MC','MORENA':'Morena','SHH':'Morena-PVEM','IND':'Independiente','ESO':'Encuentro Solidario','PL':'Partido Liberal','PES':'PES','PJ':'Partido Justicialista','VIDA':'VIDA'}
PR=['PAN','PRI','PRD','PVEM','PT','MC','MORENA','VIDA','ESO','PL','PES','PJ','CAND_IND_1']
CO={'C_PAN_PRI_PRD':('PAN','PRI','PRD'),'C_PAN_PRI':('PAN','PRI'),'C_PAN_PRD':('PAN','PRD'),'C_PRI_PRD':('PRI','PRD')}
def grupos(t):
    u=set().union(*[set(v) for k,v in CO.items() if t.get(k)] or [set()]);g=[]
    if u:g.append(('FyC','-'.join(p for p in('PAN','PRI','PRD') if p in u),[p for p in('PAN','PRI','PRD') if p in u]+list(CO)))
    m=bool(t.get('C_PVEM_MORENA'))
    if m:g.append(('SHH','Morena-PVEM',['MORENA','PVEM','C_PVEM_MORENA']))
    us={x for a in g for x in a[2]}
    for p in PR:
        if p not in us:k='IND' if p.startswith('CAND') else p;g.append((k,NM.get(k,k),[p]))
    return g
def votos(secs,R,LN,gde):
    """gde(s) -> grupos que aplican a esa sección"""
    V={};nom={};tot=collections.Counter()
    for s in secs:
        a=R.get(s);V[s]=collections.Counter()
        if not a:continue
        for k,n,ps in gde(s):
            x=sum(a.get(p,0) for p in ps)
            if x:V[s][k]+=x
            if k=='FyC' and k in nom and len(n)<len(nom[k]):continue
            nom[k]=n
        tot.update(V[s])
        assert sum(V[s].values())+a['NULOS']+a['NO_REGISTRADAS']==a['_tot'],s
    T=sum(tot.values()) or 1
    top={k for s in secs for k,_ in V[s].most_common(2)};ks=[k for k,x in tot.most_common() if x>=.01*T or k in top];ot=[k for k in tot if k not in ks]
    return V,[(k,nom[k],COL[k]) for k in ks],ks,ot
# ---------- zonas
def kmeans(secs,k):
    P=np.array([[CEN[s][0]*.9,CEN[s][1]] for s in secs]);w=np.array([max(1,B['LD'].get(s,0)) for s in secs],float)
    if k<=1 or len(secs)<=k:return [0]*len(secs)
    ce=[P[np.argmin(P[:,0])]]
    while len(ce)<k:ce.append(P[np.argmax(np.min([((P-c)**2).sum(1) for c in ce],0))])
    ce=np.array(ce);pen=np.zeros(k)
    for it in range(120):
        d=((P[:,None]-ce[None])**2).sum(2);sc=d.min(1).mean()+1e-12;l=np.argmin(d+pen[None]*sc,1)
        q=np.bincount(l,w,k)/w.sum()*k;pen=np.clip(pen+.12*(q-1),-3,6)
        ce=np.array([np.average(P[l==j],0,w[l==j]) if (l==j).any() else ce[j] for j in range(k)])
    return list(l)
def tc(t):
    sm={'De','Del','La','Las','Los','El','Y','En','A'};return ' '.join(x.lower() if i and x in sm else x for i,x in enumerate(t.title().split()))
def col1(s):d=SEC[s]['cols'];return max(d,key=d.get) if d else ''
def lado(c,o,rx,ry):
    x=(c[0]-o[0])/(rx or 1);y=(c[1]-o[1])/(ry or 1);h=abs(x)<.16 and abs(y)<.16
    if h:return 'Centro'
    ns='Norte' if y>0 else 'Sur';eo='Oriente' if x>0 else 'Poniente'
    return (ns+'-'+eo.lower()) if min(abs(x),abs(y))>.45*max(abs(x),abs(y)) else ns if abs(y)>abs(x) else eo
def zonas(secs,tipo):
    if tipo=='e':
        z=collections.defaultdict(list)
        for s in secs:z[SEC[s]['dl']].append(s)
        return [('DL %02d · %s'%(d,', '.join(NOM[m] for m,_ in collections.Counter(SEC[s]['mun'] for s in z[d]).most_common(2))),z[d]) for d in sorted(z)]
    por=collections.defaultdict(list);R=[]
    for s in secs:por[SEC[s]['mun']].append(s)
    for m in sorted(por,key=lambda m:-len(por[m])):
        L=por[m];k=max(1,min(14,round(len(L)/32))) if len(por)>1 or len(L)>=26 else (2 if len(L)>=12 else 1);l=kmeans(L,k);G=[[s for s,q in zip(L,l) if q==j] for j in range(k)];G=[g for g in G if g]
        X=[CEN[s] for s in L];o=(sum(p[0] for p in X)/len(X),sum(p[1] for p in X)/len(X));rx=max(abs(p[0]-o[0]) for p in X);ry=max(abs(p[1]-o[1]) for p in X)
        G.sort(key=lambda g:-max(CEN[s][1] for s in g))
        for g in G:
            if len(G)==1:R.append((NOM[m] if len(por)>1 else 'Todo el municipio',g));continue
            c=(sum(CEN[s][0] for s in g)/len(g),sum(CEN[s][1] for s in g)/len(g));cc=collections.Counter()
            for s in g:
                d=SEC[s]['cols'];t=sum(d.values()) or 1
                for n,a in d.items():cc[n]+=B['LD'].get(s,0)*a/t
            R.append(((NOM[m]+' ' if len(por)>1 else '')+lado(c,o,rx,ry)+' · '+tc(cc.most_common(1)[0][0]),g))
    return R
# ---------- calendario
D0,D1=dt.date(2027,4,4),dt.date(2027,6,2);dias=[D0+dt.timedelta(i) for i in range((D1-D0).days+1)]
LAB=[d for d in dias if d.weekday()!=6];DOM=[d for d in dias if d.weekday()==6];CAP=len(LAB)*2
def largo(w):return sum(dm(N[a],N[b]) for a,b in zip(w,w[1:]) if a is not None and b is not None)
def plan(tipo,Z,I):
    """I[s]: votos en disputa. Si no cabe todo en CAP turnos, entran primero las secciones con más votos en disputa por km."""
    zd={s:i for i,(_,g) in enumerate(Z) for s in g};secs=[s for s in zd if s in W and I.get(s,0)>0]
    rk=sorted(secs,key=lambda s:-I[s]/(M[s]/1000+1.5))
    if tipo=='e':  # cada municipio recibe al menos una visita; el resto se reparte por lista nominal
        por=collections.defaultdict(list)
        for s in rk:por[SEC[s]['mun']].append(s)
        ln={m:sum(B['LD'].get(s,0) for s in L) for m,L in por.items()};n={m:1 for m in por};T=sum(ln.values())
        while sum(n.values())<CAP:m=max((m for m in por if n[m]<len(por[m])),key=lambda m:ln[m]/(n[m]+.0)**1.0);n[m]+=1
        el=[s for m in por for s in por[m][:n[m]]];trozos=[[W[s]] for s in el];ow=[[s] for s in el];ses=[]
        for s in el:
            w=W[s];L=0;q=[w[0]]
            for a,b in zip(w,w[1:]):
                if a is None or b is None:
                    if L>2500:break
                    if b is None:continue
                else:L+=dm(N[a],N[b])
                q.append(b)
                if L>6500:break
            ses.append(([x for x in q if x is not None],collections.Counter({s:L})))
        orden=sorted(range(len(ses)),key=lambda i:(zd[el[i]],SEC[el[i]]['mun']))
        # recorrido por el estado: del más lejano al área metropolitana, cerrando en Monterrey
        mt=CEN[max((s for s in secs if SEC[s]['mun']==40),key=lambda s:B['LD'].get(s,0))]
        ms=sorted(por,key=lambda m:-dm(CEN[por[m][0]],mt));pos={m:i for i,m in enumerate(ms)};orden=sorted(range(len(ses)),key=lambda i:(pos[SEC[el[i]]['mun']],zd[el[i]],CEN[el[i]][0]))
        return [ses[i]+(zd[el[i]],) for i in orden],set(el)
    pres=CAP*6200
    while True:
        ses,el=corta(rk,Z,zd,pres)
        if len(ses)<=CAP or pres<20000:return ses[:CAP],el
        pres*=.93
def corta(rk,Z,zd,pres):
    """Une las caminatas por cercanía y las parte en turnos. Un salto de más de 600 m nunca queda dentro de un turno."""
    km=0;el=set()
    for s in rk:
        if km+M[s]>pres and el:continue
        el.add(s);km+=M[s]
    WK=[];own=[];last=None
    for zi,(_,g) in enumerate(Z):
        rem={s for s in g if s in el}
        while rem:
            s=min(rem,key=lambda x:dm(CEN[x],last)) if last else max(rem,key=lambda x:CEN[x][1]);rem.discard(s);w=W[s]
            f=next(x for x in w if x is not None);e=next(x for x in reversed(w) if x is not None)
            if last and dm(N[e],last)<dm(N[f],last):w=w[::-1]
            WK+=[x for x in w if x is not None];own+=[s]*(len(WK)-len(own));last=N[WK[-1]]
    isl=[];i=0
    for j in range(1,len(WK)+1):
        if j==len(WK) or dm(N[WK[j-1]],N[WK[j]])>600:isl.append((i,j));i=j
    ses=[]
    for i,j in isl:
        P=WK[i:j];O=own[i:j];cum=[0]
        for a,b in zip(P,P[1:]):cum.append(cum[-1]+dm(N[a],N[b]))
        TOT=cum[-1]
        if TOT<500:continue
        NS=max(1,round(TOT/5400));ok=[x for x in range(1,len(P)-1) if len(adj[P[x]])>=3 or P[x+1] not in adj[P[x]]];cs=[cum[x] for x in ok];cut=[0]
        for q in range(1,NS):
            t=TOT*q/NS;k=bisect.bisect_left(cs,t);c=[ok[x] for x in range(max(0,k-6),min(len(ok),k+6)) if ok[x]>cut[-1]]
            if c:cut.append(min(c,key=lambda x:abs(cum[x]-t)-(260 if P[x+1] not in adj[P[x]] else 0)))
        cut.append(len(P)-1)
        for a,b in zip(cut,cut[1:]):
            mt=collections.Counter()
            for x in range(a+1,b+1):mt[O[x]]+=cum[x]-cum[x-1]
            if b-a>=1:ses.append((P[a:b+1],mt,zd[mt.most_common(1)[0][0]]))
    return ses,el
def dias_js(ses,NT):
    n=len(ses);R=[];sp=collections.defaultdict(list)
    for q,(p,mt,z) in enumerate(ses):
        k=int(q*CAP/n) if n<CAP else q;secs=[s for s,v in mt.most_common() if v>=300] or [mt.most_common(1)[0][0]];ca=[];nm=[]
        for a,b in zip(p,p[1:]):
            x=adj[a].get(b,'')
            if x and x not in ca:ca.append(x)
            nm.append(NT.setdefault(x,len(NT)))
        R.append({'dia':q+1,'cal':k//2+1,'turno':'Tarde' if k%2 else 'Mañana','f':z+1,'secs':secs,'parte':'','fecha':LAB[k//2].isoformat(),'nm':nm,'calles':ca[:40],'c':enc([N[x] for x in p])})
        for s in secs:sp[s].append(q)
    cal={c:i+1 for i,c in enumerate(sorted({r['cal'] for r in R}))}
    for q,r in enumerate(R):L=sp[r['secs'][0]];r['parte']='%d/%d'%(L.index(q)+1,len(L));r['cal']=cal[r['cal']]
    return R
# ---------- simplificar contornos solo para el estado, sin abrir huecos entre secciones vecinas
def simplifica(secs,tol):
    due=collections.defaultdict(set)
    for s in secs:
        for r in SEC[s]['r']:
            for p in r:due[p].add(s)
    def dp(P):
        if len(P)<3:return P
        a,b=P[0],P[-1];k=kx(a[1]);ax,ay=a[0]*k,a[1]*110574;dx,dy=b[0]*k-ax,b[1]*110574-ay;h=math.hypot(dx,dy) or 1e-9;m,i=0,0
        for j in range(1,len(P)-1):
            x,y=P[j][0]*k-ax,P[j][1]*110574-ay;d=abs(dx*y-dy*x)/h if h>1 else math.hypot(x,y)
            if d>m:m,i=d,j
        return dp(P[:i+1])[:-1]+dp(P[i:]) if m>tol else [a,b]
    R={}
    for s in secs:
        o=[]
        for r in SEC[s]['r']:
            r=r[:-1] if r[0]==r[-1] else r;n=len(r);nu=[i for i in range(n) if len(due[r[i]])>=3 or due[r[i]]!=due[r[i-1]] or due[r[i]]!=due[r[(i+1)%n]]]
            if len(nu)<2:i=min(range(n),key=lambda i:r[i]);j=max(range(n),key=lambda i:r[i]);nu=sorted({i,j})
            t=[]
            for a,b in zip(nu,nu[1:]+[nu[0]+n]):
                A=[r[i%n] for i in range(a,b+1)];inv=A[0]>A[-1];Q=dp(A[::-1] if inv else A);t+=(Q[::-1] if inv else Q)[:-1]
            if len(t)>=3:o.append(t+[t[0]])
        R[s]=o or SEC[s]['r']
    return R
def codg(t,i,e):return 'B' if t=='B' else (t+str(i)+('C'+str(e) if t=='E' and e else ''))
def casillas(secs,CR):
    R=[];n={}
    for s in secs:
        g=[list(x) for x in CAS.get(s,[])];ya={c for x in g for c in x[6]};of=[codg(*c) for c in CR.get(s,[])]
        if len(of)>len(ya):
            f=[c for c in of if c not in ya]
            if f:g.append([s,'Domicilio por confirmar','',None,None,0,f])
        for x in g:x[6]=sorted(set(x[6]))
        R+=g;n[s]=sum(len(x[6]) for x in g)
    return R,n
IDX=[]
def arma(id_,tipo,nombre,secs,contorno):
    secs=sorted(secs)
    if tipo=='m':R,LN,CR,g=B['RA'],B['LA'],B['CA'],grupos(B['TA'][int(id_[1:])]);gde=lambda s:g
    else:
        R,LN,CR=B['RD'],B['LD'],B['CD'];gg={d:grupos(t) for d,t in B['TD'].items()};gde=lambda s:gg[SEC[s]['dl']]
    V,cont,ks,ot=votos(secs,R,LN,gde);Z=zonas(secs,tipo);I={};L=[];rs=simplifica(secs,8) if tipo=='e' else None
    for s in secs:
        a=R.get(s,{});tot=a.get('_tot',0);o=V[s].most_common(2);g1=o[0][1] if o else 0;g2=o[1][1] if len(o)>1 else 0;mg=(g1-g2)/tot if tot else 0
        I[s]=round(tot*(1-min(mg,.4)/.5)) if tot else 0;d=SEC[s]['cols']
        x={'s':s,'ln':LN.get(s,0),'meta':g1+1 if tot else 0,'tot':tot,'v':[V[s].get(k,0) for k in ks],'ot':sum(V[s].get(k,0) for k in ot),'nu':a.get('NULOS',0)+a.get('NO_REGISTRADAS',0),'pa':round(100*tot/LN[s],1) if LN.get(s) else 0,'dis':I[s],'m':SEC[s]['mun'],
           'col':', '.join(tc(c) for c in sorted(d,key=lambda z:-d[z])[:5]),'r':[enc(r) for r in (rs[s] if rs else SEC[s]['r'])]}
        L.append(x)
    ses,el=plan(tipo,Z,I);NT={'':0};days=dias_js(ses,NT);by={x['s']:x for x in L};merc=[]
    for d in DOM:
        wk=list(dict.fromkeys(s for r in days if d<dt.date.fromisoformat(r['fecha'])<=d+dt.timedelta(6) for s in r['secs'])) or sorted(secs,key=lambda s:-by[s]['ln'])
        t=sorted(wk,key=lambda s:-by[s]['ln'])[:4];merc.append({'fecha':d.isoformat(),'secs':t,'cols':[tc(col1(s)) for s in t],'f':1})
    ss=set(secs);sg=[];px=py=0
    if tipo!='e':
        for a,b,s,n,c in B['E']:
            if s in ss:
                (x0,y0),(x1,y1)=N[a],N[b];x,y=round(x0*1e5),round(y0*1e5);sg+=[x-px,y-py,round(x1*1e5)-x,round(y1*1e5)-y];px,py=x,y
    casi,nc=casillas(secs,CR);ou=max(contorno,key=lambda r:abs(S.ring_area(r)));ou=[S.utm14n_to_wgs84(*p) for p in ou];T=sum(x['tot'] for x in L);la=[p[1] for p in ou]
    ter={'id':id_,'t':tipo,'n':nombre,'el':{'m':'Ayuntamiento','d':'Diputación local','e':'Gubernatura'}[tipo],'src':'Ayuntamiento 2024' if tipo=='m' else 'Diputación local 2024','lat':round((min(la)+max(la))/2,3),'muns':sorted({SEC[s]['mun'] for s in secs}),'cub':len({s for r in days for s in r['secs']}),'nsec':len(secs)}
    js='window.__D='+J({'ter':ter,'cont':cont,'org':{'cas':nc,'zones':[{'n':n,'secs':sorted(g)} for n,g in Z]},'casi':casi,'days':days,'merc':merc,'NT':list(NT),'secs':L,'seg':sg,'outer':enc(ou),'mun':{m:NOM[m] for m in ter['muns']}})+';'
    open(OUT+id_+'.js','w').write(js);tv=collections.Counter()
    for s in secs:tv.update(V[s])
    IDX.append({'id':id_,'t':tipo,'n':nombre,'s':len(secs),'ln':sum(x['ln'] for x in L),'muns':[NOM[m] for m in ter['muns']] if tipo=='d' else []})
    print(id_,nombre,'· secc',len(secs),'· votos',T,'· gana',tv.most_common(1)[0],'· zonas',len(Z),'· rec',len(days),'en',ter['cub'],'secc · km',round(sum(largo(p) for p,_,_ in ses)/1000/len(ses),1),'· cas',sum(nc.values()),'· KB',len(js)//1024,flush=True)
    return ter
sel=sys.argv[1:]
for m in sorted(NOM,key=lambda m:NOM[m]):
    if not sel or 'm%d'%m in sel:arma('m%d'%m,'m',NOM[m],[s for s in SEC if SEC[s]['mun']==m],B['MUNR'][m])
for d in range(1,27):
    if not sel or 'd%d'%d in sel:arma('d%d'%d,'d','Distrito Local %02d'%d,[s for s in SEC if SEC[s]['dl']==d],B['DLR'][d])
if not sel or 'e' in sel:
    er=S.read_shp('/tmp/stgo/shp/ENTIDAD.shp')[0];arma('e','e','Nuevo León',list(SEC),er)
if not sel:
    json.dump(IDX,open('../datos/indice.json','w'),ensure_ascii=False)
