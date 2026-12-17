const $=s=>document.querySelector(s),svg=p=>'<svg viewBox="0 0 32 32">'+p+'</svg>',dialog=$('dialog')
const icons=[
['Launcher','Klik ikon ARS di tray untuk membuka pengaturan, tampilan Mac, Dynamic Island, dan ARS Files.','#f597ff','#6343fa','<g fill="white" stroke="none">'+[5,18].flatMap(x=>[5,18].map(y=>'<rect x="'+x+'" y="'+y+'" width="10" height="10" rx="3"/>')).join('')+'</g>'],
['ARS Files','Kelola berkas dalam tab, cari nama file, dan buka folder dari Dock atau pencarian ARS.','#70edff','#0567f4','<path fill="#a7efff" stroke="none" d="M2 25V7Q2 4 5 4H13L16 8H27Q30 8 30 11V25Z"/><rect fill="white" stroke="none" x="2" y="11" width="28" height="16" rx="3"/>'],
['Dynamic Island','Lihat ikon pengirim notifikasi. Lingkaran di sisi kapsul menampilkan musik, timer, atau berkas saat beberapa aktivitas berjalan.','#536081','#111426',''],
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

// Paint two textures once. Only their CSS transforms move.
document.querySelectorAll('canvas').forEach((c,i)=>{
 c.width=1000;c.height=800
 const g=c.getContext('2d'),grad=g.createLinearGradient(0,0,970,0)
 grad.addColorStop(0,i?'#4a29ff':'#1540ff')
 grad.addColorStop(.32,i?'#c689ff':'#3bf5ff')
 grad.addColorStop(.68,i?'#6245ff':'#3072ff')
 grad.addColorStop(1,'transparent')
 g.strokeStyle=grad;g.globalCompositeOperation='lighter'
 for(let j=0;j<=128;j++){
  const u=j/128
  g.beginPath();g.moveTo(-60,215+320*u)
  g.bezierCurveTo(350,25+460*u,250,930-560*u,1020,520+90*u)
  g.globalAlpha=j%16===0?.43:.07+.12*Math.pow(Math.cos(u*8),14)
  g.lineWidth=j%16===0?1.6:1;g.stroke()
  if(j%7===0){g.lineWidth=60;g.globalAlpha=.018;g.stroke()}
 }
})
const motion=$('#motion')
let paused=matchMedia('(prefers-reduced-motion:reduce)').matches
function update(){motion.innerHTML=svg(paused?'<path d="M10 6L25 16 10 26Z" fill="white"/>':'<path stroke-width="4" d="M11 8v16M21 8v16"/>');motion.title=motion.ariaLabel=paused?'Putar animasi':'Jeda animasi';document.documentElement.classList.toggle('paused',paused)}
motion.onclick=()=>{paused=!paused;update()};
update()
new IntersectionObserver(([entry])=>document.body.classList.toggle('still',!entry.isIntersecting)).observe($('main'))
