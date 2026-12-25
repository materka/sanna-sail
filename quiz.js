const seedQuestions=[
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
...modules.map(m=>[...m.quiz,m.name]),
['Vad kan en städformad molntopp och regnstråk under molnet tyda på?',['En säker period av svag vind','Ett bymoln med risk för kraftiga vindbyar'],1,'Ett välutvecklat bymoln kan få en utbredd topp. Vindbyar kan nå båten före regnet.','Navigation och väder']
]
// Each answer leads to the relevant illustration or situation.
const reviewTargets=[
  ['lektion-1','Känn igen halvvind'],['lektion-2','Justera storskotet'],['lektion-3','Förstå kölens sidkraft'],
  ['kryss','Skilj lovart från lä'],['kryss','Följ en kryss'],['lektion-4','Jämför slag och gipp'],
  ['delar/mesanmast','Hitta mesanmasten'],['delar/fall','Skilj fall från skot'],['delar/mesan','Hitta mesanen'],
  ['delar/roder','Se hur rodret styr'],['delar/vant','Följ vanten'],['delar/lattor','Se seglets lattor'],
  ['knopar/atta','Knyt en åtta'],['knopar/rabandsknop','Öva råbandsknopen'],
  ...modules.map(m=>({
    sakerhet:['sakerhet/person-overbord','Fördela uppgifterna vid person överbord'],
    ketch:['ketch/balans','Undersök lovgirighet'],
    sjovagsregler:['sjovagsregler/samma','Avgör vem som ska hålla undan'],
    hamn:['knopar/palstek','Knyt en fast ögla'],
    navigation:['simulator','Undersök skenbar vind']
  })[m.id]),
  ['navigation/moln','Jämför molnens form']
]

const bank=seedQuestions.map(([q,options,key,why,label],i)=>{
  const topic=label??(i<3?'Vind och trim':i<6?'Manövrer':i<12?'Ketchen':'Knopar')
  const [path,title]=reviewTargets[i]
  return {q,topic,path,title,why,answers:[options[key],...options.filter((_,j)=>j!==key)]}
})
function add(topic,path,title,rows){
  for(const [q,correct,b,c,why] of rows)bank.push({q,topic,path,title,why,answers:[correct,b,c]})
}

