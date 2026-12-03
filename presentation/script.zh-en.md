# GPU Fit — 中英文练习稿

English slides with bilingual notes. Use the same live demo described in the repository README. Figures describe the December 3, 2026 sample only.

## 1. Which GPU fits your first gaming build?

**English**

Today we are looking at a specific buying decision: choosing the graphics card for a new gaming PC. Our tool starts with the experience the buyer wants, then shows what that target costs.


**中文**

今天我们讨论的是一个具体的购买决策：为新装的游戏电脑选显卡。工具先明确用户想要的游戏体验，再比较达到这个目标要花多少钱。


### Sources

https://github.com/asuka0626/gpu-fit

## 2. A new builder needs a choice they can explain

**English**

Our audience is a new PC builder whose main use is gaming. They may start with the graphics card, so case dimensions are a later check. The immediate question is whether a more expensive GPU provides performance they actually need. This persona is a design assumption, not a completed user study.


**中文**

主要用户是以游戏为主的新装机玩家。他可能先选显卡，再搭配其他配件，所以尺寸和电源放到后续检查。现在最重要的问题是，多花的钱能不能换来他需要的性能。这个用户画像是设计假设，不是已经做过的用户研究。


### Sources

https://github.com/asuka0626/gpu-fit/blob/main/docs/course-alignment.md

## 3. Define the target before ranking the cards

**English**

For our demonstration, imagine a buyer with an $800 graphics-card budget and a 1440p display. They use 60 FPS as a screening target. We apply that threshold to the benchmark suite, so it is not a promise that every game stays above 60.


**中文**

演示情境是显卡预算800美元、使用1440p显示器，综合测试目标60帧。这里的门槛只作用于测试套件的汇总成绩，不保证每款游戏都能保持60帧。


### Sources

https://www.tomshardware.com/reviews/gpu-hierarchy,4388.html

## 4. Follow the questions toward a purchase decision

**English**

We order the questions around an action. First define the goal, then establish which evidence is usable, compare feasible alternatives, and inspect the price. If no option qualifies, the next action is to reconsider the budget or target. The tool should not force a recommendation.


**中文**

这些问题是围绕购买行动排序的：先明确目标，检查哪些资料能用于比较，再比较候选和报价。如果没有符合条件的卡，下一步应该调整预算或目标，而不是硬推荐一张。


### Sources

https://www.tomshardware.com/reviews/gpu-hierarchy,4388.html
https://www.nvidia.com/en-ph/geforce/news/ultimate-guide-to-5060/
https://www.intel.com/content/www/us/en/support/articles/000091128/graphics/intel-arc-discrete-graphics-family.html

## 5. Join tested GPU models to observed product offers

**English**

Our performance dataset contains fifteen GPU models and six measurements per model. The prices come from thirteen direct product listings covering twelve models. We join by GPU identity, keeping memory variants separate. RX 9070, B570 and B580 have no qualifying price in this snapshot. That does not mean they are unavailable everywhere.


**中文**

性能数据包含15个型号，每个型号6项成绩。我们核验了13条具体商品报价，覆盖12个型号。连接数据时使用GPU型号，并把不同显存版本分开。RX9070、B570、B580在这个样本中没有合格报价，但不代表全市场都买不到。


### Sources

https://www.tomshardware.com/reviews/gpu-hierarchy,4388.html
https://github.com/asuka0626/gpu-fit/blob/main/data/evidence.md
https://github.com/asuka0626/gpu-fit/blob/main/data/research.json

## 6. One workflow connects seven analytical views

**English**

The website has three analytical steps. The first helps us find candidates, the second helps us explain the trade-offs, and the third lets us test a specific quote. The data and limits page explains the evidence. All seven charts serve these decisions.


**中文**

网站有三个分析步骤：先找候选，再解释取舍，最后检查具体报价。数据与局限页面说明证据范围。七张图都服务于这几个购买问题。


### Sources

https://asuka0626.github.io/gpu-fit/
https://github.com/asuka0626/gpu-fit

## 7. A cheap frame rate can still miss the target

**English**

The RTX 5060 costs less and provides strong FPS per dollar in this sample, but its score is 59.8. We must not round it up before applying the threshold. At $499.99, the RX 9060 XT 8GB is the cheapest option that passes this specific test. The RX 9070 GRE provides more performance within $800, at a higher price.


**中文**

RTX5060在样本中价格更低，每美元性能也不错，但它的成绩是59.8。筛选时不能先四舍五入成60。499.99美元的RX9060XT8GB是这里最便宜的达标选项；RX9070GRE在800美元预算内更快，但价格也更高。


### Sources

