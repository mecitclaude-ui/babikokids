const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const icons={
menu:'M2 7H22M2 16H22',world:'M2 12H22M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M12 2Q3 12 12 22Q21 12 12 2',pin:'M12 22Q4 14 4 10A8 8 0 1 1 20 10Q20 14 12 22M15 10A3 3 0 1 1 9 10A3 3 0 1 1 15 10',left:'M20 12H4L11 5M4 12L11 19',right:'M4 12H20L13 5M20 12L13 19',check:'M4 12L10 18L20 6',close:'M5 5L19 19M19 5L5 19'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>'
all('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon))
const productName=p=>localText(p.names,document.documentElement.lang)
let t,filter=9
const groups={10:'kiz',11:'erkek',12:'bebek'}, dialog=$('dialog'), reduced=matchMedia('(prefers-reduced-motion: reduce)')
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
function menu(open){
 $('nav').classList.toggle('open',open)
 $('#menu').setAttribute('aria-expanded',open)
 $('#menu').innerHTML=icon(open?'close':'menu')
}
$('#menu').onclick=()=>menu(!$('nav').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.composedPath().includes($('#menu'))&&$('nav').classList.contains('open'))menu(false)})
function language(lang){
 t=languages[lang]
 document.documentElement.lang=lang
 document.documentElement.dir=lang==='ar'?'rtl':'ltr'
 $('#code').textContent=lang.toUpperCase()
 $('select').value=lang
 all('[data-t]').forEach(e=>e.textContent=t[e.dataset.t])

 for(const [id,k] of Object.entries({close:15,menu:16,prev:17,next:18}))$('#'+id).ariaLabel=t[k]
 dialog.ariaLabel=t[1]
 render()
}
$('select').onchange=e=>{language(e.target.value);try{localStorage.setItem('babiko-lang',e.target.value)}catch{}}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('nav').classList.contains('open')){menu(false);$('#menu').focus()}})
function focusFilter(){document.querySelector('#filters [aria-pressed=true]').focus()}
let photos=[],current=0
function render(){
 const options=[9,10,11,12].filter(i=>i===9||babikoData.products.some(p=>p.visible&&p.category===groups[i]))
 if(!options.includes(filter))filter=9
 $('#filters').innerHTML=options.map(i=>`<button aria-pressed="${filter===i}">${t[i]}</button>`).join('')
 all('#filters button').forEach((button,n)=>button.onclick=()=>{
   filter=options[n];render();focusFilter()
 })
 photos=babikoData.products.filter(p=>p.visible&&(filter===9||p.category===groups[filter]))
 $('#grid').innerHTML=photos.map(p=>`<button class="photo"><img loading="lazy" src="${p.image}" alt="${productName(p)}"></button>`).join('')
 all('.photo').forEach((button,n)=>button.onclick=()=>{displayPhoto(n);dialog.showModal()})
}
function displayPhoto(n){
 current=(n+photos.length)%photos.length
 const p=photos[current],img=dialog.querySelector('img')
 img.src=p.image;img.alt=productName(p)
 $('figcaption span').textContent=productName(p)+' · '+(current+1)+' / '+photos.length
 $('#prev').disabled=$('#next').disabled=photos.length===1
}
$('#prev').onclick=()=>displayPhoto(current-1)
$('#next').onclick=()=>displayPhoto(current+1)
dialog.onkeydown=e=>{
 if(['ArrowLeft','ArrowRight'].includes(e.key))displayPhoto(current+((e.key==='ArrowRight')!==(document.documentElement.dir==='rtl')?1:-1))
}
let start
dialog.ontouchstart=e=>start=e.touches[0]
dialog.ontouchend=e=>{
 if(!start)return
 const dx=start.clientX-e.changedTouches[0].clientX
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(start.clientY-e.changedTouches[0].clientY))displayPhoto(current+(dx>0?1:-1))
 start=null
}
let savedLanguage
try{savedLanguage=localStorage.getItem('babiko-lang')}catch{}
language(languages[savedLanguage]?savedLanguage:'tr')