// Each row holds the prompt, correct answer, two alternatives and explanation.
add('Vind och trim','lektion-1','Prova vindvinklar',[
 ['Vad menas med vindögat?','Riktningen rakt mot vinden','Riktningen rakt med vinden','Gränsen mellan slör och läns','Med fören i vindögat tappar seglen sin drivkraft.'],
 ['Hur ändras vindvinkeln när du lovar från halvvind?','Den minskar','Den ökar','Den är oförändrad','Fören vrids närmare riktningen som vinden kommer från.']
])
add('Vind och trim','lektion-2','Jämför segeltrim',[
 ['Storseglet står för nära mitten i övningen. Vad provar du?','Släpper ut storskotet lite','Tar hem storskotet','Hissar mesanen högre','När du släpper ut kan bommen röra sig längre från mittlinjen.'],
 ['Vad betyder att skota hem?','Dra in skotet','Släppa ut skotet','Ta ner seglet','Med storskotet drar du då bommen närmare mitten i övningen.']
])
add('Vind och trim','lektion-3','Följ kraftpilarna',[
 ['Vilken del av segelkraften driver båten framåt?','Komponenten längs båten framåt','Komponenten tvärs över båten','Kraften rakt ned i kölen','Den vita pilen visar framåtdrivet som ingår i den totala segelkraften.'],
 ['Hur är lyftkraften riktad i förhållande till den skenbara vinden?','Vinkelrätt mot vinden','Längs vinden','Rakt mot vinden','Luftmotståndet verkar längs luftströmmen och lyftkraften tvärs mot den.']
])
add('Manövrer','lektion-4','Se slag och gipp',[
 ['Vilken del av båten passerar genom vinden vid en gipp?','Aktern','Fören','Kölen först','Vid gippen går båten genom plattläns och vinden byter sida akterifrån.'],
 ['Vad gör rorsmannen först i slaget från bidevind?','Lovar','Faller av till läns','Håller samma kurs','Att lova innebär att fören vrids mot vinden.'],
 ['Varför behöver båten fart inför slaget?','För att glida genom vindögat','För att hålla seglen fyllda i vindögat','För att slippa byta fockskot','Båten fortsätter en bit av sin rörelse även när seglen fladdrar.'],
 ['Vilken manöver för dig från slör till plattläns?','Falla av','Lova','Slå','När du faller av vrids fören längre från vinden.'],
 ['Vinden kommer från babord före ett lyckat slag. Varifrån kommer den efteråt?','Styrbord','Babord','Rakt akterifrån','När fören passerar vindögat byter vinden sida om båten.']
])
add('Manövrer','kryss','Följ kryssen',[
 ['Du tittar mot aktern. På vilken sida om dig ligger styrbord?','Till vänster','Till höger','Det beror på vinden','Styrbord är båtens högra sida när du tittar mot fören. Vänder du dig om byter du perspektiv.'],
 ['Vad kallas sidan bort från vinden?','Lä','Lovart','Alltid babord','Lovart är den sida vinden kommer från. Den motsatta sidan ligger i lä.'],
 ['Vad heter det när båten seglar snett mot vinden mellan två slag?','Bidevind','Slör','Läns','Vid kryss växlar båten mellan bidevind på vardera halsen.']
])
add('Knopar','knopar/egen-part','Följ linans väg',[
 ['Vad ligger halvslagen runt vid dubbelt halvslag om egen part?','Linans egen långa del','Två olika stolpar','En annan lös lina','Efter rundtörnen lägger du båda halvslagen kring den långa delen av samma lina.'],
 ['Hur läggs det andra halvslaget om egen part?','I samma riktning som det första','I motsatt riktning','Runt stolpen i stället','De båda halvslagen ska tillsammans bilda ett dubbelt halvslag på linan.']
])
add('Knopar','knopar/skotstek','Jämför skotstek och råbandsknop',[
 ['Vilken knop i kursen används för att skarva två linor?','Skotstek','Åtta','Pålstek','Skotsteken förenar två linor. Den grövre linan bildar bukten när tjockleken skiljer sig.'],
 ['Hur ligger de korta ändarna i kursens skotstek?','På samma sida','På motsatta sidor','Båda inne i en fast ögla','Följ den orange tampen under dess egen part och jämför med den blå kortänden.']
])
add('Säkerhet ombord','sakerhet/larma','Öva på att larma',[
 ['Vilket nummer ringer du vid sjönöd i Sverige?','112','114 14','1177','Ring 112 och begär sjöräddning. Var beredd att ange position och vad som hänt.'],
 ['Vilken VHF-kanal används för nödanrop med tal?','16','70','Väderkanalen','Kanal 16 används för tal. Kanal 70 är avsedd för digitala DSC-anrop.'],
 ['Vad betyder MAYDAY i ett radioanrop?','Allvarlig och överhängande fara med behov av omedelbar hjälp','En vanlig vädervarning','En begäran om båtplats','MAYDAY är nödsignalen vid radiotelefoni.'],
 ['Vilken uppgift hjälper sjöräddningen hitta er?','Er aktuella position','Hemmahamnens namn','Båtens byggår','Ange var ni finns, exempelvis med koordinater, och vad som hänt.']
])
add('Säkerhet ombord','sakerhet/person-overbord','Fördela uppgifterna',[
 ['Varför ska någon peka mot personen i vattnet hela tiden?','För att behålla visuell kontakt','För att mäta vindstyrkan','För att visa kurs mot hamnen','En person i vågorna är svår att upptäcka igen om man tappar kontakten.'],
 ['Vad sparar en vanlig MOB-knapp på plottern när den trycks in?','Båtens position vid trycket','Personens fortsatta rörelser','Avståndet till botten','Markeringen ger en utgångspunkt. Personen kan driva vidare, så håll uppsikt.']
])
add('Säkerhet ombord','sakerhet/dack','Se riskerna på däck',[
 ['Vilka bommar behöver besättningen hålla sig undan för vid gipp med stor och mesan?','Båda bommarna','Bara storbommen','Bara mesanbommen','Båda seglen kan gå över till andra sidan. Håll även undan från skoten.']
])
add('Säkerhet ombord','sakerhet/avgang','Förbered avgången',[
 ['Hur ska flytvästen sitta?','Anpassad till bäraren och ordentligt knäppt','Löst med öppna spännen','Löst över ena axeln','Använd rätt storlek och justera remmarna enligt tillverkarens anvisningar.']
])
add('Segla en ketch','ketch/balans','Undersök balansen',[
 ['Vad betyder fallgirig?','Båten vill vrida fören från vinden','Båten vill vrida fören mot vinden','Båten går precis rakt','En fallgirig båt vill falla av. Motsatsen är lovgirig.'],
 ['Vilket segel sitter längst akterut på kursens ketch?','Mesanen','Focken','Storseglet','Mesanen sitter på den lägre masten bakom stormasten.'],
 ['Vad kan ökad kraft i mesanen göra på bidevind i modellen?','Öka lovgirigheten','Flytta kraften längre förut','Ta bort all krängning','Mer segelkraft akterut kan vrida fören upp mot vinden.']
])
add('Segla en ketch','ketch/rev','Se hur ett rev fungerar',[
 ['Vad gör du när du tar ett rev?','Minskar seglets yta','Byter sida på vinden','Ökar seglets yta','En del av seglet tas in för att minska kraften i det.'],
 ['Vilken lina används för att sänka storseglet en bit vid vanlig bindrevning?','Storfallet','Fockskotet','Mesanskotet','Storfallet reglerar hur högt storseglet är hissat.']
])
add('Segla en ketch','ketch/kombination','Jämför segelkombinationer',[
 ['Storseglet är bärgat. Vilka segel kan fortfarande vara satta på vår ketch?','Fock och mesan','Storsegel och mesan','Fock och storsegel','Att bärga ett segel betyder att ta ner det. Andra segel kan fortfarande vara hissade.'],
 ['Vad skiljer genuan i kursen från den mindre focken?','Den överlappar storseglet i sidovyn','Den sitter på mesanmasten','Den saknar skot','Genuans skothorn når akter om stormasten på båten i bilden.']
])
add('Segla en ketch','ketch/vindtradar','Studera vindtrådarna',[
 ['Vad visar vindtrådarna på focken?','Luftströmmen nära seglets yta','Vattnets rörelse längs kölen','Båtens kurs över grund','Genom att jämföra trådarna på båda sidor får du hjälp att trimma seglet.']
])
add('Sjövägsregler','sjovagsregler/olika','Jämför olika halsar',[
 ['Två båtar för segel på olika halsar riskerar kollision på öppet vatten. Ingen är upphinnande. Vem håller undan?','Den med vinden från babord','Den med vinden från styrbord','Den med färst master','Vid olika halsar håller segelfartyget med vinden in från babord undan i den här situationen.'],
 ['En segelbåt använder motorn för framdrivning med seglen uppe. Hur räknas den enligt sjövägsreglerna?','Maskindrivet fartyg','Segelfartyg','Fartyg till ankars','När maskinen driver båten räknas den som maskindriven även om seglen är satta.'],
 ['Hur ska utkik hållas under gång?','Fortlöpande med syn, hörsel och alla tillgängliga lämpliga medel','Bara med plottern','Bara vid möten','God utkik behövs hela tiden för att upptäcka risker i tid.']
])
add('Sjövägsregler','sjovagsregler/upphinnande','Se en omkörning',[
 ['Du seglar ikapp en motorbåt rakt akterifrån och ska passera. Vem håller undan?','Du som är upphinnande','Motorbåten','Den mindre båten','Upphinnanderegeln gäller även när ett segelfartyg kör om ett maskindrivet fartyg.'],
 ['Hur länge måste den upphinnande båten hålla undan?','Tills den är helt förbi och klar','Tills båtarna är jämsides','Tills den ändrat kurs en gång','Ansvaret gäller under hela passagen.']
])
add('Sjövägsregler','sjovagsregler/lanternor','Jämför lanternorna',[
 ['Vilken färg har sidoljuset om babord?','Rött','Grönt','Vitt','Babords sidoljus är rött och styrbords är grönt.'],
 ['Vilken färg har ett akterljus enligt sjövägsreglerna?','Vitt','Grönt','Rött','Akterljuset lyser vitt över en sektor på 135 grader akterut.']
])
add('I hamn','hamn/spring','Se förtöjningen',[
 ['Vad begränsar ett spring längs bryggan framför allt?','Rörelse längs bryggan','Mastens rörelse i sidled','Våghöjden','Spring går snett längs båten och begränsar rörelse föröver eller akteröver.'],
 ['Ett spring går från fören till en punkt längre akterut på bryggan. Vad bromsar det?','Att båten rör sig framåt','Att båten rör sig bakåt','Att fören sjunker','När båten rör sig framåt ökar avståndet till fästet och linan sträcks.']
])
add('I hamn','hamn/sidvind','Se sidvind vid bryggan',[
 ['Var gör fendrarna mest nytta när båten ligger längs en brygga?','Mellan skrovet och bryggan i rätt höjd','Under kölen','Ovanpå ruffen','Fendrarna dämpar kontakten där skrovet annars skulle slå i bryggan.'],
 ['Vinden blåser från bryggan ut mot båten. Vart tenderar båten att driva utan förtöjning i stilla vatten?','Bort från bryggan','In mot bryggan','Rakt mot vinden','Vinden trycker båten mot lä, här ut från bryggan.']
])
add('I hamn','hamn/ankra','Undersök ankringen',[
 ['Vilket lodrätt avstånd används för att bedöma ankartågets längd?','Från botten till linans utgång på båten','Bara från vattenytan till däcket','Från masttoppen till vattenytan','Räkna med vattendjupet och höjden över vattnet där linan går ut.'],
 ['Varför behöver du svängrum när båten ligger för ett ankare?','Båten kan svänga när vind eller ström ändras','Kölen blir längre','Ankaret följer automatiskt med vinden','Kontrollera utrymmet runt båten även för andra vindriktningar.']
])
add('I hamn','hamn/knap','Se knap och ögla',[
 ['Vad är en knap på båten?','Ett beslag för att fästa en lina','En lös tamp','Ett litet försegel','Knapens horn används när du belägger linan.']
])
add('Navigation och väder','navigation/restid','Räkna på restiden',[
 ['Hur långt kommer du på en timme vid 5 knops fart över grund?','5 nautiska mil','5 kilometer','5 meter','En knop motsvarar en nautisk mil per timme.'],
 ['Du har 6 nautiska mil kvar och gör 4 knop rakt mot målet över grund. Hur lång tid tar det?','1 timme och 30 minuter','1 timme och 15 minuter','2 timmar','Dela sträckan 6 med farten 4. Det blir 1,5 timmar vid oförändrad fart.'],
 ['Hur lång är en nautisk mil?','1 852 meter','1 000 meter','10 000 meter','En nautisk mil är exakt 1 852 meter.']
])
add('Navigation och väder','navigation/avdrift','Jämför riktningar',[
 ['Vad beskriver kurs över grund?','Riktningen båten faktiskt förflyttar sig över botten','Vart fören pekar oavsett rörelse','Varifrån vinden kommer','Ström och avdrift kan göra att färdriktningen skiljer sig från riktningen fören pekar åt.'],
 ['Vad mäter en vanlig skrovmonterad logg med paddelhjul?','Fart genom vattnet','Fart över grund','Vindstyrka','Loggen mäter vattnets rörelse relativt skrovet. Strömmen påverkar farten över grund.']
])
add('Navigation och väder','navigation/sjobris','Läs om sjöbris',[
 ['Åt vilket håll blåser sjöbrisen nära marken en varm dag?','Från vattnet mot land','Från land ut över vattnet','Alltid mot norr','Land värms ofta snabbare än havet. Svalare luft kan strömma in från vattnet.']
])

