
const PARA_ZH=`Across|过去十年，许多工业地区的太阳能和风能装机增长惊人。但工程师强调，生产清洁电力只是转型的一半；储存富余电力、在阴天或无风时稳定区域电网仍是决定性难题。
Recent pilot|近期试点把大型磷酸铁锂电池与智能需求响应软件结合。系统不强迫工厂和商业楼宇在傍晚高峰减产，而是把热水、冷藏等弹性负荷转到太阳能出力最高的中午。
Critics|批评者提醒，若规划仓促，供应链瓶颈和土地使用冲突会拖慢部署。但把透明的环境评估与长期电网投资结合的决策者，通常能稳步减排而不增加家庭负担。
Generative artificial|生成式人工智能迅速进入大学课堂和书桌，引发关于学生如何学习、教师如何评价的热议。聊天机器人几秒就能总结阅读或列提纲，但教育者强调，基础推理能力不能外包给软件。
Forward-looking|有远见的院系正围绕过程与核实重新设计课程。教授不只给最终论文打分，还要求学生提交研究记录、口头答辩，并对照原始资料审查AI的说法。
When used|运用得当时，AI导师能按个人节奏全天候讲解。但教育心理学家指出，先钻研难题再寻求提示，知识记得最牢。
As life|随着许多社会预期寿命提高，帮助老年人独立而有尊严地生活成为城市的核心议题。多数老人更愿意在熟悉的社区养老。
Community-based|社区项目通过便利体检、无障碍步道和社区食堂弥补实际缺口。一些城市的时间银行或技能交换活动，还让退休者与年轻居民分享专长。
Experts point|专家指出，社会联系与身体照料同样重要。定期的社区活动能减少孤独，让老人保持头脑活跃、参与公共生活。
Traditional crafts|从手织布到陶瓷、木版印刷，传统手艺承载着数百年的地方历史与审美技艺。但手工品成本高于工厂产品，许多作坊经营艰难。
A growing|越来越多年轻设计师与老匠人合作，让传统技法适应现代日常使用。通过改进比例、包装和叙事，手艺走近新受众而不失内核。
Cultural preserv|文化保护者指出，当匠人有稳定生计、学徒看得到前途时，活态遗产才最兴旺。
In 20|研究者考察了这些新趋势如何重塑校园和职场。许多机构尝试用清晰的指引配合反馈机制来[26]摩擦。
Evidence|证据表明，主动练习而非死记硬背能让记忆随时间更加[28]。但缺乏培训的政策突变可能[29]困惑并[30]现有的不平等。
Looking ahead|展望未来，可持续的进步取决于让实际激励与长期目标一致，并让人的判断处于决策中心。`.split('\n').map(x=>x.split('|'));
const DICT={};`across:遍及 industrial:工业的 region:地区 solar:太阳能的 installation:装置；安装 expand:扩张 remarkable:惊人的 pace:速度 decade:十年 emphasize:强调 generate:产生 electricity:电力 transition:转型 store:储存 surplus:过剩的 stabilize:使稳定 grid:电网 calm:无风的 decisive:决定性的 challenge:挑战 recent:近期的 pilot:试点 pair:配对 battery:电池 demand:需求 response:响应 instead:反而 force:强迫 curtail:削减 operation:运营 peak:高峰 automate:自动化 shift:转移 flexible:灵活的 load:负荷 storage:储存 toward:朝向 output:产出 critic:批评者 caution:告诫 bottleneck:瓶颈 conflict:冲突 deployment:部署 rush:仓促 policy:政策 combine:结合 transparent:透明的 assessment:评估 investment:投资 achieve:实现 steady:稳定的 emission:排放 sacrifice:牺牲 household:家庭 afford:负担得起 generative:生成式的 artificial:人工的 intelligence:智能 rapidly:迅速地 prompt:引发 debate:争论 instructor:教师 assess:评估 mastery:掌握 summarize:总结 draft:起草 outline:提纲 stress:强调 foundation:基础 reasoning:推理 department:院系 redesign:重新设计 coursework:课程作业 process:过程 verification:核实 polish:润色 annotate:注释 research:研究 defend:辩护 assumption:假设 audit:审查 claim:主张 source:来源 thoughtful:周到的 tutor:导师 tailor:量身定制 individual:个人的 psychologist:心理学家 retain:记住 wrestle:奋力应对 seek:寻求 hint:提示 expectancy:预期 society:社会 independent:独立的 dignity:尊严 central:核心的 urban:城市的 concern:关切 prefer:更喜欢 familiar:熟悉的 neighborhood:社区 relocate:搬迁 community:社区 bridge:弥合 gap:缺口 accessible:易获得的 barrier:障碍 initiative:倡议 retiree:退休者 expertise:专长 resident:居民 connection:联系 physical:身体的 assistance:帮助 reduce:减少 isolation:孤立 engage:参与 civic:公民的 traditional:传统的 craft:手艺 textile:纺织品 ceramic:陶瓷 century:世纪 aesthetic:审美的 heritage:遗产 struggle:艰难挣扎 alternative:替代品 artisan:工匠 adapt:使适应 technique:技法 modern:现代的 refine:改进 proportion:比例 collaboration:合作 introduce:引入 audience:受众 erase:抹去 identity:特性 preservation:保护 thrive:兴旺 livelihood:生计 apprentice:学徒 examine:考察 reshape:重塑 campus:校园 institution:机构 attempt:尝试 friction:摩擦 guideline:指南 feedback:反馈 loop:循环 evidence:证据 suggest:表明 active:主动的 passive:被动的 memorization:记忆 retention:记忆保持 abrupt:突然的 adequate:充分的 confusion:困惑 exist:存在 inequity:不平等 ahead:向前 sustainable:可持续的 progress:进步 depend:取决于 align:使一致 incentive:激励 goal:目标 judgment:判断 decision:决策`.split(' ').forEach(x=>{const[k,v]=x.split(':');DICT[k]=v});
function lemma(w){return [w,w.replace(/s$/,''),w.replace(/es$/,''),w.replace(/ies$/,'y'),w.replace(/d$/,''),w.replace(/ed$/,''),w.replace(/ing$/,''),w.replace(/ing$/,'e')].find(x=>DICT[x])}
lookupWordFromText=function(w){const all=SEED_WORDS.concat(EXTRA_WORD_POOL.map(i=>({word:i[0],meaning:i[2]})));const f=all.find(x=>x.word===w),k=lemma(w);const m=f?f.meaning:k?DICT[k]:'内置词典暂未收录';
openModal(`<div class="modal-head"><h3>${w}</h3><button class="btn-ghost" onclick="closeModal()">关闭</button></div><p class="word-meaning">${m}</p><button class="btn-secondary" onclick="speakSingleText('${w.replace(/'/g,"\\'")}')">朗读</button>`)};
const DERIV=`alleviate:alleviation 缓解
ambiguous:ambiguity 歧义
collaborate:collaboration 合作；collaborative 合作的
detrimental:detriment 损害
empirical:empirically 凭经验地
fluctuate:fluctuation 波动
incentive:incentivize 激励
inevitable:inevitably 不可避免地
mitigate:mitigation 缓解
prevalent:prevalence 流行
proliferate:proliferation 激增
resilient:resilience 韧性
scrutinize:scrutiny 审查
substantiate:substantial 大量的
sustainable:sustain 维持；sustainability 可持续性
unprecedented:precedent 先例
vulnerable:vulnerability 脆弱性
warrant:warranty 保修单
allocate:allocation 分配
consensus:consent 同意
diminish:diminution 减少
elusive:elude 逃避
facilitate:facility 设施；facilitation 促进
inherent:inherently 固有地
coherent:coherence 连贯性
complacent:complacency 自满
consolidate:consolidation 巩固
contemplate:contemplation 沉思
corroborate:corroboration 证实
culminate:culmination 顶点
discrepancy:discrepant 有差异的
disseminate:dissemination 传播
erode:erosion 侵蚀
exemplify:example 例子
feasible:feasibility 可行性
foster:fosterage 养育
imminent:imminence 迫近
impartial:impartiality 公正
lucrative:lucre 钱财
navigable:navigate 导航；navigation 航行
perpetuate:perpetual 永久的
pragmatic:pragmatism 实用主义
redundant:redundancy 冗余
ubiquitous:ubiquity 普遍存在`.split('\n').reduce((o,l)=>(o[l.split(':')[0]]=l.split(':')[1],o),{});
const PHRASES=[['传统节日','traditional festivals'],['非物质文化遗产','intangible cultural heritage'],['春节是中国最重要的传统节日。','The Spring Festival is the most important traditional festival in China.'],['剪纸是一种深受喜爱的民间艺术。','Paper cutting is a much-loved folk art.'],['茶文化在中国有数千年的历史。','Tea culture has a history of thousands of years in China.'],['中医注重身体的整体平衡。','Traditional Chinese medicine stresses the overall balance of the body.'],['京剧融合了唱、念、做、打。','Peking Opera combines singing, speech, acting and acrobatics.'],['书法被视为修身养性的方式。','Calligraphy is regarded as a way to cultivate one’s character.'],['高铁极大地方便了人们出行。','High-speed rail has made travel far more convenient.'],['移动支付已融入日常生活。','Mobile payment has become part of daily life.']];
let secPage=0;const player=new Audio();player.controls=true;
player.onerror=()=>showToast('没有找到 MP3，请先上传到 audio 文件夹');
function copyScript(){const d=buildFullExamData(state.level,state.selectedPeriod).listening,c=d.sections[secPage];copyTextToClipboard(`${c.name}. Directions: In this section, you will hear some recordings and then answer questions. Choose the best answer from A, B, C and D.\n\n`+d.questions.filter(q=>q.section===c.name).map(q=>`Question ${q.num}. ${q.quote.replace(/^In .*?the speaker/,'The speaker')}\n(pause 15 seconds)`).join('\n\n'),'已复制本部分朗读稿')}
function goSec(n){secPage=n;player.pause();renderCurrentTab();scrollTo(0,0)}
const baseRender=renderCurrentTab;
renderCurrentTab=function(){baseRender();const root=document.getElementById('mainView'),t=state.activeTab;
if(t==='listening'||t==='reading'){root.querySelectorAll('.card').forEach(c=>{const m=c.querySelector('h3')?.textContent.trim().match(/^Section ([ABC])/);if(m)c.classList.toggle('hidden','ABC'.indexOf(m[1])!==secPage)});
root.insertAdjacentHTML('beforeend',`<div class="pager"><button class="btn-secondary" ${secPage?'':'disabled'} onclick="goSec(${secPage-1})">上一页</button><button class="btn-primary" ${secPage<2?'':'disabled'} onclick="goSec(${secPage+1})">下一页</button></div>`)}
if(t==='listening'){const src=`audio/${state.level}-${state.selectedPeriod}-${'abc'[secPage]}.mp3`,bar=root.querySelector('.exam-toolbar');bar.innerHTML=`<div style="width:100%">Section ${'ABC'[secPage]} 录音</div><button class="btn-secondary btn-sm" onclick="copyScript()">复制朗读稿</button>`;if(player.getAttribute('src')!==src)player.src=src;bar.prepend(player)}
else player.pause();
if(t==='reading')root.querySelectorAll('.passage-para').forEach(p=>{const x=p.textContent.replace(/^\[\w\]\s*/,''),z=PARA_ZH.find(a=>x.startsWith(a[0]));if(z)p.insertAdjacentHTML('afterend',`<details class="zh"><summary>查看译文</summary>${z[1]}</details>`)});
if(t==='vocab'){const w=root.querySelector('.word-main')?.textContent,b=root.querySelector('.flashcard .word-root');if(b&&DERIV[w])b.insertAdjacentHTML('afterend',`<p>衍生词：${DERIV[w]}</p>`)}
if(t==='writing')root.insertAdjacentHTML('afterbegin',`<div class="card" style="margin-bottom:14px"><h3 class="section-title">短语与句子翻译</h3>${PHRASES.map(p=>`<div class="q-card">${p[0]}<details><summary>参考译文</summary>${p[1]}</details></div>`).join('')}</div>`)};

