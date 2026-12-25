(()=>{
  const inputs=[
    ['bearing','Vind från babord (−) eller styrbord (+)',-180,180,-90],
    ['windSpeed','Verklig vind',1,20,10],
    ['boatSpeed','Båtens fart',0,10,5]
  ]
  const examples=[
    ['Stillaliggande',[-90,10,0],'Båten ligger stilla. Vad händer med den orange pilen om du ökar båtens fart till 3 knop och låter vinden vara oförändrad?'],
    ['Halvvind',[-90,10,5],'Du seglar med vinden från sidan. Kommer den skenbara vinden mer förifrån eller mer bakifrån när du ökar farten från 5 till 8 knop?'],
    ['Medvind',[180,5,5],'Nu rör sig båten lika snabbt som medvinden. Varför syns bara en pil? Sänk båtens fart till 3 knop och se från vilket håll vinden känns.']
  ]
  let exampleIndex=1
  const hull=$('simHull')
  // Paint servers inside a hidden chapter are unavailable in some browsers.
  const defs=document.createElementNS(hull.namespaceURI,'defs')
  for(const id of ['deck','cloth']){
    const gradient=$(id).cloneNode(true)
    gradient.id='sim'+id
    defs.append(gradient)
  }
  $('simMap').prepend(defs)
  for(const id of ['hullDetails','jib','mainSail','aftSail']){
    const node=$(id)
    const copy=node.cloneNode(true)
    if(copy.id)copy.id='sim'+copy.id
    for(const shape of copy.querySelectorAll('[fill^="url(#"]')){
      shape.setAttribute('fill',shape.getAttribute('fill').replace('url(#','url(#sim'))
    }
    hull.append(copy)
  }
  $('simInputs').innerHTML=inputs.map(([id,label,min,max,start])=>
    `<label for="${id}">${label}<output id="${id}Value"></output></label><input id="${id}" type="range" min="${min}" max="${max}" value="${start}">`).join('')
  const degrees=Math.PI/180
  const fmt=v=>v.toLocaleString('sv-SE',{maximumFractionDigits:1})
  function update(){
    const [bearing,wind,speed]=inputs.map(([id,,min,max],i)=>{
      const v=Number($(id).value)
      $(id).style.setProperty('--x',100*(v-min)/(max-min)+'%')
      $(id+'Value').textContent=v+(i?' knop':'°')
      return v
    })
    // Components point toward the source of the wind in boat coordinates.
    const across=Math.abs(bearing)===180?0:wind*Math.sin(bearing*degrees)
    const forward=wind*Math.cos(bearing*degrees)+speed
    const magnitude=Math.hypot(across,forward)
    const calm=magnitude<1e-8
    const apparent=calm?0:Math.atan2(across,forward)/degrees
    const abs=Math.abs(apparent),side=apparent>0?1:-1
    $('realArrow').setAttribute('transform','rotate('+bearing+')')
    $('feltArrow').setAttribute('transform','rotate('+apparent+')')
    $('feltArrow').style.display=calm?'none':''
    const trim=abs<20?abs:Math.min(85,(abs-20)*.58)
    for(const [id,y,size,factor] of [['jib',-72,1,.78],['mainSail',-15,.55,1],['aftSail',39,1,1]]){
      $('sim'+id).setAttribute('transform',`translate(0 ${y}) rotate(${side*trim*factor}) scale(${side*size*(abs<20?.12:1)} ${size})`)
    }
    const direction=a=>Math.abs(a)===180?'rakt akterifrån':a===0?'rakt förifrån':fmt(Math.abs(a))+'° från '+(a<0?'babord':'styrbord')
    const [,initial,question]=examples[exampleIndex]
    const [startBearing,startWind,startSpeed]=initial
    const changedWind=bearing!==startBearing||wind!==startWind
    $('simQuestion').textContent=changedWind?
      'Du har ändrat den verkliga vinden. Håll den konstant och variera båtens fart. Vad händer med den orange pilen?':question
    $('simMap').setAttribute('aria-label','Ketch med fören uppåt. Verklig vind '+direction(bearing)+'. '+(calm?'Ingen skenbar vind.':'Skenbar vind '+direction(apparent)+'.'))
    const compared=!changedWind&&speed!==startSpeed
    const fromExample=compared?'<p class="comparison">Båtens fart ändrades från '+startSpeed+' till '+speed+' knop. '+(Math.abs(bearing)===90?
      'Den skenbara vindvinkeln ändrades från '+fmt(Math.atan2(wind,startSpeed)/degrees)+'° till '+fmt(abs)+'°.':
      'Den skenbara vindstyrkan ändrades från 0 till '+fmt(magnitude)+' knop.')+'</p>':''
    const note=calm?'Båten rör sig med vinden i samma fart. I modellen känner du då ingen vind.':
      speed===0?'När båten ligger stilla sammanfaller pilarna. Du känner den verkliga vinden.':
      !bearing?'Fartvinden och den verkliga vinden kommer båda förifrån. Hastigheterna adderas.':
      Math.abs(bearing)===180?(speed>wind?'Du rör dig snabbare än medvinden. Då känns vinden förifrån.':'Fartvinden motverkar medvinden. Du känner en svagare vind bakifrån.'):
      'Fartvinden kommer förifrån. Tillsammans med den verkliga vinden ger den en skenbar vind närmare fören.'
    $('simInfo').innerHTML=`<b>Verklig vind</b> · ${wind} knop, ${direction(bearing)}<br><b>Skenbar vind</b> · ${calm?'vindstilla':fmt(magnitude)+' knop, '+direction(apparent)}<p>${note}</p>${fromExample}`
  }
  $('simInputs').oninput=update
  function setExample(index){
    exampleIndex=index
    const values=examples[index][1]
    inputs.forEach(([id],i)=>$(id).value=values[i])
    Array.from($('examples').children).forEach((btn,i)=>btn.setAttribute('aria-pressed',i===index))
    update()
  }
  examples.forEach(([name],index)=>{
    const button=document.createElement('button')
    button.textContent=name
    button.onclick=()=>setExample(index)
    $('examples').append(button)
  })
  $('simReset').onclick=()=>setExample(exampleIndex)
  setExample(exampleIndex)
})()
