// Each situation pairs a decision with an explanation and a hint for another attempt.
const modules=[
{
  id:'sakerhet',name:'Säkerhet ombord',cover:'mob',
  intro:'Öva med besättningen vid bryggan. Visa var livbojen, badstegen och första hjälpen-utrustningen finns. Öva på att få upp någon som inte kan klättra själv.',
  links:[
    ['Transportstyrelsen om flytvästar','https://www.transportstyrelsen.se/sv/sjofart/fritidsbatar/sjosakerhet/pa-sjon/anvand-flytvast/'],
    ['Om olyckan är framme','https://www.transportstyrelsen.se/sv/sjofart/fritidsbatar/sjosakerhet/pa-sjon/om-olyckan-ar-framme/'],
    ['Stockholmradios lathund för nödanrop','https://stockholmradio.se/wp-content/uploads/2017/09/Lathund-for-nodanrop.pdf']
  ],
  cases:[
    {
      title:'Före avgång',art:'vest',
      text:'Ni ska ut med en vuxen som inte kan simma. Kontrollera väder, utrustning och färdplan. Visa hur ni larmar. Alla tar på sig en passande flytväst och spänner den enligt anvisningarna.',
      ask:'Vilken väst väljer du till personen som inte kan simma?',
      options:['En tunn seglarväst','En räddningsväst med fast flytmaterial och krage'],key:1,
      hint:'En vanlig seglarväst kräver simkunnighet. Även uppblåsbara västar är avsedda för simkunniga.',
      why:'Välj en CE-märkt räddningsväst i rätt storlek för personen och farvattnet. Kontrollera passformen. En säkerhetssele med livlina fäst i avsedd fästpunkt kan minska fallrisken men ersätter inte flytvästen.'
    },{
      title:'Säkert på däck',art:'risk',
      text:'Storseglet och mesanen har var sin bom. Vid en gipp kan bommar och skot svepa över däcket. En belastad lina kan sträckas plötsligt. Kom överens om vem som gör vad innan ni manövrerar.',
      ask:'Var står du när skoten ska hanteras?',
      options:['Utanför bommarnas svep och linornas bukter','I en lös bukt intill vinschen'],key:0,
      hint:'En bukt kan dras åt kring en fot på ett ögonblick.',
      why:'Håll händerna borta från block och vinschtrumma. Linda aldrig linan runt handen. Säkra dig vid förflyttning och håll undan från linor som kan brista.'
    },{
      title:'Person överbord',art:'mob',
      text:'En person faller i vattnet och driver bort. Ropa ”Person överbord!” och kasta genast flythjälp nära personen. Ni är flera kvar. Fördela uppgifterna direkt så att insatser kan ske samtidigt.',
      ask:'Vad gör den som har ögonkontakt medan andra larmar och manövrerar?',
      options:['Går ner för att hämta torra kläder','Håller blicken på personen och pekar hela tiden'],key:1,
      hint:'Ett huvud försvinner snabbt bland vågorna. Även en sparad position kan bli inaktuell.',
      why:'Fortsätt peka. Någon annan markerar olycksplatsen med MOB på plottern om det går. Larma omedelbart vid sjönöd. Skepparen ansvarar för en kontrollerad återgång.'
    },{
      title:'Larma vid sjönöd',art:'radio',
      text:'Personen är i akut fara. I Sverige ringer ni 112 och begär sjöräddning. Uppge position, vad som hänt, antal personer och vilken hjälp som behövs. Ha en laddad mobil i vattentätt fodral lätt åtkomlig.',
      ask:'Vilken kanal används för talat MAYDAY på marin VHF?',
      options:['Kanal 16','Kanal 70'],key:0,
      hint:'Kanal 70 används för digitala DSC-anrop. Talat nödanrop sker på en annan kanal.',
      why:'Vid allvarlig och överhängande fara, säg MAYDAY tre gånger på kanal 16. Identifiera båten, uppge position, nödläge, hjälpbehov och antal personer. Följ nödanropskortet och lyssna efter svar. Öva utan att sända.'
    },{
      title:'Tillbaka ombord',art:'ladder',
      text:'Båten är tillbaka vid personen. Stoppa farten och håll propellern stilla och långt från personen. Säkra kontakt och använd den upptagningsplats ni har övat på.',
      ask:'Personen är för svag för badstegen. Vad behövs?',
      options:['Enbart en längre stege','En övad metod att lyfta eller dra upp personen'],key:1,
      hint:'En kall och utmattad person kan sakna kraft även på en bra stege.',
      why:'Använd avsedd räddningsutrustning enligt instruktionerna. Undvik att fler faller i. Kontrollera andning, skydda mot nedkylning och följ larmoperatörens råd. Öva upptagning med en docka under ledning.'
    }
  ],
  quiz:['Du ser en person falla överbord. Vad gör du direkt?',['Går ner till sjökortet','Ropar, håller uppsikt och ser till att flythjälp kastas'],1,'Fördela uppgifterna och larma genast vid sjönöd.']
},
{
  id:'ketch',name:'Segla en ketch',cover:'trim',
  intro:'Prova olika segel på vår långkölade ketch. Här seglar vi på halvvind. Bilderna visar tendenser. Båtens last, skrov, segel och trim påverkar hur just din båt reagerar.',
  links:[
    ['Sea Scout Manual om ketchens balans','https://www.scoutinghawaii.org/wp-content/uploads/2025/01/sea-scout-manual.pdf#page=136'],
    ['Seldéns rigghandbok','https://support.seldenmast.com/files/595-540-E.pdf'],
    ['Sjösportskolans seglarordlista','https://www.sjosportskolan.se/fritid/seglarordlista/']
  ],
  cases:[
    {
      title:'Mesan och balans',art:'trim',
      text:'Om båten vill svänga upp mot vinden är den lovgirig. Vill den falla av är den fallgirig. Jämför samma segelföring med och utan mesan. Titta på var seglens samlade kraft angriper.',
      ask:'Vad händer oftast om en välfylld mesan får dra mer?',
      options:['Kraften flyttas förut','Kraften flyttas akterut och båten kan vilja lova mer'],key:1,
      hint:'Mesanen sitter bakom storseglet. Tänk på hur en kraft i aktern vrider båten.',
      why:'Mer kraft akterut kan öka lovgirigheten. En lätt lovgirighet kan vara bra. Stort roderutslag för att hålla kursen bromsar båten och är skäl att se över trim och segelyta.'
    },{
      title:'När vinden ökar',art:'trim',
      text:'Välj starkare vind och jämför med samma segel i måttlig vind. När båten lutar åt sidan kallas det krängning. I en by kan både krängningen och trycket i rodret öka snabbt.',
      ask:'Båten lutar kraftigt och blir tung att styra i återkommande byar. Vad prioriterar du?',
      options:['Avlasta seglen och minska segelytan i god tid','Behålla fulla segel och styra emot alltmer'],key:0,
      hint:'Ett större roderutslag hjälper inte om rodret tappar greppet.',
      why:'Håll kontroll över kursen, avlasta kontrollerat och förbered revning tidigt. Att reva betyder att minska seglets yta. Ingen enskild vindstyrka passar alla båtar.'
    },{
      title:'Ta ett rev',art:'trim',
      text:'På en båt med bindrev förbereder ni besättningen och avlastar storseglet på en säker kurs. Säkra bommen enligt båtens rutiner. Sänk storfallet så att revets nya hörn kan fästas vid masten och dras ner och ut mot bommen.',
      ask:'Vad ska bära lasten när seglet är revat?',
      options:['De små banden mitt i seglet','Revets förstärkta hörn och avsedd revutrustning'],key:1,
      hint:'Små revband är till för att samla lös segelduk. De är inte konstruerade för segelkraften.',
      why:'Spänn upp fallet, kontrollera båda revhornen och trimma igen. Följ alltid båtens instruktioner. Rullsystem och andra revsystem fungerar annorlunda.'
    },{
      title:'Byt segelkombination',art:'trim',
      text:'Jämför revat storsegel med fock och mesan utan storsegel. Vissa ketcher går väl med enbart försegel och mesan. På andra kan balansen eller förmågan att kryssa bli sämre.',
      ask:'Hur bedömer du om kombinationen är lämplig?',
      options:['Provar under säkra förhållanden och följer fart, krängning och rodertryck','Väljer alltid största möjliga segelyta'],key:0,
      hint:'Det viktiga är att båten förblir styrbar, även i byarna.',
      why:'Se till att kunna manövrera med bibehållen kontroll. Pröva med erfaren skeppare och välj segel efter båt och förhållanden.'
    }
  ],
  quiz:['Vad betyder lovgirig?',['Båten vill svänga mot vinden','Båten vill svänga bort från vinden'],0,'När båten vill falla av är den fallgirig.']
},
{
  id:'sjovagsregler',name:'Sjövägsregler',cover:'cross',
  intro:'Du är den orange båten. Håll alltid utkik med syn, hörsel och alla lämpliga hjälpmedel. Anpassa farten och bedöm kollisionsrisken. Exemplen gäller båtar som ser varandra i god sikt.',
  links:[
    ['Transportstyrelsen om svenska sjövägsregler','https://www.transportstyrelsen.se/sv/sjofart/fritidsbatar/lagar-och-regler-for-fritidsbatar/sjosakerhet-for-fritidsbatforare/'],
    ['IMO om reglerna 5–9 och 12–18','https://www.imo.org/en/about/conventions/pages/colreg.aspx'],
    ['Sjöräddningssällskapet om trånga farleder','https://www.sjoraddning.se/artiklar/kom-inte-pa-kollisionskurs']
  ],
  cases:[
    {
      title:'Olika halsar',art:'cross',
      text:'Ni går båda för segel på öppet vatten. Avståndet minskar och bäringen till den blå båten är nästan oförändrad. Det finns risk för kollision. Du har vinden från babord, den blå från styrbord.',
      ask:'Vem ska väja enligt regel 12?',
      options:['Du som har vinden från babord','Den blå båten som har vinden från styrbord'],key:0,
      hint:'När segelbåtar har vinden från olika sidor väjer den med vinden in från vänster sett mot fören.',
      why:'Väj tidigt och tydligt med god marginal. Undvik att korsa framför den andra båten. Följ upp att avståndet verkligen blir säkert tills ni är helt förbi.'
    },{
      title:'Samma halsar',art:'same',
      text:'Båda seglar med vinden från babord. Din orange båt ligger längre upp mot vinden. Kurserna korsas med kollisionsrisk och ingen av båtarna är upphinnande.',
      ask:'Vem ska hålla undan?',
      options:['Den blå båten i lä','Din båt i lovart'],key:1,
      hint:'Följ vindpilarna. Vilken båt når vinden först?',
      why:'Vid samma halsar väjer lovartsbåten för läbåten. Den som ska hålla kurs och fart måste också ingripa om den väjande båten ensam inte längre kan undvika kollision.'
    },{
      title:'Upphinnande',art:'pass',
      text:'Du seglar ikapp en motorbåt rakt akterifrån. En upphinnande båt kommer från en riktning mer än 22,5° akter om tvärs på den andra båten. Är du osäker på om du är upphinnande ska du utgå från att du är det.',
      ask:'Vem väjer enligt regel 13?',
      options:['Motorbåten, eftersom du seglar','Du, tills du är helt förbi och klar'],key:1,
      hint:'Börja med att avgöra om någon kör om. Det är avgörande här.',
      why:'En upphinnande båt ska hålla undan oavsett framdrivning. Håll också utkik akterut efter båtar som närmar sig dig.'
    },{
      title:'Trång farled',art:'channel',
      text:'Ett fartyg kan bara navigera säkert inom den trånga farleden. Du vill korsa leden under segel. Framför stäven på ett stort fartyg kan du vara svår att upptäcka.',
      ask:'Hur undviker du att hindra fartygets passage?',
      options:['Avvakta på säkert vatten och korsa när det är fritt','Räkna med att fartyget ändrar kurs'],key:0,
      hint:'Ett stort fartyg kan vara bundet till det djupa vattnet i leden.',
      why:'En segelbåt får inte hindra ett fartyg som bara kan navigera säkert i den trånga farleden. Planera tidigt. Kontrollera djupet innan du går utanför leden.'
    }
  ],
  quiz:['Två segelbåtar på samma halsar riskerar att kollidera på öppet vatten. Ingen är upphinnande. Vem väjer?',['Båten i lä','Båten i lovart'],1,'Båten i lovart håller undan för den i lä.']
},
{
  id:'hamn',name:'I hamn',cover:'mooring',
  intro:'Planera innan ni närmar er bryggan. Bestäm vem som styr och vem som tar linorna. Häng ut fendrar och ordna fria tampar. Avbryt om läget blir osäkert.',
  links:[
    ['Öva pålstek i knopskolan','#knopar/palstek'],
    ['Belägga på knap steg för steg','https://www.animatedknots.com/cleat-hitch-knot-dock-line'],
    ['Sjöräddningssällskapet om förtöjning','https://www.sjoraddning.se/artiklar/sa-fortojer-du-baten']
  ],
  cases:[
    {
      title:'Sidvind vid bryggan',art:'dock',
      text:'Vinden trycker båten mot bryggan. Välj en fri plats med utrymme att avbryta. Närma er långsamt med styrfart, liten vinkel och fendrar i rätt höjd. Håll linor borta från propellern.',
      ask:'Båten driver in för snabbt. Hur skyddar ni besättningen?',
      options:['Tar emot med foten mellan båt och brygga','Håller alla innanför relingen och avbryter om det går säkert'],key:1,
      hint:'En tung båt kan klämma sönder en fot även vid låg fart.',
      why:'Låt fendrarna ta kontakten. Ingen ska hoppa i land eller försöka stoppa båten med kroppen. Om vinden i stället blåser från bryggan behöver ni planera hur första linan kommer i land.'
    },{
      title:'Förtampar och spring',art:'mooring',
      text:'Fören är åt höger. Förtampen går snett framåt, aktertampen snett bakåt. Ett spring är en längre lina längs båtsidan som begränsar rörelse i längsled.',
      ask:'Vilket spring sträcks om båten glider framåt?',
      options:['A, från fören till en punkt längre akterut','B, från aktern till en punkt längre förut'],key:0,
      hint:'Tänk att båten flyttar sig åt höger medan bryggans fästen står stilla. Vilken lina blir längre?',
      why:'Förspringet A bromsar rörelse framåt. Akterspringet B bromsar rörelse bakåt. Anpassa linorna efter vind, svall och förändrat vattenstånd.'
    },{
      title:'Ögla och knap',art:'cleat',
      text:'En pålstek ger en fast ögla. På en vanlig förtöjningsknap lägger du först linan runt foten från det bortre hornet och tar sedan åttor över hornen. Håll fingrarna fria. Följ båtens rutin för hur linan avslutas.',
      ask:'Vad gör du när linan belastas?',
      options:['Håller handen runt linan tätt intill knapen','Håller fingrarna borta från klämpunkter och står utanför bukter'],key:1,
      hint:'En lina som plötsligt sträcks kan dra in fingrar i beslaget.',
      why:'Låt beslaget bära lasten. Kontrollera att linan ligger säkert utan skav. Öva med lös lina först. Använd länkarna till knopskolan och knapen för att se momenten.'
    },{
      title:'Ankring',art:'anchor',
      text:'Kontrollera botten, djup, vindskiften och svängrum. Räkna höjden från botten till där linan lämnar båten, även vid högsta väntade vattenstånd. Välj längd efter ankare, lina eller kätting och förhållanden.',
      ask:'Hur vet du att ankaret håller?',
      options:['Belasta gradvis och följ positionen mot fasta referenser','Utgå från att det sitter när det når botten'],key:0,
      hint:'På sten eller tät vegetation kan ankaret glida utan att gräva ner sig.',
      why:'Kontrollera fästet och fortsätt hålla ankarvakt. Använd gärna ankarlarm som stöd. Tänk på att båten kan svänga runt ankaret när vinden vrider.'
    }
  ],
  quiz:['Vilken knop ger en fast ögla till förtöjning?',['Pålstek','Åtta','Råbandsknop'],0,'Pålsteken ger en ögla som inte dras åt som en snara.']
},
{
  id:'navigation',name:'Navigation och väder',cover:'marks',
  intro:'Öva med påhittade sjökort och väderdata. I verkligheten behöver du ett aktuellt sjökort och en uppdaterad prognos. Kontrollera alltid positionen mot det du ser omkring dig.',
  links:[
    ['Sjömärkesguiden','https://www.sjoraddning.se/artiklar/sjomarkesguiden'],
    ['SMHI om väder till havs','https://www.smhi.se/vader/vader-till-havs'],
    ['Sjöräddningssällskapets sjösäkerhetsskola','https://www.sjoraddning.se/sjosakerhet/sjosakerhetsskolan']
  ],
  cases:[
    {
      title:'Farledens riktning',art:'marks',
      text:'I Sverige gäller region A. I farledens utmärkningsriktning håller du röda sidomärken om babord och gröna om styrbord. Kontrollera riktningen i sjökortet. Här går den uppåt i bilden.',
      ask:'Du går tillbaka, mot utmärkningsriktningen. Var ska du ha det gröna märket?',
      options:['Om babord','Om styrbord'],key:0,
      hint:'Vänd dig i båtens färdriktning, nedåt i bilden. Vad finns nu på din vänstra sida?',
      why:'När du färdas åt motsatt håll byter märkena sida sett från båten. Den gröna pricken ligger nu om babord.'
    },{
      title:'Grund och djupkurvor',art:'shoal',
      text:'Ett nordmärke är svart över gult med båda konspetsarna uppåt. Passera norr om det. En djupkurva förbinder punkter med samma djup. Kontrollera enskilda grund, vattenstånd och marginal under kölen.',
      ask:'Djupet i kortet är 2,1 m. Vattnet står 0,4 m under kortets referensnivå. Båten sticker 1,8 m. Räcker djupet?',
      options:['Ja, kortet visar 2,1 m','Nej, det beräknade djupet är bara 1,7 m'],key:1,
      hint:'Dra bort det låga vattenståndet från sjökortets djup innan du jämför med djupgåendet.',
      why:'Här saknas redan 0,1 m utan säkerhetsmarginal. Välj en djupare väg. Räkna också med vågor, mätosäkerhet och båtens rörelser.'
    },{
      title:'Kompass och avdrift',art:'drift',
      text:'Kompassen visar hur fören pekar. GPS kan visa kursen över grund. Här är båda riktningarna omräknade till rättvisande nord. Du styr 000° men driver österut genom vind och ström.',
      ask:'GPS visar 015° över grund. Åt vilket håll behöver du i detta exempel korrigera för att följa en nordlig linje?',
      options:['Åt babord, västerut','Åt styrbord, österut'],key:0,
      hint:'Spåret går redan åt höger om den tänkta linjen.',
      why:'Korrigera mot driften om det finns fritt vatten och följ upp spåret. Vind kan ge avdrift genom vattnet. Ström flyttar hela vattenmassan. Missvisning och deviation påverkar dessutom kompassens visning.'
    },{
      title:'Sjöbris och vindbyar',art:'forecast',
      text:'På en solig dag kan land värmas snabbare än havet. Då kan sjöbris blåsa in från havet. I exempelprognosen ökar både medelvinden och byarna under eftermiddagen.',
      ask:'Besättningen är ovan och eftermiddagens byar överstiger vad ni tryggt klarar. Vad gör ni?',
      options:['Går ut enligt planen eftersom morgonen är lugn','Ändrar turen eller stannar i hamn'],key:1,
      hint:'En lugn morgon säger lite om vind och vågor på hemvägen.',
      why:'Kontrollera även vindriktning, vågor, sikt, åska och varningar. Planera skyddade alternativ och följ nya prognoser. En by är en kort vindökning. Sjöbris är en lokal vind som kan bestå i timmar.'
    }
  ],
  quiz:['Vad visar en vindvisare i masttoppen när båten rör sig?',['Den verkliga vindriktningen oberoende av fart','Den skenbara vindriktningen'],1,'Båtens rörelse påverkar vinden som segel och vindvisare möter.']
}
]

