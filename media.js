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

const video=el('decoder'), stage=el('compare');
const reduced=()=>motionQuery.matches || navigator.connection?.saveData;
let playing=false, active, loaded=false;
let views=[], animation=0, lastFrame=-1, count=1;
function runVideo(v,shouldPlay){
 if(!shouldPlay){if(!v.paused)v.pause();return}
 if(!v.paused)return;
 v.muted=true;
 v.play().catch(err=>{
  if(err.name==='NotAllowedError' && v===video){playing=false;playLabel()}
 });
}
function playLabel(){
 const text=video.paused?'Play comparison':'Pause comparison';
 el('play').innerHTML=icon(video.paused?'play':'pause');
 el('play').setAttribute('aria-label',text);el('play').title=text;
}
function stamp(n){
 const time=n/active.fps, total=count/active.fps;
 el('stamp').textContent=count<2?'– / –':time.toFixed(2)+' / '+total.toFixed(2)+' s';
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