https://www.tomshardware.com/reviews/gpu-hierarchy,4388.html
https://www.bestbuy.com/product/pny-nvidia-geforce-rtx-5060-overclocked-8gb-gddr7-pci-express-5-0-graphics-card-with-dual-fan-black/JXF2C4R7LJ/sku/6630575
https://www.newegg.com/gigabyte-gv-r9060xtgaming-oc-8gd-radeon-rx-9060-xt-8gb-graphics-card-triple-fans/p/N82E16814932807
https://www.newegg.com/gigabyte-windforce-gv-n506twf2oc-8gd-geforce-rtx-5060-ti-8gb-graphics-card-double-fans/p/N82E16814932796
https://www.newegg.com/xfx-swift-rx-97gre29b7-radeon-rx-9070-gre-12gb-graphics-card-triple-fans/p/N82E16814150921

## 8. Changing the preference can produce no match

**English**

Now change only the gaming preference. In the RT suite there is no priced card reaching sixty FPS within eight hundred dollars. The lowest qualifying sampled price is the 5070 Ti at $1,469.99. This is a reason to revisit the budget or target. Because the suites use different games, this is not an estimate of the same games’ ray-tracing penalty.


**中文**

现在只改变游戏偏好。在光追套件里，800美元内没有达到60帧的有价候选。当前样本最低的达标报价是5070Ti的1469.99美元。用户应重新考虑预算或目标。由于两套测试游戏不同，这不是同一批游戏开启光追后的性能损失。


### Sources

https://www.tomshardware.com/reviews/gpu-hierarchy,4388.html
https://www.newegg.com/gigabyte-gv-r9060xtgaming-oc-8gd-radeon-rx-9060-xt-8gb-graphics-card-triple-fans/p/N82E16814932807
https://www.newegg.com/xfx-swift-rx-97gre29b7-radeon-rx-9070-gre-12gb-graphics-card-triple-fans/p/N82E16814150921
https://www.newegg.com/gigabyte-gv-n507teagle-oc-16gd-geforce-rtx-5070-ti-16gb-graphics-card-triple-fans/p/N82E16814932770

## 9. Show the trade-off before asking for a choice

**English**

We use position to show price and performance together, and preserve selected-card identity across the comparison views. The storytelling choice is to ask for the user’s goal before showing a winner. A missing price or empty result remains visible rather than disappearing behind a score.


**中文**

我们用位置同时表达价格与性能，并在比较视图中保留已选显卡的身份。叙事上先明确目标，再展示候选和结论。缺价和无匹配结果会直接显示，不会藏进一个不透明的综合评分里。


### Sources

https://asuka0626.github.io/gpu-fit/
https://utexas.instructure.com/courses/1456512/files?preview=94644211

## 10. The result depends on the evidence and its limits

**English**

The conclusion we must not imply is that a higher aggregate score makes a card best for every gamer. We also have no comprehensive live inventory feed and no evidence here about long-term reliability. One retailer page included stale delivery text, which we record in the evidence notes. Users need to recheck the listing before purchase.


**中文**

我们绝不能暗示，综合分更高的卡就适合所有玩家。我们没有完整的实时库存，也没有长期可靠性证据。有一个零售页面包含过期配送信息，已在证据记录中注明。购买前仍需重新确认报价和库存。


### Sources

https://www.tomshardware.com/reviews/gpu-hierarchy,4388.html
https://github.com/asuka0626/gpu-fit/blob/main/data/evidence.md

## 11. Leave with a shortlist and a reason

**English**

The outcome is a decision the buyer can explain. They can choose the lowest-cost passing candidate, spend more for a meaningful performance difference, or revise an unrealistic target. We have not yet run a formal user study. A next evaluation would ask new builders to explain their choice and remaining checks after using the tool.


**中文**

最终结果是一个用户能解释清楚的选择。他可以选最便宜的达标候选，也可以为了有意义的性能提升加钱，或者调整当前无法实现的目标。我们尚未进行正式用户研究，下一步可以让新装机用户使用后解释自己的选择和待确认事项。


### Sources

https://asuka0626.github.io/gpu-fit/
https://github.com/asuka0626/gpu-fit

## 12. Sources behind the decision process

**English**

These sources support different parts of the workflow. Benchmark results do not establish current retail availability, and a vendor installation guide does not establish which brand is best. Full links and collection notes are in the repository.


**中文**

这些来源支持流程中的不同部分。性能测试不能证明当前有货，厂商安装指南也不能证明哪个品牌最好。完整链接和采集记录都保存在项目仓库。


### Sources

https://www.tomshardware.com/reviews/gpu-hierarchy,4388.html
https://www.nvidia.com/en-ph/geforce/news/ultimate-guide-to-5060/
https://www.intel.com/content/www/us/en/support/articles/000091128/graphics/intel-arc-discrete-graphics-family.html
https://github.com/asuka0626/gpu-fit/blob/main/data/evidence.md