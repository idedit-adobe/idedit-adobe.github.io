'use strict';
const el = id => document.getElementById(id);
const icon = name => '<svg class="icon" aria-hidden="true"><use href="#i-'+ name +'"/></svg>';
const image = (s,m,f) => 'assets/'+s+'-'+m+'-'+f+'.jpg';
const scenes = [
 ['comic','Comic style','Transform the video into an American comic style.','RFT','Watch the figures and the wall behind the two men. The comic treatment changes the colors and outlines while keeping the scene in place.'],
 ['neon','Cyberpunk tea','Apply a cyberpunk style with neon scenery and preserve the motion.','RFT','Follow the pitcher and the sleeves as the tea pours. The lighting changes, but both arms and the glass stay visible.'],
 ['rabbit','Animal replacement','Change the squirrel into a rabbit.','SFT','Look closely at the head and ears as the animal moves along the branch. The background should remain unchanged.'],
 ['alpine','Backpack removal','Remove the backpack from the man.','SFT','Check the hiker’s back across all four frames. Only the backpack should disappear. The rocky slopes and sky should keep their original colors.']
];
const methods = [['idedit','IDEdit'],['kiwi','Kiwi-Edit'],['lucy','Lucy-Edit'],['vace','VACE']];
const gallery = [
 ['Owl','Replace the crow with an owl.','sft',5,1],
 ['Mountain road','Render the video in an animated cartoon style.','rft',2,2],
 ['Purple bus','Change the color of the city bus to purple.','sft',3,0],
 ['Violinist','Transform the video into Ghibli style.','rft',3,2],
 ['Blue bird','Change the hawk into a blue bird.','sft',0,2],
 ['Anime kitchen','Transform the video into an anime-style video.','rft',0,1],
 ['Red cap','Remove the red cap from the boy.','sft',2,1],
 ['Starry night','Change the weather to a starry night sky.','rft',5,1],
 ['Two camels','Change the color of the first camel to purple.','sft',1,1],
 ['Forest scene','Change the style of the video to anime.','rft',4,1],
 ['Standing camel','Make the camel stand up on all four legs.','sft',4,1],
 ['Café conversation','Change the style of the video to Ghibli style.','rft',1,0]
];
// Figures 7 and 8 are single contact sheets. Show a source or IDEdit frame
// by positioning the unmodified embedded JPEG inside a clipped viewport.
function sprite(item,source,frame=item[4]){
 const [,prompt,sheet,slot] = item;
 const height = sheet==='sft'?2645:2027;
 const y = (sheet==='sft'?[20,324.5,628.5]:[20,253,486.5])[Math.floor(slot/2)] + (source?0:70.6);
 const x = (slot%2?539.7:18.7) + 122.75*frame;
 const w=117.7, h=65.1;
 return '<span class="sprite"><img alt="" src="assets/'+sheet+'.jpg" style="width:'+(1030/w*100)+'%;height:'+(height/3000*1030/h*100)+'%;left:'+(-(x+2.1)/w*100)+'%;top:'+(-(y+1.8)/h*100)+'%"></span>';
}
const film = [1,4,5,7,0, 'comic-idedit-1',8,0,9,'neon-idedit-2',3,'rabbit-idedit-2',5,6,1,7,9,'alpine-source-0',11,4,11,0,1,3,8];
el('film').innerHTML=film.map(v=>typeof v==='number'?sprite(gallery[v],false):'<img alt="" src="assets/'+v+'.jpg">').join('');
function makeChoices(id,items,callback,cls=''){
 const area=el(id);
 items.forEach(([label,body],i)=>{
  const b=document.createElement('button');
  b.type='button';b.className=cls;b.setAttribute('aria-label',label);
  b.innerHTML=body||label;
  b.onclick=()=>callback(i);area.appendChild(b);
 });
}
function select(id,i){
 Array.from(el(id).children).forEach((b,j)=>b.setAttribute('aria-pressed',i===j?'true':'false'));
}
const dialog=el('dialog');
let timer=0, current=0, model=0, frame=1;
function stop(){
 clearInterval(timer);timer=0;el('play').innerHTML=icon('play');el('play').setAttribute('aria-label','Play sampled frames');
}
function modal(title,body,big=false){
 stop();el('modalTitle').textContent=title;el('content').innerHTML=body;
 dialog.classList.toggle('big',big);dialog.showModal();dialog.scrollTop=0;
}
dialog.addEventListener('close',()=>el('content').replaceChildren());
dialog.addEventListener('click',e=>{
 if(e.target!==dialog)return;
 const box=dialog.getBoundingClientRect();
 if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dialog.close();
});
el('close').onclick=()=>dialog.close();
el('read').onclick=()=>modal('Abstract',el('abstract').innerHTML);
el('diagram').onclick=()=>modal('IDEdit overview','<div class="diagram-scroll"><img src="assets/method.png" alt="Full IDEdit scoring and training diagram"></div>',true);
function updateFrame(n){
 frame=(n+4)%4;
 const [key,name]=scenes[current];
 el('original').src=image(key,'source',frame);el('original').alt=name+' source, sample '+(frame+1);
 el('edited').src=image(key,methods[model][0],frame);
 el('edited').alt=name+' by '+methods[model][1]+', sample '+(frame+1);
 el('number').textContent='Frame '+(frame+1)+' / 4';
}
function refresh(){
 stop();select('scenes',current);select('models',model);
 const [,title,prompt,stage,note]=scenes[current];
 el('instruction').textContent='“'+prompt+'”';
 el('training').textContent=stage==='SFT'?'Supervised fine-tuning':'Reinforcement fine-tuning';
 el('editlabel').textContent=methods[model][1]+(model===0?' · '+stage:'');
 el('editlabel').classList.toggle('ours',model===0);
 el('note').innerHTML='<strong>'+title+'.</strong> '+note;
 updateFrame(frame);
}
makeChoices('scenes',scenes.map(([s,t],i)=>[t,'<img alt="" src="'+image(s,'idedit',i===2?2:1)+'">']),i=>{current=i;frame=i===2?2:1;refresh()},'thumb');
makeChoices('models',methods.map(([k,v])=>[v]),i=>{model=i;refresh()});
el('next').onclick=()=>{stop();updateFrame(frame+1)};
el('prev').onclick=()=>{stop();updateFrame(frame-1)};
el('play').onclick=()=>{
 if(timer){stop();return}
 el('play').innerHTML=icon('pause');el('play').setAttribute('aria-label','Pause sampled frames');
 updateFrame(frame+1);
 timer=setInterval(()=>updateFrame(frame+1),850);
};
refresh();
new IntersectionObserver(entries=>{if(!entries[0].isIntersecting)stop()}).observe(el('explorer'));
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
function frameDialog(title,n,draw,split=false){
 let position=n;
 modal(title,'<div id="viewer" class="'+(split?'slider':'pair')+'"></div><div class="bar"><div class="steps"><button id="backFrame" aria-label="Previous sample">'+icon('prev')+'</button><span id="indexFrame" class="frame-num"></span><button id="forwardFrame" aria-label="Next sample">'+icon('next')+'</button></div></div>',!split);
 let range;
 const view=el('viewer');
 function show(i){
  position=(i+4)%4;
  el('indexFrame').textContent='Frame '+(position+1)+' / 4';
  const pics=draw(position);
  if(!split){view.innerHTML=pics;return;}
  if(!range){
   view.innerHTML='<div id="layers"></div><span class="tag">Source</span><span class="tag ours">IDEdit</span><span class="divider">'+icon('split')+'</span><input aria-label="Source and IDEdit comparison" type="range" min="0" max="100" value="50">';
   range=view.querySelector('input');
   range.oninput=()=>view.style.setProperty('--edge',range.value+'%');
  }
  el('layers').innerHTML=pics;
  el('layers').lastElementChild.classList.add('top');
 }
 show(position);
 el('backFrame').onclick=()=>show(position-1);
 el('forwardFrame').onclick=()=>show(position+1);
}
el('zoom').onclick=()=>{
 const item=scenes[current];
 frameDialog(item[2],frame,i=>[['source','Source'],methods[model]].map(([k,label])=>'<figure><img alt="'+label+' frame '+(i+1)+'" src="'+image(item[0],k,i)+'"><figcaption>'+label+'</figcaption></figure>').join(''));
};
function tiles(filter){
 select('filters',filter);
 const area=el('tiles');area.replaceChildren();
 gallery.filter(item=>!filter||item[2]===(filter===1?'sft':'rft')).forEach(item=>{
  const b=document.createElement('button');b.type='button';b.className='tile';b.setAttribute('aria-label','Compare '+item[0]);
  b.innerHTML='<span class="gallery-img">'+sprite(item,false)+sprite(item,true)+'</span><span class="caption">'+item[0]+icon('split')+'</span>';
  b.onclick=()=>frameDialog(item[1],item[4],i=>sprite(item,false,i)+sprite(item,true,i),true);area.appendChild(b);
 });
}
makeChoices('filters',[['All'],['Local edits'],['Style edits']],tiles);
tiles(0);
const stages=[
 ['Score preservation','For a local edit, a mask isolates the target so that changes to unrelated pixels count against the score. For a global style change, IDEdit checks geometry with depth maps and compares motion using optical flow.'],
 ['Filter training pairs','Starting with 1,333,216 candidate pairs from Goku, we filter for instruction following, preservation, and video quality. We use 200,000 pairs from the 229,919 that pass to fine-tune each editor.'],
 ['Reward faithful edits','During reinforcement fine-tuning, Kiwi-Edit generates eight candidates per prompt. We combine a 75% preservation reward with 25% instruction feedback to encourage faithful changes in style.']
];
function stage(i){select('stages',i);el('explain').textContent=stages[i][1]}
makeChoices('stages',stages.map(([name],i)=>[name,'<span>0'+(i+1)+'</span>'+name]),stage,'stage');stage(0);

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
function toggleNav(open){
 el('nav').classList.toggle('open',open);
 el('menu').setAttribute('aria-expanded',String(open));
 el('menu').innerHTML=icon(open?'close':'menu');
}
el('menu').onclick=()=>toggleNav(!el('nav').classList.contains('open'));
document.addEventListener('click',e=>{
 if(el('nav').classList.contains('open')&&!e.composedPath().includes(el('menu')))toggleNav(false);
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')toggleNav(false);
 if(dialog.open&&el('viewer')&&e.target.type!=='range'){
  if(e.key==='ArrowLeft')el('backFrame').click();
  if(e.key==='ArrowRight')el('forwardFrame').click();
 }
});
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
const navLinks=[...el('nav').querySelectorAll('a')];
function highlight(){
 const active=navLinks.filter(a=>el(a.hash.slice(1)).getBoundingClientRect().top<window.innerHeight*.4).pop();
 navLinks.forEach(a=>a.classList.toggle('here',a===active));
}
window.addEventListener('scroll',highlight,{passive:true});highlight();
