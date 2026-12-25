// Signed angle from the bow to the observer, in whole degrees.
// This example uses separate sidelights, one masthead light under power
// and one all-round white light at anchor on a 13 m vessel.
function visibleLights(mode, angle){
  if(mode==='anchor')return ['anchor']
  if(Math.abs(angle)>112.5)return ['stern']
  const result=[]
  if(mode==='motor')result.push('mast')
  if(angle>=0)result.push('green')
  if(angle<=0)result.push('red')
  return result
}

function setupLights(){
  const modes=[
    ['sail','Under segel','Ketchen drivs enbart av seglen. Här används separata sidoljus och akterljus. På ett segelfartyg under 20 meter får de även kombineras i en lanterna i eller nära masttoppen.'],
    ['motor','För motor','När motorn driver båten räknas den som maskindriven även om seglen är uppe. Här tillkommer ett vitt toppljus som täcker 225° föröver.'],
    ['anchor','Till ankars','Ett fartyg under 50 meter får till ankars visa ett enda runtlysande vitt ljus där det syns bäst. Här ser du samma ljus från alla håll.']
  ]
  const lights={
    red:['Rött sidoljus · babord','#ff655f'],
    green:['Grönt sidoljus · styrbord','#4fe6a3'],
    mast:['Vitt toppljus','#fffdf0'],
    stern:['Vitt akterljus','#fffdf0'],
    anchor:['Vitt ankarljus','#fffdf0']
  }
  const presets=[[-90,'Babord'],[0,'Förifrån'],[90,'Styrbord'],[180,'Akterifrån']]
  let selected=0
  $('experiment').innerHTML=`<div class="lab" id="lightLab">
    <div class="labChoices" role="group" aria-label="Ketchens läge">${modes.map(([,name])=>'<button>'+name+'</button>').join('')}</div>
    <label for="observerAngle">Din position <output id="angleText" for="observerAngle"></output></label>
    <input id="observerAngle" type="range" min="-180" max="180" value="180">
    <div class="labChoices" role="group" aria-label="Observationsplats">${presets.map(([,name])=>'<button>'+name+'</button>').join('')}</div>
    <div id="lightReading" role="status"></div>
    <details><summary>Så läser du bilden</summary>
      <p>Vänster bild visar ketchen uppifrån med fören uppåt. Den gula punkten är din plats. Vinkeln mäts från fören åt babord eller styrbord. Till höger ser du ljusen från din plats.</p>
      <p>På en båt på väg i de två exemplen täcker sidoljusen vardera 112,5°. Rakt förifrån ser du båda. Båtens gröna styrbordsljus syns då till vänster för dig. Rakt akterifrån ser du akterljuset som täcker 67,5° åt varje håll. Prova att växla mellan 112° och 113°.</p>
      <p>Modellen visar idealiserade sektorer och en möjlig uppsättning per läge. I verkligheten kan ljusen tona ut nära gränserna. Bilden visar inte räckvidd eller exakta avstånd. Andra fartyg kan ha andra ljus.</p>
    </details>
  </div>`
  const slider=$('observerAngle')
  const [modeRow,positionRow]=$('lightLab').querySelectorAll('.labChoices')
  function update(){
    const a=Number(slider.value)
    const [mode,name,note]=modes[selected]
    const ids=visibleLights(mode,a)
    const position=a===0?'Rakt förifrån':Math.abs(a)===180?'Rakt akterifrån':Math.abs(a)+'° åt '+(a<0?'babord':'styrbord')
    $('angleText').textContent=position
    slider.setAttribute('aria-valuetext',position)
    slider.style.setProperty('--x',(a+180)/3.6+'%')
    Array.from(modeRow.children).forEach((btn,i)=>btn.setAttribute('aria-pressed',selected===i))
    Array.from(positionRow.children).forEach((btn,i)=>btn.setAttribute('aria-pressed',presets[i][0]===a||(a===-180&&i===3)))
    const names=ids.map(id=>lights[id][0]).join(', ')
    const sector=mode==='anchor'?'<circle r="90" fill="#ffffff38" stroke="#fffdf0"/>':`
      <path d="M0 0V-90A90 90 0 0 0 -83.15 34.44Z" fill="#ff655f55" stroke="#ff8980"/>
      <path d="M0 0V-90A90 90 0 0 1 83.15 34.44Z" fill="#4fe6a344" stroke="#4fe6a3"/>
      <path d="M0 0L83.15 34.44A90 90 0 0 1 -83.15 34.44Z" fill="#ffffff33" stroke="#fffdf0"/>
      ${mode==='motor'?'<path d="M-89.62 37.12 A97 97 0 1 1 89.62 37.12" fill="none" stroke="#fffdf0" stroke-width="4"/>':''}`
    const lamps=ids.map(id=>{
      // Facing the bow, the boat's starboard light appears on the viewer's left.
      const x=a===0&&id==='green'?389:a===0&&id==='red'?479:434
      const y=id==='mast'?93:id==='anchor'?118:158
      const color=lights[id][1]
      return `<g transform="translate(${x} ${y})" fill="${color}">
        <circle r="25" opacity=".09"/><circle r="16" opacity=".22"/><circle r="8"/>
      </g>`
    }).join('')
    $('illustration').innerHTML=`<svg viewBox="0 0 560 280" role="img" aria-label="${name}. ${position}. ${names}." font-family="Arial" font-size="19" text-anchor="middle" fill="#f3faf9">
      <rect width="560" height="280" fill="#102c40"/><rect x="305" width="255" height="280" fill="#091c30"/>
      <text x="152" y="27">Ketchen uppifrån</text><text x="434" y="27">Från din plats</text>
      <g transform="translate(152 143)">${sector}
        <g transform="rotate(${a})"><path d="M0 -99V-26" stroke="#ffda71" stroke-width="3" stroke-dasharray="5 5"/><circle cy="-99" r="8" fill="#ffda71" stroke="#122d40" stroke-width="2"/></g>
        <path d="M0 -36Q-18 -9 -9 30H9Q18 -9 0 -36" stroke="#102c40" stroke-width="2" fill="#fff9ee"/>
        <path d="M0 -14V8M0 14V25" stroke="#102c40" stroke-width="4"/>
      </g>
      <text x="152" y="271" fill="#ffda71" font-size="17">Gul punkt · du</text>
      <path d="M305 185H560V280H305Z" fill="#11354a"/>
      <path d="M310 185H560M349 202h71m42 7h87m-198 12h83" stroke="#477188" stroke-width="2"/>
      ${lamps}<text x="434" y="261">${name}</text></svg>`
    $('lightReading').innerHTML='<p><b>'+names+'</b><br>'+note+'</p>'
  }
  slider.oninput=update
  Array.from(modeRow.children).forEach((btn,i)=>btn.onclick=()=>{selected=i;update()})
  Array.from(positionRow.children).forEach((btn,i)=>btn.onclick=()=>{slider.value=presets[i][0];update()})
  update()
}
