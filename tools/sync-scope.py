from pathlib import Path
import json
r=Path(__file__).resolve().parents[1]
replacements=json.loads((r/'tools/scope-replacements.json').read_text(encoding='utf-8'))
for file in ['presentation/build-slides.mjs','presentation/script.zh-en.md']:
 p=r/file;s=p.read_text(encoding='utf-8')
 for a,b in replacements:s=s.replace(a,b)
 p.write_text(s,encoding='utf-8')
p=r/'README.md';s=p.read_text(encoding='utf-8').replace('Fifteen GPU variants, 90','Thirteen NVIDIA/AMD GPU variants, 78').replace('RX 9070, Arc B570 and Arc B580 have','RX 9070 has');p.write_text(s,encoding='utf-8')
p=r/'docs/course-alignment.md';s=p.read_text(encoding='utf-8').replace('15 distinct GPU','13 distinct NVIDIA/AMD GPU').replace('eligible prices for three models','an eligible price for RX 9070')
s=s.replace('3. [Intel Arc desktop quick-start guidance](https://www.intel.com/content/www/us/en/support/articles/000091128/graphics/intel-arc-discrete-graphics-family.html): supports subsequent platform and Resizable BAR checks. Limitation: specific to Arc, not a reason to generalize its requirements to every GPU.', '3. [AMD Radeon RX 9060 XT specifications](https://www.amd.com/en/products/graphics/desktops/radeon/9000-series/amd-radeon-rx-9060xt-8gb.html): supports memory and hardware checks for a shortlisted AMD model. Limitation: official model guidance does not replace checking the exact retail board or independent benchmarks.')
p.write_text(s,encoding='utf-8')
p=r/'data/evidence.md';s=p.read_text(encoding='utf-8').replace('15 GPU variants, 90 FPS observations, official VRAM for all15','13 NVIDIA/AMD GPU variants, 78 FPS observations, official VRAM for all13').replace('RX9070, ArcB570 andArcB580 have','RX9070 has').replace('named15 variants','named13 variants')
s='\n'.join(line for line in s.splitlines() if not any(t in line for t in ['GUNNIR Intel Arc','ASRock Challenger Arc','- Arc B570','- Arc B580','- Intel Arc']))+'\n'
s+='\nScope revision: Intel GPU models were removed at the project owner’s request. Original collection history remains in Git; the current dataset and dashboard cover NVIDIA and AMD only. No new price observations are implied by this scope revision.\n'
p.write_text(s,encoding='utf-8')
p=r/'src/data.json';d=json.loads(p.read_text(encoding='utf-8'));d['buildStatus']='complete';p.write_text(json.dumps(d,ensure_ascii=False,indent=2),encoding='utf-8')