const solvedCases=new Set()
try{
  const saved=JSON.parse(localStorage.getItem('seglarskola.övningar')||'[]')
  if(Array.isArray(saved))saved.forEach(key=>solvedCases.add(key))
}catch{}
function caseKey(m,i){return m.id+'/'+i}
function renderModules(){
  let count=0,total=0
  $('modules').innerHTML=modules.map(m=>{
    const completed=m.cases.filter((_,i)=>solvedCases.has(caseKey(m,i))).length
    total+=m.cases.length
    count+=completed
    return `<a href="#${m.id}"><span aria-hidden="true">${practiceArt(m.cover)}</span>
      <b>${m.name}</b><span>${completed===m.cases.length?'✓ Klar':completed+' av '+m.cases.length+' situationer'}</span></a>`
  }).join('')
  $('practiceCount').textContent=count+' av '+total+' klara'
}

function openModule(index){
  const m=modules[index]
  $('moduleNumber').textContent='Fördjupning '+(index+1)+' av '+modules.length
  $('moduleName').textContent=m.name
  $('moduleIntro').textContent=m.intro
  $('references').innerHTML=m.links.map(([title,url])=>url.startsWith('#')
    ? `<a href="${url}">${title} →</a>`
    : `<a target="_blank" rel="noopener" href="${url}">${title} →</a>`).join('')
  $('situations').innerHTML=m.cases.map((c,i)=>
    `<button><span></span>${c.title}</button>`).join('')
  const tabs=Array.from($('situations').children)
  const updateTicks=()=>tabs.forEach((tab,i)=>{
    const done=solvedCases.has(caseKey(m,i))
    tab.firstElementChild.textContent=done?'✓':i+1
    tab.firstElementChild.setAttribute('aria-label',done?'Klar':String(i+1))
  })
  tabs.forEach((tab,i)=>tab.onclick=()=>loadCase(i,true))

  function loadCase(i,focus){
    const c=m.cases[i]
    updateTicks()
    tabs.forEach((tab,j)=>tab.setAttribute('aria-pressed',j===i))
    $('stepCount').textContent='Situation '+(i+1)+' av '+tabs.length
    $('caseName').textContent=c.title
    $('brief').textContent=c.text
    $('promptText').textContent=c.ask
    $('response').replaceChildren()
    $('advanceCase').hidden=true
    $('experiment').hidden=c.art!=='trim'
    if(c.art==='trim')setupTrim(i)
    else $('illustration').innerHTML=practiceArt(c.art)
    const choices=c.options.map((answer,j)=>{
      const button=document.createElement('button')
      button.textContent=answer
      button.onclick=()=>{
        const right=j===c.key
        button.className=right?'right':'retry'
        button.disabled=true
        $('response').innerHTML='<b>'+(right?'Rätt! ':'Försök igen. ')+'</b>'+(right?c.why:c.hint)
        if(right){
          choices.forEach(el=>el.disabled=true)
          solvedCases.add(caseKey(m,i))
          try{localStorage.setItem('seglarskola.övningar',JSON.stringify([...solvedCases]))}catch{}
          updateTicks()
          renderModules()
          const missing=m.cases.findIndex((_,j)=>!solvedCases.has(caseKey(m,j)))
          const following=m.cases.findIndex((_,j)=>j>i&&!solvedCases.has(caseKey(m,j)))
          const next=following<0?missing:following
          $('advanceCase').hidden=false
          $('advanceCase').textContent=next<0?'Klar · Kursöversikt →':next===i+1?'Nästa situation →':'Fortsätt öva →'
          $('advanceCase').onclick=()=>next<0?location.hash='fordjupning':loadCase(next,true)
        }
        const target=right?$('advanceCase'):$('response')
        if(target.getBoundingClientRect().bottom>innerHeight)target.scrollIntoView({block:'nearest'})
      }
      return button
    })
    $('decisions').replaceChildren(...choices)
    if(focus){
      $('caseName').focus({preventScroll:true})
      $('exercise').scrollIntoView({block:'start'})
    }
  }
  const first=m.cases.findIndex((_,i)=>!solvedCases.has(caseKey(m,i)))
  loadCase(Math.max(0,first),false)
}

