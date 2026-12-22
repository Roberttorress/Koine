"""Paso 3. Domicilios de casilla: agrupa por lugar y lo ubica en el mapa por cruce de calles o escuela -> ../datos/casillas.pkl
ok=1: cruce o escuela dentro de la sección. ok=0: aproximada (la app la marca "por confirmar"). Sin pista: sin punto en el mapa."""
import json,re,math,pickle,collections,unicodedata,difflib
B=pickle.load(open('../datos/base.pkl','rb'));SEC=B['SEC'];N=B['nodes']
raw=json.load(open('../datos/cas/raw_0.json'))+json.load(open('../datos/cas/raw_1.json'))
def nz(s):
    s=''.join(c for c in unicodedata.normalize('NFD',s.upper()) if unicodedata.category(c)!='Mn');s=re.sub(r'[^A-Z0-9 ]',' ',s)
    s=re.sub(r'\b(CALLES?|AVENIDAS?|AV|AVE|PRIVADA|PRIV|CDA|CERRADA|PASEO|BOULEVARD|BLVD|CALZADA|ANDADOR|PROLONGACION|PROL|CARRETERA|LIC|LICENCIADO|GRAL|GENERAL|ING|INGENIERO|DR|DOCTOR|PROFRA?|PROFESORA?|DE|DEL|LA|LAS|LOS|EL|Y)\b',' ',s);return ' '.join(s.split())
def pip(p,R):
    x,y=p;c=False
    for r in R:
        for (x1,y1),(x2,y2) in zip(r,r[1:]+r[:1]):
            if (y1>y)!=(y2>y) and x<x1+(y-y1)*(x2-x1)/(y2-y1):c=not c
    return c
def d(a,b):return math.hypot((a[0]-b[0])*100300,(a[1]-b[1])*110574)
calles=collections.defaultdict(lambda:collections.defaultdict(set))
for a,b,s,n,c in B['E']:
    if n:k=nz(n);calles[s][k]|={a,b} if k else set()
bx={s:(min(p[0] for r in v['r'] for p in r),min(p[1] for r in v['r'] for p in r),max(p[0] for r in v['r'] for p in r),max(p[1] for r in v['r'] for p in r)) for s,v in SEC.items()}
m=.0012;vec={}
def vecinos(s):
    if s not in vec:
        b=bx[s];vec[s]=[t for t in SEC if bx[t][0]<=b[2]+m and bx[t][2]>=b[0]-m and bx[t][1]<=b[3]+m and bx[t][3]>=b[1]-m]
    return vec[s]
esc=collections.defaultdict(list)
for n,p in B['ESC']:
    for s,b in bx.items():
        if b[0]<=p[0]<=b[2] and b[1]<=p[1]<=b[3] and pip(p,SEC[s]['r']):esc[s].append((nz(n),p));break
def busca(n,s):
    n=nz(n)
    if not n:return set()
    out=set();tn=set(n.split());ns=n.replace(' ','')
    for t in vecinos(s):
        for k,v in calles[t].items():
            tk=set(k.split())
            if k==n or k.replace(' ','')==ns or ((tn<=tk or tk<=tn) and min(len(tn),len(tk))>=1 and len(max(tn&tk,key=len,default=''))>=4) or (len(ns)>=6 and difflib.SequenceMatcher(None,ns,k.replace(' ','')).ratio()>=.88):out|=v
    return out
def partes(u):
    U=u.upper();g=re.search(r'\b(CALLE|AVENIDA|AV\.|BOULEVARD|PRIVADA|ANDADOR|CERRADA|CARRETERA)\s+(.+?),',U);st=g.group(2) if g else ''
    e=re.search(r'ENTRE\s+(?:LAS?\s+|LOS\s+)?(?:CALLES?|AVENIDAS?|AV\.?)?\s*(.+?)\s+Y\s+(?:CALLE\s+|AVENIDA\s+|AV\.?\s+)?(.+)$',U)
    return st,(e.group(1) if e else ''),(e.group(2).rstrip('. ') if e else '')
