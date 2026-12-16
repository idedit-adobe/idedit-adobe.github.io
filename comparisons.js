'use strict';
const allClips=[...featured.map(findClip),...clips.filter(c=>!featured.includes(c.id))];
const filters=['All','SFT','RFT'];
const layouts=['side-by-side','slider','all'];
const params=new URLSearchParams(location.search);
const initial=findClip(params.get('clip'))||allClips[0];
let layout=Math.max(0,layouts.indexOf(params.get('view')));
let baseline=params.get('baseline')||'Kiwi-Edit';
let filter=filters.indexOf(params.get('stage'));
if(filter<1 || filters[filter]!==initial.stage)filter=0;
let list=[],edge=50;
playing=!reduced();

function syncPlayback(){
 if(!loaded && !document.hidden)loadClip();
 if(loaded)runVideo(video,playing && !document.hidden);
}
document.addEventListener('visibilitychange',syncPlayback);
motionQuery.addEventListener('change',()=>{if(reduced()){playing=false;syncPlayback()}});
function reflect(){
 const url=new URL(location.href);
 url.search='';url.hash='';
 url.searchParams.set('clip',active.id);
 if(baseline!=='Kiwi-Edit')url.searchParams.set('baseline',baseline);
 if(layout)url.searchParams.set('view',layouts[layout]);
 if(filter)url.searchParams.set('stage',filters[filter]);
 if(el('benchmark').value)url.searchParams.set('benchmark',el('benchmark').value);
 if(location.protocol!=='file:')history.replaceState(null,'',url);
 clearTimeout(copyTimer);
 el('permalink').href=url.href;
 el('permalink').innerHTML=icon('copy')+'<span>Copy link</span>';
}
function surface(i){
 const canvas=document.createElement('canvas');
 canvas.width=active.w;canvas.height=active.h;
 canvas.setAttribute('aria-hidden','true');
 views.push({i,ctx:canvas.getContext('2d',{alpha:false})});
 return canvas;
}
function methodName(i){
 const name=names[active.stage][i];
 return name==='+ Raw Goku'?'Kiwi-Edit + Raw Goku':name;
}
function output(i){
 const fig=document.createElement('figure');
 const image=document.createElement('div');
 image.className='frame';image.append(surface(i));
 const cap=document.createElement('figcaption');
 cap.textContent=methodName(i);
 if(i===1){fig.classList.add('ours');cap.classList.add('ours')}
 if(i===0)fig.classList.add('input');
 if(i>=2 && layout===2){
  const btn=document.createElement('button');
  btn.className='focus-model';btn.title='Compare '+methodName(i)+' with IDEdit';
  btn.setAttribute('aria-label',btn.title);btn.innerHTML=icon('expand');
  btn.onclick=e=>{e.stopPropagation();baseline=names[active.stage][i];layout=0;render();el('views').firstElementChild.focus({preventScroll:true});el('comparison').scrollIntoView({block:'start'})};
  fig.append(btn);
 }
 fig.append(image,cap);stage.append(fig);
 return fig;
}
function divider(){
 const bar=document.createElement('span');
 bar.className='divider';bar.innerHTML=icon('split');
 const range=document.createElement('input');
 range.type='range';range.min=0;range.max=100;range.value=edge;
 range.setAttribute('aria-label','Comparison divider');
 range.oninput=()=>{
  edge=Number(range.value);
  stage.style.setProperty('--edge',edge+'%');
  range.setAttribute('aria-valuetext',edge+'% '+baseline+', '+(100-edge)+'% IDEdit');
 };
 range.oninput();stage.append(bar,range);
}
function render(refocus=false){
 const methods=names[active.stage],selected=methods.indexOf(baseline);
 select('views',layout);
 stage.replaceChildren();views=[];
 stage.className=['trio','slider','all-grid'][layout];
 stage.classList.toggle('short-list',methods.length===7);
 stage.classList.toggle('tall',active.w/active.h<1.25);
 stage.style.setProperty('--ratio',active.w/active.h);
 const candidates=el('candidates');
 candidates.replaceChildren();el('baselines').hidden=layout===2;
 let target;
 if(layout===2){
  [0,2,1,...methods.slice(3).map((_,i)=>i+3)].forEach(output);
 }else{
  if(layout===0){output(0);output(selected);output(1)}
  else{output(1);output(selected).classList.add('top');divider()}
  candidates.style.setProperty('--columns',methods.length-2);
  methods.forEach((name,i)=>{
   if(i<2)return;
   const b=document.createElement('button');
   b.setAttribute('aria-pressed',String(i===selected));
   b.title=methodName(i);b.setAttribute('aria-label',name);
   const label=document.createElement('span');
   label.textContent=name;
   b.append(surface(i),label);candidates.append(b);
   if(i===selected)target=b;
   b.onclick=()=>{
    if(baseline===name)return;
    baseline=name;render(true);
    if(stage.getBoundingClientRect().top<48)el('comparison').scrollIntoView({block:'start'});
   };
  });
 }
 if(refocus && target)target.focus({preventScroll:true});
 paint(video.currentTime,true);reflect();
}
function choose(c){
 const methods=names[c.stage];
 if(methods.indexOf(baseline)<2)baseline='Kiwi-Edit';
 const idx=list.indexOf(c);
 loaded=false;cancelTick();video.pause();
 video.removeAttribute('src');video.load();
 lastFrame=-1;active=c;count=1;
 stage.setAttribute('aria-busy','true');el('failure').hidden=true;
 el('clip').value=c.id;
 el('previous').disabled=el('following').disabled=list.length<2;
 el('position').textContent=(idx+1)+' of '+list.length;
 el('context').textContent=c.stage==='SFT'
  ?'IDEdit · SFT uses Kiwi-Edit fine-tuned on preservation-filtered Goku pairs. + Raw Goku uses the same editor trained on unfiltered pairs.'
  :'IDEdit · RFT uses Kiwi-Edit after reinforcement fine-tuning with the IDEdit preservation reward.';
 setInstruction(c.prompt);
 const rail=el('scenes');
 select('scenes',idx);
 const current=rail.children[idx];
 if(current){
  rail.scrollTo({left:current.offsetLeft+current.offsetWidth/2-rail.clientWidth/2,behavior:reduced()?'instant':'smooth'});
 }
 stamp(0);playLabel();render();syncPlayback();checkRail();
}
function next(dir){
 choose(list[(list.indexOf(active)+dir+list.length)%list.length]);
}
function checkRail(){
 const rail=el('scenes');
 el('rail-left').disabled=rail.scrollLeft<2;
 el('rail-right').disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2;
}
function refresh(preferred){
 const bench=el('benchmark').value;
 list=allClips.filter(c=>(!filter||c.stage===filters[filter])&&(!bench||c.bench===bench));
 const rail=el('scenes');
 rail.replaceChildren();el('clip').replaceChildren();
 for(const c of list){
  el('clip').add(new Option(c.id+' · '+c.stage+' · '+c.bench,c.id));
  const b=document.createElement('button');
  b.title=c.prompt;b.setAttribute('aria-label',c.id+' · '+c.prompt);
  const image=new Image();image.alt='';image.loading='lazy';image.src='covers/'+c.id+'.jpg';
  const code=document.createElement('span');code.textContent=c.id;
  b.append(image,code);
  b.onclick=()=>{
   choose(c);
   if(el('comparison').getBoundingClientRect().top<60)el('comparison').scrollIntoView({block:'start'});
  };
  rail.append(b);
 }
 choose(list.includes(preferred)?preferred:list[0]);
}
function setStage(i,preferred=active,benchmark=el('benchmark').value){
 filter=i;select('filters',filter);
 const available=allClips.filter(c=>!i||c.stage===filters[i]);
 const sets=new Set(available.map(c=>c.bench));
 el('benchmark').replaceChildren(new Option('All benchmarks',''));
 for(const s of sets)el('benchmark').add(new Option(s,s));
 if(sets.has(benchmark))el('benchmark').value=benchmark;
 refresh(preferred);
}
makeChoices('filters',filters.map((s,i)=>[s+' · '+clips.filter(c=>!i||c.stage===s).length]),i=>setStage(i));
makeChoices('views',[['Side by side'],['Slider'],['All methods']],i=>{layout=i;render()});
el('clip').onchange=e=>choose(findClip(e.target.value));
el('previous').onclick=()=>next(-1);
el('following').onclick=()=>next(1);
el('benchmark').onchange=()=>refresh(active);
el('scenes').addEventListener('scroll',checkRail,{passive:true});
window.addEventListener('resize',checkRail);
for(const [name,direction] of [['rail-left',-1],['rail-right',1]]){
 el(name).onclick=()=>el('scenes').scrollBy({left:direction*el('scenes').clientWidth*.85,behavior:reduced()?'instant':'smooth'});
}
stage.onclick=()=>{if(layout!==1)togglePlay()};
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.target.matches('select,input,textarea'))return;
 if(e.code==='Space'&&!e.target.closest('button,a')){
  e.preventDefault();togglePlay();
 }
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault();next(e.key==='ArrowLeft'?-1:1);
 }
});
setStage(filter,initial,params.get('benchmark')===initial.bench?initial.bench:'');
