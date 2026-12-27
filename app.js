const days=[
[1,'打个招呼','/iː/ 嘴角微微向两边拉，发长音，试着把 me 读长一点。','Excuse me.|ɪkˈskjuːz miː|打扰一下。|excuse 打扰;me 我（宾格）;yes 是的;pardon 请再说一遍','Yes?|jes|怎么了？','Pardon?|ˈpɑːdn|请再说一遍？'],
[1,'确认物品','/ð/ 舌尖轻碰上齿边缘，发声时喉咙振动。','Is this yours?|ɪz ðɪs jɔːz|这是你的吗？|is 是;this 这个;yours 你的东西;bag 包','This bag?|ðɪs bæɡ|这个包吗？','Yes, this bag.|jes ðɪs bæɡ|对，这个包。'],
[1,'表达感谢','/θ/ 舌尖轻放在上下齿之间，轻轻送气。','Thank you.|θæŋk juː|谢谢你。|thank 感谢;you 你;very 非常;much 很多','Thank you very much.|θæŋk juː ˈveri mʌtʃ|非常感谢。','Thank you, too.|θæŋk juː tuː|也谢谢你。'],
[3,'礼貌道歉','/ɒ/ 嘴巴张开，双唇稍微收圆。','Sorry, sir.|ˈsɒri sɜː|对不起，先生。|sorry 对不起;sir 先生;my 我的;coat 外套','My coat, please.|maɪ kəʊt pliːz|请把我的外套给我。','Is this my coat?|ɪz ðɪs maɪ kəʊt|这是我的外套吗？'],
[3,'递东西','/ɪ/ 放松嘴角，轻而短地发音。','Here it is.|hɪər ɪt ɪz|在这儿。|here 这里;it 它;ticket 票;please 请','My ticket, please.|maɪ ˈtɪkɪt pliːz|请给我票。','Is it here?|ɪz ɪt hɪə|它在这儿吗？'],
[5,'初次见面','/aɪ/ 从张口滑到微笑的口形。','Nice to meet you.|naɪs tə miːt juː|很高兴认识你。|nice 令人愉快的;to 向、到;meet 见面;hi 嗨','Hi, there!|haɪ ðeə|你好呀！','Nice to meet you, too.|naɪs tə miːt juː tuː|我也很高兴认识你。'],
[7,'自我介绍','/eɪ/ 先发短促的 e，再向 ɪ 滑动。',"What's your name?|wɒts jɔː neɪm|你叫什么名字？|what 什么;your 你的;name 名字;I 我","My name is Li.|maɪ neɪm ɪz liː|我叫小李。","I'm Li.|aɪm liː|我是小李。"]]
const W={},lower=w=>w.toLowerCase()
for(let d of days){d.words=d[3].split('|')[3].split(';').map(s=>{let [w,m]=s.split(' ');W[lower(w)]=m;return w})}
let pool=Object.keys(D).filter(w=>!W[w]&&/^[a-z]+$/.test(w))
while(pool.length){let a=pool.splice(0,pool.length===5?5:pool.length===6?3:4),d=[D[a[0]][2],'听音认词','先听慢速，找出最响的音节。再按正常速度连起来读。',...a.map((w,j)=>{let m=D[w][0],phrase=['Did you say “'+w+'”?||你刚才说的是「'+w+'」吗？','How do you spell “'+w+'”?||「'+w+'」怎么拼？','What does “'+w+'” mean?||「'+w+'」是什么意思？','Say “'+w+'” again.||再说一遍「'+w+'」。','I heard “'+w+'”.||我听到了「'+w+'」。'][j];if(POS[w]==='n.')phrase='Look at the '+w+'.||看看'+m+'。';if(POS[w]==='a.')phrase="It's "+w+".||它很"+m+"。";return phrase})];d.words=a;days.push(d)}
const $=s=>document.querySelector(s),main=$('main'),btn=(t,f,c='')=>'<button class="'+c+'" onclick="'+f+'">'+t+'</button>',keys=[...new Set([...Object.keys(L),...Object.keys(D),...Object.keys(W)])]
let S=JSON.parse(localStorage.getItem('mintV1')||'null')||{day:0,i:0,done:[],bad:[],seen:[]},page=0,rec,url,stream,queue=[],q=0,mode='',locked=false,elapsed=0,waiting=false
let loadedState=localStorage.getItem('mintV1');function save(){if(localStorage.getItem('mintV1')!==loadedState){alert('其他页面已更新学习记录，请刷新本页。');return}loadedState=JSON.stringify(S);localStorage.setItem('mintV1',loadedState)}
function say(t,speed=.85){if(!window.speechSynthesis)return alert('请换用支持英文朗读的浏览器');speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=speed;u.onerror=e=>{if(e.error==='synthesis-failed'||e.error==='language-unavailable')alert('请安装系统英文语音包后重试')};speechSynthesis.speak(u)}
function clean(){window.speechSynthesis?.cancel();if(rec?.state==='recording'){rec.onstop=null;rec.stop()}stream?.getTracks().forEach(t=>t.stop());if(url)URL.revokeObjectURL(url)}
async function record(b){if(rec?.state==='recording'){rec.stop();return}
try{window.speechSynthesis?.cancel();b.disabled=true;let s=await navigator.mediaDevices.getUserMedia({audio:true});if(!b.isConnected){s.getTracks().forEach(t=>t.stop());return}stream=s;let r=rec=new MediaRecorder(s),chunks=[];r.ondataavailable=e=>chunks.push(e.data);r.onstop=()=>{s.getTracks().forEach(t=>t.stop());if(!b.isConnected)return;if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(new Blob(chunks,{type:r.mimeType}));$('#audio').innerHTML='<audio controls src="'+url+'"></audio>听听自己的声音，再和示范对比。';b.textContent='● 重新录音'};r.start();b.textContent='■ 停止录音';setTimeout(()=>{if(r.state==='recording')r.stop()},30000)}catch{stream?.getTracks().forEach(t=>t.stop());$('#audio').textContent='录音不可用。请用系统浏览器打开并允许麦克风，或直接跟读。'}finally{b.disabled=false}}
function meaning(w){let k=lower(w);return W[k]||D[k]?.[0]||'课文原词 · 听音拼写'}
function cards(a){return '<div class=grid>'+a.map(w=>{let k=lower(w);return btn('<i>◖))</i><b>'+w+'</b><small>'+meaning(w)+'</small><br><small>'+(D[k]?.[1]?'/'+D[k][1]+'/ ':'')+(L[k]?'第 '+L[k].slice(0,3).join('、')+' 课':'')+'</small>','say(this.querySelector(\'b\').textContent)','card')}).join('')+'</div>'}
function go(n=0){clean();page=n;save();$('nav').innerHTML=['今日学习','复习巩固','全部词库','学习进度','基础与语法'].map((t,i)=>btn(t,'go('+i+')',i===n?'on':'')).join('')
let d=days[S.day],a=d.words
if(n===4)return basics();if(!n){if(S.i>=d.length-3)return S.passed===S.day?start(a,'daily'):dailyGrammar()
let [en,ip,cn]=d[3+S.i].split('|')
main.innerHTML=`<div class=row><h1>第 ${S.day+1} 天 · ${d[1]}</h1><div><small>听说练习　${S.i+1} / ${d.length-3}　 ·　 <span id=time></span></small><div class=bar><div style="width:${100*(S.i+1)/(d.length-3)}%"></div></div></div></div>
<p>听说 → <b>今日语法 · ${lessonPlan(S.day).title}</b> → 听辨 → 拼写</p><div class=hero>${$('#art').innerHTML}<span class=tag style="background:#ffffffaa">新概念英语一册 · 第 ${d[0]} 课</span><h3>${en}</h3><div class=ipa>${ip?'/'+ip+'/':(D[a[S.i]]?.[1]?'重点词 /'+D[a[S.i]][1]+'/':'')}</div><div class=cn>${cn}</div>
<div class=actions>${btn('▶　听示范',"say($('h3').textContent)",'primary')}${btn('▷ 慢速',"say($('h3').textContent,.55)")}${btn('● 跟读录音','record(this)')}</div><div id=audio></div><div class=tip><b>发音提示　</b>${d[2]}</div></div>
<div class=row><small>先听 2 遍，再开口跟读 3 遍</small><div class=actions>${S.i?btn('上一句','S.i--;go()','flat'):''}${btn(S.i===d.length-4?'今日语法 →':'下一句 →','S.i++;S.passed=null;S.step=0;go()','primary')}</div></div><div class=row><h2>今日单词 <small>　${a.length} 个</small></h2><small>点击卡片听发音</small></div>${cards(a)}<section><span class=tag>今日语法</span><h2>${lessonPlan(S.day).title}</h2><p>${lessonPlan(S.day).rule}</p><b>${lessonPlan(S.day).en}</b><p>${lessonPlan(S.day).cn}</p>${explain(lessonPlan(S.day)).html}${btn("▶ 听例句","say(lessonPlan(S.day).en)")}</section><section class=row>数字、月份、星期与语法小课 ${btn("继续基础学习","go(4)","on")}</section><footer>建议听说 4 分钟，语法 2 分钟，听辨 2 分钟，拼写 2 分钟。录音仅在本页回放。</footer>`;clock()}
if(n===1)main.innerHTML='<h1>复习巩固</h1><section class=row>已学 '+S.seen.length+' 词'+btn('听音复习',"start(S.seen.length?shuffle(S.seen).slice(0,5):days[S.day].words,'review')",'primary')+'</section><div class=row><h2>错词本 · '+S.bad.length+'</h2>'+(S.bad.length?btn('错词重练',"start(S.bad.slice(0,5),'retry')"):'')+'</div>'+(S.bad.length?cards(S.bad):'<p>答错的词会自动收进这里。</p>')
if(n===1&&S.missed.length)main.innerHTML+='<h2>语法重练</h2>'+S.missed.map(i=>btn('第 '+(i+1)+' 天 · '+lessonPlan(i).title,'retryDay('+i+')')).join('');if(n===2){main.innerHTML='<h1>全部词库</h1><p>第一册 72 篇主课文 · '+Object.keys(L).length+' 种词形，另含配套生词。缩写和变形独立保留。课号最多显示前三处。</p><div class=actions><input id=find placeholder="搜索英文或中文" oninput="filterWords()"><select id=lesson onchange="filterWords()"><option value=0>全部课次</option>'+Array.from({length:144},(_,i)=>'<option value='+ (i+1)+'>第 '+(i+1)+' 课</option>').join('')+'</select></div><div id=list></div><footer>词形索引依据 <a href="https://github.com/magang0425/NCE">NCE 字幕</a>，释义参考 <a href="https://github.com/wxaiway/nce-web">nce-web</a>。部分人名、变形和缩写仅提供听写。</footer>';filterWords()}
if(n===3)main.innerHTML='<div class=row><h1>学习进度</h1>'+btn('清除单课记录','manage()')+'</div><p>每日语法已掌握 '+S.grammar.length+' / '+days.length+' 课</p><section class=row>基础与语法 · 已完成 '+S.basics.length+' / '+units.length+' 组'+btn('继续小课','go(4)')+btn('进阶语法','S.lastUnit=advancedStart;go(4)')+'</section><p>完成 '+S.done.length+' / '+days.length+' 天 · 已学 '+S.seen.length+' 词。进度保存在当前浏览器，清除网站数据会重置。</p>'+btn('继续第 '+(S.day+1)+' 天','go()','primary')+'<h2>学习日历</h2><div class=grid>'+days.map((x,i)=>btn((S.done.includes(i)?'✓ ':'')+'第 '+(i+1)+' 天'+(S.grammar.includes(i)?' · 语法 ✓':'')+'<br><small>'+x.words.join(' · ')+'</small>','choose('+i+')','card')).join('')+'</div>'
window.scrollTo(0,0)}
function choose(i){S.passed=null;S.day=i;S.i=0;S.step=0;elapsed=0;go()}
function filterWords(limit=40){let v=lower($('#find').value.trim()),n=+$('#lesson').value,a=keys.filter(w=>(!n||L[w]?.includes(n)||D[w]?.[2]===n)&&(w.includes(v)||meaning(w).includes(v)));window.practice=shuffle(a).slice(0,5);$('#list').innerHTML='<p>'+a.length+' 个结果</p>'+(a.length?btn('听写这组词',"start(practice,'retry')",'primary')+'<p>每次随机抽取最多 5 个词</p>':'')+cards(a.slice(0,limit))+(a.length>limit?btn('显示更多','filterWords('+(limit+60)+')'):'')}
function shuffle(a){return [...a].sort(()=>Math.random()-.5)}
function start(a,m){clean();queue=[...a];mode=m;q=m==='daily'?S.step||0:0;quiz()}
function quiz(){locked=false;let w=queue[q%queue.length],write=q>=queue.length||mode==='retry'||mode==='basicWrite'||!D[lower(w)]&&!W[lower(w)],opts=shuffle([w,...shuffle(queue.filter(x=>x!==w)).slice(0,3)])
main.innerHTML='<div class=row><h1>'+(write?'听音拼写':'听音选词')+'</h1>'+ (q+1)+' / '+queue.length*(mode==='daily'?2:1)+'</div><section>'+btn('▶ 再听一遍','say(queue[q%queue.length])','primary')+'<p>'+(write?meaning(w)+' · 输入听到的英文':'选出你听到的单词')+'</p>'+(write?'<div class=actions><input id=answer autocomplete=off autocapitalize=off onkeydown="if(event.key===\'Enter\')check(this.value)">'+btn('检查',"check($('#answer').value)")+'</div>':'<div class=grid>'+opts.map(x=>btn(x,'check(this.textContent)')).join('')+'</div>')+'<div id=msg aria-live=polite></div></section>'+(mode.startsWith('basic')?btn('返回小课','go(4)','flat'):btn('返回跟读','S.i=0;S.step=0;go()','flat'));say(w)}
function check(v){if(locked)return;locked=true;let w=queue[q%queue.length],ok=lower(v.trim())===lower(w)
if(!ok&&!S.bad.includes(w))S.bad.push(w);if(ok&&(mode==='retry'||mode==='basicWrite'))S.bad=S.bad.filter(x=>x!==w);save()
$('#msg').innerHTML='<p>'+(ok?'答对了！':'已加入错词本。正确答案是 ')+w+' · '+meaning(w)+'</p>'+btn('继续 →','advance()','primary')}
function advance(){q++;if(q<queue.length*(mode==='daily'?2:1)){if(mode==='daily'){S.step=q;save()}return quiz()}
if(mode==='daily'){S.seen=[...new Set([...S.seen,...queue])];if(!S.done.includes(S.day))S.done.push(S.day);S.passed=null;S.step=0;S.i=0;let old=S.day;if(old<days.length-1)S.day++;elapsed=0;save();main.innerHTML='<h1>第 '+(old+1)+' 天完成！</h1><p>今天练了 '+queue.join('、')+'。</p>'+btn('复习错词','go(1)')+' '+btn(old===S.day?'查看进度':'进入下一天',old===S.day?'go(3)':'go()','primary')}else go(mode.startsWith('basic')?4:1)}
function clock(){if($('#time'))$('#time').textContent=Math.floor(elapsed/60)+':'+String(elapsed%60).padStart(2,'0')+' / 10:00'}
setInterval(()=>{if(!document.hidden&&page===0&&elapsed<600){elapsed++;clock()}},1000);
const units=[]
function unit(title,words,zh,rule,en,cn,question,choices,correct=0){
let a=words.split(' '),b=zh.split(' ')
if(a.length!==b.length||a.length<3||a.length>5)throw Error(title)
a.forEach((w,i)=>{W[lower(w)]=b[i];if(!keys.includes(lower(w)))keys.push(lower(w))})
units.push({title,a,rule,en,cn,question,choices:choices.split('|'),correct})}
unit('数字 0–4','zero one two three four','0 1 2 3 4','一个用单数，两个以上通常要给可数名词加 s。','I have two pens.','我有两支笔。','I have three ___.','pen|pens',1)
unit('数字 5–9','five six seven eight nine','5 6 7 8 9','问数量，用 How many 加可数名词复数。','How many bags?','有几个包？','___ bags?（几个包？）','How many|How much')
unit('数字 10–14','ten eleven twelve thirteen fourteen','10 11 12 13 14','说年龄用 be 动词。I 后面用 am，口语中常缩写成 I’m。','I am twelve.','我十二岁。','I ___ fourteen.','is|am',1)
unit('数字 15–19','fifteen sixteen seventeen eighteen nineteen','15 16 17 18 19','单独读数时，-teen 通常重读。听清结尾的 n。','Fifteen, please.','请给我十五个。','哪一个是 18？','eighty|eighteen',1)
unit('整十数 20–60','twenty thirty forty fifty sixty','20 30 40 50 60','几十几先说几十，再说个位。写成英文时中间加连字符。','I am twenty-five.','我二十五岁。','四十二怎么写？','forty-two|fourty-two')
unit('整十数与大数','seventy eighty ninety hundred thousand','70 80 90 百 千','前面有具体数字时，hundred 和 thousand 不加 s。','We need two hundred boxes.','我们需要两百个箱子。','三千怎么说？','three thousands|three thousand',1)
unit('月份 1–4 月','January February March April','一月 二月 三月 四月','月份首字母大写。只说在几月，用 in。','My birthday is in March.','我的生日在三月。','My birthday is ___ April.','in|on')
unit('月份 5–8 月','May June July August','五月 六月 七月 八月','问现在是几月，用 What month is it?','It is July.','现在是七月。','哪一个是六月？','July|June',1)
unit('月份 9–12 月','September October November December','九月 十月 十一月 十二月','说具体某一天用 on。日期里的 1 可以读作 first。','We meet on October first.','我们十月一日见面。','We meet ___ December first.','in|on',1)
unit('星期一至四','Monday Tuesday Wednesday Thursday','星期一 星期二 星期三 星期四','星期首字母大写。说在星期几，也用 on。','See you on Monday.','星期一见。','See you ___ Tuesday.','on|in')
unit('星期五至日','Friday Saturday Sunday','星期五 星期六 星期日','问今天星期几，用 What day is it today?','Today is Friday.','今天星期五。','星期六是哪一个？','Sunday|Saturday',1)
unit('序数与日期','first second third fourth fifth','第一 第二 第三 第四 第五','表示第几个，名词前常用 the 加序数词。','This is the first lesson.','这是第一课。','第二天怎么说？','the second day|the two day')
unit('一天的时间','morning afternoon evening night','早上 下午 傍晚 夜间','早、午、晚前常用 in the，夜里常说 at night。','I work at night.','我在夜里工作。','I read ___ the morning.','at|in',1)
unit('几点了','hour minute half quarter','小时 分钟 一半 四分之一','具体钟点前用 at。half past seven 表示七点半。','I start at half past seven.','我七点半开始。','I start ___ eight.','at|on')
unit('四季','spring summer autumn winter','春天 夏天 秋天 冬天','季节前常用 in。描述天气可以用 It is 加形容词。','It is cold in winter.','冬天很冷。','It ___ hot in summer.','are|is',1)
unit('颜色','red blue green yellow','红色 蓝色 绿色 黄色','英语里颜色可以放在名词前面。','This is a red bag.','这是一个红色的包。','蓝色的笔怎么说？','a blue pen|a pen blue')
unit('家人','mother father brother sister','妈妈 爸爸 兄弟 姐妹','my 表示我的，直接放在名词前面。','This is my sister.','这是我的姐妹。','我的爸爸怎么说？','I father|my father',1)
unit('早餐','egg apple bread milk','鸡蛋 苹果 面包 牛奶','单数可数名词前，元音音素开头用 an，辅音音素开头用 a。','I have an egg.','我吃一个鸡蛋。','I have ___ apple.','an|a')
unit('仓库物品','box shelf part tool','箱子 货架 零件 工具','说某处有多个东西，用 There are。box 的复数是 boxes。','There are two boxes.','有两个箱子。','There ___ three tools.','is|are',1)
const grammarStart=units.length
unit('I、you 和 he','I you he she','我 你 他 她','I 配 am，you 配 are，he 和 she 配 is。','She is my teacher.','她是我的老师。','You ___ my friend.','are|is')
unit('怎么说「不是」','am is are not','是（配I） 是（配单数第三人称） 是（配you或复数） 不','在 am、is、are 后加 not 就能否定。is not 可以缩写成 isn’t。','I am not tired.','我不累。','他不累。','He not is tired.|He is not tired.',1)
unit('把陈述句变成问句','this that your bag','这个 那个 你的 包','把 is 提到句首。This is your bag. 就变成下面的问句。','Is this your bag?','这是你的包吗？','这是你的书吗？','Is this your book?|This your book is?')
unit('每天做的事','work live eat read','工作 居住 吃 阅读','说习惯用一般现在时。主语是 he 或 she 时，动词通常加 s。','He works here.','他在这里工作。','She ___ here.','live|lives',1)
unit('用 do 提问','do does like tea','助动词（配I或you等） 助动词（配he或she等） 喜欢 茶','一般现在时里，普通动词提问用 do 或 does，后面的动词用原形。','Do you like tea?','你喜欢茶吗？','Does she ___ tea?','like|likes')
unit('正在做什么','reading eating working sleeping','正在读 正在吃 正在工作 正在睡觉','正在做的动作，用 am、is 或 are 加动词的 ing 形式。','I am reading.','我正在看书。','He ___ sleeping.','are|is',1)
unit('能不能帮忙','can help find carry','能 帮助 找到 搬运','can 后面接动词原形。把 can 放在句首就能提问。','Can you help me?','你能帮我吗？','Can you ___ this box?','carry|carries')
const advancedStart=units.length
const higher=[
['一般过去时 · 已经做过','checked counted packed yesterday','检查过 清点过 打包过 昨天','说昨天已经结束的动作，规则动词常在末尾加 ed。','I checked the boxes yesterday.','我昨天检查了那些箱子。','I ___ the boxes yesterday.','check|checked',1,'I 我|checked 检查了|the boxes 那些箱子|yesterday 昨天','每天都检查，说 I check the boxes every day. 换成昨天做完的事，就把 check 变成 checked。','yesterday 指已经过去的时间，选 checked。'],
['过去时提问 · did','went saw bought did','去了 看见了 买了 做了','有些过去式要单独记，比如 go 变 went。提问时用 did 加动词原形。','Did you go home?','你回家了吗？','Did she ___ the parts?（她买零件了吗？）','buy|bought',0,'Did 询问过去|you 你|go home 回家','先说 You went home. 要提问，把过去的信息交给 did，went 就恢复为 go。','bought 是 buy 的过去式。已经有 Did，所以选 buy。'],
['一般将来时 · will','will tomorrow call arrive','将会 明天 打电话 到达','说未来的行动或预测，可以用 will 加动词原形。','I will call you tomorrow.','我明天会给你打电话。','She will ___ tomorrow.','arrives|arrive',1,'I 我|will 将会|call you 给你打电话|tomorrow 明天','口语常把 I will 缩成 I’ll。否定时用 won’t，例如 I won’t call tonight.（我今晚不会打电话。）','will 后用原形，即使主语是 she 也不用 arrives。'],
['比较级 · 两者比较','heavier lighter bigger than','更重的 更轻的 更大的 比','两样东西作比较，常用形容词比较级加 than。','This box is heavier than that one.','这个箱子比那个重。','This bag is ___ than mine.','lighter|light',0,'This box 这个箱子|is heavier 更重|than 比|that one 那个箱子','heavy 变成 heavier 时，把 y 改成 i 再加 er。句尾的 one 代替 box，避免重复。','than 表示在比较两个包，所以选 lighter。'],
['过去进行时 · 当时正在做','waiting loading driving when','正在等 正在装货 正在开车 当……时','过去某个时刻正在进行的动作，用 was 或 were 加动词的 ing 形式。','I was waiting when you called.','你打电话来时，我正在等。','They ___ loading the truck when I arrived.','was|were',1,'I 我|was waiting 当时正在等|when 当……时|you called 你打电话来','先想象一段持续的等待，再想象中间响了一次电话。等待用 was waiting，来电用 called。','主语是 they，过去进行时要用 were loading。'],
['现在完成时 · 现在的结果','already finished sent yet','已经 完成了 已发送 还（用于否定句）','强调之前做的事对现在有影响，用 have 或 has 加过去分词。','I have already sent the email.','我已经发过邮件了。','She ___ already finished the job.','has|have',0,'I 我|have already sent 已经发送|the email 那封邮件','对方现在问还需不需要发邮件，你可以说这句话。sent 是 send 的过去分词。明确说昨天发的，用 I sent it yesterday.','she 搭配 has。finished 在这里是过去分词。'],
['现在完成时 · 持续多久','since for years months','自从 持续（时长） 年（复数） 月（复数）','从过去一直持续到现在，起点前用 since，时长前用 for。','I have worked here for two years.','我在这里工作两年了。','I have worked here ___ May.','for|since',1,'I 我|have worked 一直工作|here 在这里|for two years 两年了','从五月开始说 since May，持续两个月说 for two months。先问自己，后面回答的是「从何时」还是「有多久」？','May 是起点，选 since。'],
['被动语态 · 物品怎么了','delivered made repaired broken','送达 制造 修理过的 损坏的','想突出受到动作影响的物品，可以用 be 动词加过去分词。','The parts were delivered yesterday.','零件昨天送到了。','The box ___ delivered yesterday.','was|were',0,'The parts 那些零件|were delivered 被送到|yesterday 昨天','主动说法是 They delivered the parts.（他们送来了零件。）如果重点是零件，把 the parts 放在前面，再配 were delivered。','这里是一个箱子，而且发生在昨天，所以用 was。'],
['原因从句 · because','because late missed bus','因为 迟到的 错过了 公交车','先说结果，再用 because 接一个有主语和动词的原因。','I was late because I missed the bus.','我迟到了，因为我没赶上公交车。','I stayed home ___ it was raining.（因为下雨）','so|because',1,'I was late 我迟到了|because 因为|I missed 我错过了|the bus 公交车','调换顺序也可以说 I missed the bus, so I was late. 这时先说原因，再用 so 引出结果。','题中下雨是待在家里的原因，要用 because。'],
['条件句 · 如果……就……','if rains stay outside','如果 下雨（第三人称单数） 留下 外面','说未来可能发生的情况，if 后用一般现在时，结果部分常用 will。','If it rains, I will stay home.','如果下雨，我就待在家里。','If it ___ tomorrow, I will stay home.','rains|will rain',0,'If 如果|it rains 下雨|I will 我就会|stay home 待在家里','把句子分成条件和结果。尽管说的是明天，条件部分仍说 if it rains。也能把条件放后面，I will stay home if it rains.','if 引出未来可能发生的条件，这里用 rains。'],
['宾语从句 · 把问题放进句子','where know tell station','在哪里 知道 告诉 车站','把疑问句放在 Do you know 后面，里面的部分恢复主语在前的顺序。','Do you know where the station is?','你知道车站在哪儿吗？','Can you tell me where ___?','is the bus|the bus is',1,'Do you know 你知道吗|where 哪里|the station 车站|is 在','单独问是 Where is the station? 放进另一个问题后，外层已经在提问，里面说 where the station is。','里面先说主语 the bus，再说 is。'],
['定语从句 · 说清是哪一个','that ordered arrived package','引出修饰语 订购了 到达了 包裹','用 that 引出一小段话，补充说明前面的物品。','The parts that we ordered arrived today.','我们订的零件今天到了。','The box ___ I packed is heavy.','that|who',0,'The parts 零件|that we ordered 我们订的|arrived 到了|today 今天','先读主干 The parts arrived today. 再问是哪批零件，把 that we ordered 放到 parts 后面。中文说「我们订的零件」，英语先说零件。','这里修饰物品 box，可以选 that。who 用来指人。']
]
for(let row of higher)unit(...row.slice(0,9))