def cruce(X,Y):
    I=X&Y
    if I:return N[min(I)]
    b=None
    for i in X:
        for j in Y:
            q=d(N[i],N[j])
            if q<30 and (b is None or q<b[0]):b=(q,N[i])
    return b[1] if b else None
def cen(s):
    r=max(SEC[s]['r'],key=len);return (sum(p[0] for p in r)/len(r),sum(p[1] for p in r)/len(r))
def fuera(p,s):return 0 if pip(p,SEC[s]['r']) else min(d(p,q) for r in SEC[s]['r'] for q in r)
def tc(t):
    sm={'De','Del','La','Las','Los','El','Y','En','A'};return ' '.join(x.lower() if i and x in sm else x for i,x in enumerate(t.title().split()))
def code(c):
    t,*n=c.split();n=(n+['1'])[0] if t!='Extraordinaria' else ' '.join(n);t={'Básica':'B','Contigua':'C','Especial':'S','Extraordinaria':'E'}[t];return t if t=='B' else t+n
G=collections.OrderedDict();mal=[]
for o in raw:
    s=o['s']
    if not o['cas']:  # las extraordinarias traen la etiqueta metida en el domicilio
        g=re.search(r'\b(Extraordinaria|Especial|Contigua|Básica)\s+(\d+)(?:\s+Contigua\s+(\d+))?\s*',o['ub'])
        if g:o['cas']=g.group(1)+' '+g.group(2)+('C'+g.group(3) if g.group(3) else '');o['ub']=(o['ub'][:g.start()]+o['ub'][g.end():]).strip()
    u=re.sub(r'\s+',' ',re.sub(r'^(Casilla\s+)?Ubicación\s+','',o['ub'])).strip(' ,')
    if s not in SEC or not o['cas'] or not u:mal.append(o);continue
    mu=B['NOM'][SEC[s]['mun']]
    u=re.sub(r',\s*C[ÓO]DIGO POSTAL\s*\d*','',u,flags=re.I);u=re.sub(r',\s*[^,]{3,40},\s*NUEVO LE[ÓO]N\.?\s*,?',', ',u,flags=re.I);u=re.sub(r'\s+,',',',u).strip(' ,')
    G.setdefault((s,u),[]).append(code(o['cas']))
print('casillas leídas',len(raw),'no usables',len(mal),mal[:3],'lugares',len(G))
st=collections.Counter();R=collections.defaultdict(list)
for (s,u),cs in G.items():
    a,b,c=partes(u);lg=u.split(',')[0].strip();p=None;q=''
    n=nz(lg);es=[(difflib.SequenceMatcher(None,n,k).ratio(),x) for k,x in esc[s] if k]+[(1,x) for k,x in esc[s] if k and len(k)>8 and k in n]
    if es and max(es)[0]>=.8:p=max(es)[1];q='escuela'
    if not p:
        A=busca(a,s) if a else set();X=busca(b,s) if b else set();Y=busca(c,s) if c else set()
        i=cruce(A,X) if A and X else None;j=cruce(A,Y) if A and Y else None
        if i and j and d(i,j)<700:p=((i[0]+j[0])/2,(i[1]+j[1])/2);q='cuadra'
        elif i or j:p=i or j;q='esquina'
        if p and fuera(p,s)>150:p=None
        if not p:
            I=[N[k] for k in (A or X or Y) if pip(N[k],SEC[s]['r'])]
            if I:z=cen(s);p=min(I,key=lambda t:d(t,z));q='calle'
    st[q or 'sin punto']+=1
    R[s].append([s,tc(lg),u,round(p[0],5) if p else None,round(p[1],5) if p else None,1 if q in('escuela','cuadra','esquina') else 0,cs])
print(st);pickle.dump(dict(R),open('../datos/casillas.pkl','wb'))
of={s:len(v) for s,v in B['CD'].items()};le={s:sum(len(g[6]) for g in v) for s,v in R.items()}
print('secciones con distinto número de casillas que los resultados',[(s,of.get(s),le.get(s)) for s in of if of.get(s)!=le.get(s)][:25],sum(of.get(s)!=le.get(s) for s in of))
print(R[356][:1],R[1][:2],R[2600][:1])
