'use strict';
const dialog=el('dialog');
function modal(title,body,big=false){
 el('modalTitle').textContent=title;el('content').innerHTML=body;
 dialog.classList.toggle('big',big);dialog.showModal();dialog.scrollTop=0; syncPlayback();
}
dialog.addEventListener('close',()=>{el('content').replaceChildren();syncPlayback()});
dialog.addEventListener('click',e=>{
 if(e.target!==dialog)return;
 const box=dialog.getBoundingClientRect();
 if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dialog.close();
});
el('close').onclick=()=>dialog.close();
el('read').onclick=()=>modal('Abstract',el('abstract').innerHTML);
el('diagram').onclick=()=>modal('IDEdit overview','<div class="diagram-scroll"><img src="assets/method.png" alt="Full IDEdit scoring and training diagram"></div>',true);

const priority = [...featured.slice(3,11), ...featured.slice(0,3), ...featured.slice(11)];
const ordered = [...priority.map(findClip), ...clips.filter(c=>!featured.includes(c.id))];
for (const id of featured) {
 const img=new Image();
 img.src='covers/'+id+'.jpg';img.alt='';img.fetchPriority='low';
 el('film').append(img);
}
const player=el('player');
const inSight=new Set();
let auto=!reduced(), layout=0, base=0, edge=50;
let playlist=[], filtered=ordered;
const canPlay=()=>!document.hidden && player.open;
function syncPlayback(){
 const previews=auto && !document.hidden && !dialog.open && !player.open;
 for(const v of inSight)runVideo(v,previews);
 if(!loaded && canPlay())loadClip();
 if(loaded)runVideo(video,playing && canPlay());
}
function setMotion(){
 for(const b of [el('motion'),el('galleryMotion')]){
  const name=auto?'Pause previews':'Play previews';
  b.title=name;b.setAttribute('aria-label',name);
  b.innerHTML=icon(auto?'pause':'play')+'<span>'+name+'</span>';
 }
 syncPlayback();
}
el('motion').onclick=el('galleryMotion').onclick=()=>{auto=!auto;setMotion()};
motionQuery.addEventListener('change',()=>{auto=!reduced();setMotion()});
setMotion();
document.addEventListener('visibilitychange',syncPlayback);
const observe=new IntersectionObserver(items=>{
 for(const entry of items){
  const v=entry.target;
  if(v.isConnected && entry.intersectionRatio>=.08)inSight.add(v);
  else{inSight.delete(v);v.pause()}
 }
 syncPlayback();
},{threshold:.08,rootMargin:'-58px 0px 0px 0px'});
function activateCard(a,source){
 observe.observe(a.querySelector('video'));
 a.onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();openClip(a.dataset.clip,source());
 };
}
for(const a of el('reel').children)activateCard(a,()=>[...featured.slice(0,3).map(findClip),...ordered.filter(c=>!featured.slice(0,3).includes(c.id))]);
function makeView(i){
 const fig=document.createElement('figure'),canvas=document.createElement('canvas');
 canvas.width=active.w;canvas.height=active.h;
 const cap=document.createElement('figcaption');
 cap.textContent=names[active.stage][i];
 if(i===1)cap.className='ours';
 fig.append(canvas,cap);stage.append(fig);
 views.push({i,ctx:canvas.getContext('2d',{alpha:false})});
 return fig;
}
function renderViews(){
 select('views',layout);
 el('choose').hidden=layout===2;
 views=[];stage.replaceChildren();
 stage.className=['pair','slider','matrix'][layout];
 stage.style.setProperty('--ratio',active.w/active.h);
 stage.classList.toggle('tall',active.w/active.h<1.3);
 if(layout===2){
  names[active.stage].forEach((_,i)=>makeView(i));
 }else if(layout===1){
  makeView(1);makeView(base).className='top';
  const handle=document.createElement('span');
  handle.className='divider';handle.innerHTML=icon('split');
  const range=document.createElement('input');
  range.type='range';range.min=0;range.max=100;range.value=edge;
  range.setAttribute('aria-label','Comparison divider');
  range.oninput=()=>{edge=+range.value;stage.style.setProperty('--edge',edge+'%')};
  range.oninput();stage.append(handle,range);
 }else{makeView(base);makeView(1)}
 paint(video.currentTime,true);
}
stage.onclick=()=>{if(layout!==1)togglePlay()};
makeChoices('views',[['Side by side'],['Slider'],['All methods']],i=>{layout=i;renderViews()});
function updateComparisonLink(){
 const query=new URLSearchParams({clip:active.id});
 if(base>=2)query.set('baseline',names[active.stage][base]);
 el('compareLink').href='comparisons.html?'+query;
}
el('baseline').onchange=e=>{base=+e.target.value;renderViews();updateComparisonLink()};
function chooseClip(id,resetBase=false){
 const c=findClip(id);
 if(!c)return;
 const prior=active && names[active.stage][base];
 loaded=false;cancelTick();video.pause();video.removeAttribute('src');video.load();
 lastFrame=-1;active=c;el('clip').value=id;
 const deepLink=new URL(location.href);
 deepLink.searchParams.set('clip',id);
 deepLink.hash='';
 if(location.protocol!=='file:' && player.open)history.replaceState(history.state,'',deepLink);
 clearTimeout(copyTimer);el('permalink').innerHTML=icon('copy')+'<span>Copy link</span>';
 el('permalink').href=deepLink.href;el('failure').hidden=true;
 const labels=names[c.stage];
 base=resetBase?0:Math.max(0,labels.indexOf(prior));
 el('baseline').replaceChildren();
 labels.forEach((s,i)=>{if(i!==1)el('baseline').add(new Option(s,i))});
 el('baseline').value=base;updateComparisonLink();
 setInstruction(c.prompt);
 el('context').textContent=c.stage==='SFT'?
  'IDEdit · SFT shows Kiwi-Edit trained on Goku pairs filtered by IDEdit.':
  'IDEdit · RFT shows Kiwi-Edit after reinforcement fine-tuning with the IDEdit preservation reward.';
 stage.setAttribute('aria-busy','true');
 count=1;stamp(0);playLabel();renderViews();player.scrollTop=0;syncPlayback();
}
function openClip(id,items,fromUrl=false){
 if(!items.some(c=>c.id===id))return;
 playlist=items;
 el('clip').replaceChildren();
 for(const c of items)el('clip').add(new Option(c.id+' · '+c.stage+' · '+c.bench,c.id));
 el('previous').disabled=el('following').disabled=items.length===1;
 if(!fromUrl && location.protocol!=='file:'){
  const link=new URL(location.href);
  link.searchParams.set('clip',id);link.hash='';
  history.pushState({compare:true},'',link);
 }
 layout=0;edge=50;playing=!fromUrl || !reduced();
 if(!player.open)player.showModal();
 chooseClip(id,true);
}
function changeClip(dir){
 const n=(el('clip').selectedIndex+dir+playlist.length)%playlist.length;
 chooseClip(playlist[n].id);
}
function closePlayer(){
 if(history.state?.compare && location.protocol!=='file:'){
  history.back();
 }else{
  if(location.protocol!=='file:'){
   const url=new URL(location.href);url.searchParams.delete('clip');
   if(url.hash==='#explorer')url.hash='';
   history.replaceState(null,'',url);
  }
  player.close();
 }
}
function restoreLink(){
 const id=new URLSearchParams(location.search).get('clip');
 if(findClip(id)){
  const items=filtered.some(c=>c.id===id)?filtered:ordered;
  openClip(id,items,true);
 }else{
  if(player.open)player.close();
  if(location.hash==='#explorer')el('gallery').scrollIntoView();
 }
}
el('clip').onchange=e=>chooseClip(e.target.value);
el('previous').onclick=()=>changeClip(-1);
el('following').onclick=()=>changeClip(1);
el('dismiss').onclick=closePlayer;
player.addEventListener('cancel',e=>{e.preventDefault();closePlayer()});
player.addEventListener('click',e=>{
 if(e.target!==player)return;
 const r=player.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closePlayer();
});
player.addEventListener('keydown',e=>{
 if(e.target.matches('select,input') || e.altKey || e.ctrlKey || e.metaKey)return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault();changeClip(e.key==='ArrowLeft'?-1:1);
 }
});
player.addEventListener('close',()=>{
 if(player.open)return;
 loaded=false;cancelTick();video.pause();video.removeAttribute('src');video.load();syncPlayback();
});
window.addEventListener('popstate',restoreLink);
const filters=['All','SFT','RFT'];
let filter=0,page=0;
const pageSize=8;
function showCards(){
 select('filters',filter);
 const bench=el('benchmark').value;
 filtered=ordered.filter(c=>(!filter||c.stage===filters[filter])&&(!bench||c.bench===bench));
 const list=filtered;
 const pages=Math.ceil(list.length/pageSize);
 const first=page*pageSize;
 for(const v of el('tiles').querySelectorAll('video')){
  observe.unobserve(v);inSight.delete(v);v.pause();v.removeAttribute('src');v.load();
 }
 el('tiles').replaceChildren();
 for(const c of list.slice(first,first+pageSize)){
  const a=document.createElement('a');
  a.dataset.clip=c.id;a.className='tile';a.href='?clip='+c.id;
  a.innerHTML='<span class="preview"><video playsinline muted loop preload="none" poster="pairs/'+c.id+'.jpg" src="pairs/'+c.id+'.mp4" aria-hidden="true"></video><span class="label">Source</span><span class="label edit">IDEdit</span></span><span class="brief"><span class="prompt-short"></span>'+icon('expand')+'</span><span class="meta">'+c.stage+' · '+c.bench+'</span>';
  a.querySelector('.prompt-short').textContent=c.prompt;
  a.title=c.id+' · '+c.bench+' · '+c.prompt;
  a.setAttribute('aria-label','Compare '+c.id+' · '+c.stage+' · '+c.prompt);
  a.setAttribute('aria-haspopup','dialog');
  el('tiles').append(a);activateCard(a,()=>filtered);
 }
 el('range').textContent=(first+1)+'–'+Math.min(first+pageSize,list.length)+' of '+list.length+' videos';
 el('pagePrev').disabled=page===0;el('pageNext').disabled=page===pages-1;
 el('pages').replaceChildren();
 for(let i=0;i<pages;i++){
  const b=document.createElement('button');b.textContent=i+1;
  b.setAttribute('aria-label','Gallery page '+(i+1));
  if(i===page)b.setAttribute('aria-current','page');
  b.onclick=()=>goTo(i);el('pages').append(b);
 }
 el('pagination').classList.toggle('single',pages===1);
}
function goTo(n){
 page=n;showCards();
 el('gallery').scrollIntoView({block:'start'});el('tiles').firstChild.focus({preventScroll:true});
}
function applyFilter(i){
 filter=i;page=0;
 const before=el('benchmark').value;
 const sets=new Set(clips.filter(c=>!i||c.stage===filters[i]).map(c=>c.bench));
 el('benchmark').replaceChildren(new Option('All benchmarks',''));
 for(const s of sets)el('benchmark').add(new Option(s,s));
 if(sets.has(before))el('benchmark').value=before;
 showCards();
}
makeChoices('filters',filters.map((s,i)=>[s+' · '+clips.filter(c=>!i||c.stage===s).length]),applyFilter);
el('benchmark').onchange=()=>{page=0;showCards()};
el('pagePrev').onclick=()=>goTo(page-1);
el('pageNext').onclick=()=>goTo(page+1);
applyFilter(0);restoreLink();

