;(()=>{
 const screen=document.querySelector('#runway')
 const skip=screen.querySelector('button')
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 if(motion.matches||location.hash||scrollY||!screen.animate)return
 const base=document.querySelector('main')
 const header=document.querySelector('header')
 const footer=document.querySelector('footer')

 let timer
 function finish(){
   if(screen.hidden)return
   screen.hidden=true
   clearTimeout(timer)

   for(const node of [header,base,footer])node.inert=false
   window.removeEventListener('keydown',escape)
   window.removeEventListener('wheel',finish)
   window.removeEventListener('touchmove',finish)
   if(!motion.matches)document.querySelector('.stage').animate([{opacity:.25,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:500,easing:'ease-out'})
 }
 function escape(e){if(e.key==='Escape')finish()}
 skip.textContent=({tr:'Açılışı geç',en:'Skip intro',ru:'Пропустить',ar:'تخطي المقدمة'})[document.documentElement.lang]+' ↗'
 skip.onclick=finish
 window.addEventListener('keydown',escape)
 window.addEventListener('wheel',finish,{passive:true})
 window.addEventListener('touchmove',finish,{passive:true})
 motion.addEventListener('change',finish,{once:true})
 screen.hidden=false
 timer=setTimeout(finish,10200)
 for(const node of [header,base,footer])node.inert=true
 const nodes=Object.fromEntries([...screen.querySelectorAll('[id]')].map(e=>[e.id,e]))
 function place(name,x,y,k=1,angle=0,ox=0,oy=0){
   nodes[name].setAttribute('transform',`translate(${x} ${y}) rotate(${angle}) scale(${k}) translate(${-ox} ${-oy})`)
 }
 function frame(now){
   if(screen.hidden)return
   const t=(now-start)/1000
   function step(a,b){
     const x=Math.min(1,Math.max(0,(t-a)/(b-a)))
     return x*x*(3-2*x)
   }
   const feed=step(.15,2.15), exit=step(2.12,2.94), lift=step(2.28,3.12)
   const fold=step(3.18,3.86),drop=step(3.9,4.64)
   const arrive=step(3.18,3.95),close=step(4.6,5.03)
   const taxi=step(5.1,6.16),load=step(6.22,7.22),inside=step(7.15,7.49)
   const door=step(7.45,7.85),takeoff=step(7.96,9.55)
   const dx=innerWidth/screen.querySelector('.film').clientWidth*600
   const machineX=-128+exit*(dx+500)
   place('machineBody',machineX,0)
   place('stitchBar',machineX,Math.sin(t*43)*6)
   nodes.clothFeed.setAttribute('clip-path',t<2.27?'url(#feedWindow)':'none')
   place('garment',172+128*lift,158+191*feed-144*lift+175*drop,.68+.16*lift-.5*drop,0,300,250)
   nodes.leftArm.setAttribute('transform',`translate(205 0) scale(${1-1.78*fold} 1) translate(-205 0)`)
   nodes.rightArm.setAttribute('transform',`translate(395 0) scale(${-1+1.78*fold} 1) translate(-205 0)`)
   nodes.hem.style.opacity=1-lift
   nodes.garment.style.visibility=drop===1?'hidden':'visible'
   const boxY=(innerHeight/screen.querySelector('.film').clientWidth*300+50)*(1-arrive)
   place('boxRear',0,boxY)
   nodes.boxRear.style.visibility=close===1?'hidden':'visible'
   place('parcel',300-112*load,375+boxY-116*load,1-.59*taxi-.17*load-.1*inside,0,300,375)
   nodes.parcel.style.opacity=1-inside
   place('lid',0,-195*(1-close))
   nodes.lid.style.opacity=step(4.56,4.74)
   place('seal',300,386,step(4.91,5.26),0,300,386)
   place('planeBody',300-(1-taxi)*(dx/2+320)+takeoff*dx*.98,250-takeoff*580,.98-.28*takeoff,-42*step(7.86,8.97),300,250)
   nodes.hatch.setAttribute('transform',`translate(0 229) scale(1 ${.04+.96*door}) translate(0 -229)`)
   if(t>=9.48)finish()
   else requestAnimationFrame(frame)
 }
 const start=performance.now()
 frame(start)
})()

;(()=>{
 const icon=document.querySelector('.mapIcon')
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 new IntersectionObserver(([entry])=>{
   if(!entry.isIntersecting||motion.matches)return
   icon.animate([{transform:'perspective(220px) rotateY(-70deg) scale(.7)'},{transform:'none'}],{duration:750,easing:'ease-out'})
   icon.querySelector('.pin').animate([{opacity:0,translate:'0 -24px'},{opacity:1,translate:'0 3px',offset:.72},{opacity:1,translate:'0 0'}],{duration:600,delay:480,fill:'backwards'})
 },{threshold:.5}).observe(icon)
})()

;(()=>{
 const button=document.querySelector('.actions .dark')
 const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)')
 button.addEventListener('click',()=>{
   if(reducedMotion.matches||button.hash!=='#catalog')return
   const grid=document.querySelector('#grid')
   const reveal=new IntersectionObserver(([entry])=>{
     if(!entry.isIntersecting)return
     reveal.disconnect()
     Array.from(grid.children).forEach((item,i)=>{
       item.animate([{clipPath:'inset(0 50% 0 50% round 16px)'},{clipPath:'inset(0 0% 0 0% round 14px)'}],
         {duration:760,delay:80*i,fill:'backwards',easing:'cubic-bezier(.15,.78,.2,1)'})
     })
   })
   reveal.observe(grid)
   setTimeout(()=>reveal.disconnect(),4000)
 })
})()
