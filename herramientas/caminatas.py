"""Paso 2. Caminata casa por casa de cada sección (una sola vez por sección) -> ../datos/caminatas.pkl"""
import pickle,math,heapq,collections,time
B=pickle.load(open('../datos/base.pkl','rb'));N=B['nodes'];SEC=B['SEC']
KY=110574
def dist(a,b):
    p,q=N[a],N[b];return math.hypot((p[0]-q[0])*111320*math.cos(math.radians(p[1])),(p[1]-q[1])*KY)
adj=collections.defaultdict(dict);por=collections.defaultdict(list);rur=collections.defaultdict(list)
for a,b,s,n,c in B['E']:
    L=dist(a,b)
    if L<=0:continue
    if b not in adj[a] or c!=9:adj[a][b]=(L,n);adj[b][a]=(L,n)
    (rur if c==9 else por)[s].append((a,b,L,n,c))
ek=lambda a,b:(a,b) if a<b else (b,a)
def cerca(cur,pend,maxd):
    """camino más corto por calles hasta el nodo más próximo con cuadras pendientes"""
    d={cur:0};pv={};pq=[(0,cur)]
    while pq:
        x,u=heapq.heappop(pq)
        if x>d.get(u,1e18):continue
        if x>maxd:return None
        if u!=cur and pend.get(u):
            p=[u]
            while p[-1]!=cur:p.append(pv[p[-1]])
            return p[::-1]
        for v,(L,_) in adj[u].items():
            if x+L<d.get(v,1e18):d[v]=x+L;pv[v]=u;heapq.heappush(pq,(x+L,v))
def camina(ed,ref=None,tope=None):
    pend=collections.defaultdict(set)
    for a,b,*_ in ed:pend[a].add(b);pend[b].add(a)
    ini=[n for n in pend];cur=min(ini,key=lambda n:(N[n][0]-ref[0])**2+(N[n][1]-ref[1])**2) if ref else min(ini,key=lambda n:(N[n][0],N[n][1]))
    w=[cur];ant=None;falta=sum(map(len,pend.values()))//2;Lt=0
    def quita(a,b):
        nonlocal falta
        if b in pend[a]:pend[a].discard(b);pend[b].discard(a);falta-=1
    while falta:
        if tope and Lt>tope:break
        op=pend[cur]
        if op:
            if len(op)==1 or ant is None:v=next(iter(op))
            else:  # derecho por la misma calle si se puede; antes los callejones
                nm=adj[ant][cur][1] if cur in adj[ant] else '';ax,ay=N[cur][0]-N[ant][0],N[cur][1]-N[ant][1]
                def pt(v):
                    bx,by=N[v][0]-N[cur][0],N[v][1]-N[cur][1];h=math.hypot(ax,ay)*math.hypot(bx,by) or 1
                    return ((3 if len(adj[v])==1 else 0)+(1 if nm and adj[cur][v][1]==nm else 0)+(ax*bx+ay*by)/h)
                v=max(op,key=pt)
            quita(cur,v);Lt+=adj[cur][v][0];w.append(v);ant,cur=cur,v;continue
        p=cerca(cur,pend,1500)
        if p:
            for a,b in zip(p,p[1:]):Lt+=adj[a][b][0]
            w+=p[1:];ant,cur=p[-2],p[-1]
        else:
            n=min((n for n in pend if pend[n]),key=lambda n:dist(n,cur));w+=[None,n];ant,cur=None,n
    return w
OUT={};RE=[];t=time.time();M={}
for s in SEC:
    ed=[e for e in por[s] if e[4]==2] or por[s];rural=False
    if sum(e[2] for e in ed)<250:ed=ed+rur[s];rural=True
    if not ed:continue
    w=camina(ed,tope=9000 if rural else None);OUT[s]=w
    largo=lambda w:sum(dist(a,b) for a,b in zip(w,w[1:]) if a is not None and b is not None)
    M[s]=largo(w)
    if M[s]>20000:  # sección muy extensa: solo 18 km alrededor de su núcleo principal
        xs=sorted(N[e[0]][0] for e in ed);ys=sorted(N[e[0]][1] for e in ed);RE.append(s)
        w=OUT[s]=camina(ed,ref=(xs[len(xs)//2],ys[len(ys)//2]),tope=18000);M[s]=largo(w)
pickle.dump({'W':OUT,'M':M,'RE':RE},open('../datos/caminatas.pkl','wb'))
v=sorted(M.values());print(len(OUT),'secciones ·',round(sum(v)/1000),'km · mediana',round(v[len(v)//2]),'máx',round(v[-1]),'·',round(time.time()-t),'s; más largas',sorted(((round(M[s]),s) for s in M),reverse=True)[:8])
util=sum(e[2] for s in OUT for e in por[s] if e[4]==2);print('repetición',round(sum(v)/util,2));print('recortadas',len(RE));print('sin caminata',[ (s,B['NOM'][SEC[s]['mun']]) for s in SEC if s not in OUT])
