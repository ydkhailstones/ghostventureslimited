/* Contact form: file attachments + in-browser voice notes */
(()=>{
const fm=document.getElementById("form");if(!fm)return;
const MAX_ITEMS=8,MAX_BYTES=10*1024*1024,MAX_REC=180;
const $=s=>document.querySelector(s),list=$("#attl"),inp=$("#files"),addf=$("#addf"),recb=$("#rec"),rect=$("#rect");
const WA_NUM="2349040162256",X_URL="https://x.com/ydkhailstones";
let items=[],rec=null,timer=null,note=null;
const fmt=n=>n<1024?n+" B":n<1048576?(n/1024).toFixed(0)+" KB":(n/1048576).toFixed(1)+" MB";
const total=()=>items.reduce((a,i)=>a+i.file.size,0);
const say=(msg,bad)=>{if(note)note.remove();note=document.createElement("p");note.className="nt"+(bad?" bad":"");note.setAttribute("role",bad?"alert":"status");note.textContent=msg;list.after(note);return note};
function draw(){
 list.innerHTML="";
 items.forEach((it,i)=>{
  const li=document.createElement("li"),b=document.createElement("b"),sm=document.createElement("small"),x=document.createElement("button");
  b.textContent=(it.voice?"Voice note":it.file.name);sm.textContent=fmt(it.file.size);
  x.type="button";x.textContent="Remove";x.setAttribute("aria-label","Remove "+b.textContent);
  x.onclick=()=>{URL.revokeObjectURL(it.url);items.splice(i,1);draw()};
  li.append(b,sm,x);
  if(it.voice||it.file.type.startsWith("audio/")){const a=document.createElement("audio");a.controls=true;a.src=it.url;li.append(a)}
  list.append(li);
 });
}
function add(files,voice){
 for(const f of files){
  if(items.length>=MAX_ITEMS){say("You can attach up to "+MAX_ITEMS+" items.",true);break}
  if(total()+f.size>MAX_BYTES){say("That would pass the 10 MB limit. Remove something or send a smaller file.",true);break}
  items.push({file:f,voice:!!voice,url:URL.createObjectURL(f)});
 }
 draw();
}
addf.onclick=()=>inp.click();
inp.onchange=()=>{add([...inp.files]);inp.value=""};

/* voice notes */
const pickType=()=>{if(!window.MediaRecorder)return"";return["audio/webm;codecs=opus","audio/webm","audio/mp4","audio/ogg"].find(t=>MediaRecorder.isTypeSupported(t))||""};
const stopRec=()=>{if(rec&&rec.state!=="inactive")rec.stop()};
recb.onclick=async()=>{
 if(rec&&rec.state==="recording"){stopRec();return}
 if(!navigator.mediaDevices||!window.MediaRecorder){say("Voice recording is not supported in this browser. Try attaching an audio file instead.",true);return}
 try{
  const stream=await navigator.mediaDevices.getUserMedia({audio:true}),mt=pickType(),chunks=[];
  rec=new MediaRecorder(stream,mt?{mimeType:mt}:undefined);
  rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
  rec.onstop=()=>{
   clearInterval(timer);stream.getTracks().forEach(t=>t.stop());
   recb.classList.remove("live");recb.setAttribute("aria-pressed","false");rect.textContent="Record voice note";
   const type=rec.mimeType||mt||"audio/webm",ext=type.includes("mp4")?"m4a":type.includes("ogg")?"ogg":"webm";
   const blob=new Blob(chunks,{type});rec=null;
   if(blob.size)add([new File([blob],"voice-note-"+new Date().toISOString().slice(0,16).replace(/[:T]/g,"-")+"."+ext,{type})],true);
  };
  rec.start();let sec=0;
  recb.classList.add("live");recb.setAttribute("aria-pressed","true");rect.textContent="Stop · 0:00";
  timer=setInterval(()=>{sec++;rect.textContent="Stop · "+Math.floor(sec/60)+":"+String(sec%60).padStart(2,"0");if(sec>=MAX_REC)stopRec()},1000);
 }catch(err){say("Microphone access was blocked. Allow the microphone in your browser and try again.",true)}
};

/* sending */
const bodyText=()=>{const f=new FormData(fm);return`Hello Hailstones, I'm ${f.get("n")}.\nReason: ${f.get("r")}\n\n${f.get("m")}`};
function downloads(msg){
 const n=say(msg);
 items.forEach(it=>{const a=document.createElement("a");a.href=it.url;a.download=it.file.name;a.textContent="Save "+(it.voice?"voice note":it.file.name);n.append(document.createElement("br"),a)});
}
async function share(){
 const files=items.map(i=>i.file);
 if(navigator.canShare&&navigator.canShare({files})){try{await navigator.share({files,text:bodyText(),title:"Message for Hailstones"});return true}catch(e){if(e&&e.name==="AbortError")return true}}
 return false;
}
fm.addEventListener("submit",async e=>{
 if(!items.length||e.defaultPrevented)return;          /* validation failed in main.js, or nothing attached */
 e.preventDefault();e.stopImmediatePropagation();
 const via=(e.submitter&&e.submitter.dataset.v)||"em",ok=fm.querySelector(".ok");if(ok)ok.remove();
 const btn=e.submitter;if(btn)btn.disabled=true;
 try{
  if(via==="em"){
   const d=new FormData(fm);d.delete("files");items.forEach(i=>d.append("files",i.file,i.file.name));
   let sent=false;
   try{const r=await fetch("/api/contact",{method:"POST",body:d});sent=r.ok}catch(_){}
   if(sent){say("Sent. Hailstones received your message and your attachments.");items.forEach(i=>URL.revokeObjectURL(i.url));items=[];draw();fm.reset();return}
   if(await share())return;
   const f=new FormData(fm);
   location.href=`mailto:ydkhailstones@gmail.com?subject=${encodeURIComponent(f.get("r")+" | Enquiry for Hailstones")}&body=${encodeURIComponent(bodyText())}`;
   downloads("Your email app opened with the text. Email links cannot carry attachments, so save the items below and attach them there.");
  }else if(via==="wa"){
   if(await share())return;
   window.open(`https://wa.me/${WA_NUM}?text=${encodeURIComponent(bodyText())}`,"_blank","noopener");
   downloads("WhatsApp opened with your text. Save the items below, then attach them in the chat.");
  }else{
   try{await navigator.clipboard.writeText(bodyText())}catch(_){}
   window.open(X_URL,"_blank","noopener");
   downloads("Message copied. Paste it into the X DM and attach the items below.");
  }
 }finally{if(btn)btn.disabled=false}
});
})();