function setupTrim(i){
  const state={main:['full','full','reef','none'][i],strong:i===1,mizzen:true}
  $('experiment').innerHTML=`
    <label>Storsegel<select id="mainsheet"><option value="full">Fullt</option><option value="reef">Revat</option><option value="none">Bärgat</option></select></label>
    <label>Mesan<select id="mizzenSail"><option value="set">Hissad</option><option value="down">Bärgad</option></select></label>
    <label>Vind<select id="breeze"><option value="normal">Måttlig</option><option value="strong">Starkare</option></select></label>
    <p id="balance" role="status"></p>`
  $('mainsheet').value=state.main
  $('breeze').value=state.strong?'strong':'normal'
  function update(){
    state.main=$('mainsheet').value
    state.mizzen=$('mizzenSail').value==='set'
    state.strong=$('breeze').value==='strong'
    $('illustration').innerHTML=practiceArt('trim',state)
    const area=state.main==='full'?'Ett fullt storsegel fångar mer vind än ett revat.':
      state.main==='reef'?'Ett rev minskar ytan och sänker storseglets tryckcentrum.':
        state.mizzen?'Fock och mesan delar på arbetet. Kontrollera balansen.':'Bara focken är hissad. Kraften ligger långt förut och båten kan bli fallgirig.'
    const balance=state.main==='none'?'':state.mizzen?'Mesanen bidrar med kraft akterut och kan öka lovgirigheten.':'Utan mesan flyttas kraften förut och lovgirigheten kan minska.'
    const wind=state.strong?'I starkare vind ökar risken för kraftig krängning.':'I måttlig vind blir krängningen oftast mindre med samma trim.'
    $('balance').textContent=[area,balance,wind].filter(Boolean).join(' ')
  }
  $('experiment').onchange=update
  update()
}
