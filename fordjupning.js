// Each situation pairs a decision with an explanation and a hint for another attempt.
const modules=[
{
  id:'sakerhet',name:'Säkerhet ombord',cover:'mob',
  intro:'Öva med besättningen vid bryggan. Visa var livbojen, badstegen och första hjälpen-utrustningen finns. Öva på att få upp någon som inte kan klättra själv.',
  links:[
    ['Transportstyrelsen om flytvästar','https://www.transportstyrelsen.se/sv/sjofart/fritidsbatar/sjosakerhet/pa-sjon/anvand-flytvast/'],
    ['Sjöfartsverket om larm till sjöräddningen','https://sjofartsverket.se/sv/sjo--och-flygraddning/sjo--och-flygraddningscentralen-jrcc/kontakta-sjo--och-flygraddningen/'],
    ['RYA om person överbord','https://www.rya.org.uk/water-safety/cold-water-shock-safety/man-overboard'],
    ['RYA om risker ombord','https://www.rya.org.uk/water-safety/first-aid-on-the-water/first-aid/'],
    ['Stockholmradios lathund för nödanrop','https://stockholmradio.se/wp-content/uploads/2017/09/Lathund-for-nodanrop.pdf']
  ],
  cases:[
    {
      id:'avgang',title:'Före avgång',art:'vest',
      text:'Ni ska ut med en vuxen som inte kan simma. Kontrollera väder, utrustning och färdplan. Visa hur ni larmar. Alla tar på sig en passande flytväst och spänner den enligt anvisningarna.',
      ask:'Vilken väst väljer du till personen som inte kan simma?',
      options:['En tunn seglarväst','En räddningsväst med fast flytmaterial och krage'],key:1,
      hint:'En vanlig seglarväst kräver simkunnighet. Även uppblåsbara västar är avsedda för simkunniga.',
      why:'Välj en CE-märkt räddningsväst med fast flytmaterial och krage för den som inte kan simma. Kontrollera viktintervall, passform och att västen är avsedd för de aktuella förhållandena. Kragen hjälper till att stödja huvudet.'
    },{
      id:'dack',title:'Säkert på däck',art:'risk',
      text:'Storseglet och mesanen har var sin bom. Vid en gipp kan bommar och skot svepa över däcket. En belastad lina kan sträckas plötsligt. Kom överens om vem som gör vad innan ni manövrerar.',
      ask:'Var står du när skoten ska hanteras?',
      options:['Utanför bommarnas svep och linornas bukter','I en lös bukt intill vinschen'],key:0,
      hint:'En bukt kan dras åt kring en fot på ett ögonblick.',
      why:'De röda fälten visar bommarnas svep. Även skoten kan röra sig utanför fälten. Håll fingrarna borta från blocken och från stället där linan går in på vinschen. Linda aldrig linan runt handen. Säkra dig vid förflyttning och håll undan från linor som kan brista.'
    },{
      id:'person-overbord',title:'Person överbord',art:'mob',
      text:'En person faller i vattnet och driver bort. Ropa ”Person överbord!” och kasta genast flythjälp nära personen. Ni är flera kvar. Fördela uppgifterna direkt så att insatser kan ske samtidigt.',
      ask:'Vad gör den som har ögonkontakt medan andra larmar och manövrerar?',
      options:['Går ner för att hämta torra kläder','Håller blicken på personen och pekar hela tiden'],key:1,
      hint:'Ett huvud försvinner snabbt bland vågorna. Även en sparad position kan bli inaktuell.',
      why:'Fortsätt peka medan någon annan larmar och skepparen manövrerar tillbaka. Om det går markerar en ledig person olycksplatsen med plotterns MOB-knapp. Den sparar en position. Den följer inte personen som driver i vattnet.'
    },{
      id:'larma',title:'Larma vid sjönöd',art:'radio',
      text:'Personen är i akut fara. I Sverige ringer ni 112 och begär sjöräddning. Berätta var ni är, vad som hänt, hur många som är i fara och vilken hjälp ni behöver. Uppge namn och telefonnummer. Ha en laddad mobil i vattentätt fodral lätt åtkomlig.',
      ask:'Vilken kanal används för talat MAYDAY på marin VHF?',
      options:['Kanal 16','Kanal 70'],key:0,
      hint:'Kanal 70 används för digitala DSC-anrop. Talat nödanrop sker på en annan kanal.',
      why:'Talat MAYDAY går på kanal 16 vid allvarlig och överhängande fara när omedelbar hjälp behövs. Kanal 70 är för digitala DSC-anrop. Följ nödanropskortet vid radion för hela anropet och lyssna efter svar. Öva utan att sända.'
    },{
      id:'ombord',title:'Tillbaka ombord',art:'ladder',
      text:'Närma er kontrollerat. Vid upptagningen ska båten ligga stilla i förhållande till personen. Skydda personen från propellern och kontrollera att den inte roterar. Säkra kontakt och använd den upptagningsplats ni har övat på.',
      ask:'Personen är för svag för badstegen. Vad behövs?',
      options:['Enbart en längre stege','En övad metod att lyfta eller dra upp personen'],key:1,
      hint:'En kall och utmattad person kan sakna kraft även på en bra stege.',
      why:'Använd den lyftutrustning ni har tränat med och säkra dem som hjälper till. En utmattad person kan behöva lyftas helt utan egen hjälp. Följ larmoperatörens instruktioner. Öva med en docka under erfaren ledning.'
    }
  ],
  quiz:['Du ser en person falla överbord. Vad gör du direkt?',['Går ner till sjökortet','Ropar, håller uppsikt och ser till att flythjälp kastas'],1,'Fördela uppgifterna och larma genast vid sjönöd.']
},
{
  id:'ketch',name:'Segla en ketch',cover:'trim',
  intro:'Prova olika segel på vår långkölade ketch. Här seglar vi på halvvind. Bilderna visar tendenser. Båtens last, skrov, segel och trim påverkar hur just din båt reagerar.',
  links:[
    ['US Sailing om vindtrådar','https://www.ussailing.org/news/jib-and-mainsail-trim-how-telltales-work/'],
    ['Sea Scout Manual om ketchens balans','https://www.scoutinghawaii.org/wp-content/uploads/2025/01/sea-scout-manual.pdf#page=136'],
    ['Seldéns rigghandbok','https://support.seldenmast.com/files/595-540-E.pdf'],
    ['Sea Scouts om rodertryck och segelbalans','https://www.seascouts.ie/wp-content/uploads/2019/03/Sea_Training_Manual.pdf#page=40'],
    ['North Sails om revning','https://www.northsails.com/blogs/north-sails-blog/how-to-reef-a-mainsail']
  ],
  cases:[
    {
      id:'balans',title:'Mesan och balans',art:'trim',
      text:'Om båten vill svänga upp mot vinden är den lovgirig. Vill den falla av är den fallgirig. Jämför samma segelföring med och utan mesan. Tänk på vilket segel som sitter längst akterut. Jämför rodertrycket som beskrivs under reglagen.',
      ask:'Vad händer oftast om en välfylld mesan får dra mer?',
      options:['Kraften flyttas förut','Kraften flyttas akterut och båten kan vilja lova mer'],key:1,
      hint:'Mesanen sitter bakom storseglet. Tänk på hur en kraft i aktern vrider båten.',
      why:'Mer kraft akterut kan öka lovgirigheten. En lätt lovgirighet kan vara bra. Stort roderutslag för att hålla kursen bromsar båten och är skäl att se över trim och segelyta.'
    },{
      id:'vind',title:'När vinden ökar',art:'trim',
      text:'Välj starkare vind och jämför med samma segel i måttlig vind. När båten lutar åt sidan kallas det krängning. I en by kan både krängningen och trycket i rodret öka snabbt.',
      ask:'Båten lutar kraftigt och blir tung att styra i återkommande byar. Vad prioriterar du?',
      options:['Avlasta seglen och minska segelytan i god tid','Behålla fulla segel och styra emot alltmer'],key:0,
      hint:'Ett större roderutslag hjälper inte om rodret tappar greppet.',
      why:'Håll kontroll över kursen, avlasta kontrollerat och förbered revning tidigt. Att reva betyder att minska seglets yta. Ingen enskild vindstyrka passar alla båtar.'
    },{
      id:'rev',title:'Ta ett rev',art:'trim',
      text:'På en båt med bindrev förbereder ni besättningen och avlastar storseglet på en säker kurs. Säkra bommen enligt båtens rutiner. Sänk storfallet så att revets nya hörn kan fästas vid masten och dras ner och ut mot bommen.',
      ask:'Vad ska bära lasten när seglet är revat?',
      options:['De små banden mitt i seglet','Revets förstärkta hörn och avsedd revutrustning'],key:1,
      hint:'Små revband är till för att samla lös segelduk. De är inte konstruerade för segelkraften.',
      why:'Revhornen vid masten och vid bommens akterände tar upp lasten. Små revband mitt i seglet ska bara samla upp lös duk. Kontrollera revhornen och fallspänningen, och trimma sedan igen. Följ alltid båtens instruktioner. Rullsystem och andra revsystem fungerar annorlunda.'
    },{
      id:'kombination',title:'Byt segelkombination',art:'trim',
      text:'Jämför revat storsegel med fock och mesan utan storsegel. Vissa ketcher går väl med enbart försegel och mesan. På andra kan balansen eller förmågan att kryssa bli sämre.',
      ask:'Hur bedömer du om kombinationen är lämplig?',
      options:['Provar under säkra förhållanden och följer fart, krängning och rodertryck','Väljer alltid största möjliga segelyta'],key:0,
      hint:'Det viktiga är att båten förblir styrbar, även i byarna.',
      why:'Se till att kunna manövrera med bibehållen kontroll. Pröva med erfaren skeppare och välj segel efter båt och förhållanden.'
    },{
      id:'vindtradar',title:'Läs fockens vindtrådar',art:'threads',
      text:'Ni håller samma kurs på bidevind. En kort tråd sitter på varje sida av focken nära framkanten. Här visas sidorna var för sig. Ändra fockskotet och följ trådarna.',
      ask:'Om tråden i lä fladdrar medan lovartstråden sträcks bakåt, vad provar du först på oförändrad kurs?',
      options:['Skota hem mer','Släppa ut fockskotet lite'],key:1,
      hint:'Leta efter läget där båda trådarna strömmar bakåt. Jämför med läget där skotet är för hårt.',
      why:'I det här exemplet är focken för hårt skotad. Släpp ut lite i taget och se om lätråden sträcks bakåt igen. Jämför även trådarna på olika höjd.'
    }
  ],
  quiz:['Vad betyder lovgirig?',['Båten vill svänga mot vinden','Båten vill svänga bort från vinden'],0,'När båten vill falla av är den fallgirig.']
},
{
  id:'sjovagsregler',name:'Sjövägsregler',cover:'cross',
  intro:'Du är den orange båten. Fartygen ser varandra i god sikt. Håll utkik med syn, hörsel och alla lämpliga hjälpmedel. Håll säker fart. Om du är osäker på kollisionsrisken ska du utgå från att den finns.',
  links:[
    ['Transportstyrelsen · TSFS 2009:44, bilaga 1','https://transportstyrelsen.se/TSFS/TSFS%202009_44k.pdf'],
    ['IMO om reglerna 5–9 och 12–18','https://www.imo.org/en/about/conventions/pages/colreg.aspx'],
    ['Sjöräddningssällskapet om trånga farleder','https://www.sjoraddning.se/artiklar/kom-inte-pa-kollisionskurs']
  ],
  cases:[
    {
      id:'olika',title:'Olika halsar',art:'cross',
      text:'Båda seglar utan motordrift på öppet vatten. Ingen är upphinnande. Avståndet minskar och bäringen till den blå båten är nästan oförändrad. Det finns risk för kollision. Du har vinden från babord, den blå från styrbord.',
      ask:'Vem ska väja enligt regel 12?',
      options:['Du som har vinden från babord','Den blå båten som har vinden från styrbord'],key:0,
      hint:'När segelbåtar har vinden från olika sidor väjer den med vinden in från vänster sett mot fören.',
      why:'Du har vinden från babord och ska hålla undan. Gör en tidig, tydlig manöver med god marginal. Följ upp tills båtarna är helt förbi varandra. Den blå båten ska till en början hålla kurs och fart.'
    },{
      id:'samma',title:'Samma halsar',art:'same',
      text:'Båda går enbart för segel på öppet vatten och har vinden från babord. Din orange båt ligger längre upp mot vinden. Kurserna korsas med kollisionsrisk och ingen av båtarna är upphinnande.',
      ask:'Vem ska hålla undan?',
      options:['Den blå båten i lä','Din båt i lovart'],key:1,
      hint:'Följ vindpilarna. Vilken båt når vinden först?',
      why:'Din båt ligger i lovart och ska hålla undan för båten i lä. Vid tillämpningen av regel 12 räknas sidan mittemot storseglet som lovart. På ketchen tittar du alltså på storseglet, inte på mesanen.'
    },{
      id:'upphinnande',title:'Upphinnande',art:'pass',
      text:'Du seglar ikapp en motorbåt rakt akterifrån. En upphinnande båt kommer från en riktning mer än 22,5° akter om tvärs på den andra båten. Är du osäker på om du är upphinnande ska du utgå från att du är det.',
      ask:'Vem väjer enligt regel 13?',
      options:['Motorbåten, eftersom du seglar','Du, tills du är helt förbi och klar'],key:1,
      hint:'Börja med att avgöra om någon kör om. Det är avgörande här.',
      why:'Du närmar dig akterifrån med tre knops högre fart. Du ska hålla undan även om bäringen ändras under omkörningen. Skyldigheten upphör först när du är helt förbi och klar.'
    },{
      id:'farled',title:'Trång farled',art:'channel',
      text:'Ett fartyg kan bara navigera säkert inom den trånga farleden. Du befinner dig på säkert vatten utanför leden och vill korsa den under segel. Framför stäven på ett stort fartyg kan du vara svår att upptäcka.',
      ask:'Hur undviker du att hindra fartygets passage?',
      options:['Avvakta på säkert vatten och korsa när det är fritt','Räkna med att fartyget ändrar kurs'],key:0,
      hint:'Ett stort fartyg kan vara bundet till det djupa vattnet i leden.',
      why:'Det avgörande är att fartyget bara kan framföras säkert i leden. Ge det utrymme i god tid. Korsa först när du kan göra det utan att hindra passagen och har kontrollerat övrig trafik och vattendjup.'
    },{
      id:'lanternor',title:'Lanternor i mörker',art:'lights',
      text:'Du ser en 13 meter lång ketch i god sikt efter solnedgången. Flytta din observationsplats runt båten. Jämför först de tre lägena rakt akterifrån och sedan från sidan.',
      ask:'Du ser bara ett vitt ljus. Kan du säkert avgöra att båten ligger till ankars?',
      options:['Ja, ett vitt ljus betyder alltid ankring','Nej, det kan också vara ett akterljus'],key:1,
      hint:'Välj Under segel och placera dig akter om båten. Jämför sedan med Till ankars från samma plats.',
      why:'Akterljuset täcker 135° och ankarljuset i exemplet syns runt hela horisonten. Även andra fartyg kan visa vitt ljus. Håll utkik och bedöm läget med alla tillgängliga hjälpmedel.'
    }
  ],
  quiz:['Två segelbåtar på samma halsar riskerar att kollidera på öppet vatten. Ingen är upphinnande. Vem väjer?',['Båten i lä','Båten i lovart'],1,'Båten i lovart håller undan för den i lä.']
},
{
  id:'hamn',name:'I hamn',cover:'mooring',
  intro:'Planera innan ni närmar er bryggan. Bestäm vem som styr och vem som tar linorna. Häng ut fendrar och ordna fria tampar. Avbryt om läget blir osäkert.',
  links:[
    ['Belägg en lina på knap','#knopar/knap'],
    ['Öva pålstek i knopskolan','#knopar/palstek'],
    ['Belägga på knap steg för steg','https://www.animatedknots.com/cleat-hitch-knot-dock-line'],
    ['Sjöräddningssällskapet om förtöjning','https://www.sjoraddning.se/artiklar/sa-fortojer-du-baten'],
    ['BoatUS om ankarlängd','https://prod-boatus-cd2.boatus.com/expert-advice/expert-advice-archive/2019/january/how-to-calculate-anchor-scope']
  ],
  cases:[
    {
      id:'sidvind',title:'Sidvind vid bryggan',art:'dock',
      text:'Vinden trycker båten mot bryggan. Välj en fri plats med utrymme att avbryta. Närma er långsamt med styrfart, liten vinkel och fendrar i rätt höjd. Håll linor borta från propellern.',
      ask:'Båten driver in för snabbt. Hur undviker ni klämskador?',
      options:['Tar emot med foten mellan båt och brygga','Håller alla innanför relingen och avbryter om det går säkert'],key:1,
      hint:'En tung båt kan klämma sönder en fot även vid låg fart.',
      why:'Låt fendrarna ta kontakten. Ingen ska hoppa i land eller försöka stoppa båten med kroppen. Om vinden i stället blåser från bryggan behöver ni planera hur första linan kommer i land.'
    },{
      id:'spring',title:'Förtampar och spring',art:'mooring',
      text:'Fören är åt höger. Förtampen går snett framåt, aktertampen snett bakåt. Ett spring är en längre lina längs båtsidan som begränsar rörelse i längsled.',
      ask:'Vilket spring sträcks om båten glider framåt?',
      options:['A, från fören till en punkt längre akterut','B, från aktern till en punkt längre förut'],key:0,
      hint:'Tänk att båten flyttar sig åt höger medan bryggans fästen står stilla. Vilken lina blir längre?',
      why:'När fören rör sig åt höger ökar avståndet till A:s fäste åt vänster. A bromsar därför rörelse framåt. B bromsar rörelse bakåt. Anpassa linorna efter vind, svall och förändrat vattenstånd.'
    },{
      id:'knap',title:'Ögla och knap',art:'cleat',
      text:'En pålstek ger en fast ögla. På en vanlig förtöjningsknap lägger du först linan runt foten från det bortre hornet och tar sedan åttor över hornen. Håll fingrarna fria. Följ båtens rutin för hur linan avslutas.',
      ask:'Vad gör du när linan belastas?',
      options:['Håller handen runt linan tätt intill knapen','Håller fingrarna borta från klämpunkter och står utanför bukter'],key:1,
      hint:'En lina som plötsligt sträcks kan dra in fingrar i beslaget.',
      why:'Låt beslaget bära lasten. Kontrollera att linan ligger säkert utan skav. Öva med lös lina först. Använd länkarna till knopskolan och knapen för att se momenten.'
    },{
      id:'ankra',title:'Ankring',art:'anchor',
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
    ['NOAA om sjömil och knop','https://oceanservice.noaa.gov/facts/nautical-mile-knot.html'],
    ['Sjömärkesguiden','https://www.sjoraddning.se/artiklar/sjomarkesguiden'],
    ['SMHI om väder till havs','https://www.smhi.se/vader/vader-till-havs'],
    ['Sjöfartsverket om referensnivåer','https://sjofartsverket.se/sv/tjanster/sjokortsprodukter/kopa-sjokort2/sjokort/referensnivaer/'],
    ['Garmin om kurs över grund','https://support.garmin.com/en-US/?faq=FdLroib5Zj6R7erenGgsx5'],
    ['SMHI om sjöbris','https://www.smhi.se/kunskapsbanken/meteorologi/vindfenomen/sjobris---en-sval-bris-soliga-sommardagar'],
    ['SMHI om stackmoln','https://www.smhi.se/kunskapsbanken/meteorologi/molnklassificering/cumulus---stackmoln'],
    ['SMHI om bymoln','https://www.smhi.se/kunskapsbanken/meteorologi/molnklassificering/cumulonimbus---bymoln']
  ],
  cases:[
    {
      id:'riktning',title:'Farledens riktning',art:'marks',
      text:'I Sverige gäller region A. I farledens utmärkningsriktning håller du röda sidomärken om babord och gröna om styrbord. Kontrollera riktningen i sjökortet. Här går den uppåt i bilden.',
      ask:'Du går tillbaka, mot utmärkningsriktningen. Var ska du ha det gröna märket?',
      options:['Om babord','Om styrbord'],key:0,
      hint:'Vänd dig i båtens färdriktning, nedåt i bilden. Vad finns nu på din vänstra sida?',
      why:'När du färdas åt motsatt håll byter märkena sida sett från båten. Den gröna pricken ligger nu om babord.'
    },{
      id:'djup',title:'Grund och djupkurvor',art:'shoal',
      text:'Ett nordmärke är svart över gult med båda konspetsarna uppåt. Passera norr om det. En djupkurva förbinder punkter med samma djup. Kontrollera enskilda grund, vattenstånd och marginal under kölen.',
      ask:'Djupet i kortet är 2,1 m. Vattnet står 0,4 m under kortets referensnivå. Båten sticker 1,8 m. Räcker djupet?',
      options:['Ja, kortet visar 2,1 m','Nej, det beräknade djupet är bara 1,7 m'],key:1,
      hint:'Dra bort det låga vattenståndet från sjökortets djup innan du jämför med djupgåendet.',
      why:'2,1 m − 0,4 m = 1,7 m. Efter avdrag för djupgåendet blir det 1,7 m − 1,8 m = −0,1 m. Det fattas alltså 10 cm redan utan säkerhetsmarginal. Välj en djupare väg. Räkna också med vågor, mätosäkerhet och båtens rörelser.'
    },{
      id:'avdrift',title:'Kompass och avdrift',art:'drift',
      text:'Kompassen visar hur fören pekar. GPS kan visa kursen över grund. Här är båda riktningarna omräknade till rättvisande nord. Du styr 000° men driver österut genom vind och ström.',
      ask:'GPS visar 015° över grund. Åt vilket håll behöver du i detta exempel korrigera för att följa en nordlig linje?',
      options:['Åt babord, västerut','Åt styrbord, österut'],key:0,
      hint:'Spåret går redan åt höger om den tänkta linjen.',
      why:'Spåret går 15° öster om nord. Styr mer åt väster om det finns fritt vatten och följ upp spåret. Den exakta korrigeringen beror på fart, vind och ström. Vind kan ge avdrift genom vattnet. Ström flyttar hela vattenmassan. Missvisning och deviation påverkar dessutom kompassens visning.'
    },{
      id:'sjobris',title:'Sjöbris och vindbyar',art:'forecast',
      text:'På en solig dag kan land värmas snabbare än havet. Då kan sjöbris blåsa in från havet. I exempelprognosen ökar både medelvinden och byarna under eftermiddagen.',
      ask:'Besättningen är ovan och eftermiddagens byar överstiger vad ni tryggt klarar. Vad gör ni?',
      options:['Går ut enligt planen eftersom morgonen är lugn','Ändrar turen eller stannar i hamn'],key:1,
      hint:'En lugn morgon säger lite om vind och vågor på hemvägen.',
      why:'Klockan 16 visar exemplet 9 m/s i medelvind och 15 m/s i byarna. Utgå från vad besättningen klarar även i byarna. Kontrollera också vågor, sikt, åska och varningar. Planera skyddade alternativ och följ nya prognoser. En by är en kort vindökning. Sjöbris är en lokal vind som kan bestå i timmar.'
    },{
      id:'restid',title:'Beräkna restiden',art:'distance',
      text:'På övningskortet är det 3 sjömil från A till B och 4 från B till C. Välj sträcka och ändra medelfarten över grund. En knop är en sjömil per timme.',
      ask:'Hur lång tid tar hela vägen via B med 4 knops medelfart över grund?',
      options:['1 timme och 45 minuter','1 timme och 15 minuter'],key:0,
      hint:'Dela 7 sjömil med 4 knop. Multiplicera delen efter decimaltecknet med 60 för att få minuter.',
      why:'7 ÷ 4 = 1,75 timmar. 0,75 × 60 = 45 minuter. Lägg till tid för stopp och marginal för ändrade förhållanden när du planerar en verklig tur.'
    },{
      id:'moln',title:'Läs molnen',art:'clouds',
      text:'Jämför tre exempel över samma kust. Titta på molnets höjd, topp och undersida. Bilderna visar en möjlig utveckling, inte en prognos för din tur.',
      ask:'Ett bymoln närmar sig men det regnar ännu inte vid båten. Kan vinden redan påverkas?',
      options:['Ja, luft som strömmar ut från skuren kan nå båten först','Nej, vinden ändras först när regnet når båten'],key:0,
      hint:'Välj Bymoln. Följ pilarna från regnet och ut över vattenytan.',
      why:'Luft som faller i en skur kan spridas längs havsytan. Vindbyar kan därför komma före regnet. Följ väderutvecklingen, sjöprognosen och varningarna. Om vädret blir för svårt för besättningen behöver ni ändra planen i god tid.'
    }
  ],
  quiz:['Vad visar en vindvisare i masttoppen när båten rör sig?',['Den verkliga vindriktningen oberoende av fart','Den skenbara vindriktningen'],1,'Båtens rörelse påverkar vinden som segel och vindvisare möter.']
}
]

// Original order, kept solely for importing progress saved before stable case IDs.
const oldCaseOrder={
  "sakerhet": [
    "avgang",
    "dack",
    "person-overbord",
    "larma",
    "ombord"
  ],
  "ketch": [
    "balans",
    "vind",
    "rev",
    "kombination"
  ],
  "sjovagsregler": [
    "olika",
    "samma",
    "upphinnande",
    "farled"
  ],
  "hamn": [
    "sidvind",
    "spring",
    "knap",
    "ankra"
  ],
  "navigation": [
    "riktning",
    "djup",
    "avdrift",
    "sjobris"
  ]
}
const solvedCases=new Set()
try{
  const saved=JSON.parse(localStorage.getItem('seglarskola.övningar')||'[]')
  if(Array.isArray(saved)){
    for(const entry of saved){
      if(typeof entry!=='string')continue
      const [group,key]=entry.split('/')
      const id=oldCaseOrder[group]?.[key]??key
      if(modules.some(m=>m.id===group&&m.cases.some(c=>c.id===id)))solvedCases.add(group+'/'+id)
    }
    localStorage.setItem('seglarskola.övningar',JSON.stringify([...solvedCases]))
  }
}catch{}
function caseKey(m,i){return m.id+'/'+m.cases[i].id}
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

const reading={
  vindtradar:[0,'Så läser du vindtrådar'],
  restid:[0,'Vad är en knop?'],
  avgang:[0,'Flytvästar och simkunnighet'],
  dack:[3,'Risker på däck'],
  'person-overbord':[2,'Hålla uppsikt och larma'],
  larma:[4,'Nödanropskort för VHF'],
  ombord:[2,'Ta upp en person ur vattnet'],
  olika:[0,'Regler 5–8, 12 a.1 och 16–17'],
  samma:[0,'Regler 12 a.2, 12 b och 16–17'],
  upphinnande:[0,'Regel 13 a–d'],
  lanternor:[0,'Regler 3, 20–21, 23, 25 och 30'],
  farled:[0,'Regler 8 f och 9 b, d'],
  balans:[3,'Segelbalans och rodertryck'],
  vind:[4,'När vinden ökar'],
  rev:[4,'Revhornen och revbanden'],
  kombination:[1,'Ketchens segelkombinationer'],
  sidvind:[3,'Förtöjning och fendrar'],
  spring:[3,'Linor vid bryggan'],
  knap:[2,'Belägga på en knap'],
  ankra:[4,'Mät höjden från botten till fören'],
  riktning:[1,'Sidomärken i svenska farvatten'],
  djup:[3,'Sjökortets referensnivå'],
  avdrift:[4,'Styrd kurs och kurs över grund'],
  sjobris:[5,'Så uppstår sjöbris'],
  moln:[7,'SMHI om bymoln och fallvindar']
}
function openModule(index,caseId){
  const m=modules[index]
  $('moduleNumber').textContent='Fördjupning '+(index+1)+' av '+modules.length
  $('moduleName').textContent=m.name
  $('moduleIntro').textContent=m.intro
  const internal=m.links.filter(([,url])=>url.startsWith('#'))
  const sources=m.links.filter(([,url])=>!url.startsWith('#'))
  $('references').innerHTML=internal.map(([title,url])=>'<a href="'+url+'">'+title+' →</a>').join('')+
    (sources.length?'<details><summary>Källor för avsnittet ('+sources.length+')</summary>'+
      sources.map(([title,url])=>'<a target="_blank" rel="noopener" href="'+url+'">'+title+' ↗</a>').join('')+'</details>':'')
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
    const path='#'+caseKey(m,i)
    if(location.hash!==path)history.replaceState(null,'',path)
    rememberChapter(path)
    const link=$('caseLink')
    const follow={
      'hamn/knap':['#knopar/palstek','Knyt en pålstek'],
      'hamn/spring':['#delar','Se springet på däck',()=>startView(1,tours[1][4]+14)],
      'ketch/balans':['#lektion-2','Jämför med storskotet'],
      'sjovagsregler/olika':['#kryss','Följ ett slag']
    }[caseKey(m,i)]
    link.hidden=!follow
    if(follow){
      link.href=follow[0]
      link.textContent=follow[1]+' →'
      link.onclick=follow[2]||null
    }
    updateTicks()
    tabs.forEach((tab,j)=>tab.setAttribute('aria-pressed',j===i))
    $('stepCount').textContent='Situation '+(i+1)+' av '+tabs.length
    $('caseName').textContent=c.title
    $('brief').textContent=c.text
    const source=reading[c.id]
    const reference=$('caseReference')
    reference.hidden=!source
    if(source){
      const [name,url]=m.links[source[0]]
      reference.textContent=source[1]+' ↗'
      reference.href=url
      reference.title=name
    }
    $('standOn').hidden=true
    $('standOn').open=false
    $('promptText').textContent=c.ask
    $('response').replaceChildren()
    $('advanceCase').hidden=true
    $('experiment').hidden=!['trim','distance','threads','lights','clouds'].includes(c.art)
    $('experiment').replaceChildren()
    if(c.art==='clouds')setupClouds()
    else if(c.art==='lights')setupLights()
    else if(c.art==='trim')setupTrim(c.id)
    else if(c.art==='threads')setupThreads()
    else if(c.art==='distance')setupDistance()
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
          $('standOn').hidden=!['olika','samma'].includes(c.id)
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
  const requested=m.cases.findIndex(c=>c.id===caseId)
  loadCase(requested<0?Math.max(0,first):requested,false)
}

const trimChoices=new Map()
function setupTrim(id){
  const initial={main:({rev:'reef',kombination:'none'})[id]||'full',strong:id==='vind',mizzen:true}
  const state=trimChoices.get(id)||{...initial}
  trimChoices.set(id,state)
  $('experiment').innerHTML=`
    <label>Storsegel<select id="mainsheet"><option value="full">Fullt</option><option value="reef">Revat</option><option value="none">Bärgat</option></select></label>
    <label>Mesan<select id="mizzenSail"><option value="set">Hissad</option><option value="down">Bärgad</option></select></label>
    <label>Vind<select id="breeze"><option value="normal">Måttlig</option><option value="strong">Starkare</option></select></label>
    <p id="balance" role="status"></p><button id="resetTrim">Återställ segel och vind</button>`
  function restore(){
    $('mainsheet').value=state.main
    $('mizzenSail').value=state.mizzen?'set':'down'
    $('breeze').value=state.strong?'strong':'normal'
    update()
  }
  $('resetTrim').onclick=()=>{Object.assign(state,initial);restore()}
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
  for(const control of $('experiment').querySelectorAll('select'))control.onchange=update
  restore()
}

function setupThreads(){
  const examples=[
    ['För löst','Lovartstråden fladdrar. Skota hem lite, alltså dra in fockskotet.'],
    ['Jämnt flöde','Båda trådarna strömmar bakåt. Luften följer seglet vid trådarna på båda sidor.'],
    ['För hårt','Lätråden fladdrar. Släpp ut skotet lite och se om flödet blir jämnare.']
  ]
  $('experiment').innerHTML='<div class="lab"><div class="labChoices" role="group" aria-label="Fockskot">'+examples.map(([label])=>'<button>'+label+'</button>').join('')+'</div><p id="threadNote" role="status"></p></div>'
  const buttons=Array.from($('experiment').querySelectorAll('button'))
  function change(index){
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
    $('threadNote').textContent=examples[index][1]
    $('illustration').innerHTML=`<svg viewBox="0 0 560 260" role="img" aria-label="${examples[index][1]}" font-size="21" font-weight="bold" fill="#16374a" text-anchor="middle">
      <rect width="560" height="260" fill="#b5e3e1"/>
      <text x="280" y="31">Luftens riktning längs seglet →</text>
      ${['Lovart','Lä'].map((side,i)=>{
        const loose=i===0?index===0:index===2
        return `<g transform="translate(${12+272*i} 47)">
          <rect width="264" height="200" rx="14" fill="#fffdf3"/>
          <path d="M66 3L20 197M73 3L27 197M45 115L260 134" stroke="#9eafb5" fill="none" stroke-width="2"/>
          <text x="150" y="35">${side}</text>
          <circle cx="78" cy="99" r="6"/>
          <path d="${loose?'M78 99q39 -57 60 -17t43 -12':'M78 99Q133 95 208 101'}" fill="none" stroke="${i?'#136f88':'#d34c20'}" stroke-linecap="round" stroke-width="8"/>
          <text x="145" y="175" font-size="18">${loose?'Fladdrar':'Strömmar bakåt'}</text></g>`
      }).join('')}</svg>`
  }
  buttons.forEach((b,i)=>b.onclick=()=>change(i))
  change(0)
}

function setupDistance(){
  const routes=[['A–B',3],['B–C',4],['A–B–C',7]]
  let leg=2
  $('experiment').innerHTML=`<div class="lab">
    <div class="labChoices" role="group" aria-label="Välj sträcka">${routes.map(([name])=>'<button>'+name+'</button>').join('')}</div>
    <label for="passageSpeed">Fart över grund <output id="speedText"></output></label>
    <input id="passageSpeed" type="range" min="0" max="10" value="5" step="0.5">
    <p id="duration" role="status"></p></div>`
  const buttons=Array.from($('experiment').querySelectorAll('button'))
  const format=n=>n.toLocaleString('sv-SE',{maximumFractionDigits:3})
  function calculate(){
    const speed=Number($('passageSpeed').value)
    const miles=routes[leg][1]
    $('passageSpeed').style.setProperty('--x',speed*10+'%')
    $('speedText').textContent=format(speed)+' knop'
    if(!speed){
      $('duration').textContent='Vid 0 knop kommer båten inte framåt längs sträckan. Öka farten för att beräkna tiden.'
      return
    }
    const hours=miles/speed
    const minutes=Math.round(hours*60)
    const fraction=hours-Math.floor(hours)
    const sign=Math.abs(hours*1000-Math.round(hours*1000))<1e-8?'=':'≈'
    $('duration').innerHTML=`<b>${Math.floor(minutes/60)} h ${minutes%60} min</b> · ${routes[leg][0]}<br>${miles} sjömil ÷ ${format(speed)} knop ${sign} ${format(hours)} h.`+
      (fraction>0?`<br>Minuterna får du genom att multiplicera decimaldelen med 60. Här blir det ${format(fraction)} × 60 ≈ ${minutes%60} min.`:'')
  }
  function selectLeg(i){
    leg=i
    buttons.forEach((button,j)=>button.setAttribute('aria-pressed',j===i))
    $('illustration').innerHTML=`<svg viewBox="0 0 560 260" role="img" aria-label="Fiktivt övningskort. Vald sträcka ${routes[i][0]}, ${routes[i][1]} sjömil." font-size="21" font-weight="bold" fill="#14394d">
      <rect width="560" height="260" fill="#bee6eb"/>
      <path d="M0 0H147L127 39L72 56L67 99L0 123Z M560 131L472 165L456 208L365 260H560Z M215 0H367Q373 45 286 66L234 38Z" fill="#f3dcac" stroke="#997953" stroke-width="2"/>
      <path d="M84 197L234 197" stroke="${i===1?'#63969e':'#bf421c'}" stroke-width="6"/>
      <path d="M234 197L394 77" stroke="${i===0?'#63969e':'#bf421c'}" stroke-width="6"/>
      <g fill="#fff" stroke="#16384b" stroke-width="4"><circle cx="84" cy="197" r="9"/><circle cx="234" cy="197" r="9"/><circle cx="394" cy="77" r="9"/></g>
      <text x="76" y="236">A</text><text x="227" y="236">B</text><text x="389" y="52">C</text>
      <text x="115" y="177">3 sjömil</text><text x="334" y="151">4 sjömil</text>
      <text x="16" y="31" font-size="17">Övningskort</text>
      <path d="M455 55v8h50v-8" stroke="#14394d" stroke-width="3" fill="none"/><text x="450" y="44" font-size="16">1 sjömil</text>
      </svg>`
    calculate()
  }
  buttons.forEach((b,i)=>b.onclick=()=>selectLeg(i))
  $('passageSpeed').oninput=calculate
  selectLeg(2)
}