S.basics??=[];S.lastUnit??=0
function basics(i=S.lastUnit){
clean();page=4;S.lastUnit=i;save()
const u=units[i]
main.innerHTML='<div class=row><h1>基础与语法</h1><small>已完成 '+S.basics.length+' / '+units.length+' 组</small></div><p>进阶语法已完成 '+S.basics.filter(x=>x>=advancedStart).length+' / '+higher.length+' 节</p><p>每天选一组，听单词、跟读例句，再做一道小题。</p><div class=actions>'+btn('生活词汇','basics(0)',i<grammarStart?'on':'')+btn('基础语法','basics(grammarStart)',i>=grammarStart&&i<advancedStart?'on':'')+btn('进阶语法','basics(advancedStart)',i>=advancedStart?'on':'')+'<select aria-label="选择小课" onchange="basics(+this.value)">'+units.map((x,j)=>'<option value="'+j+'" '+(i===j?'selected':'')+'>'+(S.basics.includes(j)?'✓ ':'')+x.title+'</option>').join('')+'</select></div><h2>'+u.title+'</h2>'+cards(u.a)+'<section><span class=tag>一句话学语法</span><p>'+u.rule+'</p><h2 style="font-size:28px;margin:12px 0">'+u.en+'</h2><p>'+u.cn+'</p><div class=actions>'+btn('▶ 听例句','say(units[S.lastUnit].en)','primary')+btn('慢速','say(units[S.lastUnit].en,.55)')+btn('● 跟读录音','record(this)')+'</div><div id=audio></div>'+explain(u).html+'</section><section><b>'+u.question+'</b><p class=actions>'+u.choices.map((v,j)=>btn(v,'gradeUnit('+j+')')).join('')+'</p><div id=msg aria-live=polite></div></section><div class=actions>'+btn('听音选词',"start(units[S.lastUnit].a,'basic')")+btn('听写单词',"start(units[S.lastUnit].a,'basicWrite')")+(i<units.length-1?btn(i===advancedStart-1?'进入进阶语法 →':'下一组 →','basics('+(i+1)+')'):'')+'</div>'
window.scrollTo(0,0)}
function gradeUnit(j){let u=units[S.lastUnit];if(j!==u.correct){$('#msg').textContent='再试一次。'+explain(u).answer;return}
S.basics=[...new Set([...S.basics,S.lastUnit])];S.seen=[...new Set([...S.seen,...u.a])];save();$('#msg').textContent='答对了！'+explain(u).answer+' 本组已完成。';say(u.en)}