// Figures are built from the same drawings as the lessons. Scope SVG IDs to the dialog.
function quizImage(svg,alt){
  return '<div class="quizImage" role="img" aria-label="'+alt+'">'+svg.replaceAll('id="','id="quiz-').replaceAll('url(#','url(#quiz-')+'</div>'
}
function partFigure(view,id,alt){
  const template=document.createElement('template')
  template.innerHTML=tours[view][2].trim()
  const svg=template.content.querySelector('svg')
  if(!view)svg.querySelector('[data-part="13"]').remove()
  for(const node of svg.querySelectorAll('[data-part]')){
    if(+node.dataset.part===id)node.classList.add('quizTarget')
    node.removeAttribute('data-part')
  }
  const [,x,y]=parts[id]
  svg.insertAdjacentHTML('beforeend','<g transform="translate('+x+' '+y+')" fill="none"><circle r="26" stroke="white" stroke-width="12"/><circle r="26" stroke="#ba3211" stroke-width="6"/></g>')
  return quizImage(svg.outerHTML,alt)
}
const partSets=[
 [0,[0,14,4],['Främre höga masten','Den lägre masten akterut','Stången under storseglet']],
 [0,[1,2,12],['Seglet bakom den höga masten','Seglet längst förut','Seglet på den lägre masten']],
 [0,[7,9,10],['Båtens yttre kropp','Den långa delen under skrovet','Styrbladet vid kölens akterkant']],
 [0,[3,16,15],['Vajern från masttoppen mot fören','Vajern från masttoppen mot aktern','Vindvisaren i masttoppen']],
 [1,[20,31,32],['Skydd längs båtsidan','Ringen intill aktern','Stegen vid aktern']],
 [1,[21,22,34],['Linan från fören snett framåt','Linan från aktern snett bakåt','Linan från fören snett akterut']],
 [1,[26,27,33],['Redskapet som får fäste i botten','Spelet längst fram på däck','Trumman intill sittbrunnen']],
 [2,[35,36,39],['Utrymmet längst förut','Sovplatsen akterut','Det gemensamma utrymmet i mitten']],
 [2,[38,40,42],['Köket','Golvet i ruffen','Pumpen under golvet']],
 [2,[44,45,46],['Motorn inne i båten','Axeln mellan motorn och propellern','Bladen utanför skrovet']],
 [3,[48,53,54],['Instrumentet överst på styrplatsen','Skärmen med sjökortet','Styrhjulet']],
 [3,[49,50,51],['Instrumentet med vindvinkeln','Instrumentet som visar djup','Instrumentet som visar fart i knop']]
]
for(const [view,ids,alts] of partSets){
  ids.forEach((id,i)=>{
    const [name,,,why]=parts[id]
    const path=partPath(view,id).slice(1)
    bank.push({q:'Vad heter den markerade delen?',answers:[name,...ids.filter(n=>n!==id).map(n=>parts[n][0])],
      why,topic:'Ketchen',path,title:'Utforska '+tours[view][0].toLowerCase(),figure:()=>partFigure(view,id,alts[i]),family:ids})
  })
}
const knotHints=['Två varv runt ett skaft med en sned part över ändarna','Två sammanflätade bukter med parallella ändar','En stoppknop med två motsatta böjar','En tamp går runt en blå bukt och under sin egen part','En fast ögla med en liten ögla runt två parter','Två slag kring linans egen långa del efter en rundtörn','En lina korsas över ett beslag med två horn']
for(const [i,knot] of knotFigures.entries()){
  const {name,path,svg,why}=knot
  bank.push({q:'Vilken knop eller beläggning ser du?',answers:[name,...[1,3].map(offset=>knotFigures[(i+offset)%knotFigures.length].name)],
    why,topic:'Knopar',path,title:'Följ linan steg för steg',figure:()=>quizImage(svg,knotHints[i])})
}
function windFigure(angle){
  const arrows=[60,135,210,285,360].map(x=>'<path transform="translate('+x+' 10)" d="M0 0v30m-7 -8 7 8 7 -8" fill="none" stroke="#144961" stroke-width="3"/>').join('')
  return quizImage('<svg viewBox="0 0 420 224" aria-hidden="true">'+arrows+
    '<g transform="translate(210 132)"><circle r="78" fill="#ffffff55" stroke="white" stroke-width="2"/><path d="M0 -78V78M-78 0H78" stroke="white" stroke-dasharray="4 4"/><g transform="rotate('+angle+')"><path d="M0 -62Q-28 -27 -14 46H14Q28 -27 0 -62Z" fill="#fffdf3" stroke="#15394d" stroke-width="3"/><path d="M-9 -21L0 -39L9 -21" fill="none" stroke="#cc4515" stroke-width="5"/><rect x="-10" y="12" width="20" height="25" rx="4" fill="#996843"/></g></g></svg>','Vind uppifrån. Vinkeln mellan fören och riktningen mot vinden är '+angle+' grader.')
}
for(const [angle,name,why] of [[0,'Vindöga','Fören pekar rakt mot vinden.'],[45,'Bidevind','Vinden kommer snett framifrån.'],[90,'Halvvind','Vinden kommer rakt från sidan.'],[135,'Slör','Vinden kommer snett bakifrån.'],[180,'Läns','Vinden kommer rakt akterifrån.']]){
  bank.push({q:'Vilket vindläge visar bilden?',answers:[name,...shuffled(['Slör','Bidevind','Halvvind','Läns','Vindöga'].filter(n=>n!==name)).slice(0,2)],
    why:why+' Den orange spetsen visar fören och pilarna visar vart luften blåser.',topic:'Vind och trim',path:'lektion-1',title:'Vrid båten mot vinden',figure:()=>windFigure(angle)})
}


