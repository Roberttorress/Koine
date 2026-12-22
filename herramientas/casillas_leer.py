"""Lee del listado oficial 2024 (INE/IEEPCNL, PDF) solo sección, tipo de casilla y ubicación. No toma nombres de funcionarios.
   python3 casillas_leer.py <pdf> <parte> <partes>"""
import json,re,statistics,sys,pdfplumber
pdf_,k,K=sys.argv[1],int(sys.argv[2]),int(sys.argv[3])
def line_text(chs):
    chs=sorted(chs,key=lambda c:c['x0']);out='';prev=None
    gaps=[b['x0']-a['x1'] for a,b in zip(chs,chs[1:]) if a['text']!=' ' and b['text']!=' '];thr=None
    if gaps: med=statistics.median(gaps);thr=max(med*2.2,med+1.6)
    for c in chs:
        if c['text']==' ':
            if not out.endswith(' '):out+=' '
            prev=c;continue
        if prev and prev['text']!=' ' and thr is not None and c['x0']-prev['x1']>thr and not out.endswith(' '):out+=' '
        out+=c['text'];prev=c
    return out.strip()
def block_text(chs):
    L={}
    for c in chs:L.setdefault(round(c['top']/2.5),[]).append(c)
    M=[]
    for q in sorted(L):
        if M and q-M[-1][0]<=1:M[-1][1].extend(L[q])
        else:M.append([q,list(L[q])])
    return ' '.join(line_text(v) for _,v in M)
out=[]
with pdfplumber.open(pdf_) as pdf:
    N=len(pdf.pages)
    for n in range(N*k//K,N*(k+1)//K):
        page=pdf.pages[n];W=page.extract_words(x_tolerance=2.2);C=page.chars
        hdr={w['text']:w for w in W if w['top']<130}
        if 'Ubicación' not in hdr or 'Sección' not in hdr:print('sin encabezado',n+1,flush=True);page.close();continue
        xs=hdr['Sección']['x0']-5;xc=hdr['Casilla']['x0']-8
        pres=[w for w in W if w['text'].startswith('Presidenta')];xp=pres[0]['x0']-3 if pres else hdr['Ubicación']['x1']+75
        rows=sorted([w for w in W if w['top']>110 and xs<=w['x0']<xc and re.fullmatch(r'\d{1,4}',w['text'])],key=lambda w:w['top'])
        ct=[w for w in W if w['top']>110 and xc<=w['x0']<xc+60 and w['text'] in('Básica','Contigua','Extraordinaria','Especial')]
        nums=[w for w in W if any(abs(w['top']-t['top'])<3 and 0<w['x0']-t['x1']<14 for t in ct) and re.fullmatch(r'\d{1,2}',w['text'])]
        for i,r in enumerate(rows):
            y0=(rows[i-1]['top']+r['top'])/2 if i else r['top']-60;y1=(rows[i+1]['top']+r['top'])/2 if i+1<len(rows) else r['top']+60
            t=[w for w in ct if abs(w['top']-r['top'])<4];nm=[w for w in nums if abs(w['top']-r['top'])<4];ex=t+nm
            cas=(t[0]['text']+' '+(' '.join(x['text'] for x in sorted(nm,key=lambda w:w['x0'])) if nm else '')).strip() if t else ''
            ub=block_text([c for c in C if y0<=c['top']<y1 and xc-2<=c['x0']<xp and c['top']>118 and not any(e['x0']-.5<=c['x0']<=e['x1']+.5 and abs(c['top']-e['top'])<3 for e in ex)])
            out.append({'p':n+1,'s':int(r['text']),'cas':cas,'ub':ub})
        page.close()
        if n%50==0:print(n,len(out),flush=True)
json.dump(out,open('../datos/cas/raw_%d.json'%k,'w'),ensure_ascii=False);print('listo',len(out))
