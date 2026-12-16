const $=s=>document.querySelector(s),svg=p=>'<svg viewBox="0 0 32 32">'+p+'</svg>',dialog=$('dialog')
const icons=[
['Launcher','Temukan dan buka aplikasi dari satu tempat.','#f597ff','#6343fa','<g fill="white" stroke="none">'+[5,18].flatMap(x=>[5,18].map(y=>'<rect x="'+x+'" y="'+y+'" width="10" height="10" rx="3"/>')).join('')+'</g>'],
['ARS Files','Kelola berkas dalam tab, cari nama file, dan buka folder dari Dock atau pencarian ARS.','#70edff','#0567f4','<path fill="#a7efff" stroke="none" d="M2 25V7Q2 4 5 4H13L16 8H27Q30 8 30 11V25Z"/><rect fill="white" stroke="none" x="2" y="11" width="28" height="16" rx="3"/>'],
['Dynamic Island','Pantau lagu yang diputar dan kendalikan musik dari kapsul di bagian atas layar.','#536081','#111426',''],
['Pemutar musik','Jeda, lanjutkan, atau ganti lagu pada pemutar yang mendukung Windows Media Session.','#ff92ab','#f91952','<path fill="white" stroke="none" d="M10 21V7L26 4V23a4.6 4 0 1 1-2-3V11l-12 2v12a4.6 4 0 1 1-2-4"/>'],
['Quick Search','Cari aplikasi dan berkas, lalu buka hasilnya langsung dari kolom pencarian ARS.','#68ffcf','#009c98','<circle cx="14" cy="14" r="9"/><path d="m21 21 7 7" stroke-width="4"/>'],
['Control Center','Akses pengaturan cepat dari Menu Bar untuk menyesuaikan volume dan kecerahan layar.','#cedaff','#546483','<path d="M5 10h22M5 22h22"/><g fill="white"><circle cx="12" cy="10" r="4"/><circle cx="21" cy="22" r="4"/></g>']]
for(const [name,desc,a,b,path] of icons){
 const el=document.createElement('button');el.style.cssText='--a:'+a+';--b:'+b;el.ariaLabel=name;el.innerHTML=path?svg(path):'<span class="eyes"><i></i><i></i></span>'
 el.onmouseenter=el.onfocus=()=>$('#label').textContent=name
 el.onmouseleave=el.onblur=()=>$('#label').textContent='Pilih ikon untuk menjelajahi fitur'
 el.onclick=()=>{ $('dialog h2').textContent=name;$('dialog p').textContent=desc;dialog.showModal() }
 $('#dock').append(el)
}
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
$('#features').onclick=()=>$('#dock button').focus({preventScroll:true})
const c=$('canvas'),ctx=c.getContext('2d'),motion=$('#motion')
let paused=matchMedia('(prefers-reduced-motion:reduce)').matches,w,h,t=0,last=0,dx=0,dy=0,x=0,y=0
const stars=Array.from({length:250},()=>[Math.random(),Math.random(),Math.random(),Math.random()*6])
function size(){w=c.clientWidth;h=c.clientHeight;let d=Math.min(devicePixelRatio,1.5);c.width=w*d;c.height=h*d;ctx.scale(d,d);draw()}
function draw(){
ctx.clearRect(0,0,w,h);ctx.globalCompositeOperation='lighter'
for(const [a,b,r,k] of stars){
ctx.fillStyle='rgba(180,215,255,'+(.42+.32*Math.sin(t*1.5+k))+')'
ctx.beginPath();ctx.arc(a*w+14*x*r+8*Math.sin(t*.4+k),b*h+14*y*r+10*Math.sin(t*.6+k),r*1.28,0,7);ctx.fill()
}
for(let side=0;side<2;side++){
ctx.save();if(side){ctx.translate(w,h*.015);ctx.scale(-1,1)}
let g=ctx.createLinearGradient(0,0,w*.78,0)
g.addColorStop(0,side?'#8344ff':'#007dff');g.addColorStop(.19,side?'#bc69ff':'#19c4ff');g.addColorStop(.48,side?'#5836ff':'#195cff');g.addColorStop(1,'transparent')
ctx.strokeStyle=g
for(let i=0;i<154;i++){
let f=i/154,q=t*.53+side*2+f*2.1,z=Math.sin(q),v=h*(.27+.41*f+.078*z+y*.03),m=w*(.13+.047*Math.sin(q*.77)+.03*x)
ctx.beginPath();ctx.moveTo(-w*.1,v);ctx.bezierCurveTo(m,v-h*(.44*f+.1*z),m*.79,h*(.96-.26*f+.08*z),w*.82,h*(.75-.15*f+.13*Math.cos(q)))
ctx.globalAlpha=i%13===0?.32:.055+.13*Math.pow(Math.cos(f*9+t*.6),12);ctx.lineWidth=i%13===0?.85:1.6;ctx.stroke()
if(i%9===0){ctx.globalAlpha=.026;ctx.lineWidth=42;ctx.stroke()}
}ctx.restore()}
}
function frame(now){if(paused)return;if(now-last>30){t+=Math.min(60,now-last)/1000;last=now;x+=(dx-x)*.09;y+=(dy-y)*.09;draw()}requestAnimationFrame(frame)}
function update(){motion.innerHTML=svg(paused?'<path d="M10 6L25 16 10 26Z" fill="white"/>':'<path stroke-width="4" d="M11 8v16M21 8v16"/>');motion.title=motion.ariaLabel=paused?'Putar animasi':'Jeda animasi';document.documentElement.classList.toggle('paused',paused);if(!paused)requestAnimationFrame(frame)}
motion.onclick=()=>{paused=!paused;update()};onpointermove=e=>{dx=e.clientX/w-.5;dy=e.clientY/h-.5};onresize=size;size();update()