// Draw without replacement. Give priority to questions not seen recently.
function shuffled(items){
  const copy=items.slice()
  for(let i=copy.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[copy[i],copy[j]]=[copy[j],copy[i]]
  }
  return copy
}
const topics=[...new Set(bank.map(item=>item.topic))]
const historyKey='seglarskola.fragor.v1'
let recent=[]
try{
  const saved=JSON.parse(localStorage.getItem(historyKey))
  if(Array.isArray(saved))recent=saved.filter(i=>Number.isInteger(i)&&bank[i])
}catch{}
function drawRound(){
  const selected=[]
  for(const topic of topics){
    const pool=shuffled(bank.filter(q=>q.topic===topic))
    pool.sort((a,b)=>recent.indexOf(bank.indexOf(a))-recent.indexOf(bank.indexOf(b)))
    const images=pool.filter(q=>q.figure)
    const written=pool.filter(q=>!q.figure)
    const first=images[0]
    if(first)selected.push(first)
    if(topic==='Ketchen')selected.push(images.find(q=>q.family!==first.family))
    // Two written questions per topic, except where extra drawings take a slot.
    const writtenCount=topic==='Ketchen'||topic==='Knopar'?1:2
    selected.push(...written.slice(0,writtenCount))
  }
  const ids=selected.map(q=>bank.indexOf(q))
  recent=recent.filter(i=>!ids.includes(i)).concat(ids)
  try{localStorage.setItem(historyKey,JSON.stringify(recent))}catch{}
  return selected
}
let questions=[],answersGiven=[],original=null
function startQuiz(items){
  const round=items||drawRound()
  original=items&&questions.length?(original||{questions,answersGiven}):null
  questions=shuffled(round).map(item=>{
    const answers=shuffled(item.answers)
    return {...item,answers,key:answers.indexOf(item.answers[0]),source:item}
  })
  answersGiven=[]
  quiz()
}
function restoreSummary(){
  questions=original.questions
  answersGiven=original.answersGiven
  original=null
  quiz()
}
function updateTestLabel(){
  $('test').textContent=questions.length&&answersGiven.length===questions.length?'Se resultat':answersGiven.length||original?'Fortsätt testet':'Kunskapstest'
}
function studyLink(i){
  const {path,title}=questions[i]
  return '<a class="reviewLink" href="#'+path+'">'+title+' →</a>'
}
function showSummary(box){
  const missed=questions.filter((q,i)=>answersGiven[i]!==q.key)
  box.innerHTML='<small>'+(original?'Repetition':'Kunskapstest')+'</small><h2>'+ (questions.length-missed.length)+' av '+questions.length+' rätt</h2>'+
    (missed.length?'<p>Repetera frågorna du missade eller öppna ett avsnitt nedan. Välj ”Se resultat” i menyn för att komma tillbaka.</p><button id="retryQuiz">Repetera missade frågor ('+missed.length+')</button>':'<p>Du svarade rätt på alla frågor i den här omgången.</p>')+
    (original?'<button id="originalQuiz">Till första resultatet</button>':'')+
    '<button id="restartQuiz">Gör ett nytt test · 20 frågor</button>'+
    topics.map(topic=>{
      const group=questions.filter(q=>q.topic===topic)
      if(!group.length)return ''
      const wrong=missed.filter(q=>q.topic===topic)
      return '<div class="summaryRow"><div><b>'+topic+'</b><span>'+(group.length-wrong.length)+' av '+group.length+'</span></div>'+
        wrong.map(q=>'<p><b>'+q.q+' '+q.answers[q.key]+'</b> '+q.why+'</p>'+studyLink(questions.indexOf(q))).join('')+'</div>'
    }).join('')+'<a class="simLink" href="#simulator">Utforska vinden i simulatorn →</a>'
  if(missed.length)$('retryQuiz').onclick=()=>startQuiz(missed.map(q=>q.source))
  if(original)$('originalQuiz').onclick=restoreSummary
  $('restartQuiz').onclick=()=>startQuiz()
}
function quiz(){
  if(!questions.length)return startQuiz()
  updateTestLabel()
  const box=$('content'),i=answersGiven.length
  if(i===questions.length)showSummary(box)
  else{
    const {q,topic,figure,answers,key,why}=questions[i]
    box.innerHTML='<small>'+(original?'Repetition · ':'')+topic+' · Fråga '+(i+1)+' av '+questions.length+'</small>'+
      '<h2>'+q+'</h2>'+(figure?figure():'')+answers.map(t=>'<button>'+t+'</button>').join('')
    const choices=box.querySelectorAll('button')
    choices.forEach((el,j)=>el.onclick=()=>{
      answersGiven.push(j)
      updateTestLabel()
      choices.forEach(b=>b.disabled=true)
      choices[key].classList.add('correctChoice')
      if(j!==key)el.classList.add('wrongChoice')
      box.insertAdjacentHTML('beforeend','<p id="answerInfo"><b>'+(j===key?'Rätt!':'Rätt svar är '+answers[key]+'.')+'</b> '+why+'</p>'+
        (j!==key?studyLink(i):'')+'<button class="done" aria-describedby="answerInfo">'+(i===questions.length-1?'Visa resultat':'Nästa fråga')+'</button>')
      const next=box.lastChild
      next.onclick=quiz
      next.focus({preventScroll:true})
      next.scrollIntoView({block:'nearest'})
    })
  }
  if(!modal.open)modal.showModal()
  modal.scrollTop=0
  const heading=box.querySelector('h2')
  heading.tabIndex=-1
  heading.focus({preventScroll:true})
}
$('content').addEventListener('click',e=>{
  const link=e.target.closest('a.reviewLink,a.simLink')
  if(!link)return
  modal.close()
  if(location.hash===link.hash)showChapter()
})
$('test').onclick=quiz