const opening=[
['为什么用 me？','excuse 是动词，后面接动作的对象。「我」作对象时用 me，作主语时用 I。','Excuse ___.','I|me',1,0],
['把 is 放到最前面','This is yours. 是「这是你的」。把 is 移到句首，就变成「这是你的吗？」','___ this yours?','Is|Are',0,0],
['感谢谁，就把谁放在 thank 后面','thank 表示感谢。you 放在后面，说明感谢的是你。','哪句表示「谢谢你」？','You thank me.|Thank you.',1,0],
['用 my 表示「我的」','my 放在名词前，my coat 就是「我的外套」。这里不用 I。','___ coat, please.（请给我我的外套。）','My|I',0,1],
['用 it 代替一件东西','前面提到一张票，后面就可以用 it 代替。it 和 is 搭配。','Here it ___.','are|is',1,0],
['to 后面用动词原形','在 Nice to meet you 里，to 后面直接用 meet，不加 s。','Nice to ___ you.','meet|meets',0,0],
['What’s 是什么？','What’s 在这里是 What is 的缩写。your name 表示「你的名字」。','What’s your name? 展开后是？','What are your name?|What is your name?',1,0]]
function lessonPlan(i){
let d=days[i],j=i%(d.length-3),[en,,cn]=d[3+j].split('|'),item
if(i>=49&&(i-49)%6===0)return units[advancedStart+Math.floor((i-49)/6)%higher.length];if(i<7){item=opening[i];[en,,cn]=d[3+item[5]].split('|')}
else if(i%3!==1)return units[[19,20,21,22,23,24,25,0,1,2,4,5,6,8,9,10,11,12,13,14,15,16,17,18][(i-8-Math.floor((i-8)/3))%24]]
else{
let w=d.words[j]
if(en.startsWith('Look'))item=['请别人看一看','请别人做一件事，可以直接用动词开头。看某样东西用 look at。','Look ___ the '+w+'.','at|to',0]
else if(en.startsWith('It'))item=['用形容词描述事物','It’s 是 It is 的缩写，后面接形容词就能描述事物的特点。','It ___ '+w+'.','are|is',1]
else if(j===0)item=['询问刚才的事','用 Did you 提问过去发生的事，后面的动词恢复原形。','Did you ___ “'+w+'”?','said|say',1]
else if(j===1)item=['用 how 问方法','How 表示「怎样」。问对方怎样拼写时，用 How do you spell…?','___ do you spell “'+w+'”?','How|Who',0]
else if(j===2)item=['询问词义','问一个词是什么意思，用 What does … mean? 有了 does，后面用原形 mean。','What does “'+w+'” ___?','means|mean',1]
else if(j===3)item=['请对方再说一遍','用 say 开头提出请求，句末加 again 表示「再一次」。','再说一次 “'+w+'”。','Say “'+w+'” again.|Say “'+w+'” now.',0]
else item=['听到的过去式','说刚才听到了什么，把 hear 换成过去式 heard。','刚才我听到了 “'+w+'”。','I heard “'+w+'”.|I hear “'+w+'”.',0]
}
let [title,rule,question,opts,correct]=item;return {title,rule,question,choices:opts.split('|'),correct,en,cn}}
S.grammar??=[];S.missed??=[]
function dailyGrammar(review=false){
let g=lessonPlan(S.day)
main.innerHTML='<div class=row><h1>第 '+(S.day+1)+' 天 · 今日语法</h1><span class=tag>约 2 分钟</span></div><section><h2 style="margin-top:0">'+g.title+'</h2><p>'+g.rule+'</p><div class=hero style="padding:22px;margin-bottom:0"><b style="font-size:26px">'+g.en+'</b><p>'+g.cn+'</p>'+btn('▶ 听例句','say(lessonPlan(S.day).en)','primary')+' '+btn('慢速','say(lessonPlan(S.day).en,.55)')+'</div>'+explain(g).html+'</section><section><b>'+g.question+'</b><p class=actions>'+g.choices.map((v,k)=>btn(v,'gradeDay('+k+')')).join('')+'</p><div id=msg aria-live=polite></div></section>'+btn('返回跟读','S.i=days[S.day].length-4;go()','flat')
if(S.passed===S.day)passedDay();window.scrollTo(0,0)}
function passedDay(){$('#msg').innerHTML='<p>答对了！'+explain(lessonPlan(S.day)).answer+' 跟着例句读一遍，再练听辨。</p>'+btn('开始听辨 →','go()','primary')}
function gradeDay(k){let g=lessonPlan(S.day)
if(k!==g.correct){S.passed=null;S.missed=[...new Set([...S.missed,S.day])];$('#msg').textContent='再试一次。'+explain(g).answer}
else{S.passed=S.day;S.grammar=[...new Set([...S.grammar,S.day])];S.missed=S.missed.filter(i=>i!==S.day);passedDay()}save()}


