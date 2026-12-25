const knotFigures=[];
(()=>{
const rope=(d,blue=false)=>[
  ['#e2f1ef',29],[blue?'#103c55':'#993717',23],[blue?'#24759a':'#f5763d',18],[blue?'#4094ae':'#ff9958',10],['#fff9e9',3]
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
  const entry='M554 143H365'
  const over='C305 143 317 43 245 43'
  const around='C131 43 131 282 245 282'
  const end=sheet?'Q365 280 365 44':'C313 282 301 186 365 186H554'
  if(!n)return blue
  // Draw one continuous line, then restore only the crossings above the blue bight.
  const path=entry+over+(n>=2?around:'')+(n===3?end:'')
  const windows='<clipPath id="bendOver"><rect x="260" y="12" width="140" height="148"/><rect x="255" y="166" width="145" height="135"/></clipPath>'
  const tuck=sheet&&n===3?'<clipPath id="tuck"><rect x="327" y="112" width="76" height="48"/></clipPath><g clip-path="url(#tuck)">'+rope(entry+over)+'</g>':''
  return rope(path)+blue+windows+'<g clip-path="url(#bendOver)">'+rope(path)+'</g>'+tuck
}
function eight(n){
  const loop='M42 145H278C493 -90 578 330 330 210L184 64'
  const turn='C87 -34 51 272 186 272'
  const end='Q434 272 434 30'
  const path=loop+(n>=1?turn:'')+(n>=2?end:'')
  const diagonal='<clipPath id="eightDiagonal"><rect x="210" y="106" width="100" height="73"/></clipPath><g clip-path="url(#eightDiagonal)">'+rope('M330 210L184 64')+'</g>'
  const lower=n===2?'<clipPath id="eightEnd"><rect x="300" y="182" width="102" height="86"/></clipPath><g clip-path="url(#eightEnd)">'+rope('M186 272'+end)+'</g>':''
  return rope(path)+diagonal+lower+'<clipPath id="eightOver"><rect x="50" y="116" width="100" height="60"/><rect x="368" y="0" width="130" height="135"/></clipPath><g clip-path="url(#eightOver)">'+rope(loop)+'</g>'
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
function ownPart(n){
  // Looking down on the post. Dark blue shows the standing part of the same line.
  const post='<circle cx="96" cy="197" r="34" fill="#dba672" stroke="#996336" stroke-width="4"/>'
  const wrap='M96 148A49 49 0 1 0 145 197C145 83 21 112 21 197Q21 283 174 260'
  const stem=rope('M96 148H563',true)
  const first='Q265 270 289 178L303 113Q315 58 256 73Q204 87 213 177Q218 220 308 218'
  const second='Q420 230 440 166L453 103Q462 43 401 66Q348 88 365 172Q376 203 548 202'
  const path=wrap+(n===0?'':n===1?'Q265 270 289 178L303 113Q315 58 256 73':first)+(n===3?second:'')
  const over=(id,x,d)=>'<clipPath id="'+id+'"><rect x="'+x+'" y="95" width="75" height="146"/></clipPath><g clip-path="url(#'+id+')">'+rope(d)+'</g>'
  return post+rope(path)+stem+
    (n>0?over('firstTurn',245,'M174 260Q265 270 289 178L303 113Q315 58 256 73'):'')+
    (n===3?over('secondTurn',397,'M308 218Q420 230 440 166L453 103Q462 43 401 66'):'')
}
function cleat(n){
  const base='<rect x="162" y="82" width="276" height="166" rx="38" fill="#7293a2"/><rect x="201" y="126" width="198" height="76" rx="24" fill="#12384b"/>'
  const bar='<rect x="77" y="143" width="446" height="42" rx="20" fill="#14394d"/><path d="M92 154H508" stroke="#618294" stroke-width="4"/>'
  const around='M35 293L385 216Q459 204 416 124Q405 106 375 106'
  const foot='H225Q154 106 180 190Q186 215 214 215'
  return base+rope(around+(n>0?foot:''))+(n>=3?rope('M169 139Q141 198 209 233L315 289'):'')+bar+
    (n>=2?rope('M214 215L383 112Q427 93 430 140'):'')+
    (n>=3?rope('M427 188Q421 224 384 218L212 112Q179 97 169 139'):'')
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
 'Tampen ska ligga inne i den stora öglan med god marginal. Den lilla öglan griper om två parter. Kontrollera knopen före belastning. Den kan lossna vid växlande belastning. Använd inte övningsknopen för personsäkring.'],
 ['Dubbelt halvslag om egen part','Med rundtörn runt en stolpe','round-turn-two-half-hitches-knot',ownPart,[
 'Öva med en obelastad lina. Lägg en rundtörn kring stolpen, alltså ett extra varv. Den blå delen är linans långa del. Orange visar den fria änden av samma lina.',
 'För tampen över den blå delen och böj den tillbaka åt vänster.',
 'Gå under den blå delen och trä tampen genom den orange öglan. Dra till det första halvslaget.',
 'Gör ett likadant halvslag till höger om det första, i samma riktning. Dra ihop slagen intill varandra.'],
 'De två halvslagen ska tillsammans bilda ett dubbelt halvslag runt linans egen långa del. Bilden visar slagen isär för tydlighet. Lämna en ordentlig fri ände.'],
 ['Belägga på knap','Fästa en förtöjningslina','cleat-hitch-knot-dock-line',cleat,[
 'Följ linan från nedre vänster. Gå under det bortre hornet till höger och runt knapens fot. Öva utan belastning.',
 'Fortsätt längs fotens baksida och runt det vänstra hornet undertill. Håll fingrarna utanför klämpunkterna.',
 'Korsa ovansidan diagonalt mot det högra hornet. Led tampen under hornet.',
 'Korsa tillbaka över mitten och gå under det vänstra hornet. Upprepa åttorna så att linan ligger säkert enligt båtens rutiner.'],
 'Första törnen ligger runt foten. Åttorna korsar varandra ovanpå knapen och går under hornen. Bilden visar en åtta. Hur linan avslutas beror på beslag, lina och användning.']
]
const addresses=['dubbelt-halvslag','rabandsknop','atta','skotstek','palstek','egen-part','knap']
// Free end in the same 600 × 330 coordinate system as each drawing.
const tips=[
  [[205,80],[289,156],[198,249],[555,158]],
  [null,[245,43],[245,282],[554,186]],
  [[184,64],[186,272],[434,30]],
  [null,[245,43],[245,282],[365,44]],
  [[362,151],[340,92],[174,70],[365,245]],
  [[174,260],[256,73],[308,218],[548,202]],
  [[375,106],[214,215],[430,140],[315,289]]
]
knots.forEach(([name,,slug,art,steps,why],i)=>{
  const svg='<svg aria-hidden="true" viewBox="0 0 600 330">'+art(steps.length-1)+'</svg>'
  knotFigures.push({name,svg,why:why.split('. ')[0]+'.',path:'knopar/'+addresses[i]})
})
let selected=0,step=0
function show(k,s){
  selected=k
  step=s
  if(location.hash.split('/')[0]==='#knopar'){
    const path='#knopar/'+addresses[k]+(s?'/'+(s+1):'')
    if(location.hash!==path)history.replaceState(null,'',path)
    rememberChapter(path)
  }
  const [name,,slug,art,steps,check]=knots[k]
  Array.from($('knotList').children).forEach((el,i)=>el.setAttribute('aria-pressed',i===k))
  const tip=tips[k][s]
  const marker=tip?'<g transform="translate('+tip.join(' ')+')"><circle r="17" fill="white" stroke="white" stroke-width="7"/><circle r="14" fill="white" stroke="#852c12" stroke-width="8"/></g>':''
  $('ropeKey').firstChild.textContent=tip?'Tampens fria ände':'Börja med den blå bukten'
  $('ropeKey').firstChild.classList.toggle('bight',!tip)
  $('ropeKey').lastChild.textContent=(s+1)+' / '+steps.length
  $('knotArt').innerHTML=`<svg role="img" aria-label="${name}, steg ${s+1}" viewBox="0 0 600 330">${art(s)}${marker}</svg>`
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
  button.onclick=()=>{
    show(i,0)
    const panel=$('knotArt').parentElement
    if($('knotArt').getBoundingClientRect().top<0||$('kText').getBoundingClientRect().bottom>innerHeight)
      panel.scrollIntoView({block:'start'})
  }
  $('knotList').append(button)
})
$('kBack').onclick=()=>show(selected,Math.max(0,step-1))
$('kReset').onclick=()=>show(selected,0)
$('kNext').onclick=()=>step===knots[selected][4].length-1?show((selected+1)%knots.length,0):show(selected,step+1)
function followKnotLink(){
  const [chapter,id,number]=location.hash.split('/')
  if(chapter!=='#knopar')return
  const k=addresses.indexOf(id)
  if(k<0){show(selected,step);return}
  const index=Number(number)-1
  show(k,Number.isInteger(index)&&index>=0&&index<knots[k][4].length?index:0)
}
followKnotLink()
window.addEventListener('hashchange',followKnotLink)
})()
