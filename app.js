const $=id=>document.getElementById(id), range=$('slider'), modal=document.querySelector('dialog')
const course=[
['Vind och kurs','Vinden blåser från bildens överkant mot ketchen. Vindvinkeln mäts mellan båtens längdriktning förut och riktningen mot vinden. Prova vad som händer nära det färgade området.','Vindvinkel',180,55,[
['Vindöga','0°',0,'Fören pekar rakt mot vinden. Seglen fladdrar. Båten kan glida vidare en stund men tappar fart.'],['För nära vinden','1–39°',25,'I den färgade sektorn kan vår båt inte hålla fart för segel. Fall av, alltså styr bort från vinden, tills seglen fyller.'],
['Bidevind','40–69°',45,'Vinden kommer snett framifrån. Skota hem seglen nära mitten. För att nå ett mål mot vinden behöver du kryssa i sicksack.'],
['Halvvind','70–109°',90,'Vinden kommer från sidan. Släpp ut seglen en bit så att de fortsätter att dra.'],
['Slör','110–159°',135,'Vinden kommer snett bakifrån. Släpp ut seglen mer än på halvvind.'],
['Läns','160–180°',180,'Vinden kommer bakifrån. Släpp ut storseglet långt. Vid plattläns kan storseglet skymma focken.']]],
['Segeltrim','Båten går på halvvind. Vinkeln mäts från båtens mittlinje. Ändra storskotet och jämför med mesanen, som behåller sitt trim. Gränserna gäller bara den här övningen.','Bommens vinkel',90,15,[
['För hårt skotat','0–29°',10,'Seglet står för nära mitten. Luftströmmen kan lossna på läsidan. Släpp ut skotet lite.'],
['Bra trim','30–50°',40,'Seglet drar bra i vårt exempel. På sjön kan du släppa ut tills framkanten börjar fladdra och sedan skota hem lite.'],
['För löst skotat','51–90°',78,'Seglet kan börja fladdra i framkanten och tappa kraft. Skota hem tills det fyller igen.']]],
['Aerodynamik','Hur kan båten gå snett mot vinden? Följ krafterna steg för steg. Pilarna visar riktningar ovanifrån, utan exakt skala.','Steg',3,1,[
['Luftströmmen','01',1,'Seglet böjer luftströmmen. Trycket blir oftast lägre på läsidan än på vindsidan. Den vind du känner ombord kallas skenbar vind. Den beror på den verkliga vinden och båtens fart och kurs. De böjda pilarna visar schematiskt hur luften ändrar riktning vid seglet.'],
['Seglets kraft','02',2,'Den orange pilen visar luftens kraft på seglen. Lyftkraften verkar tvärs mot den skenbara vinden och luftmotståndet längs den. Tillsammans ger de både framåtdriv och sidkraft.'],
['Kölens roll','03',3,'När båten driver lite åt lä genom vattnet ger kölen en motkraft (blå). Den minskar avdriften. Den vita pilen visar den del av den orange kraften som driver båten framåt. Räkna den bara en gång. Vid jämn fart och kurs balanseras framåtdrivet av motståndet.']]],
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
function progress(){
  $('progress').innerHTML=`<i style="--done:${100*done.length/course.length}%"></i>${done.length} av ${course.length} klara`
  $('cards').innerHTML=course.map(([name],i)=>{
    const number=done.includes(i)?'<span class="complete" aria-label="Klar">✓</span>':`<span>0${i+1}</span>`
    return `<a href="#${chapters[i][0]}">${number}<span>${name}<span>${lessonSummaries[i]}</span></span></a>`
  }).join('')
  const remaining=course.findIndex((_,i)=>!done.includes(i))
  $('resume').href=remaining<0?'#delar':'#'+chapters[remaining][0]
  $('resume').textContent=remaining<0?'Till övningarna →':done.length?'Fortsätt kursen →':'Börja kursen →'
}
function icon(a){return '<svg width="38" height="38" viewBox="-20 -20 40 40"><path d="M-15 -17v11m-4 -4 4 4 4 -4" fill="none" stroke="#ef6233" stroke-width="2"/><g transform="rotate('+a+')"><path d="M0 -17Q-10 -5 -5 14H5Q10 -5 0 -17" fill="#e1edef" stroke="#16384b" stroke-width="1.6"/><path d="M0 -11V10L-5 5Z" fill="#15394d"/></g></svg>'}
function openLesson(i){
page=i
$('related').href=i===3?'#kryss':'#delar'
$('related').textContent=['Lär känna båtens delar →','Hitta bommen och storskotet →','Se kölen under vattenlinjen →','Öva på att kryssa →'][i]
$('related').onclick=()=>{if(i<3)startView(0,[0,5,9][i])}
let [name,intro,label,max,start,rows]=course[i]
$('number').textContent='Lektion 0'+(i+1)+' / 04'
$('title').textContent=name
$('intro').textContent=intro
$('label').textContent=label
range.min=i>=2?1:0
$('angleNote').hidden=i!==0
range.max=max
range.value=start
$('scale').innerHTML=Array.from({length:i>=2?max:5},(_,k)=>'<span>'+(i>=2?k+1:Math.round(max*k/4)+'°')+'</span>').join('')
$('options').innerHTML=rows.map(([t,s,v],k)=>'<button onclick="choose('+v+')">'+(i===0?icon(v):'')+t+'<span>'+s+'</span></button>').join('')
draw()
}
function choose(v){range.value=v;draw()}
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
let v=+range.value,a=[v,90,50,[0,50,0,-50,-135,-164,-180,164,135][v]][page],abs=Math.abs(a),sign=a<0?-1:1
$('map').setAttribute('aria-label','Ketch uppifrån. '+(a===0?'Fören mot vinden':abs===180?'Aktern mot vinden':'Vinden från '+(a>0?'babord':'styrbord')+', '+abs+' grader'))
document.querySelector('.wind').textContent=page===1||page===2?'↓ Skenbar vind':'↓ Sann vind'
let k=page===0?[1,40,70,110,160,181].findIndex(x=>v<x):page===1?v<30?0:v<=50?1:2:v-1
let row=course[page][5][k]
Array.from($('options').children).forEach((el,j)=>{el.classList.toggle('active',j===k);el.setAttribute('aria-pressed',j===k)})
$('feedback').innerHTML='<b>'+row[0]+'.</b> '+row[3]
$('value').textContent=v+(page<2?'°':' / '+range.max)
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
function arrow(angle,color,len){return '<path transform="rotate('+angle+')" d="M0 0V-'+len+'m-8 9 8 -9 8 9" stroke="'+color+'" stroke-width="5" stroke-linecap="round" fill="none"/>'}
$('forces').innerHTML=page!==2?'':v===1?repeat(3,i=>'<path d="M'+(-38+i*24)+' -110q15 110 -40 170l1 -12m-1 12 12 -2" stroke="white" stroke-width="3" fill="none"/>'):arrow(110,'#ff5424',125)+(v===3?arrow(-40,'#124485',108)+'<g stroke="#12354a" stroke-width="9" stroke-linecap="round" fill="none"><path transform="rotate(50)" d="M0 0V-63m-8 9 8 -9 8 9"/></g>'+arrow(50,'white',63)+'<g fill="#12354a" font-size="17" font-weight="bold"><text x="64" y="-49">Framåtdriv</text><text x="-166" y="-90">Kölkraft</text><text x="81" y="67">Segelkraft</text></g>':'')
}
$('close').onclick=()=>modal.close()
$('words').onclick=()=>{
$('content').innerHTML='<h2>Ordlista</h2><input id="lookup" type="search" aria-label="Sök i ordlistan" placeholder="Sök efter ord eller förklaring"><select id="topic" aria-label="Ämne"></select><div id="matches" aria-live="polite"></div><dl>'+Object.entries({'Verklig vind':'Vind utan bidraget från båtens egen rörelse. Jämför med skenbar vind.',Fartvind:'Vind som upplevs på grund av båtens rörelse. Den kommer rakt framifrån när du färdas rakt fram i vindstilla väder.',Block:'Beslag med en eller flera trissor som leder en lina.',Bukt:'En böjd del av en lina.',Tamp:'En ände av en lina. Ordet används också om en kort lina.',Knop:'En knut på en lina. Som fartmått är en knop en nautisk mil per timme, alltså 1,852 km/h.',Ketch:'Tvåmastad segelbåt med en högre stormast förut och en lägre mesanmast akterut, framför roderaxeln.',Bärga:'Ta ner ett segel.',Akter:'Båtens bakre del.',Babord:'Vänster sida när du ser framåt.',Bom:'Stången längs storseglets nederkant.',Falla:'Styra bort från vinden.',Fock:'Försegel framför masten.',För:'Båtens främre del.',Gipp:'Vända med aktern genom vinden.',Bidevind:'Segling med vinden snett framifrån.',Halvvind:'Segling med vinden ungefär tvärs in från sidan.',Slör:'Segling med vinden snett bakifrån.',Läns:'Segling med vinden ungefär akterifrån. Vid plattläns kommer den rakt bakifrån.',Avdrift:'Rörelse åt sidan genom vattnet, oftast mot lä.', 'Skenbar vind':'Vinden du upplever ombord när den verkliga vinden kombineras med fartvinden.',Köl:'Del under skrovet som motverkar avdrift.',Lova:'Styra närmare vinden.',Lä:'Sidan bort från vinden.',Lovart:'Sidan vinden kommer från.',Skot:'Lina som reglerar ett segels läge.',Slag:'Vändning med fören genom vinden.',Storsegel:'Huvudseglet akter om masten.',Styrbord:'Höger sida när du ser framåt.',Trim:'Inställning av segel och rigg.',Vindöga:'Riktningen rakt mot vinden.','Kryssa eller kryssegla':'Segla bidevind i sicksack mot ett mål i lovart genom att göra slag.',...extraWords,...Object.fromEntries(parts.map(([name,x,y,description])=>[name,description]))}).sort(([a],[b])=>a.localeCompare(b,'sv')).map(([t,d])=>'<dt>'+t+'</dt><dd>'+d+'</dd>').join('')+'</dl>'
const categories={
  'Vind och manövrer':'Halsar|Lovgirig|Fallgirig|Krängning|Bidevind|Halvvind|Slör|Läns|Avdrift|Skenbar vind|Verklig vind|Fartvind|Lova|Falla|Lovart|Lä|Slag|Gipp|Vindöga|Kryssa eller kryssegla|Babord|Styrbord|Trim',
  'Rigg och segel':'Toppvant|Reva|Ketch|Stormast|Mesanmast|Mesan|Storsegel|Fock|Genua|Stående rigg|Förstag|Vant|Spridare|Akterstag|Akterlik|Lattficka|Bom|Mesanbom|Dirk|Kick|Skot|Storskot|Fall|Bärga|Rev|Revlina|Genuarulle|Lattor|Telltales|Skotråtta|Avlastare|Vinsch|Block|Windex',
  'Knopar och förtöjning':'Pålstek|Dubbelt halvslag|Åtta|Skotstek|Råbandsknop|Belägga på knap|Förtöjningslina|Fendrar|Förtamp|Aktertamp|Knap|Spring|Ankare|Ankarspel|Ankarkätting|Bukt|Tamp',
  'Navigation och styrning':'Kardinalmärke|Bäring|Djupgående|Kompass|Vindinstrument|Ekolod|Logg|Autopilot|Plotter|Ratt|VHF-radio|Motorreglage|Rorkult|Roder|Roderaxel|Navigationsbord|Knop',
  'Säkerhet':'MAYDAY|Livboj|Brandsläckare|Flytväst|Livflotte|Säkerhetssele|Livlina|Nödraket|Lanternor|Radarreflektor|Första hjälpen',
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
  $('matches').textContent=count===1?'1 träff':count+' träffar'
}
$('lookup').oninput()
modal.showModal();modal.scrollTop=0;lookup.focus()}
const questions=[
['Vinden kommer rakt från sidan. Hur seglar du?',['Slör','Halvvind','Bidevind'],1,'Halvvind betyder ungefär 90° mot vinden.'],
['Vilken lina styr storseglets vinkel?',['Storskotet','Fockskotet','Förtöjningslinan'],0,'Storskotet styr bommens och storseglets läge.'],
['Vad minskar avdriften åt lä?',['Masten','Bommen','Kölen'],2,'Vattnet ger kölen en kraft som motverkar avdriften.'],
['Du står vänd mot fören och vinden kommer från vänster. Vilken sida är i lovart?',['Babord','Styrbord'],0,'Babord är vänster och ligger här i lovart. Styrbord ligger i lä.'],
['Hur når du ett mål rakt mot vinden med segel?',['Seglar i vindögat','Kryssar på bidevind','Länsar'],1,'Segla bidevind på båda halsarna. Om det finns gott om plats kan två sträckor med ett enda slag räcka.'],
['Vad passerar genom vinden i ett slag?',['Aktern','Fören'],1,'Aktern passerar genom vinden vid en gipp.'],
['Var står mesanmasten på en ketch?',['Framför stormasten','Mellan stormasten och roderaxeln','Bakom roderaxeln'],1,'Den lägre mesanmasten står akter om stormasten men framför roderaxeln.'],
['Vilken lina hissar du seglet med?',['Skotet','Fallet'],1,'Fallet hissar seglet. Skotet styr seglets läge.'],
['Vad heter seglet på den mindre masten akter om stormasten?',['Genua','Fock','Mesan'],2,'Mesanen sitter på mesanmasten. Genuan är ett stort försegel.'],
['Vilken del vrider du för att styra båten genom vattnet?',['Kölen','Rodret','Bommen'],1,'Rodret ändrar vattenflödets riktning och får båten att svänga.'],
['Vad stöttar masten i sidled?',['Fallet','Vanten','Förstaget'],1,'Vanten går från masten till båtens båda sidor. Spridarna håller ut vanten från masten.'],
['Vad kallas stavarna som hjälper mesanseglet att hålla formen?',['Lattor','Spridare','Stag'],0,'Segellattorna sitter i fickor i seglet och stöttar akterliket, seglets bakre kant.'],
['Vilken knop kan hindra ett skot från att löpa ur ett block?',['Råbandsknop','Åtta','Dubbelt halvslag'],1,'Åttan är en stoppknop. Kontrollera att den är stor nog för öppningen.'],
['Vad passar en råbandsknop till?',['Binda om ett paket','Skarva en belastad bogserlina','Göra en fast ögla'],0,'Råbandsknopen är en bindknop. Den kan slå om och glida när två linor dras isär.'],
...modules.map(m=>[...m.quiz,m.name])
]
function quiz(i=0,score=0){
if(!modal.open)modal.showModal()
const box=$('content');modal.scrollTop=0
if(i===questions.length){box.innerHTML='<h2>'+score+' av '+questions.length+' rätt</h2><button onclick="quiz()">Försök igen</button>';return}
let [q,answers,key,why]=questions[i]
const topic=questions[i][4]??(i<3?'Vind och trim':i<6?'Manövrer':i<12?'Ketchen':'Knopar')
box.innerHTML='<small>'+topic+' · Fråga '+(i+1)+' av '+questions.length+'</small><h2>'+q+'</h2>'+answers.map(t=>'<button>'+t+'</button>').join('')
box.querySelectorAll('button').forEach((el,j)=>el.onclick=()=>{
box.querySelectorAll('button').forEach(b=>b.disabled=true)
box.children[key+2].style.background='#cceee4'
box.insertAdjacentHTML('beforeend','<p>'+(j===key?'Rätt! ':'Rätt svar är '+answers[key]+'. ')+why+'</p><button class="done">'+(i===questions.length-1?'Visa resultat':'Nästa fråga')+'</button>')
box.lastChild.onclick=()=>quiz(i+1,score+Number(j===key))})
}
$('test').onclick=()=>quiz()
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
  const hash=location.hash==='#knopar/palstek'?'#knopar':location.hash
  const index=chapters.findIndex(([id])=>hash==='#'+id)
  const overview=index===-1
  const lesson=!overview&&index<course.length
  const moduleIndex=modules.findIndex(m=>location.hash==='#'+m.id)
  const active=overview?'overview':lesson?'lesson':moduleIndex>=0?'practice':chapters[index][0]
  for(const panel of document.querySelectorAll('main > section, #overview')){
    panel.hidden=panel.id!==active
  }
  $('home').setAttribute('aria-current',overview?'page':'false')
  $('pager').hidden=overview
  if(lesson)openLesson(index)
  if(moduleIndex>=0)openModule(moduleIndex)
  if(!overview){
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
  document.title=(overview?'Kursöversikt':chapters[index][1])+' · Sannas Seglarskola'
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
