"""Import the reviewed research snapshot without inventing missing offers."""
import csv, json, pathlib, sys
from datetime import datetime, timezone
from urllib.parse import urlsplit, urlunsplit
root=pathlib.Path(__file__).resolve().parents[1]
source=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else root/'data'/'research.json'
raw=json.loads(source.read_text(encoding='utf-8-sig'))
target=root/'src'/'data.json'
previous=json.loads(target.read_text(encoding='utf-8-sig'))
offers=[]
for item in raw['offers']:
    item=dict(item)
    item['condition']=item.get('condition','').lower()
    parts=urlsplit(item['url'])
    item['url']=urlunsplit((parts.scheme,parts.netloc,parts.path,'',''))
    offers.append(item)
raw['offers']=offers
out=root/'data';out.mkdir(exist_ok=True)
(out/'research.json').write_text(json.dumps(raw,ensure_ascii=False,indent=2),encoding='utf-8')
performance_source={'label':"Tom's Hardware GPU Benchmarks Hierarchy 2026",'tables':[{'name':'Published raster and ray-tracing benchmark tables','href':'https://www.tomshardware.com/reviews/gpu-hierarchy,4388.html'}], 'period':'Source table version observed December 3, 2026','caveats':raw['limitations'][:3], 'metricDefinitions':[{'label':'Suite FPS','definition':'Published geometric mean across the source game suite, at native resolution and source-specific High/Ultra settings. No interpolation and no generated-frame FPS.'},{'label':'Selection threshold','definition':'A user-selected requirement applied to the suite average. It is not a minimum FPS guarantee for every game.'}], 'evidenceFlow':[{'title':'Public benchmark tables','detail':'Read the current rasterization and ray-tracing tables from the same source page. Retain each GPU memory variant as a separate model and each resolution as a separate measurement.'},{'title':'Derivations','detail':'Choose the requested suite and resolution. Join eligible offers by exact gpuId. Use the lowest sampled item price, unless the user provides a clearly labeled scenario quote. Select minimum price among FPS >= target and price <= budget.'}]}
price_source={'label':'Observed US retail product listings','tables':[{'name':o['product']+' — '+o['retailer'],'href':o['url']} for o in offers], 'period':raw['observedAt'],'caveats':raw['limitations'][3:]+['Purchase controls were inspected, not checkout. Destination-specific stock is not verified.'], 'metricDefinitions':[{'label':'Sampled price (USD)','definition':'Lowest item price among eligible new-product offers for this GPU in the sampled pages. Excludes tax and shipping. Not a market-wide minimum.'},{'label':'FPS per $100','definition':'Selected suite FPS divided by the effective item price and multiplied by 100.'},{'label':'Scenario quote','definition':'User-entered price that changes local comparisons but does not edit source offers.'}], 'evidenceFlow':[{'title':'Product page inspection','detail':'Record product identity, seller, new condition, item price and purchase indication from direct product pages. Record the observation date and regional limits. Exclude unavailable or unclear listings.'}]}
snapshot={'id':previous['id'],'surface':'dashboard','title':'GPU Fit','generatedAt':datetime.now(timezone.utc).isoformat(),'observedAt':raw['observedAt'],'status':'reviewed','buildStatus':'creating','filters':[],'queries':{'benchmarks':{'rows':raw['gpus'],'source':performance_source},'offers':{'rows':offers,'source':price_source}}}
target.write_text(json.dumps(snapshot,ensure_ascii=False,indent=2),encoding='utf-8')
bench=[]
for gpu in raw['gpus']:
 for suite in ['raster','rt']:
  for resolution,fps in gpu[suite].items():
   bench.append({'gpu_id':gpu['id'],'gpu':gpu['name'],'brand':gpu['brand'],'vram_gb':gpu['vram'],'suite':suite,'resolution':resolution,'fps':fps,'source':gpu['benchmarkSource']})
for filename,rows in [('benchmarks.csv',bench),('offers.csv',offers)]:
 if rows:
  keys=list(dict.fromkeys(k for row in rows for k in row))
  with (out/filename).open('w',newline='',encoding='utf-8-sig') as f:
   writer=csv.DictWriter(f,fieldnames=keys);writer.writeheader();writer.writerows(rows)
print(json.dumps({'models':len(raw['gpus']),'performance_values':len(bench),'eligible_offers':sum(o.get('eligible',False) for o in offers),'models_with_price':len(set(o['gpuId'] for o in offers if o.get('eligible')))}))
