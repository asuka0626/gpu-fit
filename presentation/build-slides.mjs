const C={ink:'#172332',muted:'#526174',blue:'#2459C4',pale:'#EDF3FF',line:'#DCE2EB',white:'#FFFFFF',orange:'#C85412'};
const TH='https://www.tomshardware.com/reviews/gpu-hierarchy,4388.html';
const WEB='https://asuka0626.github.io/gpu-fit/';
const REPO='https://github.com/asuka0626/gpu-fit';
function shape(slide,name,text,x,y,w,h,size=22,bold=false,color=C.ink,fill='none'){
 const s=slide.shapes.add({name,geometry:'textbox',position:{left:x,top:y,width:w,height:h},fill,line:{style:'solid',fill:'none',width:0}});
 s.text=text;s.text.style={fontSize:`${size}pt`,typeface:'Arial',bold,color,verticalAlignment:'top'};return s;
}
function rect(slide,x,y,w,h,fill){return slide.shapes.add({geometry:'rect',position:{left:x,top:y,width:w,height:h},fill,line:{style:'solid',fill:'none',width:0}});}
function notes(slide,en,zh,sources=[]){slide.speakerNotes.text=[{runs:[{run:'Notes',style:{bold:true}}]},...['EN: '+en,'中文：'+zh].map(run=>({bulletCharacter:'•',marginLeft:228600,indent:-114300,runs:[run]})),{runs:[]},{runs:[]},{runs:[{run:'Sources',style:{bold:true}}]},...sources.map(run=>({bulletCharacter:'•',marginLeft:228600,indent:-114300,runs:[run]}))];}
function body(p,title,subtitle,num,source=''){
 const s=p.slides.add({width:1280,height:720});s.background.fill=C.white;
 shape(s,'Title',title,64,48,1152,72,32,true);if(subtitle)shape(s,'Subtitle',subtitle,64,126,1152,62,17,false,C.muted);
 shape(s,'Brand','GPU / FIT',64,668,180,22,10,true,C.muted);
 shape(s,'Page',String(num).padStart(2,'0'),1170,668,46,22,10,false,C.muted);
 if(source)shape(s,'Source',source,230,666,900,34,9,false,C.muted);
 return s;
}
function pair(s,leftTitle,left,rightTitle,right){
 shape(s,'Panel heading',leftTitle,64,224,540,42,23,true,C.blue);shape(s,'Body left',left,64,286,530,280,21);
 shape(s,'Panel heading',rightTitle,684,224,530,42,23,true,C.blue);shape(s,'Body right',right,684,286,530,280,21);
}
function bar(slide,categories,values,seriesName,x,y,w,h,color=C.blue,format='0.0'){
 return slide.charts.add('bar',{position:{left:x,top:y,width:w,height:h},categories,series:[{name:seriesName,values,fill:color,valuesFormatCode:format}],barOptions:{direction:'column',grouping:'clustered',gapWidth:100},hasLegend:false,chartFill:C.white,chartLine:{style:'solid',fill:'none',width:0},dataLabels:{showValue:true,position:'outEnd',numberFormatCode:format,numberFormatSourceLinked:false,textStyle:{fontSize:'14pt',typeface:'Arial',fill:C.ink}},xAxis:{textStyle:{fontSize:'12pt',typeface:'Arial',fill:C.muted}},yAxis:{min:0,textStyle:{fontSize:'12pt',typeface:'Arial',fill:C.muted},numberFormatCode:format,majorGridlines:{style:'solid',fill:C.line,width:1}}});
}
export async function build({presentation,input}){
 const {phase,data}=input;
 const g=id=>data.gpus.find(g=>g.id===id),price=id=>Math.min(...data.offers.filter(o=>o.gpuId===id&&o.eligible&&o.condition.toLowerCase()==='new').map(o=>o.price));
 if(phase===0){
  const s=presentation.slides.add({width:1280,height:720});s.background.fill=C.white;
  rect(s,0,0,18,720,C.blue);
  shape(s,'Brand','GPU / FIT',76,70,700,52,22,true,C.blue);
  shape(s,'Title','Which GPU fits your\nfirst gaming build?',76,205,1100,200,44,true);
  shape(s,'Subtitle','Choose a gaming target. See what it costs.',80,440,1080,58,25,false,C.muted);
  shape(s,'Date','I320D Data Visualization\nDecember 2026',80,570,800,76,16,false,C.muted);
  notes(s,'Today we are looking at a specific buying decision: choosing the graphics card for a new gaming PC. Our tool starts with the experience the buyer wants, then shows what that target costs.','今天我们讨论的是一个具体的购买决策：为新装的游戏电脑选显卡。工具先明确用户想要的游戏体验，再比较达到这个目标要花多少钱。',[REPO]);
 }
 if(phase===1){
  let s=body(presentation,'A new builder needs a choice they can explain','Audience: US shoppers planning a gaming PC around their graphics card',2);
  pair(s,'The starting point','A GPU spending limit\n\nA target display resolution\n\nUncertainty about model names and price differences','The decision','Choose a GPU worth buying at an observed price\n\nUnderstand the trade-off against another option\n\nThen select the rest of the build');
  notes(s,'Our audience is a new PC builder whose main use is gaming. They may start with the graphics card, so case dimensions are a later check. The immediate question is whether a more expensive GPU provides performance they actually need. This persona is a design assumption, not a completed user study.','主要用户是以游戏为主的新装机玩家。他可能先选显卡，再搭配其他配件，所以尺寸和电源放到后续检查。现在最重要的问题是，多花的钱能不能换来他需要的性能。这个用户画像是设计假设，不是已经做过的用户研究。',[REPO+'/blob/main/docs/course-alignment.md']);
  s=body(presentation,'Define the target before ranking the cards','The budget is for the GPU, not the whole computer',3);
  const items=[['Budget','$800 for the GPU'],['Resolution','1440p display'],['Performance','60 FPS suite target'],['Preference','Standard rendering first']];
  items.forEach(([t,v],i)=>{const y=220+i*90;shape(s,'Criterion',t,64,y,300,48,23,true,C.blue);shape(s,'Criterion value',v,400,y,790,50,25);});
  notes(s,'For our demonstration, imagine a buyer with an $800 graphics-card budget and a 1440p display. They use 60 FPS as a screening target. We apply that threshold to the benchmark suite, so it is not a promise that every game stays above 60.','演示情境是显卡预算800美元、使用1440p显示器，综合测试目标60帧。这里的门槛只作用于测试套件的汇总成绩，不保证每款游戏都能保持60帧。',[TH]);
  s=body(presentation,'Follow the questions toward a purchase decision','The sequence includes a branch when the budget cannot meet the target',4);
  const steps=['What experience do I want?','Which cards have usable prices?','Which meet my target?','What does extra spending buy?','Does another quote change the choice?','What should I buy or reconsider?'];
  steps.forEach((t,i)=>{let x=i<3?64:684,y=220+(i%3)*115;rect(s,x,y,40,40,C.pale);shape(s,'Step',String(i+1),x+5,y+4,30,30,17,true,C.blue);shape(s,'Question',t,x+58,y,475,76,22);});
  notes(s,'We order the questions around an action. First define the goal, then establish which evidence is usable, compare feasible alternatives, and inspect the price. If no option qualifies, the next action is to reconsider the budget or target. The tool should not force a recommendation.','这些问题是围绕购买行动排序的：先明确目标，检查哪些资料能用于比较，再比较候选和报价。如果没有符合条件的卡，下一步应该调整预算或目标，而不是硬推荐一张。',[TH,'https://www.nvidia.com/en-ph/geforce/news/ultimate-guide-to-5060/','https://www.intel.com/content/www/us/en/support/articles/000091128/graphics/intel-arc-discrete-graphics-family.html']);
  s=body(presentation,'Join tested GPU models to observed product offers','15 models, 90 benchmark values, 13 eligible offers covering 12 models',5,'Sources: Tom’s Hardware; Best Buy and Newegg product pages, observed Dec 3, 2026');
  pair(s,'Performance evidence','One current benchmark source\n\nThree resolutions\n\nSeparate standard and RT suites\n\nNative rendering, no frame generation','Price evidence','Exact product and seller\n\nNew condition and purchase indication\n\nItem price before tax and shipping\n\nThree models remain unpriced');
  notes(s,'Our performance dataset contains fifteen GPU models and six measurements per model. The prices come from thirteen direct product listings covering twelve models. We join by GPU identity, keeping memory variants separate. RX 9070, B570 and B580 have no qualifying price in this snapshot. That does not mean they are unavailable everywhere.','性能数据包含15个型号，每个型号6项成绩。我们核验了13条具体商品报价，覆盖12个型号。连接数据时使用GPU型号，并把不同显存版本分开。RX9070、B570、B580在这个样本中没有合格报价，但不代表全市场都买不到。',[TH,REPO+'/blob/main/data/evidence.md',REPO+'/blob/main/data/research.json']);
 }
 if(phase===2){
  let s=body(presentation,'One workflow connects seven analytical views','Open the website and follow the same scenario throughout the demonstration',6);
  const panels=[['Find your GPU','Price versus performance\nMinimum cost by FPS target'],['Compare the trade-offs','Resolution response\nRT results\nPrice and performance increments'],['Check a quote','Observed listing prices\nHypothetical price sensitivity']];
  panels.forEach(([t,b],i)=>{const x=64+i*392;rect(s,x,230,365,320,i===0?C.pale:'#F5F7FA');shape(s,'Panel heading',t,x+22,255,320,70,23,true,C.blue);shape(s,'Body',b,x+22,350,320,165,19);});
  shape(s,'Website link',WEB,64,590,1152,38,20,false,C.blue);
  notes(s,'The website has three analytical steps. The first helps us find candidates, the second helps us explain the trade-offs, and the third lets us test a specific quote. The data and limits page explains the evidence. All seven charts serve these decisions.','网站有三个分析步骤：先找候选，再解释取舍，最后检查具体报价。数据与局限页面说明证据范围。七张图都服务于这几个购买问题。',[WEB,REPO]);
  s=body(presentation,'A cheap frame rate can still miss the target','1440p standard suite; $800 GPU budget; 60 FPS screening threshold',7,'Sources: Tom’s Hardware; observed retail listings, Dec 3, 2026');
  const ids=['rtx-5060','rx-9060-xt-8','rtx-5060-ti-8','rx-9070-gre'];const cats=['5060','9060 XT 8GB','5060 Ti 8GB','9070 GRE'];
  shape(s,'Panel heading','Sampled item price (USD)',64,200,555,40,20,true);bar(s,cats,ids.map(price),'Price (USD)',64,260,555,295,C.blue,'$0');
  shape(s,'Panel heading','Standard suite performance (FPS)',680,200,536,40,20,true);bar(s,cats,ids.map(id=>g(id).raster['1440p']),'FPS',680,260,536,295,C.orange,'0.0');
  shape(s,'Takeaway','59.8 FPS stays below 60. RX 9060 XT 8GB is the lowest-cost passing option in this sample.',64,580,1152,58,19,true);
  notes(s,'The RTX 5060 costs less and provides strong FPS per dollar in this sample, but its score is 59.8. We must not round it up before applying the threshold. At $499.99, the RX 9060 XT 8GB is the cheapest option that passes this specific test. The RX 9070 GRE provides more performance within $800, at a higher price.','RTX5060在样本中价格更低，每美元性能也不错，但它的成绩是59.8。筛选时不能先四舍五入成60。499.99美元的RX9060XT8GB是这里最便宜的达标选项；RX9070GRE在800美元预算内更快，但价格也更高。',[TH,...ids.map(id=>data.offers.find(o=>o.gpuId===id&&o.price===price(id)).url)]);
  s=body(presentation,'Changing the preference can produce no match','Keep 1440p, $800 and 60 FPS; switch to the separate ray-tracing suite',8,'Sources: Tom’s Hardware; observed retail listings, Dec 3, 2026');
  const ids2=['rx-9060-xt-8','rx-9070-gre','rtx-5070-ti'];
  shape(s,'Panel heading','RT suite FPS',64,210,610,40,22,true);bar(s,['9060 XT 8GB','9070 GRE','5070 Ti'],ids2.map(id=>g(id).rt['1440p']),'RT FPS',64,270,630,300,C.blue,'0.0');
  shape(s,'Decision','No qualifying option\nwithin $800',770,255,430,100,28,true,C.blue);
  shape(s,'Decision detail',`Lowest priced card reaching 60 FPS in this RT sample:\n\nRTX 5070 Ti\n$${price('rtx-5070-ti').toFixed(2)} at ${g('rtx-5070-ti').rt['1440p']} FPS`,770,390,430,180,20);
  notes(s,'Now change only the gaming preference. In the RT suite there is no priced card reaching sixty FPS within eight hundred dollars. The lowest qualifying sampled price is the 5070 Ti at $1,469.99. This is a reason to revisit the budget or target. Because the suites use different games, this is not an estimate of the same games’ ray-tracing penalty.','现在只改变游戏偏好。在光追套件里，800美元内没有达到60帧的有价候选。当前样本最低的达标报价是5070Ti的1469.99美元。用户应重新考虑预算或目标。由于两套测试游戏不同，这不是同一批游戏开启光追后的性能损失。',[TH,...ids2.map(id=>data.offers.find(o=>o.gpuId===id&&o.price===price(id)).url)]);
 }
 if(phase===3){
  let s=body(presentation,'Show the trade-off before asking for a choice','Two visual choices and one storytelling choice support the decision',9);
  const ys=[225,355,485],heads=['Position makes the comparison visible','Stable selection connects the evidence','The story begins with the user’s target'];
  const desc=['A price–FPS plot shows two constraints together. Clearly labeled thresholds explain eligibility.','The same pinned cards appear in resolution, RT and incremental comparisons.','The sequence moves from requirements to alternatives, then a conditional recommendation.'];
  ys.forEach((y,i)=>{rect(s,64,y,8,84,C.blue);shape(s,'Panel heading',heads[i],100,y,1100,42,22,true);shape(s,'Design reason',desc[i],100,y+48,1070,62,18,false,C.muted);});
  notes(s,'We use position to show price and performance together, and preserve selected-card identity across the comparison views. The storytelling choice is to ask for the user’s goal before showing a winner. A missing price or empty result remains visible rather than disappearing behind a score.','我们用位置同时表达价格与性能，并在比较视图中保留已选显卡的身份。叙事上先明确目标，再展示候选和结论。缺价和无匹配结果会直接显示，不会藏进一个不透明的综合评分里。',[WEB,'https://utexas.instructure.com/courses/1456512/files?preview=94644211']);
  s=body(presentation,'The result depends on the evidence and its limits','The tool supports screening, not a promise about every game or complete PC',10);
  pair(s,'What can change the result','Different games, CPU or drivers\n\nLow FPS and frame pacing hidden by an average\n\nSparse retail coverage and stale delivery text\n\nBoard variants differ from tested samples','How the tool responds','Shows suite and settings beside results\n\nKeeps prices and missing data traceable\n\nLabels user quotes as scenarios\n\nLeaves build checks for the next step');
  notes(s,'The conclusion we must not imply is that a higher aggregate score makes a card best for every gamer. We also have no comprehensive live inventory feed and no evidence here about long-term reliability. One retailer page included stale delivery text, which we record in the evidence notes. Users need to recheck the listing before purchase.','我们绝不能暗示，综合分更高的卡就适合所有玩家。我们没有完整的实时库存，也没有长期可靠性证据。有一个零售页面包含过期配送信息，已在证据记录中注明。购买前仍需重新确认报价和库存。',[TH,REPO+'/blob/main/data/evidence.md']);
  s=body(presentation,'Leave with a shortlist and a reason','The next action follows from the user’s goal and the observed prices',11);
  rect(s,64,235,1152,130,C.pale);shape(s,'Outcome','“I know what meets my goal, what more money buys,\nand which information I still need to check.”',92,264,1096,90,27,true,C.blue);
  shape(s,'Next action','Compare a real quote in the dashboard, then confirm the exact product and build requirements.',64,430,1120,100,25);
  shape(s,'Website link',WEB,64,570,1152,40,22,false,C.blue);
  notes(s,'The outcome is a decision the buyer can explain. They can choose the lowest-cost passing candidate, spend more for a meaningful performance difference, or revise an unrealistic target. We have not yet run a formal user study. A next evaluation would ask new builders to explain their choice and remaining checks after using the tool.','最终结果是一个用户能解释清楚的选择。他可以选最便宜的达标候选，也可以为了有意义的性能提升加钱，或者调整当前无法实现的目标。我们尚未进行正式用户研究，下一步可以让新装机用户使用后解释自己的选择和待确认事项。',[WEB,REPO]);
  s=body(presentation,'Sources behind the decision process','Benchmarks support comparisons; manufacturer guides support subsequent build checks',12);
  const refs=[['Tom’s Hardware, GPU Benchmarks Hierarchy 2026','Supports resolution-specific performance comparisons. Limited by the test suite and test system.'],['NVIDIA, Ultimate Guide to GeForce RTX 5060 & 5060 Ti','Supports checking monitor needs and hardware requirements. Vendor guidance is not independent ranking evidence.'],['Intel, Arc Graphics Desktop Quick Start Guide','Supports platform and Resizable BAR checks after shortlisting. Applies specifically to Intel Arc.'],['Best Buy and Newegg product listings','Support the sampled item prices. Purchase controls do not guarantee checkout availability.']];
  refs.forEach(([h,b],i)=>{shape(s,'Panel heading',h,64,213+i*103,1152,34,19,true,C.blue);shape(s,'Source qualification',b,64,252+i*103,1152,45,16,false,C.muted);});
  notes(s,'These sources support different parts of the workflow. Benchmark results do not establish current retail availability, and a vendor installation guide does not establish which brand is best. Full links and collection notes are in the repository.','这些来源支持流程中的不同部分。性能测试不能证明当前有货，厂商安装指南也不能证明哪个品牌最好。完整链接和采集记录都保存在项目仓库。',[TH,'https://www.nvidia.com/en-ph/geforce/news/ultimate-guide-to-5060/','https://www.intel.com/content/www/us/en/support/articles/000091128/graphics/intel-arc-discrete-graphics-family.html',REPO+'/blob/main/data/evidence.md']);
 }
 return {slides:presentation.slides.items.length};
}
