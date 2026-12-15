(() => {
 const select = document.querySelector('header select')
 for(const option of select.options){
   const button = document.createElement('button')
   button.textContent = option.value.toUpperCase()
   button.title = option.text
   button.lang = option.value
   button.onclick = () => {
     select.value = option.value
     select.dispatchEvent(new Event('change',{bubbles:true}))
   }
   const update = () => button.hidden = option.selected
   select.addEventListener('change',update)
   update()
   document.querySelector('.tools').append(button)
 }
})()

;(() => {
 const motion = matchMedia('(prefers-reduced-motion: reduce)')
 const entrances = new IntersectionObserver(entries => {
   for (const {target, isIntersecting} of entries) {
     if(!isIntersecting) continue
     entrances.unobserve(target)
     if(motion.matches) continue
     const frame = target.matches('.facade')
     const cards = target.matches('#grid,#steps,#channels')
     const items = cards ? [...target.children] : [target]
     items.forEach((item,i) => {
       const start = frame ? {clipPath:'inset(-10% 100% -15% -10%)'} :
         {opacity:0,transform:'translateY(26px) scale(.975)'}
       item.animate([start,frame ? {clipPath:'inset(-10% -10% -15% -10%)'} : {opacity:1,transform:'none'}],
         {duration:frame?950:680,delay:i*85,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'})
     })
   }
 },{threshold:.06})
 document.querySelectorAll('#grid,#steps,.facade,#store>div,.globe,#channels').forEach(item=>entrances.observe(item))
})()

;(() => {
 const hoop = document.querySelector('.hoop')
 const motion = matchMedia('(prefers-reduced-motion: reduce)')
 let visible = false
 function stitch(){
   if(!visible || motion.matches) return
   hoop.getAnimations({subtree:true}).forEach(a=>a.cancel())
   const timing = {duration:2450,easing:'cubic-bezier(.3,.1,.3,1)'}
   hoop.querySelector('.thread').animate([{strokeDashoffset:'100'},{strokeDashoffset:'0'}],timing)
   hoop.querySelector('.needle').animate([{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}],timing)
   hoop.querySelector('img').animate([{scale:1.28},{scale:1}],timing)
   hoop.animate([{opacity:0,transform:'translate(-24%,12%) scale(.75)'},{opacity:1,transform:'none'}],{duration:650,easing:'ease-out'})
 }
 new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting
   if(visible)stitch()
 },{threshold:.3}).observe(hoop)
 new MutationObserver(stitch).observe(hoop.querySelector('img'),{attributes:true,attributeFilter:['src']})
 if(motion.matches)return
 const toyImg=document.querySelector('#toy .machine')
 toyImg.animate([{opacity:0,transform:'translateY(8%) scale(.91)'},{opacity:1,transform:'none'}],{duration:1100,easing:'cubic-bezier(.2,.8,.24,1)'})
 const stage=document.querySelector('.stage')
 const ornament=stage.querySelector('.art')
 if(matchMedia('(pointer:fine)').matches){
   stage.addEventListener('pointermove',event=>{
     ornament.style.translate=((event.clientX/innerWidth-.5)*18)+'px '+((event.clientY/innerHeight-.5)*12)+'px'
   })
   stage.addEventListener('pointerleave',()=>ornament.style.translate='0px 0px')
   ornament.style.transition='translate .65s ease-out'
 }
})()
