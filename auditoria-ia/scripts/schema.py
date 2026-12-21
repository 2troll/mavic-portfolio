"""Inventario de JSON-LD por página (local deploy/): tipos, @id del negocio, aggregateRating, FAQ visible, offers."""
import json,re,sys,pathlib,collections
R=pathlib.Path(sys.argv[1]); C=collections.Counter(); rows=[]
def walk(o,f):
    if isinstance(o,dict):
        f(o); [walk(v,f) for v in o.values()]
    elif isinstance(o,list): [walk(v,f) for v in o]
for p in sorted(R.rglob('index.html')):
    t=p.read_text(errors='ignore'); u='/'+str(p.parent.relative_to(R)).replace('.','')+'/'
    u=u.replace('//','/')
    tipos=[];ar=[0];faqq=[];prov=set();offers=[];bad=0
    for b in re.findall(r'<script[^>]*ld\+json[^>]*>(.*?)</script>',t,re.S):
        try: d=json.loads(b)
        except Exception: bad+=1; continue
        def f(o):
            ty=o.get('@type'); 
            if ty: tipos.append(ty if isinstance(ty,str) else '/'.join(ty))
            if 'aggregateRating' in o: ar[0]+=1
            if ty=='Question': faqq.append(o.get('name',''))
            if 'provider' in o and isinstance(o['provider'],dict): prov.add(o['provider'].get('@id','(sin id)'))
            if ty=='Offer': offers.append(o.get('price'))
        walk(d,f)
    vis=re.sub(r'<[^>]+>',' ',re.sub(r'<script.*?</script>','',t,flags=re.S))
    faqmiss=sum(1 for q in faqq if q[:40] and q[:40] not in vis)
    ar=ar[0]; rows.append((u,sorted(set(tipos)),ar,len(faqq),faqmiss,sorted(prov),len(offers),bad))
    for x in set(tipos): C[x]+=1
    if ar: C['!aggregateRating']+=1
    if faqmiss: C['!FAQ no visible']+=1
    if bad: C['!JSON roto']+=1
print(len(rows),'páginas'); [print(f'{v:5} {k}') for k,v in C.most_common(40)]
json.dump(rows,open(sys.argv[2],'w'),ensure_ascii=False)
