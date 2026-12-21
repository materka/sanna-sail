const svgBox=(x,y,w,h,color,r=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}"/>`
const disk=(x,y,r,color)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const line=(d,c='#244557',w=3,f='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}"/>`
const navy='#19394f', wood='#d8a470',paper='#fff9e9',orange='#f57343',sea='#86d2cd'
const water=svgBox(-5,-5,650,510,sea)+Array.from({length:15},(_,i)=>line('M0 '+(15+i*35)+' q20 -8 40 0 t40 0'.repeat(8),'#b2e5df',2)).join('')
const deckPlan=water+line('M73 135Q365 57 598 250Q365 443 73 365Q44 250 73 135Z',navy,5,paper)+
line('M85 145Q361 77 575 250Q361 423 85 355Q57 250 85 145Z','#c78d57',6)+
svgBox(223,176,212,148,'#e1ebeb',32)+svgBox(265,185,92,16,navy)+svgBox(265,300,92,16,navy)+disk(310,250,11,navy)+disk(138,250,8,navy)
const deckItems=[
['Fendrar',260,71,'Mjuka skydd som hängs längs båtsidan för att dämpa stötar mot bryggan eller en annan båt.',[177,260,343].map((x,i)=>line('M'+x+' 135v-60')+svgBox(x-12,44+i*5,24,55,paper,12)).join('')],
['Förtamp',540,113,'Förtöjningslina från fören till en förtöjningspunkt i land.',line('M490 193L584 42',orange,7)+disk(584,42,12,navy)],
['Aktertamp',51,83,'Förtöjningslina från aktern. Här löper den snett bakåt mot bryggan.',line('M98 154L21 36',orange,7)+disk(21,36,12,navy)],
['Knap',98,154,'Beslag som du lägger fast en lina på. Här sitter aktertampen.',line('M74 154h48M466 193h48',navy,9)+disk(98,154,7,wood)],
['Mantåg',292,373,'Vajer eller lina längs däcket, uppburen av mantågsstöttor.',line('M93 355Q290 412 480 326',navy,3)+disk(186,373,5,navy)+disk(379,363,5,navy)],
['Förpulpit',536,298,'Fast räcke runt fören.',line('M494 175Q585 214 591 250Q574 284 502 319','#557287',7)],
['Ankare',596,242,'Får fäste i botten och håller båten på plats via ankarlina eller kätting.',line('M548 250h66m-18 -26q44 26 0 52M556 233v34',navy,6)],
['Ankarspel',497,250,'Tar hem ankarkättingen eller ankarlinan.',line('M484 250h67',navy,5)+disk(497,250,22,'#95adbb')+disk(497,250,12,paper)],
['Däckslucka',391,249,'Ger ljus och ventilation till utrymmet under däck.',svgBox(363,218,56,62,navy)+svgBox(369,224,44,50,'#7dc2d4')],
['Sittbrunn',173,247,'Den nedsänkta plats där besättningen sitter, styr och hanterar skoten.',svgBox(155,182,89,136,wood,12)+svgBox(166,207,67,86,paper)+disk(192,250,22,'none')],
['Sprayhood',244,239,'Ett vind- och stänkskydd över nedgången till ruffen.',line('M223 178Q308 241 223 322Z',navy,3,'#417590')+line('M232 198Q280 240 232 302','#bddde3',7)],
['Livboj',83,307,'Flythjälpmedel som kan kastas till en person i vattnet.',disk(83,307,27,orange)+disk(83,307,13,paper)],
['Badstege',38,228,'Gör det lättare att komma ombord från vattnet.',line('M71 198H13v65h58M29 198v65m19 0v-65','#45677a',5)],
['Vinsch',183,327,'En trumma som ger mekanisk utväxling när du tar hem en belastad lina.',disk(183,327,18,navy)+disk(183,327,11,'#bdced5')],
['Spring',383,88,'En förtöjningslina som går längs båten och begränsar rörelse framåt eller bakåt. Här går den från fören snett akterut.',line('M490 193L328 26','#b04a27',5)+disk(328,26,9,navy)]
]
const belowPlan=svgBox(-5,-5,650,510,'#d7eff0')+svgBox(-5,300,650,205,sea)+
`<g data-part="9">
<path fill="#36677b" d="M139 350L193 452Q202 470 233 466L362 452C425 445 470 353 517 300Z"/>
<path fill="#234f61" stroke="none" d="M177 420L194 452Q203 469 233 465L362 451C390 448 412 429 434 405Q336 435 177 420Z"/>
</g>`+
line('M29 178H598Q565 253 517 300Q472 351 431 365H181Q150 364 129 344L54 257Z',navy,6,paper)+
line('M179 178L212 109H417L498 178Z',navy,5,paper)+svgBox(241,125,78,27,navy)+svgBox(333,125,78,27,navy)+
line('M44 219H578','#e0c397',2)
const belowItems=[
['Förpik',511,217,'Utrymmet längst fram under fördäcket. Här finns en V-formad sovplats.',line('M452 247H550L534 273H452Z',navy,2,'#90c8cd')+svgBox(459,227,35,20,paper)],
['Koj',121,224,'En sovplats ombord. Här ligger den i akterkabinen.',svgBox(63,236,113,24,'#81b8c2')+svgBox(76,214,44,21,paper)],
['Skott',185,199,'En vägg som delar upp båtens inre. Vissa skott stärker också skrovet.',line('M185 176V294M450 174V306','#a37449',9)],
['Pentry',231,250,'Båtens kök med spis, diskho och förvaring.',svgBox(193,229,83,62,wood)+svgBox(199,216,44,12,navy)+line('M264 229v-28h-13',navy,4)],
['Salong',351,207,'Gemensamt utrymme med sittplatser och bord.',svgBox(314,252,117,43,'#5d97a6')+svgBox(303,231,84,12,wood)+line('M348 243v48',navy,6)],
['Durk',378,297,'Golvet du går på inne i båten. Under lösa durkskivor kan det finnas tankar och pumpar.',svgBox(176,291,288,14,wood)],
['Kölsvin',322,361,'Egentligen en förstärkning ovanför kölen. I vardagligt båtspråk kallas ofta hela utrymmet under durken för kölsvin.',svgBox(231,350,181,15,'#855a39')],
['Länspump',262,330,'Pumpar ut vatten som har samlats längst ner i båten.',line('M262 333H202V273H71','#487399',5)+svgBox(242,313,39,34,orange)],
['Färskvattentank',413,334,'Lagrar färskvatten för bland annat pentryt.',svgBox(366,309,94,37,'#79bbda')],
['Inombordsmotor',157,292,'Driver propellern via växel och axel på den här båten.',svgBox(124,268,68,51,'#437c72')+disk(146,291,13,navy)],
['Propelleraxel',109,348,'Överför motorns vridmoment till propellern.',line('M157 296L76 386',navy,8)],
['Propeller',73,392,'Bladen sätter vatten i rörelse och skapar dragkraft.',line('M76 386q-55 -17 -28 -34Q69 355 76 386Q130 410 101 423Q81 424 76 386Z',navy,2,'#dfad56')],
['Brandsläckare',286,185,'Här sitter en släckare vid nedgången. Placeringen varierar mellan båtar.',svgBox(275,165,22,47,'#d54e33')+line('M286 165v-7h14')]
]
const helmPlan=svgBox(-5,-5,650,510,'#c7e9ef')+svgBox(-5,70,650,130,sea)+disk(509,37,23,'#fff6c4')+
line('M0 72L76 49L196 72M420 72L640 44V72','#75afab',2,'#75afab')+
line('M195 180L320 76L445 180',navy,3,paper)+line('M320 135V0',navy,9)+
svgBox(9,148,622,363,wood,35)+svgBox(23,161,594,317,'#f2eee0',25)+svgBox(44,176,552,140,'#385068',14)
const readout=(x,value,unit)=>svgBox(x,187,115,117,navy)+svgBox(x+7,194,101,103,'#bde6da')+
`<text x="${x+57}" y="229" text-anchor="middle" stroke="none" fill="#132f40" font-weight="bold" font-size="26">${value}</text><text x="${x+57}" y="251" text-anchor="middle" stroke="none" fill="#132f40" font-size="16">${unit}</text>`
const helmItems=[
['Kompass',320,123,'Visar åt vilket håll fören pekar. En magnetkompass använder jordens magnetfält.',disk(320,119,51,navy)+disk(320,119,43,paper)+line('M320 79L307 121H333Z',orange,2,orange)+line('M320 159L307 121H333Z',navy,2,navy)],
['Vindinstrument',111,274,'Visar vindens vinkel och ofta dess hastighet. Här visas skenbar vind i grader från fören.',readout(54,'45°','AWA')],
['Ekolod',237,274,'Mäter avståndet till botten med ljudpulser. Kontrollera om visningen räknar från givaren, kölen eller vattenytan.',readout(180,'8,2','m')],
['Logg',403,274,'Visar fart genom vattnet i knop. GPS visar i stället fart över grund.',readout(346,'5,4','kn')],
['Autopilot',530,274,'Kan styra mot en inställd kurs. Här står den i vänteläge.',readout(472,'STBY','')],
['Plotter',125,403,'Visar båtens position på ett elektroniskt sjökort. Bilden här är ett påhittat exempel.',svgBox(43,333,168,122,navy)+svgBox(53,343,148,102,'#b1e6fa')+line('M55 346H144L120 379L74 397L55 437Z','#b28d57',2,'#f1dea5')+line('M101 435L174 354',orange,4)],
['Ratt',320,398,'Vrider rodret via styrsystemet. På mindre båtar är en rorkult vanlig.',disk(320,398,86,navy)+disk(320,398,73,paper)+line('M237 398H403M320 398V483M320 398L270 331M320 398L370 331',navy,7)+disk(320,398,28,wood)],
['VHF-radio',478,407,'Används för radiokommunikation mellan båtar och med stationer i land.',svgBox(423,341,112,105,navy)+svgBox(435,350,87,36,'#b6dace')+'<text x="479" y="376" font-size="23" text-anchor="middle">16</text>'+disk(442,414,10,wood)],
['Motorreglage',574,367,'Reglerar motorns varvtal och väljer fram, neutral eller back.',disk(575,428,27,navy)+line('M575 430V352',navy,11)+disk(575,351,19,orange)]
]
const extraWords={
Toppvant:'Vant som stöttar mastens övre del. Det går ofta över en eller flera spridare till ett fäste vid däcket.',
Lovgirig:'Båten vill svänga upp mot vinden när du inte håller emot med rodret.',
Fallgirig:'Båten vill svänga bort från vinden när du inte håller emot med rodret.',
Reva:'Minska segelytan genom att ta in en del av seglet.',
Halsar:'Med vinden in från styrbord seglar du för styrbords halsar. Från babord seglar du för babords halsar.',
Bäring:'Riktningen till exempelvis en annan båt, angiven i grader från en referensriktning.',
Krängning:'Båtens lutning åt sidan.',
Djupgående:'Avståndet från vattenlinjen till båtens djupaste punkt.',
Kardinalmärke:'Svartgult sjömärke som visar i vilket väderstreck det säkra vattnet ligger.',
MAYDAY:'Nödanrop vid allvarlig och överhängande fara när omedelbar hjälp behövs.',

Långköl:'En köl som löper längs en stor del av skrovet och gör det lättare att hålla kursen. En båt med långköl är långkölad.',
Barlast:'Tyngd som ger båten stabilitet. På den här ketchen ligger barlasten långt ner i kölen.',
'Stående rigg':'Stag och vant som håller masterna på plats. De är ofta av stålvajer. Fall och skot hör till den löpande riggen.',
Akterlik:'Seglets bakre kant. Lattor hjälper akterliket att hålla formen.',
Lattficka:'En smal ficka som är fastsydd i seglet och håller en segellatta på plats.',
Mesanbom:'Bommen längs mesanens nederkant.',Dirk:'Lina som bär upp bommen när seglet är nere.',Kick:'Håller ner bommen och påverkar hur mycket seglets överdel vrider sig.',Rev:'En del av ett segel som kan tas in för att minska segelytan.',Revlina:'Lina som används när man minskar segelytan.',Genuarulle:'Anordning för att rulla in genuan runt förstaget.',Telltales:'Små trådar som visar hur luften strömmar vid seglet.',Reling:'Skrovets övre kant längs båtsidan.',Akterpulpit:'Fast räcke vid aktern.',Fördäck:'Däcket framför den främre masten.',Akterdäck:'Däcket längst akterut.',Rufftak:'Taket över ruffen.',Ankarkätting:'Kedja som förbinder ankaret med båten eller ankarlinan.',Rorkult:'Stång som används för att vrida rodret.',Skotråtta:'Beslag med fjädrande käftar som håller en lina.',Avlastare:'Låser en lina så att vinschen kan användas till annat.',Akterkabin:'Hytt i båtens bakre del.',Navigationsbord:'Arbetsplats för sjökort och färdplanering.',Stuvfack:'Förvaringsutrymme ombord.',Stickkoj:'Koj som delvis skjuter in under exempelvis sittbrunnen.',Toalett:'Båtens toalett är ofta ansluten till en septiktank.',Nedgångslucka:'Lucka över nedgången till ruffen.',Roderaxel:'Axeln som roderbladet vrids kring.',Bottenventil:'Ventil som öppnar eller stänger en genomföring under vattenlinjen.',Bordgenomföring:'Beslag för en ledning genom skrovet.',Batteribank:'Flera sammankopplade batterier som lagrar elenergi.',Landström:'El från en anslutning i land.',Septiktank:'Tank för toalettavfall.',Bränsletank:'Här lagras motorns bränsle.',Flytväst:'Ger extra flytkraft åt den som bär den.',Livflotte:'Uppblåsbar räddningsfarkost.',Säkerhetssele:'Sele med fästpunkt för säkerhetslina.',Livlina:'Förbinder en säkerhetssele med en fästpunkt ombord.',Nödraket:'Pyroteknisk nödsignal.',Lanternor:'Ljus som bland annat hjälper andra att se båtens riktning.',Radarreflektor:'Gör båten lättare att upptäcka med radar.','Första hjälpen':'Omedelbar hjälp vid skada eller akut sjukdom innan mer kvalificerad vård finns tillgänglig.',Förtöjningslina:'Lina som håller fast båten vid exempelvis en brygga.',Pålstek:'Knop som bildar en fast ögla.','Dubbelt halvslag':'Fästknop med två varv och en korsande part. Kan glida vid växlande belastning.',Åtta:'Stoppknop i änden av en lina.',Skotstek:'Knop för att skarva två linor.',Råbandsknop:'Bindknop för exempelvis ett paket. Ska inte användas för att skarva belastade linor.','Belägga på knap':'Lägga fast en lina runt en knap.'
}
const tours=[]
let view=0, game=null
function initTour(){
  parts.push(['Windex',479,28,'Visaren i masttoppen visar varifrån den skenbara vinden kommer. När båten ändrar fart kan visaren vrida sig även om den verkliga vinden är oförändrad.'])
  parts.push(
    ['Akterstag',335,125,'Akterstaget går från mastens övre del ner mot aktern och hindrar masten från att falla framåt. Tillsammans med förstaget stöttar det masten i båtens längdriktning. På en ketch kan akterstaget vara delat för att gå fritt från mesanmasten.'],
    ['Vant',379,252,'Vanten är vajrar som stöttar masten i sidled. De sitter fast på båda sidor av båten. Följ ett toppvant från masttoppen, över spridaren och ner till fästet vid däcket. Vant och stag hör till den stående riggen.'],
    ['Spridare',384,158,'Spridarna är armar som sticker ut från masten. De håller ut vanten från masten så att vanten får en bättre vinkel för att stötta den i sidled.'],
    ['Lattor',172,176,'Lattor, eller segellattor, är böjliga stavar som sitter i sydda fickor i seglet. Här ser du två i mesanen. De stöttar akterliket, seglets bakre kant, så att det håller formen och inte fladdrar lika lätt. Även storseglet kan ha lattor.']
  )
  const side=$('yacht').innerHTML
  tours.push(['Sidovy',$('viewText').innerHTML,side,[
    ['Skrov och styrning',[7,8,6,9,10]],['Master och bom',[0,14,15,4]],
    ['Stående rigg',[3,16,17,18]],['Fall och skot',[11,5]],['Segel',[1,2,13,12,19]]
  ],0])
  function add(name,desc,plan,items,groups){
    const first=parts.length
    const shapes=items.map(([title,x,y,text,shape],i)=>{
      parts.push([title,x,y,text])
      return '<g data-part="'+(first+i)+'">'+shape+'</g>'
    })
    const sections=groups.map(([label,ids,shared=[]])=>[label,ids.map(i=>first+i).concat(shared)])
    tours.push([name,desc,'<svg viewBox="0 0 640 500" aria-hidden="true" stroke="#19394f" stroke-width="2" stroke-linejoin="round">'+plan+shapes.join('')+'</svg>',sections,first])
  }
  add('Däck','Ovanifrån med fören åt höger och babord uppåt. Seglen är dolda för att du ska se däcket. Följ den orange förtampen och jämför med springet.',deckPlan,deckItems,[['Förtöjning',[0,1,2,3,14]],['Förskepp och räcken',[4,5,6,7,8]],['Sittbrunn och akter',[9,10,11,12,13]]])
  add('Genomskärning','Här är rodret borttaget så att du kan se propellern. Följ propelleraxeln från motorn ut genom skrovet. Placeringen varierar mellan båtar.',belowPlan,belowItems,[['Bo ombord',[0,1,2,3,4,5]],['Under durken',[6,7,8],[9]],['Motor och utrustning',[9,10,11,12]]])
  add('Förarplats','Du står vid ratten och tittar föröver. Tryck på ett instrument för att se vad det visar. Mätvärdena är exempel.',helmPlan,helmItems,[['Instrument',[0,1,2,3,4,5]],['Styrning och radio',[6,7,8]]])
  $('views').innerHTML=tours.map(([title],i)=>'<button onclick="startView('+i+')">'+title+'</button>').join('')
  $('delar').onclick=e=>{
    const target=e.target.closest('[data-part]')
    if(!target)return
    selectPart(+target.dataset.part)
    if(!game&&target.closest('#partNames')){
      const panel=$('yacht').parentElement
      const info=$('partInfo').getBoundingClientRect()
      if(info.top<0||info.bottom>innerHeight){
        const focusArea=panel.offsetHeight<=innerHeight?panel:$('partInfo')
        focusArea.scrollIntoView({block:'nearest'})
      }
    }
  }
  $('play').onclick=()=>game?startView(view):beginGame()
  startView(0)
}

function startView(i,id){
  if(game){hasGenoa=game.genoa;hasMizzen=game.mizzen}
  game=null
  renderView(i)
  selectPart(id??tours[i][4])
}
function renderView(i){
  view=i
  const [name,desc,art,groups]=tours[i]
  $('delar').classList.toggle('playing',!!game)
  $('challenge').hidden=!game
  $('play').textContent=game?'Avsluta spelet':'Hitta delen →'
  $('rigControls').hidden=i!==0||!!game
  $('viewTitle').textContent=name
  $('viewText').innerHTML=desc
  Array.from($('views').children).forEach((btn,j)=>btn.setAttribute('aria-pressed',j===i))
  $('yacht').innerHTML=art
  $('partNames').innerHTML=''
  let n=0
  for(const [label,ids] of groups){
    $('partNames').insertAdjacentHTML('beforeend','<h3>'+label+'</h3>')
    for(const id of ids){
      const [title,x,y]=parts[id]
      n++
      $('yacht').insertAdjacentHTML('beforeend','<button data-part="'+id+'" aria-label="'+(game?'Punkt '+n:title)+'" style="left:'+x/6.4+'%;top:'+y/5+'%">'+n+'</button>')
      $('partNames').insertAdjacentHTML('beforeend','<button data-part="'+id+'"><span>'+n+'</span>'+title+'</button>')
    }
  }
  if(i===0)rig()
}
function selectPart(id){
  if(game){
    if(game.solved)return
    if(id!==game.target){
      game.missed=true
      $('partInfo').innerHTML='<h3>Du valde '+parts[id][0]+'.</h3><p>Försök igen. '+parts[game.target][3]+'</p>'
      return
    }
    game.solved=true
    if(!game.missed)game.score++
  }
  if(view===0){
    if(id===13||id===2)hasGenoa=id===13
    if(id===12||id===19)hasMizzen=true
    rig()
  }
  document.querySelectorAll('#delar [data-part]').forEach(el=>{
    const active=Number(el.dataset.part)===id
    el.classList.toggle('chosen',active)
    if(el.matches('button'))el.setAttribute('aria-pressed',active)
  })
  const pin=document.querySelector('#yacht button[data-part="'+id+'"]')
  $('partInfo').innerHTML='<h3>'+(game?'Rätt! ':pin.textContent+'. ')+parts[id][0]+'</h3><p>'+parts[id][3]+'</p>'
  if(id===17||id===18){
    const diagram=$('rigFront').content.firstElementChild.cloneNode(true)
    diagram.querySelectorAll(id===17?'.shrouds':'.spreaders').forEach(el=>el.classList.add('highlight'))
    $('partInfo').append(diagram)
  }
  if(game){
    $('partInfo').insertAdjacentHTML('beforeend','<button id="advance">'+(game.step===7?'Visa resultat':'Nästa uppdrag →')+'</button>')
    $('advance').onclick=()=>{game.step++;askPart()}
  }
}
function beginGame(){
  const tasks=[]
  for(const [i,tour] of tours.entries()){
    const omit=Math.random()<.5?2:13
    const ids=tour[3].flatMap(g=>g[1]).filter(id=>id!==omit)
    for(let n=0;n<2;n++)tasks.push([i,ids.splice(Math.floor(Math.random()*ids.length),1)[0]])
  }
  game={tasks,step:0,score:0,genoa:game?.genoa??hasGenoa,mizzen:game?.mizzen??hasMizzen}
  askPart()
  $('delar').scrollIntoView()
}
function askPart(){
  if(game.step===game.tasks.length){
    $('challenge').innerHTML='<img src="sanna.png" alt="Sanna"><div><small>Omgång klar</small><h3>Du hittade alla åtta delar!</h3><p>'+game.score+' av 8 på första försöket.</p><button id="again">Spela igen</button></div>'
    $('again').onclick=beginGame
    $('partInfo').innerHTML=''
    return
  }
  const [i,id]=game.tasks[game.step]
  game.target=id
  game.solved=game.missed=false
  hasMizzen=true
  hasGenoa=id===13
  renderView(i)
  $('challenge').innerHTML='<img src="sanna.png" alt="Sanna"><div><small>'+tours[i][0]+' · '+(game.step+1)+' av 8</small><h3>Hitta i bilden · '+parts[id][0]+'</h3></div>'
  $('partInfo').innerHTML='<p>Tryck på rätt del i bilden eller välj dess nummer.</p>'
  $('challenge').scrollIntoView({block:'nearest'})
}
