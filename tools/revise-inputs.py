from pathlib import Path
import json
root=Path(__file__).resolve().parents[1]
p=root/'src/content/dashboard/DashboardContent.jsx';s=p.read_text(encoding='utf-8')
s=s.replace('inputMode="decimal" type="number" min="0.01" max="100000" step="0.01"','inputMode="decimal" type="text"')
s=s.replace('Vertical axis: suite FPS per .','Vertical axis: suite FPS per $100.')
s=s.replace('<p>For Intel Arc, check <a href="https://www.intel.com/content/www/us/en/support/articles/000091128/graphics/intel-arc-discrete-graphics-family.html" target="_blank" rel="noreferrer">platform and Resizable BAR requirements</a>. This tool does not certify complete-system compatibility.</p>','<p>Check the exact board manufacturer’s requirements. This tool does not certify complete-system compatibility.</p>')
p.write_text(s,encoding='utf-8')
p=root/'data/research.json';d=json.loads(p.read_text(encoding='utf-8'));d['gpus']=[g for g in d['gpus'] if g['brand']!='Intel'];d['excludedOffers']=[o for o in d['excludedOffers'] if not o['gpuId'].startswith('arc-')]
d['limitations']=[v.replace('Three benchmarked models have no eligible new offer verified in this bounded sample: RX9070, ArcB570, ArcB580.','One benchmarked model has no eligible new offer verified in this bounded sample: RX9070.') for v in d['limitations']]
d['coverage'].update(gpuModels=13,fpsValues=78,vramVerified=13,missingPriceModels=['rx-9070']);d['scope']='NVIDIA and AMD desktop gaming GPUs; Intel excluded by project scope.'
p.write_text(json.dumps(d,ensure_ascii=False,indent=2),encoding='utf-8')
p=root/'tools/model.test.mjs';s=p.read_text(encoding='utf-8');s=s.replace("test('missing price is not zero, and an Intel-only view stays empty',()=>{const r=run({brand:3});assert.equal(r.priced.length,0);assert.equal(r.unpriced.length,2);assert.equal(r.cheapest,null);assert.ok(r.rows.every(g=>g.price===null));});", "test('missing price stays null and retired Intel filter resets to all supported brands',()=>{const r=run({brand:3});assert.equal(r.settings.brand,0);assert.equal(r.unpriced.length,1);assert.equal(r.unpriced[0].id,'rx-9070');assert.equal(r.unpriced[0].price,null);assert.ok(r.rows.every(g=>['AMD','NVIDIA'].includes(g.brand)));});")
s=s.replace('all 90','all 78').replace('ids.size,15','ids.size,13').replace('values.length,90','values.length,78')
s+="\ntest('typed decimal budgets retain their value without snapping to a step',()=>{assert.equal(run({budget:549.99}).settings.budget,549.99);assert.equal(run({budget:55}).settings.budget,55);});\n"
p.write_text(s,encoding='utf-8')
