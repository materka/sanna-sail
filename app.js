const $=id=>document.getElementById(id), range=$('slider'), modal=document.querySelector('dialog')
const course=[
['Vind och kurs','Vinden kommer uppifrån i bilden. Ställ reglaget på 0°. Då pekar fören rakt mot vinden. Öka till 90°. När börjar seglen dra?','Vindvinkel',180,55,[
['Vindöga','0°',0,'Fören pekar rakt mot vinden. Seglen fladdrar. Båten kan glida vidare en stund men tappar fart.'],['För nära vinden','1–39°',25,'I den färgade sektorn kan vår båt inte hålla fart för segel. Fall av, alltså styr bort från vinden, tills seglen fyller.'],
['Bidevind','40–69°',45,'Vinden kommer snett framifrån. Skota hem seglen nära mitten. För att nå ett mål mot vinden behöver du kryssa i sicksack.'],
['Halvvind','70–109°',90,'Vinden kommer från sidan. Släpp ut seglen en bit så att de fortsätter att dra.'],
['Slör','110–159°',135,'Vinden kommer snett bakifrån. Släpp ut seglen mer än på halvvind.'],
['Läns','160–180°',180,'Vinden kommer bakifrån. Släpp ut storseglet långt. Vid plattläns kan storseglet skymma focken.']]],
['Segeltrim','Vinden kommer från sidan. Dra i reglaget för att ändra bommens vinkel mot båtens mittlinje. När drar storseglet bäst? Vinklarna gäller just det här exemplet.','Bommens vinkel',90,15,[
['För hårt skotat','0–29°',10,'Seglet står för nära mitten. Luftströmmen kan lossna på läsidan. Släpp ut skotet lite.'],
['Bra trim','30–50°',40,'Seglet drar bra i vårt exempel. På sjön kan du släppa ut tills framkanten börjar fladdra och sedan skota hem lite.'],
['För löst skotat','51–90°',78,'Seglet kan börja fladdra i framkanten och tappa kraft. Skota hem tills det fyller igen.']]],
['Aerodynamik','Hur kan båten gå snett mot vinden? Följ krafterna steg för steg. Pilarna visar riktningar ovanifrån, utan exakt skala.','Steg',3,1,[
['Luftströmmen','01',1,'Seglet böjer luftströmmen. Trycket blir oftast lägre på läsidan än på vindsidan. Den vind du känner ombord kallas skenbar vind. Den beror på den verkliga vinden och båtens fart och kurs. De böjda pilarna visar schematiskt hur luften ändrar riktning vid seglet.'],
['Seglets kraft','02',2,'Den orange pilen visar luftens kraft på seglen. Lyftkraften verkar tvärs mot den skenbara vinden och luftmotståndet längs den. Tillsammans ger de både framåtdriv och sidkraft.'],
['Kölens roll','03',3,'När båten driver lite åt lä genom vattnet ger kölen en motkraft (blå). Den minskar avdriften. Den vita pilen visar den del av den orange kraften som driver båten framåt. De streckade hjälplinjerna visar hur segelkraften och kölkraften tillsammans ger den vita pilen i modellen. Vid jämn fart och kurs balanseras framåtdrivet av motståndet.']]],
['Slag och gipp','Följ först ett slag med fören genom vinden. Prova sedan en planerad gipp på öppet vatten i lugna förhållanden.','Steg',8,1,[
['Före slaget','01',1,'Du har vinden från babord. För att slå, lova – styr fören mot vinden.'],
['Genom vindögat','02',2,'Seglen fladdrar. Med tillräcklig fart tar du dig genom vindögat.'],
['Efter slaget','03',3,'Vinden kommer nu från styrbord. Skota focken på den nya läsidan.'],
['Före gippen','04',4,'Nytt exempel på slör. Kontrollera att det är fritt, förvarna besättningen och fördela skoten. Håll alla utanför båda bommarnas svepområden och fria från skoten.'],
['Ta hem skoten','05',5,'Fall av kontrollerat. Ta hem storskotet så att bommen får kort väg över. Här tar vi också hem mesanskotet. Hur mesanen hanteras beror på riggen.'],
['Aktern genom vinden','06',6,'Styr lugnt genom plattläns. Håll kontroll över båda bommarna med skoten. En okontrollerad gipp kan skada både besättning och rigg.'],
['Släpp ut kontrollerat','07',7,'När bommarna passerar mitten, släpp genast ut skoten under kontroll på den nya sidan. Byt också fockskot. Håll händerna borta från block och vinschar.'],
['Efter gippen','08',8,'Stabilisera kursen och trimma seglen på den nya slören. Vid ett slag passerar fören vindögat. Vid en gipp går aktern genom vinden.']]]]
let page=0,done=[]
try{
  const saved=JSON.parse(localStorage.segla||'[]')
  if(Array.isArray(saved))done=course.map((_,i)=>i).filter(i=>saved.includes(i))
}catch{}
const lessonSummaries=[
  'Prova olika vinklar mot vinden.',
  'Hitta rätt vinkel på storseglet.',
  'Utforska krafterna på seglet och kölen.',
  'Lär dig skillnaden mellan slag och gipp.'
]
const chapters=[
  ...course.map(([name],i)=>['lektion-'+(i+1),name]),
  ['delar','Båtens delar'],['kryss','Kryssegling'],['knopar','Knopskola'],
  ...modules.map(m=>[m.id,m.name])
]
let lastChapter=''
try{lastChapter=localStorage.getItem('seglarskola.senast')||''}catch{}
function rememberChapter(path){
  lastChapter=path
  try{localStorage.setItem('seglarskola.senast',path)}catch{}
}
const lessonValues=new Map()
try{
  const saved=JSON.parse(localStorage.getItem('seglarskola.reglage'))
  course.forEach((lesson,i)=>{
    const value=saved?.[i]
    if(Number.isInteger(value)&&value>=(i>=2?1:0)&&value<=lesson[3])lessonValues.set(i,value)
  })
}catch{}
function progress(){
  $('progress').innerHTML=`<i style="--done:${100*done.length/course.length}%"></i>${done.length} av ${course.length} klara`
  $('cards').innerHTML=course.map(([name],i)=>{
    const number=done.includes(i)?'<span class="complete" aria-label="Klar">✓</span>':`<span>0${i+1}</span>`
    return `<a href="#${chapters[i][0]}">${number}<span>${name}<span>${lessonSummaries[i]}</span></span></a>`
  }).join('')
  const remaining=course.findIndex((_,i)=>!done.includes(i))
  const last=chapters.find(([id])=>lastChapter.split('/')[0]==='#'+id)
  if(last){
    $('resume').href=lastChapter
    $('resume').textContent='Fortsätt · '+last[1]+' →'
    return
  }
  $('resume').href=remaining<0?'#delar':'#'+chapters[remaining][0]
  $('resume').textContent=remaining<0?'Till övningarna →':done.length?'Fortsätt kursen →':'Börja kursen →'
}
function icon(a){return '<svg width="38" height="38" viewBox="-20 -20 40 40"><path d="M-15 -17v11m-4 -4 4 4 4 -4" fill="none" stroke="#ef6233" stroke-width="2"/><g transform="rotate('+a+')"><path d="M0 -17Q-10 -5 -5 14H5Q10 -5 0 -17" fill="#e1edef" stroke="#16384b" stroke-width="1.6"/><path d="M0 -11V10L-5 5Z" fill="#15394d"/></g></svg>'}
function openLesson(i){
page=i
$('related').href=i===3?'#kryss':partPath(0,[0,5,9][i])
$('related').textContent=['Lär känna båtens delar →','Hitta bommen och storskotet →','Se kölen under vattenlinjen →','Öva på att kryssa →'][i]
let [name,intro,label,max,start,rows]=course[i]
$('number').textContent='Lektion 0'+(i+1)+' / 04'
$('title').textContent=name
$('intro').textContent=intro
$('label').textContent=label
range.min=i>=2?1:0
$('angleNote').hidden=i!==0
range.max=max
range.value=lessonValues.get(i)??start
const terms=[['Vindöga','Bidevind','Lovart','Lä'],['Skot','Bom','Mesan'],['Skenbar vind','Avdrift','Köl'],['Slag','Gipp','Lova']][i]
$('terms').replaceChildren(...terms.map(term=>{
  const button=document.createElement('button')
  button.textContent=term
  button.onclick=()=>{
    $('words').click()
    $('lookup').value=term
    $('lookup').oninput()
    for(const dt of document.querySelectorAll('#content dt')){
      dt.hidden=dt.nextElementSibling.hidden=dt.textContent!==term
    }
    $('matches').textContent='Ord i lektionen'
    $('lookup').select()
  }
  return button
}))
$('lessonLink').hidden=i!==1
$('lessonLink').href='#ketch/balans'
$('lessonLink').textContent='Undersök mesanens påverkan →'
$('scale').innerHTML=Array.from({length:i>=2?max:5},(_,k)=>'<span>'+(i>=2?k+1:Math.round(max*k/4)+'°')+'</span>').join('')
$('options').innerHTML=rows.map(([t,s,v],k)=>'<button onclick="choose('+v+')">'+(i===0?icon(v):'')+t+'<span>'+s+'</span></button>').join('')
draw()
}
function choose(v){
  range.value=v
  draw()
  if($('map').getBoundingClientRect().bottom<0){
    $('lesson').querySelector('.panel').scrollIntoView({block:'start'})
  }
}
$('next').onclick=()=>{
  if($('lesson').hidden||done.includes(page))return
  done.push(page)
  try{localStorage.segla=JSON.stringify(done)}catch{}
  progress()
}
$('reset').onclick=()=>choose(course[page][4])
range.oninput=draw
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
$('ticks').innerHTML=repeat(72,i=>'<path transform="rotate('+i*5+')" d="M0 -150v'+(i%3?5:11)+'" stroke="white" opacity=".85"/>')
$('ripples').innerHTML=repeat(270,i=>'<path transform="translate('+((i*137.43)%680-340)+' '+((i*i*31.7)%440-220)+') scale('+(0.35+i%7*.16)+')" d="M0 0q6 -3 12 0t12 0" fill="none" stroke="white" stroke-width="1.5" opacity="'+(.09+i%5*.045)+'"/>')
$('wake').innerHTML='<path fill="url(#foam)" opacity=".42" d="M-16 30L-65 330H65L16 30Z"/>'+repeat(120,i=>'<path d="M'+((i%2?1:-1)*(20+i*.51+8*Math.sin(i)))+' '+(25+i*2)+'l'+(i%2?6:-6)+' 18" stroke="white" opacity="'+(.6-i*.005)+'" stroke-width="2"/>')
$('map').insertAdjacentHTML('beforeend','<g id="forces" transform="translate(0 10)"></g>')
function draw(){
if(lessonValues.get(page)!==+range.value){
  lessonValues.set(page,+range.value)
  try{localStorage.setItem('seglarskola.reglage',JSON.stringify(Object.fromEntries(lessonValues)))}catch{}
}
let v=+range.value,a=[v,90,50,[0,50,0,-50,-135,-164,-180,164,135][v]][page],abs=Math.abs(a),sign=a<0?-1:1
$('map').setAttribute('aria-label','Ketch uppifrån. '+(a===0?'Fören mot vinden':abs===180?'Aktern mot vinden':'Vinden från '+(a>0?'babord':'styrbord')+', '+abs+' grader'))
document.querySelector('.wind').textContent=page===1||page===2?'↓ Skenbar vind':'↓ Sann vind'
let k=page===0?[1,40,70,110,160,181].findIndex(x=>v<x):page===1?v<30?0:v<=50?1:2:v-1
let row=course[page][5][k]
Array.from($('options').children).forEach((el,j)=>{el.classList.toggle('active',j===k);el.setAttribute('aria-pressed',j===k)})
$('feedback').innerHTML='<b>'+row[0]+'.</b> '+row[3]
$('value').textContent=v+(page<2?'°':' / '+range.max)
range.setAttribute('aria-valuetext',(page<2?v+' grader':'Steg '+v+' av '+range.max)+', '+row[0])
range.style.setProperty('--x',100*(v-range.min)/(range.max-range.min)+'%')
for(let id of ['wake','boat'])$(id).setAttribute('transform','rotate('+a+')')
$('wake').style.opacity=abs<40||page===1&&k!==1?0.12:1
$('noGo').style.display=page===0?'':'none'
const trim=abs<40?abs:Math.min(85,(abs-35)*.7+6)
const boom=page===3?({5:19,6:3,7:41}[v]??trim):trim
$('aftSail').setAttribute('transform','translate(0 39) rotate('+(-sign*boom)+') scale('+(-sign*(abs<40?.18:1))+' 1)')
for(let id of ['mainSail','jib']){
let main=id==='mainSail'
$(id).setAttribute('transform','translate(0 '+(main?-15:-72)+') rotate('+-sign*(main&&page===1?v:main?boom:(abs<40?trim:trim*.78))+') scale('+(abs<40||main&&page===1&&k===2?.18:1)*-sign*(main?.62:1)+' '+(main?.55:1)+')')}
let r=a*Math.PI/180
$('arc').setAttribute('d','M0 -151A151 151 0 0 '+(a<0?0:1)+' '+151*Math.sin(r)+' '+(-151*Math.cos(r)))
const physics=page===2
for(const id of ['bearingScale','bearingPointer','wake'])$(id).style.display=physics?'none':''
if(physics)$('boat').setAttribute('transform','rotate(50) scale(1.38)')
$('forces').innerHTML=physics?forceDiagram(v):''
}
function forceDiagram(step){
  if(step===1){
    const paths=['M-100 -144C-100 -24 -111 57 -207 125','M-42 -144C-42 -68 -67 12 -161 100','M104 -144C104 -27 43 70 -49 131','M159 -144C159 -15 84 90 13 145']
    return '<defs><marker id="flowHead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#125366"/></marker></defs>'+
      paths.map(d=>'<path d="'+d+'" stroke="#125366" stroke-width="5" fill="none" marker-end="url(#flowHead)"/>').join('')+
      '<text x="-245" y="-25">Lovart</text><text x="169" y="58">Lä</text>'
  }
  function vector(angle,length,color){
    const d='M0 0V-'+length+'m-12 15 12 -15 12 15'
    return '<g transform="rotate('+angle+')" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'" stroke="'+(color==='white'?'#12354a':'white')+'" stroke-width="12"/><path d="'+d+'" stroke="'+color+'" stroke-width="7"/></g>'
  }
  // 170 at 110° resolves into 85 along the heading and 147 across it.
  const balance=step===3?'<path d="M-95 -113L65 -55L160 58" stroke="#153c50" stroke-width="3" stroke-dasharray="7 7" fill="none"/>'+
    vector(-40,147,'#123c86')+vector(50,85,'white')+
    '<text x="-112" y="-100" text-anchor="end">Kölkraft</text><text x="91" y="-65">Framåtdriv</text>':''
  return balance+vector(110,170,'#d94310')+'<circle r="7" fill="#153c50" stroke="white" stroke-width="3"/><text x="111" y="99">Segelkraft</text>'
}
$('close').onclick=()=>modal.close()
$('words').onclick=()=>{
$('content').innerHTML='<h2>Ordlista</h2><input id="lookup" type="search" aria-label="Sök i ordlistan" placeholder="Sök efter ord eller förklaring"><select id="topic" aria-label="Ämne"></select><div id="matches" aria-live="polite"></div><dl>'+Object.entries({'Dubbelt halvslag om egen part':'Två halvslag i samma riktning kring linans egen långa del.',Rundtörn:'En extra tur runt exempelvis en stolpe för att få mer friktion.',Sidoljus:'Rött om babord och grönt om styrbord. Vartdera täcker 112,5° från rakt förut till 22,5° akter om tvärs.',Toppljus:'Vitt fartygsljus som täcker 225° föröver. Det visas bland annat av maskindrivna fartyg på väg.',Akterljus:'Vitt ljus som täcker 135° akterut, centrerat kring riktningen rakt akterut.',Ankarljus:'Vitt runtlysande ljus som visar att ett fartyg ligger till ankars. Antal och placering beror bland annat på fartygets längd.',Stackmoln:'Cumulus. Moln med tydliga konturer, rundade toppar och ofta en plan bas.',Bymoln:'Cumulonimbus. Högt moln som kan ge skurar, kraftiga vindbyar och åska.',Fallvind:'Luft som strömmar nedåt och kan sprida sig åt sidorna vid marken eller havsytan.','Verklig vind':'Vind utan bidraget från båtens egen rörelse. Jämför med skenbar vind.',Fartvind:'Vind som upplevs på grund av båtens rörelse. Den kommer rakt framifrån när du färdas rakt fram i vindstilla väder.',Block:'Beslag med en eller flera trissor som leder en lina.',Bukt:'En böjd del av en lina.',Tamp:'En ände av en lina. Ordet används också om en kort lina.',Knop:'En knut på en lina. Som fartmått är en knop en nautisk mil per timme, alltså 1,852 km/h.',Ketch:'Tvåmastad segelbåt med en högre stormast förut och en lägre mesanmast akterut, framför roderaxeln.',Bärga:'Ta ner ett segel.',Akter:'Båtens bakre del.',Babord:'Vänster sida när du ser framåt.',Bom:'Stången längs storseglets nederkant.',Falla:'Styra bort från vinden.',Fock:'Försegel framför masten.',För:'Båtens främre del.',Gipp:'Vända med aktern genom vinden.',Bidevind:'Segling med vinden snett framifrån.',Halvvind:'Segling med vinden ungefär tvärs in från sidan.',Slör:'Segling med vinden snett bakifrån.',Läns:'Segling med vinden ungefär akterifrån. Vid plattläns kommer den rakt bakifrån.',Avdrift:'Rörelse åt sidan genom vattnet, oftast mot lä.', 'Skenbar vind':'Vinden du upplever ombord när den verkliga vinden kombineras med fartvinden.',Köl:'Del under skrovet som motverkar avdrift.',Lova:'Styra närmare vinden.',Lä:'Sidan bort från vinden.',Lovart:'Sidan vinden kommer från.',Skot:'Lina som reglerar ett segels läge.',Slag:'Vändning med fören genom vinden.',Storsegel:'Huvudseglet akter om masten.',Styrbord:'Höger sida när du ser framåt.',Trim:'Inställning av segel och rigg.',Vindöga:'Riktningen rakt mot vinden.','Kryssa eller kryssegla':'Segla bidevind i sicksack mot ett mål i lovart genom att göra slag.',...extraWords,...Object.fromEntries(parts.map(([name,x,y,description])=>[name,description]))}).sort(([a],[b])=>a.localeCompare(b,'sv')).map(([t,d])=>'<dt>'+t+'</dt><dd>'+d+'</dd>').join('')+'</dl>'
const categories={
  'Vind och manövrer':'Stackmoln|Bymoln|Fallvind|Halsar|Lovgirig|Fallgirig|Krängning|Bidevind|Halvvind|Slör|Läns|Avdrift|Skenbar vind|Verklig vind|Fartvind|Lova|Falla|Lovart|Lä|Slag|Gipp|Vindöga|Kryssa eller kryssegla|Babord|Styrbord|Trim',
  'Rigg och segel':'Toppvant|Reva|Ketch|Stormast|Mesanmast|Mesan|Storsegel|Fock|Genua|Stående rigg|Förstag|Vant|Spridare|Akterstag|Akterlik|Lattficka|Bom|Mesanbom|Dirk|Kick|Skot|Storskot|Fall|Bärga|Rev|Revlina|Genuarulle|Lattor|Telltales|Skotråtta|Avlastare|Vinsch|Block|Windex',
  'Knopar och förtöjning':'Dubbelt halvslag om egen part|Rundtörn|Pålstek|Dubbelt halvslag|Åtta|Skotstek|Råbandsknop|Belägga på knap|Förtöjningslina|Fendrar|Förtamp|Aktertamp|Knap|Spring|Ankare|Ankarspel|Ankarkätting|Bukt|Tamp',
  'Navigation och styrning':'Kardinalmärke|Bäring|Djupgående|Kompass|Vindinstrument|Ekolod|Logg|Autopilot|Plotter|Ratt|VHF-radio|Motorreglage|Rorkult|Roder|Roderaxel|Navigationsbord|Knop',
  'Säkerhet':'MAYDAY|Livboj|Brandsläckare|Flytväst|Livflotte|Säkerhetssele|Livlina|Nödraket|Lanternor|Sidoljus|Toppljus|Akterljus|Ankarljus|Radarreflektor|Första hjälpen',
  'Motor och installationer':'Länspump|Färskvattentank|Inombordsmotor|Propelleraxel|Propeller|Bottenventil|Bordgenomföring|Batteribank|Landström|Septiktank|Bränsletank',
  'Skrov, däck och inredning':''
}
const topic=$('topic')
topic.add(new Option('Alla ämnen',''))
for(const label of Object.keys(categories))topic.add(new Option(label,label))
for(const term of document.querySelectorAll('#content dt')){
  term.dataset.topic=Object.keys(categories).find(key=>categories[key].split('|').includes(term.textContent))||'Skrov, däck och inredning'
}
topic.onchange=$('lookup').oninput=()=>{
  const query=$('lookup').value.trim().toLocaleLowerCase('sv')
  let count=0
  for(const dt of document.querySelectorAll('#content dt')){
    const dd=dt.nextElementSibling
    dt.hidden=dd.hidden=(topic.value!=="" && dt.dataset.topic!==topic.value)||!(dt.textContent+' '+dd.textContent).toLocaleLowerCase('sv').includes(query)
    if(!dt.hidden)count++
  }
  $('matches').textContent=count===0?'Inga träffar. Prova ett kortare ord eller välj Alla ämnen.':count===1?'1 träff':count+' träffar'
}
$('lookup').oninput()
modal.showModal();modal.scrollTop=0;$('lookup').focus()}
let hasGenoa=false,hasMizzen=true
function rig(){
  for(const [id,visible] of [[2,!hasGenoa],[13,hasGenoa],[12,hasMizzen],[19,hasMizzen]]){
    document.querySelectorAll('#yacht [data-part="'+id+'"]').forEach(el=>el.style.display=visible?'':'none')
  }
  $('genoa').textContent=hasGenoa?'Visa fock':'Visa genua'
  $('mizzen').textContent=hasMizzen?'Bärga mesanen':'Hissa mesanen'
}
$('genoa').onclick=()=>selectPart(hasGenoa?2:13)
$('mizzen').onclick=()=>{hasMizzen=!hasMizzen;selectPart(hasMizzen?12:14)}
const parts=[
['Stormast',421,72,'Den främre och högsta av ketchens två master bär storseglet. Jämför med den lägre mesanmasten längre akterut.'],
['Storsegel',319,216,'Det stora seglet bakom masten ger båten drivkraft. Du ändrar dess vinkel mot vinden med storskotet.'],
['Fock',481,247,'Förseglet framför masten bidrar till framåtdrivet och påverkar luftflödet runt storseglet. Du trimmar det med fockskoten.'],
['Förstag',491,159,'Förstaget är en vajer som går från masten till fören. Det hindrar masten från att falla bakåt. Akterstaget håller emot åt andra hållet. På många båtar sitter fockens framkant fast i förstaget.'],
['Bom',301,285,'Stången som sticker ut bakåt från masten håller ut storseglets nederkant. När bommen svänger följer seglet med.'],
['Storskot',258,323,'Linan mellan bommen och båten reglerar storseglets läge. När du drar in skotet kommer bommen närmare båtens mitt.'],
['Ruff',342,333,'Utrymmet under rufftaket ger skydd mot väder och vind. Här kan det finnas sovplatser och ett litet kök som kallas pentry.'],
['Skrov',409,370,'Båtens kropp tränger undan vatten och ger flytkraft. Formen påverkar hur lätt båten rör sig genom vattnet.'],
['Däck',510,326,'Ytan ovanpå skrovet ger besättningen en plats att röra sig på och hjälper till att hålla vatten ute.'],
['Köl',290,428,'Den här ketchen är långkölad. Skrovet övergår mjukt i kölen, som löper längs en stor del av båten. Den minskar avdriften åt lä. Barlasten långt ner i kölen hjälper båten att räta upp sig när den lutar.'],
['Roder',163,424,'Det rundade roderbladet sitter i kölens akterkant. Den mörka, sneda linjen visar roderaxeln. När du vrider rodret med ratten via styrsystemet ändrar vattnet riktning runt roderbladet. Kraften på bladet får båten att svänga.']
]
parts.push(
['Fall',428,126,'Ett fall är en lina som hissar ett segel och håller det uppe. Här ser du storfallet. Kom ihåg att fallet hissar och skotet styr seglets läge.'],
['Mesan',183,256,'Mesanen är seglet på mesanmasten. De korta stavarna vid seglets bakre kant kallas lattor. Den bidrar till framdriften och påverkar hur gärna båten vill lova. Prova att bärga seglet. Masten står kvar.'],
['Genua',464,256,'Genuan är ett försegel som överlappar storseglet och når akter om masten. Jämför med focken genom att växla mellan dem. Den större segelytan kan ge mer kraft i svag vind.'],['Mesanmast',232,155,'Ketchens lägre mast står mellan stormasten och roderaxeln. Den bär mesanen. När du bärgar mesanen tar du ner seglet men lämnar masten på plats.'])
initTour()
const legs=[
  [270,353,45,'Segla bidevind','Vinden kommer från babord. Styrbord är i lä. Följ den streckade kursen mot första vändningen.'],
  [345,278,45,'Påbörja slaget','Lova för att slå. Fören vrids mot vinden medan båten fortfarande har fart.'],
  [345,278,0,'Fullfölj slaget','I vindögat kommer vinden rakt framifrån. Seglet fladdrar. Fortsätt svängen tills seglet fyller på andra sidan.'],
  [345,278,-45,'Segla vidare','Nu är styrbord i lovart. Babord är fortfarande vänster när du ser framåt, men ligger nu i lä.'],
  [195,128,-45,'Slå igen','Målet ligger åt höger i bilden. Vilken sida blir lovart efter nästa slag?'],
  [195,128,0,'Fullfölj slaget','Fören passerar vindögat igen. Båtens fart hjälper den runt.'],
  [195,128,45,'Segla till mål','Babord är åter i lovart. Seglet har bytt sida och står ut åt styrbord i lä.'],
  [270,53,45,'Börja om','Du nådde målet med tre sträckor på bidevind och två slag. I verkligheten följer båten en båge i varje slag.']
]
let leg=0
function showLeg(n){
  leg=n
  const [x,y,a,action,detail]=legs[n]
  $('crossBoat').setAttribute('transform','translate('+x+' '+y+') rotate('+a+')')
  for(const sail of $('crossSail').children)sail.setAttribute('transform','translate(0 '+sail.dataset.y+') rotate('+(-a/3)+') scale('+(a?-Math.sign(a):.12)+' 1)')
  $('trail').setAttribute('d','M270 353'+(n>0?'L345 278':'')+(n>3?'L195 128':'')+(n===7?'L270 53':''))
  $('sides').innerHTML=[-1,1].map(s=>{
    const cx=x+s*101,cy=Math.max(32,Math.min(378,y+s*a*.75))
    return '<g transform="translate('+cx+' '+cy+')"><rect x="-53" y="-24" width="106" height="51" rx="12" fill="white"/><text fill="'+(s<0?'#ab3024':'#006648')+'">'+(s<0?'Babord':'Styrbord')+'</text><text y="19" fill="#15394d" font-size="15">'+(!a?'–':s*a<0?'Lovart':'Lä')+'</text></g>'
  }).join('')
  $('prevLeg').disabled=n===0
  $('nextLeg').textContent=action+' →'
  $('legInfo').innerHTML='<b>Steg '+(n+1)+' av '+legs.length+'.</b> '+detail
}
$('prevLeg').onclick=()=>showLeg(leg-1)
$('nextLeg').onclick=()=>showLeg((leg+1)%legs.length)
showLeg(0)