function retryDay(i){clean();let g=lessonPlan(i);main.innerHTML=btn('返回复习','go(1)')+'<section><h2>'+g.title+'</h2><p>'+g.rule+'</p><b>'+g.en+'</b><p>'+g.cn+'</p>'+explain(g).html+g.question+'<p>'+g.choices.map((v,k)=>btn(v,'retryAnswer('+i+','+k+')')).join(' ')+'</p><div id=msg></div></section>'}function retryAnswer(i,k){if(lessonPlan(i).correct!==k){$('#msg').textContent=explain(lessonPlan(i)).answer;return}S.missed=S.missed.filter(x=>x!==i);S.grammar=[...new Set([...S.grammar,i])];save();go(1)}

const notes=[
'Excuse 请原谅|me 我,想象你要从别人身边借过。你请对方原谅谁？是「我」，所以用 me。换成我来帮你，做事的人是我，就说 I can help you.,I 是做动作的人，me 是动作指向的人。这里请对方原谅我，选 me。',
'Is 是……吗|this 这个|yours 你的东西,先说 This is yours.（这是你的。）把 is 移到最前面，语气就变成询问。yours 已经包含「你的东西」，后面不用加 bag。,this 指一件东西，搭配 is。换成这些才说 Are these yours?',
'Thank 感谢|you 你,口语里直接说 Thank you. 就能表达谢意。换成 Thank him. 就是在请别人去谢他。,You thank me. 变成了「你感谢我」，感谢的对象变了。',
'My 我的|coat 外套|please 请,取衣服时说 My coat, please. 就是请对方把外套递给你。换一个物品试试 My bag, please.,I 表示「我」，放在物品前表示「我的」要用 my。',
'Here 在这里|it 它|is 是,对方在找票，你递过去时可以说 Here it is. 整句理解成「给你」。递过去两张时可以说 Here they are.,it 指一件东西，用 is。they 指多件东西，用 are。',
'Nice 很高兴|to meet 见到|you 你,初次见面时常省略开头的 It is。换成 Nice to see you. 就是「很高兴见到你」。,这里的 to 后面用原形 meet。即使见面的是他，也说 Nice to meet him.',
"What’s 是什么|your 你的|name 名字,先看 Your name is Li. 把不知道的 Li 换成 what 并提到开头，再把 is 放到 your name 前，就得到 What is your name?,这里 ’s 代表 is，name 是单数。"
]
const lessons=[
'I 我|have 有|two 两支|pens 笔,先数数量。只有一支说 one pen，多于一支说 two pens。英语里数量和名词都要变。,three 是三支，所以 pen 末尾加 s。',
'How many 多少|bags 包,购物时可以省略后面的 do you need。包可以一个个数，所以用 many。,问几个用 how many，问多少钱用 how much。',
'I 我|am 是|twelve 十二岁,说年龄时可以省略 years old。把 twelve 换成自己的年龄就能介绍自己。,主语是 I，所以选 am。换成 He 就用 is。',
'Fifteen 十五个|please 请,点单时对方已经知道你要什么，就能省略物品名称。注意 fifteen 是十五，fifty 是五十。,eighteen 是十八，eighty 是八十。前者结尾有 n。',
'I 我|am 是|twenty-five 二十五岁,先说整十 twenty，再接 five。换成二十六，就说 twenty-six。,40 的拼写是 forty，把个位 two 用连字符接上。',
'We 我们|need 需要|two hundred 两百个|boxes 箱子,中文说两百，英文也按这个顺序。hundred 表示计数单位，真正要变复数的是 box。,明确说三千用 three thousand。泛指成千上万才说 thousands of。',
'My birthday 我的生日|is 在|in March 三月,把月份想成一段时间。只说月份用 in March，具体到三月一日就用 on March first。,April 只说明月份，没有具体哪天，用 in。',
'It 这里指时间|is 是|July 七月,英语常用 it 来说时间。回答月份时，把 July 换成其他月份即可。,June 是六月，July 是七月，注意最后几个字母。',
'We 我们|meet 见面|on October first 十月一日,日期读法里 first 表示第一天。只说十月用 in October，加上具体日期就用 on。,December first 已经精确到某一天，所以用 on。',
'See you 再见|on Monday 星期一,先学会整句 See you. 再把下次见面的日子放到后面。,具体星期几前用 on。只说早上才常用 in the morning。',
'Today 今天|is 是|Friday 星期五,把 Friday 换成今天的星期几，开口说一遍。问星期几时用 What day，问日期时用 What date。,Saturday 是星期六，Sunday 是星期日。',
'This 这|is 是|the first lesson 第一课,one 表示数量，first 表示顺序。比较 one lesson（一节课）和 the first lesson（第一课）。,第二要用 second。two days 是两天。',
'I 我|work 工作|at night 在夜里,记成整组搭配。早上 in the morning，下午 in the afternoon，夜里 at night。,morning 前有 the，这里用 in the morning。',
'I 我|start 开始|at 在|half past seven 七点半,past 表示过了，half 是半小时。七点过半小时就是七点半。,eight 在这里指八点，钟点前用 at。',
'It 指天气|is 是|cold 冷|in winter 在冬天,中文可以只说「很冷」，英语通常要补上主语 it 和动词 is。,it 搭配 is。换成夏天也一样。',
'This 这|is 是|a 一个|red 红色的|bag 包,先说 a bag，再把颜色插在 a 和 bag 中间。换成蓝色就是 a blue bag。,描述颜色的词放在物品前，所以用 blue pen。',
'This 这|is 是|my 我的|sister 姐姐或妹妹,介绍家人时保留 This is my，替换最后的称呼。英语 sister 本身不分姐姐和妹妹。,说「我的」用 my。I 表示「我」，不能直接修饰 father。',
'I 我|have 吃|an 一个|egg 鸡蛋,判断 a 或 an 要听下一个词开头的声音。egg 以元音开头，用 an。加上 big 后就说 a big egg。,apple 以元音开头，选 an。',
'There are 有|two 两个|boxes 箱子,先看有几件东西。一个箱子用 There is one box. 两个就把 is 改成 are，box 改成 boxes。,three tools 是复数，所以用 are。',
'She 她|is 是|my teacher 我的老师,把主语换一换，跟着说 I am a teacher. You are a teacher. He is a teacher.,不管 you 指你还是你们，都搭配 are。',
'I 我|am 是|not 不|tired 累,先说 I am tired. 再把 not 插到 am 后面，意思就反过来了。,先说 He is，再加 not 和 tired。也可以说 He isn’t tired.',
'Is 是……吗|this 这|your 你的|bag 包,先说 This is your bag. 想确认时，把 is 从 this 后面搬到最前面。,把 bag 换成 book，仍然由 Is 开头。',
'He 他|works 工作|here 这里,说自己每天工作用 I work。换成他，表示习惯时就说 He works。注意末尾多出的 s。,She 和 He 一样，表示日常习惯时用 lives。',
'Do 提问用|you 你|like 喜欢|tea 茶,You like tea. 是陈述。前面加 Do 就能问对方。换成她时，把 Do 换成 Does。,Does 已经体现了主语的变化，后面用 like 原形。',
'I 我|am 正在进行的搭配|reading 阅读,比较 I read every day.（我每天读书）和 I am reading.（我正在读书）。现在正在做的动作需要两部分，am 和 reading。,He 配 is，后面接 sleeping，表示他正在睡觉。',
'Can 能吗|you 你|help 帮助|me 我,先说 You can help me. 把 can 放到最前面就能礼貌请求帮助。,can 后面接动词原形，所以用 carry。'
]
function explain(g){
let k=opening.findIndex(x=>x[0]===g.title),n=units.indexOf(g),word=g.en.match(/“(.+?)”/)?.[1]
if(n>=advancedStart){let [parts,why,answer]=higher[n-advancedStart].slice(9);return renderExplanation(parts,why,answer)}
let line=k>=0?notes[k]:n>=0?lessons[n]:({
'请别人看一看':'Look 看|at 指向|the '+g.en.slice(12,-1)+' 这个事物,Look! 可以单独表示「看！」。具体要看什么，就用 look at 加对象。,look at 是一组搭配，表示把视线转向某个对象。',
'用形容词描述事物':"It 它|’s 是|"+g.en.slice(5,-1)+" 描述特点,把 It’s 展开就是 It is。再试一句 It is cold. 表示天气冷。,it 是单数，后面配 is。",
'询问刚才的事':'Did 提问过去的事|you 你|say 说|'+word+' 听到的词,陈述时说 You said it. 提问时把过去的标记交给 did，said 就变回 say。,did 已经表示过去，后面用原形 say。',
'用 how 问方法':'How 怎样|do 帮助提问|you 你|spell 拼写|'+word+' 要拼的词,问拼写可以整句记住 How do you spell it? 把 it 换成想问的词即可。,How 问方式，Who 问人。',
'询问词义':'What 什么|does 帮助提问|'+word+' 要问的词|mean 意思是,遇到不认识的词可以指着它问 What does this mean? 把 this 换成具体的词即可。,用了 does，动词就用原形 mean。',
'请对方再说一遍':'Say 说|'+word+' 要重复的词|again 再一次,省略了听话的人 you，直接以动词开头。加上 please 会更客气。,again 表示再一次，now 表示现在。',
'听到的过去式':'I 我|heard 听到了|'+word+' 听到的词,动作已经发生，hear 就变成 heard。类似的变化还有 say 变成 said。,刚才发生的事用过去式 heard。'
})[g.title]
let [parts,why,answer]=line.split(/,(?! please)/)
return renderExplanation(parts,why,answer)}
function renderExplanation(parts,why,answer){return {answer,html:'<div class="teach"><b>拆开读</b><div class=actions>'+parts.split('|').map(p=>{let i=p.lastIndexOf(' ');return '<div><b>'+p.slice(0,i)+'</b><br><small>'+p.slice(i+1)+'</small></div>'}).join('')+'</div><b>为什么这样说？</b><p>'+why+'</p></div>'}}


