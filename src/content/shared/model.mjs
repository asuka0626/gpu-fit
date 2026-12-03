export const resolutions = ['1080p', '1440p', '4k'];
export const defaults = {budget:900,target:60,resolution:1,suite:0,brand:0,compareA:8,compareB:9};
export function readSettings(a={}) {
 const bounded=(k,lo,hi)=>Number.isFinite(a[k])?Math.min(hi,Math.max(lo,a[k])):defaults[k];
 return {budget:bounded('budget',0.01,100000),target:bounded('target',30,240),resolution:Math.round(bounded('resolution',0,2)),suite:Math.round(bounded('suite',0,1)),brand:[0,1,2].includes(a.brand)?a.brand:0,compareA:Math.round(bounded('compareA',0,99)),compareB:Math.round(bounded('compareB',0,99))};
}
export function eligibleOffers(offers) { return offers.filter(o=>o.eligible===true&&o.condition==='new'&&Number.isFinite(o.price)&&o.price>0); }
export function evaluate(gpus,offers,assumptions={}) {
 const settings=readSettings(assumptions), resolution=resolutions[settings.resolution], suite=settings.suite?'rt':'raster';
 const live=eligibleOffers(offers);
 const rows=gpus.filter(g=>['NVIDIA','AMD'].includes(g.brand)&&(!settings.brand||g.brand===['All','NVIDIA','AMD'][settings.brand])).map(g=>{
  const sampled=live.filter(o=>o.gpuId===g.id).sort((a,b)=>a.price-b.price);
  const custom=assumptions['price_'+g.id];
  const scenario=Number.isFinite(custom)&&custom>0&&custom<=100000;
  const price=scenario?custom:sampled[0]?.price??null;
  const fps=g[suite]?.[resolution]??null;
  return {...g,price,fps,offer:sampled[0]??null,offers:sampled,scenario,priceBasis:scenario?'Your quote':'Observed listing',value:price&&Number.isFinite(fps)?fps/price*100:null,meetsTarget:Number.isFinite(fps)&&fps>=settings.target,withinBudget:price!==null&&price<=settings.budget,qualifies:price!==null&&price<=settings.budget&&Number.isFinite(fps)&&fps>=settings.target};
 });
 const priced=rows.filter(g=>g.price!==null&&Number.isFinite(g.fps));
 const qualifying=priced.filter(g=>g.qualifies).sort((a,b)=>a.price-b.price||b.fps-a.fps);
 const targetOptions=priced.filter(g=>g.meetsTarget).sort((a,b)=>a.price-b.price||b.fps-a.fps);
 const fastest=qualifying.slice().sort((a,b)=>b.fps-a.fps||a.price-b.price)[0]??null;
 return {settings,resolution,suite,rows,priced,qualifying,cheapest:qualifying[0]??null,fastest,nextTarget:targetOptions[0]??null,unpriced:rows.filter(g=>g.price===null),frontier:priced.filter(g=>!priced.some(h=>h.id!==g.id&&h.price<=g.price&&h.fps>=g.fps&&(h.price<g.price||h.fps>g.fps)))};
}
export function minimumCosts(rows,targets=[30,60,90,120,144,165]) {
 return targets.map(target=>{const options=rows.filter(g=>g.price!==null&&g.fps>=target).sort((a,b)=>a.price-b.price);return {target:`${target} FPS`,cost:options[0]?.price??null,gpu:options[0]?.name??'No observed option',threshold:target};});
}
export function differences(a,b) {if(!a||!b||!a.price||!b.price||!a.fps||!b.fps)return null;return {priceChange:b.price/a.price-1,performanceChange:b.fps/a.fps-1,extra:b.price-a.price,extraFps:b.fps-a.fps};}
export function csv(rows,fields){return [fields,...rows.map(r=>fields.map(f=>r[f]??''))].map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n');}
