import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {evaluate,minimumCosts,eligibleOffers,csv} from '../src/content/shared/model.mjs';
const data=JSON.parse(fs.readFileSync(new URL('../data/research.json',import.meta.url)));
const run=(settings={})=>evaluate(data.gpus,data.offers,{budget:800,target:60,resolution:1,suite:0,brand:0,...settings});
test('59.8 FPS does not pass a 60 FPS target',()=>{const r=run();assert.equal(r.rows.find(g=>g.id==='rtx-5060').qualifies,false);assert.equal(r.cheapest.id,'rx-9060-xt-8');assert.equal(r.cheapest.price,499.99);assert.equal(r.fastest.id,'rx-9070-gre');});
test('RT target has no match within 800; next target reports actual gap',()=>{const r=run({suite:1});assert.equal(r.cheapest,null);assert.equal(r.nextTarget.id,'rtx-5070-ti');assert.equal(r.nextTarget.price,1469.99);});
test('missing price stays null and retired Intel filter resets to all supported brands',()=>{const r=run({brand:3});assert.equal(r.settings.brand,0);assert.equal(r.unpriced.length,1);assert.equal(r.unpriced[0].id,'rx-9070');assert.equal(r.unpriced[0].price,null);assert.ok(r.rows.every(g=>['AMD','NVIDIA'].includes(g.brand)));});
test('user quote activates an unpriced card without changing source offers',()=>{const before=JSON.stringify(data.offers);const r=run({'price_rx-9070':450});assert.equal(r.cheapest.id,'rx-9070');assert.equal(r.cheapest.scenario,true);assert.equal(JSON.stringify(data.offers),before);assert.ok(run().unpriced.some(g=>g.id==='rx-9070'));});
test('lowest eligible listing is selected; unclear or used offers cannot win',()=>{const extra=[...data.offers,{gpuId:'rx-9070-gre',eligible:true,condition:'used',price:1},{gpuId:'rx-9070-gre',eligible:false,condition:'new',price:2}];const r=evaluate(data.gpus,extra,{budget:800});assert.equal(r.rows.find(g=>g.id==='rx-9070-gre').price,749.99);assert.equal(eligibleOffers(extra).length,13);});
test('unreachable targets retain explicit null costs',()=>{assert.equal(minimumCosts(run().priced,[1000])[0].cost,null);assert.equal(run({budget:200}).cheapest,null);});
test('CSV quotes values correctly',()=>assert.equal(csv([{name:'A, "B"',price:null}],['name','price']),'"name","price"\r\n"A, ""B""",""'));
test('data has exact GPU joins and all 78 nonnegative FPS values',()=>{const ids=new Set(data.gpus.map(g=>g.id));assert.equal(ids.size,13);assert.equal(data.offers.length,13);assert.ok(data.offers.every(o=>ids.has(o.gpuId)));const values=data.gpus.flatMap(g=>[...Object.values(g.raster),...Object.values(g.rt)]);assert.equal(values.length,78);assert.ok(values.every(n=>Number.isFinite(n)&&n>=0));});

test('typed decimal budgets retain their value without snapping to a step',()=>{assert.equal(run({budget:549.99}).settings.budget,549.99);assert.equal(run({budget:55}).settings.budget,55);});