document.head.insertAdjacentHTML('beforeend',`<style>
:root{--bg-paper:#F6F7F5;--accent:#1F4D3A;--border:#E6E8E4;--radius-lg:14px}
.card,.flashcard{box-shadow:none;padding:22px 18px}.brand-logo{border-radius:8px}
.mob-nav-item{font-size:12px;min-height:60px}.mob-nav-item.active{box-shadow:inset 0 2px var(--accent);background:none}
.pager{display:flex;gap:10px;margin:14px 0}.pager button{flex:1}
details.zh{margin:-4px 0 14px;font-size:13.5px;color:var(--text-secondary)}summary{cursor:pointer;color:var(--accent)}
audio{width:100%}
</style>`);
document.querySelectorAll('.mob-icon').forEach(e=>e.remove());
ZODIAC_ANIMALS.forEach(z=>z.emoji=z.name[1]);
state.friends.forEach(f=>f.avatar=f.name[0]);
const EMO=/[\u{1F000}-\u{1FAFF}\u2600-\u26FF\u2728\u2B00-\u2BFF\uFE0F\u23F9▶]\s?/gu;
function clean(){const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(n.parentNode.closest('script,style,textarea'))continue;const v=n.nodeValue.replace(EMO,'').replace(/全?真题/g,'模拟题');if(v!==n.nodeValue)n.nodeValue=v}}
new MutationObserver(clean).observe(document.body,{childList:true,subtree:true,characterData:true});
document.querySelector('.grain-pill').prepend('口粮 ');
renderCurrentTab();clean();
