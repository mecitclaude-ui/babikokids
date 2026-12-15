const socialIcons=[
'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.5" cy="6.5" r=".65"/>',
'<path d="M3 21l1.4-4.6A9 9 0 1 1 8 20Z"/><path d="M8 7q1-1 2 2l-1 1.5q1 3 4.5 4L15 13l2.5 1.4q0 3-3.5 2.5Q7 15 7 9Z"/>',
'<path d="M2 11L22 3l-4 18-7-6-3 3v-5zm6 2 9-6-6 8"/>']
const contactText={
tr:['Telefon','E-posta','Bizi arayın.','Sorularınızı e-postayla gönderin.'],
en:['Phone','Email','Give us a call.','Send us your questions by email.'],
ru:['Телефон','Эл. почта','Позвоните нам.','Напишите нам на почту.'],
ar:['الهاتف','البريد الإلكتروني','اتصلوا بنا.','أرسلوا أسئلتكم عبر البريد الإلكتروني.']
}
socialIcons.push('<path d="M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>','<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>')
function channels(data){
 const c=babikoData.contact,x=contactText[document.documentElement.lang]
 return [
 [0,'Instagram',data[3][0],c.instagram&&'https://www.instagram.com/'+c.instagram+'/','@'+c.instagram],
 [1,'WhatsApp',data[3][1],c.whatsapp&&'https://wa.me/'+c.whatsapp,'+'+c.whatsapp.replace(/^(90)(\d{3})(\d{3})(\d{2})(\d{2})$/,'$1 $2 $3 $4 $5')],
 [2,'Telegram',data[3][2],c.telegram&&'https://t.me/'+c.telegram,'@'+c.telegram],
 [3,x[0],x[2],c.phone&&'tel:+'+c.phone.replace(/\D/g,'').replace(/^00/,'').replace(/^0/,'90'),c.phone],
 [4,x[1],x[3],c.email&&'mailto:'+c.email,c.email]
 ].filter(row=>row[3])
}
let ui,feature=0
function band(){
 const paused=$('.ribbon').classList.contains('paused')
 $('#pauseBand').textContent=paused?'▶':'Ⅱ'
 $('#pauseBand').setAttribute('aria-label',ui[paused?10:9])
}
$('#pauseBand').onclick=()=>{$('.ribbon').classList.toggle('paused');band()}
function featureView(n){
 feature=n
 const note=babikoData.showcase.notes[n]
 all('.portrait img').forEach(img=>img.src=note.image)
 $('.portrait>img').alt=localText(note.title,document.documentElement.lang)
 $('.swatch img').style.top=({'media/5.jpg':'-162%','media/4.jpg':'-67%'})[note.image]||'-100%'
 all('#features button').forEach((b,i)=>{
 b.setAttribute('aria-expanded',i===n)
 b.nextElementSibling.hidden=i!==n
 })
 if(!reduced.matches)$('.portrait').animate([{opacity:.5,transform:'translateY(7px)'},{opacity:1,transform:'none'}],360)
}
function translateJournal(){
 const data=journalText[document.documentElement.lang]
 ui=data[0]
 all('[data-info]').forEach(el=>el.textContent=ui[el.dataset.info])
 const line=data[1].map(text=>'<span dir="auto">'+text+'</span>').join('')
 $('.belt').innerHTML='<div class="strip">'+line+'</div><div class="strip" aria-hidden="true">'+line+'</div>'
 band()
 $('#features').innerHTML=[0,1,2].map(i=>`<button aria-controls="note${i}" onclick="toggleNote(${i})">${localText(babikoData.showcase.notes[i].title,document.documentElement.lang)}</button><p id="note${i}">${localText(babikoData.showcase.notes[i].text,document.documentElement.lang)}</p>`).join('')
 featureView(feature)
 $('#answers').innerHTML=[0,2,4,6,8].map(i=>`<details><summary>${data[4][i]}</summary><p>${data[4][i+1]}</p></details>`).join('')
 all('[data-hours]').forEach(el=>{el.textContent=localText(babikoData.contact.hours,document.documentElement.lang);el.hidden=!el.textContent})
 $('#channels').replaceChildren()
 channels(data).forEach(([icon,name,text,url,label])=>{
 const el=document.createElement('a')
 el.className='channel'
 el.href=url
 if(icon<3){el.target='_blank';el.rel='noopener noreferrer'}
 el.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${socialIcons[icon]}</svg><strong>${name}</strong><span>${text}</span><b dir="ltr"></b>`
 el.querySelector('b').textContent=(label+' ↗').trim()
 $('#channels').append(el)
 })
}
$('select').addEventListener('change',translateJournal)
translateJournal()
function toggleNote(n){
 const button=all('#features button')[n]
 if(button.getAttribute('aria-expanded')==='true'){
  button.setAttribute('aria-expanded','false')
  button.nextElementSibling.hidden=true
 }else featureView(n)
}
