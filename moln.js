// Illustrative cloud shapes seen from the same observation point.
function setupClouds(){
  const examples=[
    {
      title:'Små stackmoln',latin:'Cumulus humilis',
      note:'Leta efter en ganska plan undersida och små, rundade toppar. Ett sådant moln kan lösas upp igen. En lugn himmel nu säger inte hur hemresan blir.',
      alt:'Låga, breda stackmoln med jämn bas över skärgården.',
      marks:[['Rundad topp',275,103,269,41],['Plan bas',223,151,108,186]]
    },{
      title:'Växande moln',latin:'Cumulus congestus',
      note:'Jämför höjden med bredden. Molnet tornar upp sig när fuktig luft stiger. Följ hur toppen förändras och jämför med prognosen. Alla växande stackmoln blir inte åskmoln.',
      alt:'Torn av skarpt avgränsade molntoppar över en bredare bas.',
      marks:[['Tydliga torn',284,41,108,48],['Mörkare bas',317,155,448,182]]
    },{
      title:'Bymoln',latin:'Cumulonimbus',
      note:'I det här exemplet breder toppen ut sig som ett städ. Luft som sjunker i skuren kan sprida sig åt sidorna nära vattnet. Då kan du märka en kraftig vindby innan regnet når båten. Även åska kan förekomma.',
      alt:'Ett högt bymoln med städformad topp, regnstråk och utströmmande luft vid havsytan.',
      marks:[['Städ',369,39,475,88],['Regnstråk',264,186,116,146]]
    }
  ]
  const lab=$('experiment')
  lab.innerHTML=`<div class="lab" id="cloudLab">
    <div class="labChoices" role="group" aria-label="Välj molnbild">${examples.map(e=>'<button>'+e.title+'</button>').join('')}</div>
    <label><input id="cloudLabels" type="checkbox"> Visa ledtrådar i bilden</label>
    <p id="cloudNote" role="status"></p>
    <details><summary>Vad bör vi kontrollera före avgång?</summary>
    <ul><li>Vilken vind och vilka vindbyar väntas längs rutten och på hemvägen?</li>
    <li>Hur ser prognosen ut för våghöjd, sikt och åska? Finns varningar?</li>
    <li>Hur kan vi ändra turen om förhållandena blir för svåra för besättningen?</li></ul>
    <a class="reviewLink" href="https://www.smhi.se/vader/vader-till-havs" target="_blank" rel="noopener">Väder till havs hos SMHI ↗</a></details></div>`
  let index=0
  const buttons=lab.querySelectorAll('button')
  function render(){
    const example=examples[index],storm=index===2
    const colors=[['#69badd','#ffefcc','#ffffff','#b0c9d6'],['#4d98bc','#f9e6cd','#fffdf4','#7b94ae'],['#55657f','#b7c8ce','#d3e2e8','#364b62']][index]
    const gradient=(id,a,b)=>`<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`
    const cloud=[
      'M151 148Q149 130 175 130Q180 109 211 116Q224 86 262 98Q293 86 306 114Q339 106 348 129Q382 126 391 148Q274 158 151 148Z',
      'M135 152Q129 130 157 124Q143 95 181 98Q180 71 209 76Q207 54 240 57Q230 34 258 32Q280 7 300 37Q333 22 342 55Q369 63 354 85Q382 77 395 109Q424 106 421 132Q454 137 448 154Q304 169 135 152Z',
      'M69 150Q85 118 130 124Q124 96 169 94Q153 75 182 66Q109 55 77 23Q188 5 241 20Q272 3 322 18Q421 3 496 20Q465 51 366 58Q343 68 368 93Q406 79 416 113Q467 101 482 133Q521 132 518 157Q367 174 258 158Q130 171 69 150Z'
    ][index]
    const rain=Array.from({length:34},(_,i)=>`<path d="M${206+i*4} 149l-23 ${55+i%5*5}" stroke="#233f54" opacity=".32" stroke-width="3"/>`).join('')
    const labels=example.marks.map(([name,x,y,lx,ly])=>`<path d="M${x} ${y}L${lx} ${ly}" stroke="#132f42" stroke-width="2"/><circle cx="${x}" cy="${y}" r="5" fill="#fd6537" stroke="white" stroke-width="2"/><rect x="${lx-73}" y="${ly-16}" width="146" height="32" rx="8" fill="#132f42"/><text x="${lx}" y="${ly+6}" fill="white" font-size="18" text-anchor="middle">${name}</text>`).join('')
    $('illustration').innerHTML=`<svg role="img" aria-label="${example.alt}" viewBox="0 0 560 280">
    <defs>${gradient('skyCloud',colors[0],colors[1])}${gradient('cloudBody',colors[2],colors[3])}${gradient('cloudSea',storm?'#638798':'#59b6bf','#205466')}</defs>
    <rect width="560" height="280" fill="url(#skyCloud)"/>
    ${!storm?'<circle cx="466" cy="53" r="28" fill="#fff5c3"/>':rain}
    <path d="${cloud}" fill="url(#cloudBody)"/>
    <path d="M0 221V190Q44 173 87 198Q116 192 137 213L173 221M369 221Q416 201 450 203Q492 183 560 188V221" fill="#38616a"/>
    <path d="M481 199L485 161H496L500 195" fill="#fff5e3"/><path d="M480 163L490 154L501 163ZM484 175H498V182H484Z" fill="#af422e"/>
    <path d="M0 218H560V280H0Z" fill="url(#cloudSea)"/>
    <path d="M31 230h91m85 0h61m94 16h109M51 255h121m48 9h52m174-37h84" stroke="white" opacity=".6" stroke-width="2"/>
    ${storm?'<path d="M272 171V207Q272 230 243 230H157l13-10m-13 10 13 10M272 207Q272 230 302 230H392l-13-10m13 10-13 10" stroke="#fff1b1" stroke-width="4" fill="none"/>':''}
    ${$('cloudLabels').checked?labels:''}</svg>`
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
    $('cloudNote').innerHTML='<b>'+example.latin+'</b><br>'+example.note+(storm?' De ljusa pilarna visar luftens rörelse.':'')
  }
  buttons.forEach((b,i)=>b.onclick=()=>{index=i;render()})
  $('cloudLabels').onchange=render
  render()
}
