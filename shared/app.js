/* Движок адвент-календаря. Содержание группы лежит в data.js (window.ADVENT). */
(()=>{'use strict';
const D=window.ADVENT,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mix=a=>{a=a.slice();for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>s.replace(/[\s，。！？、,.!?·]/g,''),bare=s=>s.replace(/[[\]]/g,'');
const KEY='advent-'+D.id;let done={};try{done=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(done))}catch(e){}};
/* даты: #all в адресе открывает все ячейки (для преподавателя) */
const [Y,M,DD]=(D.start||'2000-01-01').split('-').map(Number),day=n=>new Date(Y,M-1,DD+n-1),all=()=>!D.start||location.hash==='#all';
const isOpen=n=>all()||new Date()>=day(n),fmt=d=>d.toLocaleDateString('ru-RU',{day:'numeric',month:'long'});
const RED='#8c1a22',DEEP='#6d1015',GR='#2f5a33',DK='#1f3b24',TAN='#dfb98b';
const LOOK=[[DK,'stars'],[DEEP,'dots','w','gift'],[TAN,'stripes'],[DK,'dots','t','cookie'],[TAN,'zig'],[DEEP,'zig','t','tree'],[GR,'stripes'],[RED,'stars','w','cane'],[GR,''],[RED,'dots'],[DK,''],[TAN,'stars','t','stocking'],[DEEP,'dots'],[GR,'zig'],[TAN,''],[RED,'stripes','w','balls'],[DEEP,'stars'],[GR,''],[DEEP,'stripes'],[DK,'stars'],[RED,'zig','big','gift']];
const app=$('#app');
function home(){
 const k=Object.keys(done).length,n=D.cells.length;
 app.innerHTML=`<div class="wrap"><section class="hero"><div><p class="grp">${esc(D.group)}</p><h1 lang="zh"><span>中文圣诞</span><span>倒数日历</span></h1><p>Открывайте ячейки по порядку и выполняйте задания. Каждое задание занимает не более 10-15 минут в день!</p><div class="bar"><i><b style="width:${k/n*100}%"></b></i>${k} из ${n}</div></div>${ART.hero}</section>
 <section class="grid" aria-label="Ячейки календаря">${D.cells.map((c,i)=>{const m=i+1,[col,pat,cl='',art]=LOOK[i],o=isOpen(m),t=D.start&&day(m).toDateString()===new Date().toDateString();
 return`<button class="cell ${pat} ${cl} ${o?'':'locked'} ${t?'today':''} ${done[m]?'done':''}" style="--c:${col};grid-area:c${m}" data-n="${m}" aria-label="Ячейка ${m}${o?'':', откроется '+fmt(day(m))}${done[m]?', выполнена':''}"><b>${m}</b>${cl=='big'?'<em>新年<br>快乐！</em>':''}${art?ART[art]:''}${done[m]?'<i class="ok">✓ пройдено</i>':''}</button>`}).join('')}</section></div>`;
 $$('.cell').forEach(b=>b.onclick=()=>{const m=+b.dataset.n;if(isOpen(m))open(m);else{b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');toast('Эта ячейка откроется '+fmt(day(m)))}});
}
document.body.insertAdjacentHTML('beforeend','<div class="sheet" role="dialog" aria-modal="true"></div><div id="toast" role="status"></div>');
const sheet=$('.sheet');let tt;const toast=s=>{const t=$('#toast');t.textContent=s;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)};
/* звук: mp3 преподавателя, если файл есть в D.audio, иначе китайский голос устройства */
let au,btnOn;const stop=()=>{if(au){au.pause();au=null}if(window.speechSynthesis)speechSynthesis.cancel();btnOn?.classList.remove('on');btnOn=null};
function say(id,text,slow,btn){stop();btnOn=btn;btn.classList.add('on');const end=()=>{if(btnOn===btn)stop()};
 if(D.audio.includes(id)){au=new Audio('audio/'+id+'.mp3');au.playbackRate=slow?.75:1;au.onended=end;au.onerror=()=>{end();toast('Не получилось загрузить аудио')};au.play().catch(()=>{});return}
 const S=window.speechSynthesis,v=S&&S.getVoices().filter(v=>/^(zh|cmn)/i.test(v.lang)&&!/HK|TW/i.test(v.lang));
 if(!S)return end(),toast('Браузер не умеет читать вслух');
 const u=new SpeechSynthesisUtterance(text);u.lang='zh-CN';const best=v.find(x=>/tingting|xiaoxiao|google/i.test(x.name))||v[0];if(best)u.voice=best;u.rate=slow?.6:.9;u.onend=u.onerror=end;S.speak(u)}
if(window.speechSynthesis)speechSynthesis.getVoices();
const playBtns=(id,text,label='Слушать')=>`<div class="play" data-id="${id}" data-t="${esc(text)}"><button type="button">▶ ${label}</button><button type="button">Медленнее</button></div>`;
const bindPlay=r=>$$('.play',r).forEach(p=>$$('button',p).forEach((b,i)=>b.onclick=()=>btnOn===b?stop():say(p.dataset.id,p.dataset.t,i===1,b)));
const pad=n=>String(n).padStart(2,'0');
const gapHtml=(s,i)=>esc(s).replace(/\[.*?\]/,`<input class="gap" data-i="${i}" id="g${i}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Пропуск ${i+1}" placeholder="…">`);
const why=(el,h)=>{$('.why',el)?.remove();el.insertAdjacentHTML('beforeend',`<div class="why">${h}</div>`)};
const full=s=>esc(s).replace(/\[(.*?)\]/,'<u>$1</u>');
const opts=(q,i)=>{const o=q.o.map((t,k)=>({t,k}));return`<div class="chips" data-q="${i}">${(q.tf?o:mix(o)).map(x=>`<button type="button" class="chip" data-k="${x.k}">${esc(x.t)}</button>`).join('')}</div>`};
const bindOpts=r=>$$('.chips[data-q] .chip',r).forEach(b=>b.onclick=()=>{$$('.chip',b.parentNode).forEach(x=>x.classList.toggle('sel',x===b))});
const gradeOpts=(r,qs)=>{let n=0;qs.forEach((q,i)=>{const c=$(`.chips[data-q="${i}"]`,r),s=$('.sel',c),ok=s&&+s.dataset.k===q.a;n+=!!ok;$$('.chip',c).forEach(b=>{b.disabled=true;b.classList.remove('sel');if(+b.dataset.k===q.a)b.classList.add('good');else if(b===s)b.classList.add('wrong')});const it=c.closest('.it');it.classList.add(ok?'ok':'bad');why(it,`<p>${s?'':'Ответ не выбран. '}${esc(q.why)}</p>`)});return n};
/* номера роликов (aid, cid): без них плеер в Safari на iPhone не может узнать, какое видео показать */
const VID={BV1hZMp63EDE:[116890806584583,39798638774],BV1Np42117Jf:[1852325824,1488158011],BV1UYjA6NEUm:[116770799093059,39216153627],BV1nL1FzwEi7:[117670477305812,43881728366],BV1SXWf65E5U:[117623937303168,43643768699],BV1n4mXzHE8y:[117799108221198,44516248599],BV1sVmDzpEFB:[117795937322046,44504059664],BV1KpmozrECa:[117800484085536,44523916981],BV1txY16ZEfh:[117268931417855,41888189803],BV16fXNYpEg4:[114193785166689,28966850390],BV1esFPzQE6c:[115998862609296,35764309299],BV1FUf4YwEQU:[113870169445016,28008449748],BV14N4y1U7Xe:[875880324,1333010622],BV1U1FQzCEZi:[116045755061540,35961179119],BV1Hsjw6QEGa:[116769658243584,39208160915],BV1c3411m7Mr:[420726311,412995995],BV1vv6EBkEcu:[115971918403528,35663643057],BV1Vv4y1V7Hq:[569249689,1074018238],BV1pUDcBTE92:[116358230705326,37292804330],BV1Gzti68EBr:[117211704335001,41574467282],BV1XUj46GEu1:[116785529556265,39275924922],BV1MXmRBpEnR:[115712341384006,34717436785],BV1nD1aBBEGV:[115483231786390,33537656114],BV1bi421f7jx:[1453150906,1508841270],BV1bM4m197PQ:[1302815025,1499410111],BV1bfgY6MEUQ:[116973652483651,40249591801],BV1SJ4m1s7oK:[1250434999,1434914114],BV1BvxE6HEf9:[117518022741345,43124592349],BV1Yg8w6uEtN:[117127482771568,41098349681],BV1zp42197ob:[1852945105,1500177572]};
const gradeInputs=(r,items)=>{let n=0;items.forEach((x,i)=>{const it=$$('.it',r)[i],inp=$('input.gap',it),a=x.w||x.s.match(/\[(.*?)\]/)[1],ok=norm(inp.value)===a;n+=ok;inp.disabled=true;it.classList.add(ok?'ok':'bad');why(it,`<p>${ok?'':(inp.value.trim()?'Вы написали: <b>'+esc(inp.value)+'</b>. ':'Ответ не вписан. ')+'Правильно: '}<b>${a}</b> ${x.py}</p><p><b>${full(x.s)}</b></p><p class="ru">${esc(x.ru2||x.ru)}</p>${x.why?`<p>${esc(x.why)}</p>`:''}${x.src?`<p class="ru"><a href="https://www.bilibili.com/video/${x.src}/" target="_blank" rel="noopener">Видео целиком на Bilibili</a></p>`:''}`)});return n};
/* ---------- типы заданий: каждый возвращает {tip,html,bind,check?,total} ---------- */
const T={
listen(c,n){const ans=c.items.map(x=>x.s.match(/\[(.*?)\]/)[1]);return{tip:'Послушайте предложение и впишите пропущенное слово иероглифами. Слушать можно сколько угодно раз.',total:c.items.length,
 html:`<button type="button" class="link" id="hb">Показать слова для выбора</button><div class="chips bank">${mix([...ans,...(c.extra||[])]).map(w=>`<button type="button" class="chip">${w}</button>`).join('')}</div>`+c.items.map((x,i)=>`<div class="it">${playBtns(pad(n)+'-'+(i+1),bare(x.s))}<div class="zh">${gapHtml(x.s,i)}</div></div>`).join(''),
 bind(r){bindPlay(r);let cur=$('input.gap',r);$$('input.gap',r).forEach(i=>i.onfocus=()=>cur=i);$('#hb',r).onclick=e=>{const on=$('.bank',r).classList.toggle('on');e.target.textContent=on?'Скрыть слова':'Показать слова для выбора'};
  $$('.bank .chip',r).forEach(b=>b.onclick=()=>{if(cur.disabled)return;cur.value=b.textContent;const nx=$$('input.gap',r).find(i=>!i.value);if(nx)cur=nx})},
 check:r=>gradeInputs(r,c.items)}},
order(c){const A=c.items.map(x=>[x.p.join(''),...(x.alt||[])].map(norm));return{tip:'Нажимайте на части предложения по порядку. Нажмите на часть в строке ответа, чтобы вернуть её.',total:c.items.length,
 html:c.items.map((x,i)=>{let m;do m=mix(x.p);while(m.join('')===x.p.join(''));return`<div class="it" data-i="${i}"><div class="line chips"></div><div class="src chips">${m.map(p=>`<button type="button" class="chip">${esc(p)}</button>`).join('')}</div></div>`}).join(''),
 bind(r){$$('.it',r).forEach(it=>{const L=$('.line',it),S=$('.src',it);$$('.chip',S).forEach(b=>b.onclick=()=>{if(b.disabled)return;const k=b.cloneNode(true);b.classList.add('hid');k.onclick=()=>{if(k.disabled)return;k.remove();b.classList.remove('hid')};L.append(k)})})},
 check(r){let n=0;c.items.forEach((x,i)=>{const it=$$('.it',r)[i],s=$$('.line .chip',it).map(b=>b.textContent).join(''),ok=A[i].includes(norm(s));n+=ok;$$('.chip',it).forEach(b=>b.disabled=true);$('.src',it).style.display='none';it.classList.add(ok?'ok':'bad');why(it,`${ok?'':`<p>Правильно: <b>${esc(x.p.join(''))}</b></p>`}${x.alt&&(!ok||norm(s)!==A[i][1])?`<p>Можно и так: <b>${esc(x.alt[0])}</b></p>`:''}<p class="ru">${esc(x.ru)}</p><p>${esc(x.why)}</p>`)});return n}}},
text(c,n){return{tip:'Сначала послушайте текст, потом прочитайте и выполните три задания.',total:c.tasks.length,
 html:`<div class="it">${playBtns(pad(n)+'-1',c.text,'Слушать текст')}<div class="zh">${esc(c.text)}</div></div>`+c.tasks.map((q,i)=>`<div class="it q-it"><p class="q">${q.tf?'对还是错？ ':''}${esc(q.q)}</p>${opts(q,i)}</div>`).join(''),
 bind(r){bindPlay(r);bindOpts(r)},check(r){const k=gradeOpts(r,c.tasks);why($('.it',r),`<details><summary>Перевод текста</summary><p>${esc(c.ru)}</p></details>`);return k}}},
emoji(c){return{tip:'Угадайте слово по эмодзи и выберите один вариант.',total:c.items.length,html:c.items.map((q,i)=>`<div class="it"><div class="emo">${q.e}</div>${opts(q,i)}</div>`).join(''),bind:bindOpts,check:r=>gradeOpts(r,c.items)}},
correct(c){const it=mix(c.items);return{tip:'Нажмите на все предложения без ошибок. Остальные не трогайте.',total:it.length,html:it.map(x=>`<div class="it"><button type="button" class="chip" style="width:100%" aria-pressed="false">${esc(x.s)}</button></div>`).join(''),
 bind(r){$$('.chip',r).forEach(b=>b.onclick=()=>b.setAttribute('aria-pressed',b.classList.toggle('sel')))},
 check(r){let n=0;it.forEach((x,i)=>{const e=$$('.it',r)[i],b=$('.chip',e),s=b.classList.contains('sel'),ok=s===!!x.ok;n+=ok;b.disabled=true;e.classList.add(ok?'ok':'bad');why(e,`<p>${x.ok?'Правильное предложение.':`В предложении ошибка. Верно: <b>${esc(x.fix)}</b>`}</p><p>${esc(x.why)}</p>`)});return n}}},
comment(c){const body=esc(c.body).replace(/\{(\d)\}/g,(_,i)=>`<select data-i="${i}" aria-label="Пропуск ${+i+1}"><option value="">……</option>${mix(c.gaps[i].o.map((t,k)=>({t,k}))).map(o=>`<option value="${o.k}">${o.t}</option>`).join('')}</select>`);
 return{tip:'Прочитайте пост и выберите слово для каждого пропуска.',total:c.gaps.length,html:`<article class="post"><header><span class="ava">${esc(c.name[0])}</span>${esc(c.name)}</header><h3>${esc(c.head)}</h3><div class="zh">${body}</div><footer><div class="tags">${esc(c.tags)}</div>♥ ${c.likes}${c.gloss?`<div>${esc(c.gloss)}</div>`:''}</footer></article><div class="res"></div>`,bind(){},
 check(r){let n=0,h='';c.gaps.forEach((g,i)=>{const s=$(`select[data-i="${i}"]`,r),ok=s.value!==''&&+s.value===g.a;n+=ok;s.disabled=true;s.classList.add(ok?'ok':'bad');h+=`<div class="it ${ok?'ok':'bad'}"><b class="zh">${i+1}. ${ok?'':(s.value===''?'—':`<s>${g.o[s.value]}</s>`)+' → '}${g.o[g.a]}</b><div>${esc(g.why)}</div></div>`});$('.res',r).innerHTML=h;return n}}},
wordsearch(c){const W=c.grid[0].length,ch=c.grid.join(''),cols=['#8c1a22','#2f5a33','#b8732a','#5b3a6e','#1f5f6b','#a8435a','#6b7a1f','#7a4a2e','#34508c','#b0482a','#3f7a5c','#8a5a8a'];let got=new Set,path=[],hinted=new Set;
 return{auto:true,total:c.words.length,tip:`Найдите ${c.words.length} слов. Иероглифы одного слова стоят рядом, но слово может поворачивать. Проведите по ним или нажмите по порядку. Из оставшихся иероглифов сложится пожелание.`,
 html:`<div class="ws" style="grid-template-columns:repeat(${W},1fr)">${[...ch].map((x,i)=>`<div data-i="${i}">${x}</div>`).join('')}</div><ul class="list two">${c.words.map((w,i)=>`<li data-w="${i}">${esc(w.ru)} <small>(${w.w.length})</small></li>`).join('')}</ul>`,
 hint(r){const i=c.words.findIndex((_,i)=>!got.has(i)&&!hinted.has(i)),k=i<0?c.words.findIndex((_,i)=>!got.has(i)):i;if(k<0)return;hinted.add(k);$$('.ws .hint',r).forEach(e=>e.classList.remove('hint'));$(`.ws [data-i="${c.words[k].p[0]}"]`,r).classList.add('hint');toast('С этого иероглифа начинается «'+c.words[k].ru+'»')},
 bind(r,end){const g=$('.ws',r),E=$$('div',g),used=new Set;let drag=false,moved=false;
  const paint=()=>E.forEach((e,i)=>e.classList.toggle('cur',path.includes(i))),near=(a,b)=>Math.abs((a/W|0)-(b/W|0))+Math.abs(a%W-b%W)===1;
  const test=()=>{const s=path.join(),k=c.words.findIndex((w,i)=>!got.has(i)&&(w.p.join()===s||w.p.slice().reverse().join()===s));if(k<0)return;const w=c.words[k];got.add(k);path.forEach(i=>{used.add(i);E[i].classList.add('f');E[i].classList.remove('hint');E[i].style.setProperty('--f',cols[k%12])});path=[];drag=false;const l=$(`li[data-w="${k}"]`,r);l.classList.add('f');l.innerHTML=`<b>${w.w}</b> ${w.py}<br><small>${esc(w.ru)}</small>`;paint();
   if(got.size===c.words.length){E.forEach((e,i)=>used.has(i)||e.classList.add('left'));end(c.words.length,`Осталось пожелание: ${c.left}！`)}};
  const add=i=>{if(used.has(i))return;const l=path.length;if(l&&path[l-1]===i)return;if(l>1&&path[l-2]===i)path.pop();else if(path.includes(i))return;else if(!l||near(path[l-1],i))path.push(i);else if(!drag||!moved)path=[i];else return;paint();test()};
  const at=e=>{const x=document.elementFromPoint(e.clientX,e.clientY);return x&&x.parentNode===g?+x.dataset.i:-1};
  g.onpointerdown=e=>{const i=at(e);if(i<0)return;drag=true;moved=false;if(path.length===1&&path[0]===i){path=[];paint();drag=false;return}add(i)};
  g.onpointermove=e=>{if(!drag)return;const i=at(e);if(i>=0&&i!==path[path.length-1]){if(!moved&&path.length>1&&!near(path[path.length-1],i))return;moved=true;add(i)}};
  const up=()=>{if(drag&&moved&&path.length>1){toast('Такого слова нет в списке: '+path.map(i=>ch[i]).join(''));path=[];paint()}drag=false};
  g.onpointerup=up;g.onpointercancel=()=>{drag=false;path=[];paint()};g.onpointerleave=up}}},
crossword(c){const num={};let k=0;const ws=c.words.slice().sort((a,b)=>a.r-b.r||a.c-b.c).map(w=>({...w,n:num[w.r+','+w.c]||(num[w.r+','+w.c]=++k),cells:[...w.w].map((_,i)=>(w.r+(w.d==='d'?i:0))+','+(w.c+(w.d==='a'?i:0)))})),sol={},val={};ws.forEach(w=>w.cells.forEach((q,i)=>sol[q]=w.w[i]));let cur=0,checked=false;
 const clue=w=>`<button type="button" class="clue" data-w="${ws.indexOf(w)}">${w.n}. ${esc(w.clue)} <small>(${w.w.length})</small></button>`;
 return{total:ws.length,tip:'Выберите клетку или подсказку и впишите слово иероглифами в тёмную строку.',
 html:`<div class="cwi"><span></span><input class="gap" id="cw" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Слово"></div><div class="cwg" style="--w:${c.W};grid-template-columns:repeat(${c.W},1fr)">${Array.from({length:c.H*c.W},(_,i)=>{const q=(i/c.W|0)+','+i%c.W;return sol[q]?`<div class="k" data-q="${q}">${num[q]?`<small>${num[q]}</small>`:''}<span></span></div>`:'<div></div>'}).join('')}</div><div class="cols"><div><h3>По горизонтали</h3>${ws.filter(w=>w.d==='a').map(clue).join('')}</div><div><h3>По вертикали</h3>${ws.filter(w=>w.d==='d').map(clue).join('')}</div></div>`,
 bind(r){const inp=$('#cw',r),draw=()=>{$$('.k',r).forEach(e=>{$('span',e).textContent=val[e.dataset.q]||'';e.classList.toggle('s',!checked&&ws[cur].cells.includes(e.dataset.q))});$$('.clue',r).forEach(e=>e.classList.toggle('s',!checked&&+e.dataset.w===cur))};
  const pick=(i,f)=>{if(checked)return;cur=i;const w=ws[i];$('.cwi span',r).textContent=`${w.n} ${w.d==='a'?'по горизонтали':'по вертикали'}: ${w.clue}, ${w.w.length} иерогл.`;inp.value=w.cells.every(q=>val[q])?w.cells.map(q=>val[q]).join(''):'';draw();if(f)inp.focus({preventScroll:true})};
  const put=()=>{const w=ws[cur],t=[...inp.value].filter(x=>/[㐀-鿿]/.test(x));w.cells.forEach((q,i)=>{if(t[i])val[q]=t[i];else if(!ws.some((o,j)=>j!==cur&&o.cells.includes(q)&&o.cells.every(z=>val[z])))delete val[q]});draw()};
  let comp=false;inp.addEventListener('compositionstart',()=>comp=true);inp.addEventListener('compositionend',()=>{comp=false;put()});inp.oninput=e=>{if(!comp&&!e.isComposing)put()};inp.onkeydown=e=>{if(e.key==='Enter'&&!comp&&!e.isComposing){const n=ws.findIndex(w=>!w.cells.every(q=>val[q]));if(n>=0)pick(n,true)}};
  $$('.k',r).forEach(e=>e.onclick=()=>{const a=ws.map((w,i)=>w.cells.includes(e.dataset.q)?i:-1).filter(i=>i>=0);pick(a[(a.indexOf(cur)+1)%a.length],true)});$$('.clue',r).forEach(e=>e.onclick=()=>pick(+e.dataset.w,true));pick(0)},
 check(r){checked=true;let n=0;$('.cwi',r).style.display='none';$$('.k',r).forEach(e=>{const q=e.dataset.q;e.classList.remove('s');e.classList.add(val[q]===sol[q]?'g':'r')});ws.forEach((w,i)=>{const t=w.cells.map(q=>val[q]||'＿').join(''),ok=t===w.w,e=$(`.clue[data-w="${i}"]`,r);n+=ok;e.classList.remove('s');e.classList.add(ok?'ok':'bad');e.innerHTML=`${w.n}. ${ok?'':t.replace(/＿/g,'')?`<s class="zh">${esc(t)}</s> → `:''}<b>${w.w}</b> ${w.py}<br><small>${esc(w.clue)}</small>`});return n}}},
/* Свои фрагменты (x.clip, файлы video/NN-k.mp4): обычное видео, на iPhone работает без сторонних плееров. Кнопка ▶ своя, стандартные элементы управления не нужны: их закрыла бы плашка над субтитрами.
   Без x.clip — плеер Bilibili; он всегда 320×180 и растянут по ширине: в этом размере у Bilibili большая кнопка ▶ в центре, а запуск по нажатию в самом плеере идёт со звуком в любом браузере */
video(c,n){const own=c.items.every(x=>x.clip),
 frame=(x,i)=>(own?`<video data-bv="${x.bv}" src="${x.clip}#t=0.001" playsinline webkit-playsinline preload="metadata" disablepictureinpicture></video><button type="button" class="vbig" aria-label="Включить видео ${i+1}">▶</button>`
  :`<iframe src="https://player.bilibili.com/player.html?bvid=${x.bv}${VID[x.bv]?`&aid=${VID[x.bv][0]}&cid=${VID[x.bv][1]}`:''}&t=${x.t}&autoplay=0&danmaku=0&high_quality=1" title="Видео ${i+1}" allow="autoplay" sandbox="allow-scripts allow-same-origin" referrerpolicy="no-referrer"></iframe>`)+`<div class="mask" style="top:${x.cov}%">субтитры скрыты</div>`;
 return{tip:own?'Нажмите ▶ на видео и впишите слово, которого не хватает в субтитрах. Фрагмент можно включать сколько угодно раз.':'Нажмите ▶ на видео и впишите слово, которого не хватает в субтитрах. Фраза звучит в самом начале, фрагмент можно включать сколько угодно раз.',total:c.items.length,
 html:c.items.map((x,i)=>`<div class="it"><div class="vid${own?' own':''}" id="v${i}">${frame(x,i)}</div><div class="play"><button type="button" data-v="${i}">↻ ${own?'Сначала':'Вернуть к началу'}</button><span class="len">${own?`<a href="https://www.bilibili.com/video/${x.bv}/?t=${x.t}" target="_blank" rel="noopener">источник: Bilibili ↗</a>`:`нужны первые ${x.end-x.t} сек.`}</span></div><div class="zh">${gapHtml(x.cap,i)}</div><details><summary>Видео не открывается или нет звука</summary><p class="ru">Проверьте громкость устройства${own?' и не включён ли беззвучный режим':''}. Если не помогло, послушайте другое предложение с тем же словом:</p><div class="alt">${playBtns(pad(n)+'-'+(i+1),bare(x.s))}</div></details></div>`).join(''),
 bind(r){$$('.alt',r).forEach(bindPlay);const V=$$('.vid',r);
  if(own){const vs=V.map(v=>$('video',v)),go=(i,fromStart)=>{const v=vs[i];stop();vs.forEach(o=>{if(o!==v)o.pause()});if(fromStart||v.ended)v.currentTime=0;v.play().catch(()=>{})};
   V.forEach((box,i)=>{const v=vs[i];box.onclick=e=>{if(v.paused)go(i);else v.pause()};
    v.onplay=()=>box.classList.add('on');v.onpause=()=>box.classList.remove('on');v.onended=()=>{box.classList.remove('on');v.currentTime=0}});
   $$('[data-v]',r).forEach(b=>b.onclick=()=>go(+b.dataset.v,true));
   /* окно закрыли или включили аудио — видео останавливаем */
   const tm=setInterval(()=>{if(!r.isConnected){clearInterval(tm);vs.forEach(v=>v.pause())}else if(au)vs.forEach(v=>v.pause())},300);return}
  const reset=i=>{const m=$('.mask',V[i]);V[i].innerHTML=frame(c.items[i],i);if(!m)$('.mask',V[i]).remove()};
  const ro=new ResizeObserver(a=>a.forEach(e=>e.target.style.setProperty('--s',e.contentRect.width/320)));V.forEach(v=>ro.observe(v));
  $$('[data-v]',r).forEach(b=>b.onclick=()=>reset(+b.dataset.v));
  /* включили другое видео — предыдущее останавливаем */
  let cur=-1;const tm=setInterval(()=>{if(!r.isConnected){clearInterval(tm);ro.disconnect();return}const i=V.findIndex(v=>v.contains(document.activeElement));if(i>=0&&i!==cur){stop();if(cur>=0)reset(cur);cur=i}},300)},
 check(r){$$('.mask',r).forEach(m=>m.remove());return gradeInputs(r,c.items.map(x=>({...x,s:x.cap,ru2:x.capru,src:x.bv})))}}}
};
/* ---------- окно задания ---------- */
let back;function open(n){back=n;const c=D.cells[n-1],t=T[c.type](c,n);stop();
 sheet.style.setProperty('--c',LOOK[n-1][0]===TAN?'#8c1a22':LOOK[n-1][0]);
 sheet.innerHTML=`<div class="top"><span class="n">${n}</span><h2>${esc(c.title)}</h2><button type="button" class="x" aria-label="Закрыть">✕</button></div><div class="in"><p class="tip">${t.tip}</p><div class="ex">${t.html}</div></div><div class="foot"></div>`;
 sheet.classList.add('on');document.body.classList.add('lock');sheet.scrollTop=0;
 const ex=$('.ex',sheet),foot=$('.foot',sheet);$('.x',sheet).onclick=close;
 const end=(k,msg)=>{stop();if(k){done[n]=Math.max(done[n]||0,k);save()}foot.innerHTML=`<span class="score">${msg||(k===t.total?'Всё верно! ':'Верно ')+k+' из '+t.total}</span><button type="button" class="btn alt" data-a="re">Пройти ещё раз</button><button type="button" class="btn" data-a="x">К календарю</button>`;$('[data-a=re]',foot).onclick=()=>open(n);$('[data-a=x]',foot).onclick=close};
 if(t.auto){foot.innerHTML='<button type="button" class="btn alt" data-a="h">Подсказка</button><button type="button" class="btn alt" data-a="re">Начать заново</button>';$('[data-a=h]',foot).onclick=()=>t.hint(ex);$('[data-a=re]',foot).onclick=()=>open(n)}
 else{foot.innerHTML='<button type="button" class="btn">Проверить</button>';$('.btn',foot).onclick=()=>{end(t.check(ex));const b=$('.bad',ex);(b||ex).scrollIntoView({block:b?'center':'start',behavior:'smooth'})}}
 t.bind(ex,end);$('.x',sheet).focus({preventScroll:true})}
function close(){stop();sheet.classList.remove('on');sheet.innerHTML='';document.body.classList.remove('lock');home();$(`[data-n="${back}"]`)?.focus({preventScroll:true})}
addEventListener('keydown',e=>{if(e.key==='Escape'&&sheet.classList.contains('on')&&!e.isComposing)close()});addEventListener('hashchange',()=>sheet.classList.contains('on')||home());
home();
})();