$('finish').onclick=$('review').onclick=()=>quiz()

function showChapter(){
  const [hash,caseId]=location.hash.split('/')
  const simulator=hash==='#simulator'
  const index=chapters.findIndex(([id])=>hash==='#'+id)
  const overview=index===-1&&!simulator
  const lesson=index>=0&&index<course.length
  const moduleIndex=modules.findIndex(m=>hash==='#'+m.id)
  const active=simulator?'simulator':overview?'overview':lesson?'lesson':moduleIndex>=0?'practice':chapters[index][0]
  for(const panel of document.querySelectorAll('main > section, #overview')){
    panel.hidden=panel.id!==active
  }
  $('home').setAttribute('aria-current',overview?'page':'false')
  $('pager').hidden=overview||simulator
  if(overview)progress()
  else if(index>=0)rememberChapter(hash)
  if(lesson)openLesson(index)
  if(hash==='#delar'){
    const viewIndex=tours.findIndex((tour,i)=>tour[3].some(([,ids])=>
      ids.some(id=>partPath(i,id)===location.hash)))
    if(viewIndex>=0){
      const ids=tours[viewIndex][3].flatMap(([,group])=>group)
      startView(viewIndex,ids.find(id=>partPath(viewIndex,id)===location.hash))
    }else startView(0,tours[0][4])
  }
  if(moduleIndex>=0)openModule(moduleIndex,caseId)
  if(!overview&&!simulator){
    const previous=chapters[index-1], next=chapters[index+1]
    $('prev').href=previous?'#'+previous[0]:'#lessons'
    $('prev').textContent='← '+(previous?previous[1]:'Kursöversikt')
    $('next').hidden=!next
    $('finish').hidden=!!next
    if(next){
      $('next').href='#'+next[0]
      $('next').textContent=next[1]+' →'
    }
  }
  if(modal.open)modal.close()
  document.title=(simulator?'Seglingssimulator':overview?'Kursöversikt':chapters[index][1])+' · Sannas Seglarskola'
  const heading=hash==='#fordjupning'?$('fordjupning'):$(active).querySelector('h1')
  heading.tabIndex=-1
  heading.focus({preventScroll:true})
  if(hash==='#fordjupning')heading.scrollIntoView()
  else window.scrollTo(0,0)
}
progress()
renderModules()
history.scrollRestoration='manual'
window.addEventListener('hashchange',showChapter)
showChapter()