const stages=[
 ['Score preservation','For a local edit, a mask isolates the target so that changes to unrelated pixels count against the score. For a global style change, IDEdit checks geometry with depth maps and compares motion using optical flow.'],
 ['Filter training pairs','Starting with 1,333,216 candidate pairs from Goku, we filter for instruction following, preservation, and video quality. We use 200,000 pairs from the 229,919 that pass to fine-tune each editor.'],
 ['Reward faithful edits','During reinforcement fine-tuning, Kiwi-Edit generates eight candidates per prompt. We combine a 75% preservation reward with 25% instruction feedback to encourage faithful changes in style.']
];
function showStage(i){select('stages',i);el('explain').textContent=stages[i][1]}
makeChoices('stages',stages.map(([name],i)=>[name,'<span>0'+(i+1)+'</span>'+name]),showStage,'stage');showStage(0);

// Values transcribed from Tables 1–3 and 18 of the manuscript.
const studies=[
 ['Detection','Detecting preservation failures',
  ['IDEdit','Gemini-3.1','Qwen3.8-27B','VEFX-32B','DINO','SSIM'],
  [['Overall AUROC',[.835,.816,.773,.768,.610,.640],1,3],['Local AUROC',[.826,.797,.790,.750,.620,.630],1,3],['Global AUROC',[.739,.735,.656,.680,.690,.660],1,3]],
  'Higher is better. Three annotators rated each of roughly 2,000 edited videos. AUROC measures how well each metric separates preservation failures from successful edits.',[0]],
 ['SFT','Training on filtered video pairs',
  ['Kiwi-Edit','+ Raw Goku','+ IDEdit filtering'],
  [['Editing accuracy ↑',[53.5,42.4,58.2],100,1,'%'],['Structure distance ↓',[46.2,29.4,27.4],50,1],['PSNR-U ↑',[18.2,22.9,23.1],25,1],['LPIPS-U ↓',[177.4,107.3,99.9],200,1],['SSIM-U ↑',[61.2,75.3,77.1],100,1]],
  'FiVE-Bench results for Kiwi-Edit. With 200K training pairs in both fine-tuning runs, filtering raises accuracy from 42.4% to 58.2%, a gain of 15.8 percentage points. The arrows indicate the preferred direction.',[2]],
 ['RFT','Comparing reinforcement rewards',
  ['Kiwi-Edit','+ Qwen3-VL-8B','+ VEFX-4B','+ IDEdit'],
  [['Structure distance ↓',[85.48,58.01,56.40,43.57],100,2],['Motion fidelity ↑',[.82,.83,.83,.84],1,2],['Semantic fidelity ↑',[.88,.89,.90,.92],1,2],['Instruction following ↑',[3.89,3.72,3.74,3.74],5,2]],
  'On 193 global style edits, IDEdit reduces structure distance from 85.48 to 43.57. The base editor scores highest on instruction following. Arrows indicate the preferred direction.',[3]],
 ['Human study','How often did people prefer IDEdit?',
  ['vs. Kiwi-Edit','vs. Qwen reward','vs. VEFX reward'],
  [['Preservation',[67.9,64.8,59.6],100,1,'%'],['Instruction following',[65.8,89.1,58.6],100,1,'%'],['Overall quality',[70.8,89.2,62.0],100,1,'%']],
  'Three judgments per comparison on 193 video pairs. Ties and skips count as half a vote for each model. For preservation against Kiwi-Edit, 67.9% corresponds to a net preference margin of 35.8 percentage points.',[0,1,2]]
];
function display(i){
 const [,title,labels,metrics,note,hi]=studies[i];
 select('groups',i);el('question').textContent=title;
 const picker=el('measure');picker.replaceChildren();
 metrics.forEach(([m],j)=>picker.add(new Option(m,String(j))));
 function plot(){
  const [,values,max,digits,suffix='']=metrics[+picker.value];
  el('chart').innerHTML=labels.map((label,j)=>'<div class="result '+(hi.includes(j)?'highlight':'')+'"><span>'+label+'</span><span class="track"><span class="fill" style="width:'+(100*values[j]/max)+'%"></span></span><strong>'+values[j].toFixed(digits)+suffix+'</strong></div>').join('');
 }
 picker.onchange=plot;plot();el('explanation').textContent=note;
}
makeChoices('groups',studies.map(([k])=>[k]),display);display(0);
let resetCopy;
el('copy').onclick=async()=>{
 const b=el('copy'),bib=el('bib');let copied=false;
 try{await navigator.clipboard.writeText(bib.textContent);copied=true}catch{
  const range=document.createRange();range.selectNodeContents(bib);
  const sel=getSelection();sel.removeAllRanges();sel.addRange(range);
  try{copied=document.execCommand('copy')}catch{}
  if(copied)sel.removeAllRanges();
 }
 b.innerHTML=copied?icon('check')+' Copied':'Select and copy';
 clearTimeout(resetCopy);resetCopy=setTimeout(()=>b.innerHTML=icon('copy')+' Copy',2400);
};
const navLinks=[...el('nav').querySelectorAll('a[href^="#"]')];
function highlight(){
 const active=navLinks.filter(a=>el(a.hash.slice(1)).getBoundingClientRect().top<window.innerHeight*.4).pop();
 navLinks.forEach(a=>a.classList.toggle('here',a===active));
}
window.addEventListener('scroll',highlight,{passive:true});highlight();
