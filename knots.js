(()=>{
const rope=(d,blue=false)=>[
  ['#e2f1ef',29],[blue?'#103c55':'#993717',23],[blue?'#24759a':'#f5763d',18],['#fff9e9',3]
].map(([color,width])=>`<path d="${d}" stroke="${color}" stroke-width="${width}" fill="none" stroke-linecap="round" ${width===3?'stroke-dasharray="3 12" opacity=".7"':''}/>`).join('')
const pole='<rect x="220" y="-10" width="160" height="360" fill="#dba672" stroke="#996336" stroke-width="3"/><path d="M248 0V320M264 0V320M350 0V320" stroke="#edc598" stroke-width="5"/>'
function hitch(n){
  const first='M44 97H382Q416 97 416 77Q416 57 379 57H222Q181 57 205 80'

  const back='M394 252Q431 284 378 284H222Q175 284 198 249'
  return rope(first+(n>=2?'L394 252':'')+(n>=2?back:''))+pole+
    rope('M44 97H382Q416 97 416 77Q416 57 389 57')+
    (n>=2?rope('M210 284Q175 284 198 249'+(n===3?'L555 158':'')):'')+
    rope('M211 57Q181 57 205 80'+(n>=1?'L289 156':'')+(n>=2?'L394 252':'')+(n>=2?'Q431 284 389 284':''))
}
function bend(n,sheet){
  const blue=rope('M52 93H390C480 93 480 233 390 233H52',true)
  const entry=rope('M554 143H365')
  const over=rope('M365 143C305 143 317 43 245 43')
  const around=rope('M245 43C131 43 131 282 245 282')
  if(!n)return blue
  if(n===1)return entry+blue+over
  if(n===2)return entry+around+blue+over
  return sheet?entry+around+blue+rope('M245 282Q365 280 365 44')+over+rope('M405 143H365Q345 143 334 120'):
    entry+around+rope('M365 186H554')+blue+over+rope('M245 282C313 282 301 186 365 186')
}
function eight(n){
  const stem=rope('M42 145H278')
  const loop=rope('M278 145C493 -90 578 330 330 210L184 64')
  const turn=rope('M184 64C87 -34 51 272 186 272')
  const end=rope('M186 272Q434 272 434 30')
  return (n>=1?turn:'')+stem+loop+(n>=2?end:'')+
        (n>=2?'<clipPath id="upperLoop"><rect x="368" y="0" width="130" height="135"/></clipPath><g clip-path="url(#upperLoop)">'+loop+'</g>':'')
}
function bowline(n){
  // The collar passes behind the standing part. Both legs pass below the lower edge of the small loop.
  const loop='M236 14V138C236 208 397 208 397 137Q397 96 328 96H213'
  const eye='C41 96 62 304 280 304C526 304 538 151 362 151'
  const up='Q340 151 340 117V92'
  const collar='C340 32 283 44 214 44Q158 44 174 70'
  const tail='C184 86 290 49 290 119Q290 196 365 245'
  const d=loop+eye+(n>=1?up:'')+(n>=2?collar:'')+(n===3?tail:'')
  const over=(id,box,part)=>`<clipPath id="${id}"><rect ${box}/></clipPath><g clip-path="url(#${id})">${rope(part)}</g>`
  return rope(d)+over('loopTop','x="200" y="75" width="70" height="43"','M328 96H183')+
    over('loopBase','x="250" y="125" width="180" height="93"',loop)+
    (n>=1?over('upTop','x="316" y="70" width="46" height="52"','M362 151'+up+(n>=2?collar:'')):'')+
    (n>=2?over('standing','x="213" y="20" width="46" height="43"','M236 14V138'):'')+
    (n===3?over('tailTop','x="192" y="59" width="115" height="65"','M174 70'+tail):'')
}
const knots=[
 ['Dubbelt halvslag','Hänga upp en fender','clove-hitch-knot-rope-end',hitch,[
 'För tampen åt höger framför skaftet. Ta den runt baksidan så att den kommer fram på vänster sida.',
 'Korsa den första parten på framsidan. För tampen snett nedåt åt höger.',
 'Fortsätt runt skaftet en andra gång i samma riktning. För tampen bakom skaftet mot vänster.',
 'Stick tampen under den sneda linan på framsidan. Dra i båda ändarna och ordna varven.'],
 'Två varv går runt skaftet. Den sneda parten ligger över de båda utgående ändarna. Knopen kan glida eller lossna vid växlande belastning. Här övar du runt ett föremål. Undvik att lita på den ensam vid förtöjning. Vid dubbelt halvslag om egen part läggs slagen runt linans egen långa del.'],
 ['Råbandsknop','Binda om ett paket','square-knot',n=>bend(n,false),[
 'Öva först med två färger. Vik den blå linan till en öppen bukt med böjen åt höger.',
 'För orange tamp under den blå böjen och upp genom bukten. Lägg den över den övre blå parten.',
 'För tampen bakom båda blå parterna tills den kommer fram nedanför bukten.',
 'Lägg tampen över den nedre blå parten, ner genom bukten och ut under böjen åt höger. Dra varsamt ihop.'],
 'De två bukterna griper i varandra och ändarna ligger parvis parallellt. När du knyter om ett paket kan du också göra höger över vänster, sedan vänster över höger. Använd inte råbandsknopen för att skarva belastade linor.'],
 ['Åtta','Stoppa en lina från att löpa ur','figure-8-knot',eight,[
 'Lägg tampen över linans långa del så att det bildas en ögla till höger.',
 'För tampen runt och under den långa delen. Vänd tillbaka mot öglan.',
 'För tampen över öglans nedre kant och ner genom öppningen. Dra åt och lämna en tydlig fri ände.'],
 'Följ linan längs de två böjarna. Formen liknar en åtta. Kontrollera att stoppknopen är för stor för att passera genom öppningen där den ska stoppa.'],
 ['Skotstek','Skarva två linor','sheet-bend-knot',n=>bend(n,true),[
 'Vik den grövre linan till en bukt. Här är den blå och dess korta ände ligger överst till vänster.',
 'För den orange tampen upp genom bukten underifrån. Lägg den över den övre blå parten.',
 'Gå runt bakom båda blå parterna. För tampen fram nedanför bukten.',
 'För tampen upp över den nedre blå parten och under sin egen orange part. Fortsätt ovanpå den övre blå parten och dra åt.'],
 'Båda kortändarna ska ligga på samma sida, här uppåt. Den orange tampen är instucken under sin egen part. Jämför med råbandsknopen där den går tillbaka genom den blå bukten.'],
 ['Pålstek','Göra en fast ögla','bowline-knot',bowline,[
 'Den långa parten går uppåt i bilden. Gör en liten ögla så att den del som fortsätter till den stora öglan ligger över den långa parten. Lämna gott om lina.',
 'Bestäm hur stor den fasta öglan ska bli. För tampen underifrån upp genom den lilla öglan.',
 'För tampen bakom den långa parten och runt den.',
 'Stick ner tampen genom den lilla öglan igen, bredvid den uppgående delen. Håll tampen ihop med öglans sida och dra åt med den långa parten.'],
 'Tampen ska ligga inne i den stora öglan med god marginal. Den lilla öglan griper om två parter. Kontrollera knopen före belastning. Den kan lossna vid växlande belastning. Använd inte övningsknopen för personsäkring.']
]
let selected=0,step=0
function show(k,s){
  selected=k
  step=s
  const [name,,slug,art,steps,check]=knots[k]
  Array.from($('knotList').children).forEach((el,i)=>el.setAttribute('aria-pressed',i===k))
  $('knotArt').innerHTML=`<svg role="img" aria-label="${name}, steg ${s+1}" viewBox="0 0 600 330">${art(s)}</svg>`
  $('kText').innerHTML=`<small>${name} · Steg ${s+1} av ${steps.length}</small><p>${steps[s]}</p>`
  $('kCheck').textContent=check
  $('kLink').href='https://www.animatedknots.com/'+slug
  $('kCheck').parentElement.open=s===steps.length-1
  $('kBack').disabled=!s
  $('kNext').textContent=s===steps.length-1?'Nästa knop →':'Nästa →'
}
knots.forEach(([name,purpose],i)=>{
  const button=document.createElement('button')
  button.innerHTML='<b>'+name+'</b><span>'+purpose+'</span>'
  button.onclick=()=>show(i,0)
  $('knotList').append(button)
})
$('kBack').onclick=()=>show(selected,Math.max(0,step-1))
$('kReset').onclick=()=>show(selected,0)
$('kNext').onclick=()=>step===knots[selected][4].length-1?show((selected+1)%knots.length,0):show(selected,step+1)
function followKnotLink(){
  if(location.hash==='#knopar/palstek')show(knots.findIndex(k=>k[2]==='bowline-knot'),0)
}
show(0,0)
followKnotLink()
window.addEventListener('hashchange',followKnotLink)
})()

