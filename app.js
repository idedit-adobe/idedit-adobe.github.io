'use strict';
const el = id => document.getElementById(id);
const icon = name => '<svg class="icon" aria-hidden="true"><use href="#i-'+ name +'"/></svg>';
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

const clips = [
 {"id": "A01", "stage": "SFT", "bench": "FiVE", "prompt": "Change the hawk into a blue bird.", "fps": 16.0, "w": 400, "h": 230},
 {"id": "A02", "stage": "SFT", "bench": "FiVE", "prompt": "Change the color of the first camel to purple.", "fps": 16.0, "w": 400, "h": 222},
 {"id": "A03", "stage": "SFT", "bench": "FiVE", "prompt": "Remove the red cap from the boy.", "fps": 16.0, "w": 400, "h": 222},
 {"id": "A04", "stage": "SFT", "bench": "FiVE", "prompt": "Change the color of the city bus to purple.", "fps": 16.0, "w": 400, "h": 222},
 {"id": "A05", "stage": "SFT", "bench": "Held-out", "prompt": "Make the camel stand up on all four legs.", "fps": 25.0, "w": 242, "h": 232},
 {"id": "A06", "stage": "SFT", "bench": "FiVE", "prompt": "Replace the crow with an owl.", "fps": 16.0, "w": 400, "h": 230},
 {"id": "A07", "stage": "SFT", "bench": "FiVE", "prompt": "Add a flower garland to the cow.", "fps": 16.0, "w": 400, "h": 222},
 {"id": "A08", "stage": "SFT", "bench": "FiVE", "prompt": "Change the real golden retriever to a plush golden retriever.", "fps": 16.0, "w": 400, "h": 222},
 {"id": "A09", "stage": "SFT", "bench": "FiVE", "prompt": "Replace the mallard duck with a robotic dog.", "fps": 16.0, "w": 400, "h": 222},
 {"id": "A10", "stage": "SFT", "bench": "FiVE", "prompt": "Change the musician playing the violin to a wooden musician.", "fps": 16.0, "w": 400, "h": 222},
 {"id": "A11", "stage": "SFT", "bench": "FiVE", "prompt": "Change the black dress to a red dress.", "fps": 16.0, "w": 400, "h": 222},
 {"id": "A12", "stage": "SFT", "bench": "FiVE", "prompt": "Change the color of the dress from pink and white to blue and black.", "fps": 16.0, "w": 400, "h": 222},
 {"id": "A13", "stage": "SFT", "bench": "FiVE", "prompt": "Change the pigs into rabbits", "fps": 16.0, "w": 400, "h": 222},
 {"id": "A14", "stage": "SFT", "bench": "FiVE", "prompt": "Add a crown to the dog's head.", "fps": 16.0, "w": 400, "h": 222},
 {"id": "A15", "stage": "SFT", "bench": "FiVE", "prompt": "Change the color of the boat from white to pink.", "fps": 16.0, "w": 400, "h": 222},
 {"id": "A16", "stage": "SFT", "bench": "FiVE", "prompt": "Change the silver SUV to a hovercraft.", "fps": 16.0, "w": 400, "h": 222},
 {"id": "A17", "stage": "SFT", "bench": "FiVE", "prompt": "Replace the dog with a cat.", "fps": 16.0, "w": 400, "h": 230},
 {"id": "A18", "stage": "SFT", "bench": "FiVE", "prompt": "Change the fox to a coyote.", "fps": 16.0, "w": 400, "h": 230},
 {"id": "A19", "stage": "SFT", "bench": "FiVE", "prompt": "Change the squirrel into a rabbit.", "fps": 16.0, "w": 400, "h": 230},
 {"id": "A20", "stage": "SFT", "bench": "OpenVE-Bench", "prompt": "Apply the iconic Ghibli animation style to this video, ensuring seamless temporal consistency across every frame. The final output should emulate the aesthetic of a Studio Ghibli feature film, complete with its signature watercolor-like backgrounds, gentle color transitions, and charming character movements. All original motion, camera angles, and narrative pacing—including subtle gestures and environmental dynamics—must be preserved without alteration.", "fps": 25.0, "w": 400, "h": 224},
 {"id": "A21", "stage": "SFT", "bench": "OpenVE-Bench", "prompt": "Replace the man’s cap with a classic brown fedora hat, ensuring it maintains the same position and pose within the scene.", "fps": 29.97002997002997, "w": 400, "h": 224},
 {"id": "A22", "stage": "SFT", "bench": "OpenVE-Bench", "prompt": "Replace the background with a dynamic urban graffiti wall scene. The wall should have subtle flickering neon light effects reflecting off the paint, occasional passing shadows of pedestrians, and faint distant city sounds to create an alive street atmosphere. The subject should remain perfectly still.", "fps": 25.0, "w": 400, "h": 224},
 {"id": "A23", "stage": "SFT", "bench": "FiVE", "prompt": "Add purple color to the bicycle.", "fps": 16.0, "w": 400, "h": 230},
 {"id": "A24", "stage": "SFT", "bench": "FiVE", "prompt": "Replace the hawk with a hot air balloon.", "fps": 16.0, "w": 400, "h": 230},
 {"id": "A25", "stage": "SFT", "bench": "V2VBench", "prompt": "Change the green and blue aurora to white and pure cloud.", "fps": 16.0, "w": 232, "h": 232},
 {"id": "A26", "stage": "SFT", "bench": "V2VBench", "prompt": "Change the blue sky to pink sky.", "fps": 16.0, "w": 232, "h": 232},
 {"id": "A27", "stage": "SFT", "bench": "Held-out", "prompt": "Change the woman's sweater to a red crewneck sweater.", "fps": 25.0, "w": 400, "h": 230},
 {"id": "A28", "stage": "SFT", "bench": "Held-out", "prompt": "Add the original dress and knitted vest back onto the woman on the right.", "fps": 25.0, "w": 400, "h": 208},
 {"id": "A29", "stage": "SFT", "bench": "Held-out", "prompt": "Rotate the dog's body and head to face directly towards the camera, with its ears slightly perked.", "fps": 25.0, "w": 126, "h": 232},
 {"id": "A30", "stage": "SFT", "bench": "Held-out", "prompt": "Make it sculptured with silver.", "fps": 25.0, "w": 400, "h": 230},
 {"id": "A31", "stage": "SFT", "bench": "Held-out", "prompt": "Make it Pixar style.", "fps": 25.0, "w": 400, "h": 230},
 {"id": "A32", "stage": "SFT", "bench": "FiVE", "prompt": "Remove the gray dog from the scene.", "fps": 16.0, "w": 400, "h": 222},
 {"id": "A33", "stage": "SFT", "bench": "FiVE", "prompt": "Change the real monkeys to plush monkeys.", "fps": 16.0, "w": 400, "h": 222},
 {"id": "A34", "stage": "SFT", "bench": "IVE-Bench", "prompt": "Change the blue sky to black", "fps": 29.97002997002997, "w": 400, "h": 224},
 {"id": "A35", "stage": "SFT", "bench": "OpenVE-Bench", "prompt": "Overlay an animated colorful butterfly perched on a purple flower near the center-left of the scene. The butterfly should gently flutter its wings and remain tracked to the flower as it moves slightly with the breeze. The butterfly's shadows and reflections should dynamically adapt to the natural lighting changes. All other parts of the video must remain unchanged.", "fps": 29.97002997002997, "w": 130, "h": 232},
 {"id": "A36", "stage": "SFT", "bench": "FiVE", "prompt": "Change the rhinoceros to an elephant.", "fps": 16.0, "w": 400, "h": 222},
 {"id": "A37", "stage": "SFT", "bench": "FiVE", "prompt": "Remove the backpack from the man.", "fps": 16.0, "w": 400, "h": 222},
 {"id": "A38", "stage": "SFT", "bench": "FiVE", "prompt": "Change the rabbit to a drone.", "fps": 16.0, "w": 400, "h": 230},
 {"id": "A39", "stage": "SFT", "bench": "FiVE", "prompt": "Replace the squirrel with a clay squirrel.", "fps": 16.0, "w": 400, "h": 230},
 {"id": "A40", "stage": "SFT", "bench": "FiVE", "prompt": "Change the deer into a coral deer.", "fps": 16.0, "w": 400, "h": 230},
 {"id": "A41", "stage": "SFT", "bench": "IVE-Bench", "prompt": "Remove the person wearing the red cap and leather jacket", "fps": 25.0, "w": 400, "h": 224},
 {"id": "A42", "stage": "SFT", "bench": "FiVE", "prompt": "Change the breakdancer to metallic.", "fps": 16.0, "w": 400, "h": 222},
 {"id": "A43", "stage": "SFT", "bench": "FiVE", "prompt": "Change the monkeys to be blue.", "fps": 16.0, "w": 400, "h": 222},
 {"id": "A44", "stage": "SFT", "bench": "FiVE", "prompt": "Change the blue helmet to a yellow helmet.", "fps": 16.0, "w": 400, "h": 222},
 {"id": "A45", "stage": "SFT", "bench": "IVE-Bench", "prompt": "Replace the storage boxes with antique trunks", "fps": 23.976023976023978, "w": 400, "h": 224},
 {"id": "B01", "stage": "RFT", "bench": "IVE-Bench", "prompt": "Convert the video to black and white", "fps": 16.0, "w": 400, "h": 218},
 {"id": "B02", "stage": "RFT", "bench": "V2VBench", "prompt": "Render the video in black-white chinese watercolor style.", "fps": 16.0, "w": 232, "h": 232},
 {"id": "B03", "stage": "RFT", "bench": "IVE-Bench", "prompt": "Transform the video into Ghibli style", "fps": 16.0, "w": 400, "h": 218},
 {"id": "B04", "stage": "RFT", "bench": "IVE-Bench", "prompt": "Transform the video into an oil painting style", "fps": 16.0, "w": 400, "h": 218},
 {"id": "B05", "stage": "RFT", "bench": "V2VBench", "prompt": "Render the video in oil painting style.", "fps": 16.0, "w": 232, "h": 232},
 {"id": "B06", "stage": "RFT", "bench": "IVE-Bench", "prompt": "Convert the video style to ukiyo-e", "fps": 16.0, "w": 400, "h": 218},
 {"id": "B07", "stage": "RFT", "bench": "V2VBench", "prompt": "Render the video in sesame street style.", "fps": 16.0, "w": 232, "h": 232},
 {"id": "B08", "stage": "RFT", "bench": "IVE-Bench", "prompt": "Change the weather to a starry night sky.", "fps": 16.0, "w": 400, "h": 218},
 {"id": "B09", "stage": "RFT", "bench": "IVE-Bench", "prompt": "Convert the video to black and white", "fps": 16.0, "w": 400, "h": 218},
 {"id": "B10", "stage": "RFT", "bench": "V2VBench", "prompt": "Render the video in an animated cartoon style.", "fps": 16.0, "w": 232, "h": 232},
 {"id": "B11", "stage": "RFT", "bench": "IVE-Bench", "prompt": "Change the style of the video to Ghibli style", "fps": 16.0, "w": 400, "h": 218},
 {"id": "B12", "stage": "RFT", "bench": "V2VBench", "prompt": "Render the video in pixar animation style.", "fps": 16.0, "w": 232, "h": 232},
 {"id": "B13", "stage": "RFT", "bench": "IVE-Bench", "prompt": "Transform the video into an anime-style video", "fps": 16.0, "w": 400, "h": 218},
 {"id": "B14", "stage": "RFT", "bench": "V2VBench", "prompt": "Render the video in an abstract painting style.", "fps": 16.0, "w": 232, "h": 232},
 {"id": "B15", "stage": "RFT", "bench": "V2VBench", "prompt": "Render the video in van gogh starry night style.", "fps": 16.0, "w": 232, "h": 232},
 {"id": "B16", "stage": "RFT", "bench": "IVE-Bench", "prompt": "Change the style of the video to anime", "fps": 16.0, "w": 400, "h": 218}
];
const names = {
 SFT: ['Source','IDEdit · SFT','Kiwi-Edit','+ Raw Goku','VACE-14B','OmniVideo2','InsViE','Editto','Lucy-Edit'],
 RFT: ['Source','IDEdit · RFT','Kiwi-Edit','Lucy-Edit','JoyEdit','VACE-14B','SANA-Streaming']
};
const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
const featured = ['B11','A04','A31','A08','A15','B03','A06','A17','A01','B04','B13','A11','A23','B06','A24','A30','A20','B09','A19','A43','A42','B16','A18','A10','B08','A26'];
const findClip = id => clips.find(c=>c.id===id);
const priority = [...featured.slice(3,11), ...featured.slice(0,3), ...featured.slice(11)];
const ordered = [...priority.map(findClip), ...clips.filter(c=>!featured.includes(c.id))];
for (const id of featured) {
 const img=new Image();
 img.src='covers/'+id+'.jpg';img.alt='';img.fetchPriority='low';
 el('film').append(img);
}
const player=el('player'), video=el('decoder'), stage=el('compare');
const inSight=new Set();
const reduced=()=>motionQuery.matches || navigator.connection?.saveData;
let auto=!reduced(), playing=false, active, layout=0, base=0, edge=50, loaded=false;
let views=[], animation=0, lastFrame=-1, count=1;
let playlist=[], filtered=ordered;
const canPlay=()=>!document.hidden && player.open;
function runVideo(v,shouldPlay){
 if(!shouldPlay){if(!v.paused)v.pause();return}
 if(!v.paused)return;
 v.muted=true;
 v.play().catch(err=>{
  if(err.name==='NotAllowedError' && v===video){playing=false;playLabel()}
 });
}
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
function playLabel(){
 const text=video.paused?'Play comparison':'Pause comparison';
 el('play').innerHTML=icon(video.paused?'play':'pause');
 el('play').setAttribute('aria-label',text);el('play').title=text;
}
function stamp(n){
 const time=n/active.fps, total=count/active.fps;
 el('stamp').textContent=time.toFixed(2)+' / '+total.toFixed(2)+' s';
 const seek=el('scrub');
 seek.value=n;seek.setAttribute('aria-valuetext','Frame '+(n+1)+' of '+count);
 seek.style.setProperty('--position',(100*n/Math.max(count-1,1))+'%');
}
function paint(t=video.currentTime,force=false){
 if(!loaded||video.readyState<2||video.seeking)return;
 const n=Math.max(0,Math.min(count-1,Math.floor(t*active.fps+.0001)));
 if(!force && n===lastFrame)return;
 const w=active.w,h=active.h;
 for(const view of views){
  const i=view.i;
  view.ctx.drawImage(video,(i%3)*w,Math.floor(i/3)*h,w,h,0,0,w,h);
 }
 stamp(n);lastFrame=n;stage.removeAttribute('aria-busy');
}
const frameCallback=typeof video.requestVideoFrameCallback==='function';
function cancelTick(){
 if(!animation)return;
 if(frameCallback)video.cancelVideoFrameCallback(animation);
 else cancelAnimationFrame(animation);
 animation=0;
}
function tick(){
 cancelTick();
 if(video.paused)return;
 animation=frameCallback?video.requestVideoFrameCallback((_,meta)=>{
  animation=0;paint(meta.mediaTime,true);tick();
 }):requestAnimationFrame(()=>{animation=0;paint();tick()});
}
video.addEventListener('loadedmetadata',()=>{
 count=Math.max(1,Math.round(video.duration*active.fps));
 el('scrub').max=count-1;
 video.playbackRate=Number(el('speed').value);stamp(0);
});
video.addEventListener('play',()=>{playLabel();tick()});
video.addEventListener('playing',tick);
video.addEventListener('pause',()=>{cancelTick();playLabel();paint(video.currentTime,true)});
for(const evt of ['loadeddata','seeked','canplay'])video.addEventListener(evt,()=>paint(video.currentTime,true));
video.addEventListener('error',()=>{
 if(!loaded)return;
 stage.removeAttribute('aria-busy');el('failure').hidden=false;playLabel();
});
function loadClip(){
 loaded=true;el('failure').hidden=true;
 video.src='videos/'+active.id+'.mp4';el('download').href=video.src;
 video.preload='auto';video.load();
}
let copyTimer;
el('permalink').onclick=async e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();
 const a=el('permalink');
 try{
  await navigator.clipboard.writeText(a.href);
  a.innerHTML=icon('check')+'<span>Copied</span>';
  clearTimeout(copyTimer);
  copyTimer=setTimeout(()=>a.innerHTML=icon('copy')+'<span>Copy link</span>',1600);
 }catch{
  window.prompt('Copy the URL for this example',a.href);
 }
};
el('retry').onclick=()=>{loadClip();syncPlayback()};
function togglePlay(){
 playing=video.paused;
 syncPlayback();
}
el('play').onclick=togglePlay;
function seek(n){
 if(!loaded||video.readyState<1)return;
 playing=false;video.pause();
 n=Math.max(0,Math.min(count-1,n));
 video.currentTime=(n+.1)/active.fps;
 stamp(n);
}
el('scrub').oninput=e=>seek(+e.target.value);
el('prev').onclick=()=>seek(+el('scrub').value-1);
el('next').onclick=()=>seek(+el('scrub').value+1);
el('speed').onchange=e=>{video.playbackRate=Number(e.target.value)};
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
el('baseline').onchange=e=>{base=+e.target.value;renderViews()};
function setInstruction(text,full=false){
 const area=el('instruction');
 const long=text.length>180;
 const end=text.lastIndexOf(' ',145);
 area.textContent=full||!long?text:text.slice(0,end)+'…';
 if(long){
  const button=document.createElement('button');
  button.textContent=full?'Show less':'Full instruction';
  button.setAttribute('aria-expanded',full);
  button.onclick=()=>setInstruction(text,!full);
  area.append(button);
 }
}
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
 el('baseline').value=base;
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
