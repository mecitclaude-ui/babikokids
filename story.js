let lang,copy,part=-1,pct=0,distance=0,playing=false,animation,tick
const toy=$('#toy'),book=$('#book'),post=$('#post'),play=$('#play'),dots=all('#dots button')
const stops=[0,.46,1]
const clamp=n=>Math.max(0,Math.min(1,n))
function ease(x){x=clamp(x);return x*x*(3-2*x)}
function setWords(){
 lang=document.documentElement.lang;copy=words[lang]
 all('[data-l]').forEach(el=>el.textContent=copy[el.dataset.l])
 $('#steps').innerHTML=copy.slice(17).map((row,i)=>`<div><b>0${i+1}</b><h3>${copy[14+i]}</h3><p>${row}</p></div>`).join('')
 dots.forEach((b,i)=>b.ariaLabel=copy[[7,9,12][i]].replace('|',' '))
 part=-1;measure()
}
function updatePlay(){
 $('#play i').textContent=playing?'Ⅱ':pct>.997?'↻':'▶'
 $('#play span').textContent=copy[playing?5:pct>.997?6:4]
}
function draw(p){
 const previous=pct;pct=p
 const index=p<.275?0:p<.795?1:2
 if(index!==part){
 part=index
 const k=[7,9,12][index]
 const [first,second]=copy[k].split('|')
 $('h1').innerHTML=first+'<em>'+second+'</em>'
 $('#description').textContent=copy[k+1]
 $('.actions a').href=part===2?'#store':'#catalog'
 $('.actions a span').textContent=part===2?copy[11]:t[8]
 dots.forEach((d,i)=>d.setAttribute('aria-current',i===part))
 if(!reduced.matches)for(const e of [$('h1'),$('#description')])e.animate([{opacity:.55,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:420,easing:'cubic-bezier(.2,.8,.24,1)'})
 updatePlay()
 }
 if((previous>.997)!==(p>.997))updatePlay()
 dots[part].style.setProperty('--fill',clamp((p-[0,.275,.795][part])/[.275,.52,.205][part])*100+'%')
 const out=ease((p-.06)/.21),appear=ease((p-.16)/.115),opening=ease((p-.27)/.17),turn=ease((p-.49)/.19),closing=ease((p-.754)/.13),arrival=ease((p-.71)/.165)
 toy.style.opacity=1-out
 toy.style.transform='translateY('+out*19+'%) scale('+(1-.35*out)+')'
 $('.trail').style.strokeDashoffset=-p*360
 $('.stars').style.transform='rotate('+p*78+'deg) scale('+(1-.12*Math.sin(Math.PI*p))+')'
 book.style.opacity=appear*(1-ease((p-.8)/.065))
 book.style.transform='translateX('+(-25*(1-opening))+'%) translateY('+((1-appear)*28-closing*18)+'%) rotateX('+(18*(1-appear)+26*closing)+'deg) rotateZ('+(-8+opening*6+closing*12)+'deg) scale('+(.8+.2*appear-.36*closing)+')'
 $('.cover').style.transform='translateZ(3px) rotateY('+(-179.8*opening)+'deg)'
 $('.turn').style.transform='translateZ(2px) rotateY('+(-179.8*turn)+'deg)'
 $('.turn').style.zIndex=turn>.5?4:1
 $('.cover').style.visibility=turn>.48?'hidden':'visible'
 $('.cover').style.zIndex=turn>.5?1:4
 $('#flip').hidden=p<.39||p>.74
 $('#flip').textContent=turn>.5?'←':'→'
 $('#flip').ariaLabel=t[turn>.5?17:18]
 book.style.pointerEvents=part===1?'auto':'none'
 post.style.pointerEvents='none'
 $('.fixed.left').style.opacity=opening*opening
 post.style.opacity=ease((p-.71)/.07)
 post.style.transform='translateY('+(1-arrival)*125+'%) rotateZ('+(16-20*arrival)+'deg) rotateY('+(1-arrival)*55+'deg)'
 $('.stamp').style.transform='scale('+ease((p-.895)/.06)+')'
}
function measure(){
 distance=Math.max(0,$('#tale').offsetHeight-$('.stage').offsetHeight)
 draw(distance?clamp(scrollY/distance):pct)
}
function stop(){
 if(!playing)return
 playing=false;cancelAnimationFrame(animation);updatePlay()
}
function flip(){
 if(part!==1)return
 stop()
 const dest=pct<.58?.69:.46
 if(distance)scrollTo({top:distance*dest})
 else draw(dest)
}
book.onclick=flip
$('#flip').onclick=flip
function jump(i){
 stop()
 if(distance)scrollTo({top:distance*stops[i]})
 else draw(stops[i])
}
dots.forEach((d,i)=>d.onclick=()=>jump(i))
$('#scroll').onclick=()=>part===2?$('#catalog').scrollIntoView():jump(part+1)
play.onclick=()=>{
 if(playing)return stop()
 const from=pct>.997?0:pct,start=performance.now()
 playing=true;updatePlay()
 function run(now){
 const p=Math.min(1,from+(now-start)/12000)
 scrollTo({top:p*distance,behavior:'instant'})
 if(p>=1)stop();else animation=requestAnimationFrame(run)
 }
 run(start)
}
for(const e of ['wheel','touchstart','keydown','pointerdown'])addEventListener(e,event=>{if(e==='wheel'||!play.contains(event.target))stop()},{passive:true})
document.addEventListener('visibilitychange',stop)
function scrollUpdate(){
 tick=0
 const p=distance?clamp(scrollY/distance):pct
 if(p!==pct)draw(p)
 let current=all('nav a').filter(a=>$(a.hash).getBoundingClientRect().top<innerHeight*.36).pop()
 if(scrollY+innerHeight>=document.body.scrollHeight-2)current=$('nav a:last-child')
 all('nav a').forEach(a=>a.classList.toggle('active',a===current))
}
addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(scrollUpdate)},{passive:true})
addEventListener('resize',measure)
reduced.addEventListener('change',()=>{stop();measure()})
$('select').addEventListener('change',setWords)
setWords();scrollUpdate()
if(!reduced.matches){
 const io=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(!isIntersecting)return
 target.animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:550,easing:'ease-out'})
 io.unobserve(target)
 }))
 all('.section:not(#store) h2').forEach(el=>io.observe(el))
}