function manage(){
clean();page=5
let ids=[...new Set([S.day,...S.done.slice().reverse(),...S.grammar,...S.missed])],bs=[...new Set([S.lastUnit,...S.basics.slice().reverse()])]
main.innerHTML='<h1>清除学习记录</h1><p>选择刚才学过的一项。这里只列出当前和已有记录的课程，没有按时间记录每次练习。</p><section><h2>每日学习</h2><div class=grid>'+ids.map(i=>btn('第 '+(i+1)+' 天 · '+days[i][1]+'<br><small>'+days[i].words.join(' · ')+'<br>'+(S.done.includes(i)?'已完成':i===S.day?'当前课程':'有练习记录')+'</small>','confirmLesson('+i+',false)','card')).join('')+'</div></section><section><h2>基础与语法</h2>'+bs.map(i=>btn(units[i].title+(S.basics.includes(i)?' · 已完成':' · 当前小课'),'confirmLesson('+i+',true)')).join(' ')+'</section>'+btn('取消并返回','leaveReset()')
window.scrollTo(0,0)}
function leaveReset(){history.replaceState(null,'',location.pathname+location.search);go()}
function confirmLesson(i,b){
let title=b?units[i].title:'第 '+(i+1)+' 天 · '+days[i][1]
if(!confirm('清除「'+title+'」的整课记录？包括完成状态和本课独有的已学词、错词。其他课程保留。此操作无法撤销。'))return
if(localStorage.getItem('mintV1')!==loadedState){alert('学习记录有更新，请刷新后再选。');return}
eraseLesson(i,b);save();history.replaceState(null,'',location.pathname+location.search)
main.innerHTML='<h1>已清除「'+title+'」的记录</h1><p>其他课程的记录已保留。</p>'+btn('重新学习',b?'basics('+i+')':'choose('+i+')','primary')+' '+btn('返回学习进度','go(3)')}
function eraseLesson(i,b){
let keep=new Set(),target=(b?units[i].a:days[i].words).map(lower)
if(b)S.basics=S.basics.filter(x=>x!==i)
else{
for(let k of ['done','grammar','missed'])S[k]=S[k].filter(x=>x!==i)
if(S.day===i||S.day===i+1&&!S.i&&!S.step&&!S.grammar.includes(S.day)&&!S.done.includes(S.day)&&!S.missed.includes(S.day)){S.day=i;S.i=0;S.step=0;S.passed=null;elapsed=0}
}
for(let x of S.done)days[x].words.forEach(w=>keep.add(lower(w)))
for(let x of S.basics)units[x].a.forEach(w=>keep.add(lower(w)))
if((b||S.day!==i)&&(S.i||S.step))days[S.day].words.forEach(w=>keep.add(lower(w)))
for(let k of ['seen','bad'])S[k]=S[k].filter(w=>!target.includes(lower(w))||keep.has(lower(w)))
}
if(typeof location!=='undefined'){window.addEventListener('hashchange',()=>{if(location.hash==='#clear-lesson')manage()})}
if(typeof location!=='undefined'&&location.hash==='#clear-lesson')manage();else go()
