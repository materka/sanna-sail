// Fixed coordinates keep course lines, marks and labels aligned at every screen size.
function practiceArt(kind,settings={}){
  const ink='#14394d',orange='#d34921',blue='#116987',cream='#fff9eb',sea='#a6deda'
  const path=(d,fill='none',stroke=ink,w=3,extra='')=>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" ${extra}/>`
  const circle=(x,y,r,fill=cream,stroke=ink,w=3)=>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`
  const label=(x,y,t,size=21,color=ink)=>
    `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="middle" font-weight="bold">${t}</text>`
  const rect=(x,y,w,h,fill,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
  const arrow=(x,y,a,l,c=ink,dash=false)=>`<g transform="translate(${x} ${y}) rotate(${a})">`+
    path('M0 0V-'+l,'none',c,4,dash?'stroke-dasharray="8 8"':'')+
    path('M-8 '+(12-l)+'L0 -'+l+'l8 12','none',c,4)+'</g>'
  const boat=(x,y,a,c=orange,z=1,moving=true)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${z})">`+
    (moving?path('M-14 40l-9 24m36-24 10 24M0 40v18','none','#f8fffa',4):'')+
    path('M0-51Q-30-13-17 42Q0 48 17 42Q30-13 0-51Z',c)+
    path('M0-38Q-17-7-12 12H12Q17-7 0-38',cream,cream,1)+
    rect(-10,19,20,16,'#ffe0ae',3)+circle(0,-1,4,ink)+'</g>'
  // Local x is starboard. The main boom points to leeward.
  const sailingBoat=(x,y,heading,side,color=orange)=>boat(x,y,heading,color)+
    `<g transform="translate(${x} ${y}) rotate(${heading}) scale(${side} 1)">`+
    path('M0 -7Q22 4 14 29Z',cream,ink,2)+line('M0 -7L14 29',ink)+'</g>'
  const wind=label(54,34,'Vind')+[23,54,85].map(x=>arrow(x,44,180,33)).join('')
  const ripples=Array.from({length:36},(_,i)=>path('M'+(i*137%558)+' '+(i*53%253)+'q11 -4 22 0t22 0','none','#c4eeeb',2)).join('')
  const ring=(x,y)=>circle(x,y,37,cream,ink,2)+circle(x,y,27,'none','#ed6232',18).replace('/>',' stroke-dasharray="20 22.41"/>')+circle(x,y,17,sea,ink,2)
  const pier=rect(0,0,560,46,'#d7ae7a')+Array.from({length:14},(_,i)=>path('M'+i*41+' 0v46','none','#b68d5e',2)).join('')+path('M0 45h560')
  const moored=boat(279,140,90,ink,2.38,false)
  const meet=(x,y)=>circle(x,y,9,cream,ink)+path('M'+(x-12)+' '+(y-12)+'l24 24m0 -24-24 24','none',ink,3)
  const line=(d,c)=>path(d,'none',c,6)
  let art='',alt=''
  switch(kind){
    case 'vest':
      alt='Räddningsväst med krage, remmar och spännen.'
      art=rect(0,0,560,260,'#d5efec')+
        path('M196 102Q163 18 257 18H303Q397 18 364 102L381 223Q332 244 280 218Q228 244 179 223Z','#ff7839')+
        path('M216 96Q199 46 259 46H301Q361 46 344 96L280 141Z','#ffb761')+
        path('M242 88Q280 62 318 88L280 141Z','#d5efec')+
        path('M280 141v77M194 110l-15 113m187-113 15 113')+
        rect(205,113,36,16,cream,4)+rect(319,113,36,16,cream,4)+
        [153,191].map(y=>rect(185,y,190,12,ink)+rect(261,y-5,38,22,'#476b78',4)+rect(270,y,20,12,cream,3)).join('')+
        path('M163 58H88m309 137h62','none',ink,2)+label(112,47,'Krage')+label(449,181,'Spänne')
      break
    case 'risk':
      alt='Röda fält visar var de två bommarna kan svepa.'
      art=boat(280,135,0,ink,2.16)+[92,178].map((y,i)=>{
        const r=i?69:84
        return path('M280 '+y+'l-'+r+' 5a'+r+' '+r+' 0 0 0 '+(2*r)+' 0Z','#f36b438c',orange,2)+
          line('M280 '+y+'l-'+(r*.78)+' '+r*.6,ink)+circle(280,y,6)
      }).join('')+label(114,137,'Storbom')+label(439,221,'Mesanbom')+label(412,42,'Riskområde',20,orange)
      break
    case 'mob':
      alt='En person i vattnet, en livboj och en båt. Den streckade linjen visar siktlinjen.'
      art=boat(123,115,22,ink,1.52)+path('M115 154L426 106','none',ink,3,'stroke-dasharray="7 9"')+
        ring(370,174)+circle(436,84,20,'#9b5b39')+
        path('M401 133Q405 98 436 105Q470 98 475 133Z','#ff7839')+
        path('M404 120L382 81m85 40 31-23','none',ink,11)+path('M379 133q20-6 40 0t40 0t40 0','none',cream,6)
      break
    case 'radio':
      alt='Övningsbild av en VHF-radio och numret 112.'
      art=rect(0,0,560,260,'#d5efec')+rect(47,45,290,167,ink,18)+rect(67,66,182,77,'#cfede6',8)+
        label(156,116,'VHF',38)+[91,131,171,211].map(x=>rect(x-15,166,30,20,'#90adba',4)).join('')+
        circle(292,95,21,'#43758b',cream)+circle(292,166,22,orange,cream)+
        rect(379,18,125,223,ink,22)+rect(388,36,107,183,cream,11)+label(441,124,'112',44)+label(441,158,'Sverige',18)
      break
    case 'ladder':
      alt='Badstege nedfälld över aktern och livboj intill.'
      art=rect(0,0,560,105,ink)+rect(0,78,560,8,'#f1bd86')+ring(404,160)+
        path('M117 66Q117 25 139 25T161 66V236M197 66Q197 25 219 25T241 66V236','none',cream,10)+
        [78,124,170,216].map(y=>line('M161 '+y+'h80',cream)).join('')+label(408,53,'Akter',22,cream)
      break
    case 'trim': {
      const {main='full',mizzen=true,strong=false}=settings
      alt='Ketch med fock, '+({full:'fullt storsegel',reef:'revat storsegel',none:'bärgat storsegel'}[main])+(mizzen?' och mesan.': ' utan mesan.')
      // Illustrate the tendency only. These angles are not predictions for a specific hull.
      const lean=(strong?2:1)*(4+(mizzen?3:0)+{full:10,reef:5,none:0}[main])
      const heel=circle(490,66,54,'#ecfaf9',ink,2)+
        '<g transform="translate(490 86) rotate('+lean+')">'+
        path('M0 0V-60M-26 -7H26Q19 11 0 11T-26 -7Z',ink)+
        path('M-4 -14V-52L-22 -14Z',cream,ink,2)+'</g>'+
        path('M449 88H531','none',blue,4)+label(490,145,'Krängning',18)
      const top=main==='reef'?88:31
      art=rect(0,0,560,195,'#c7e6ec')+circle(81,69,34,'#fff3cf','none')+
        path('M0 182Q66 142 175 195H0ZM415 195Q495 170 560 154V195Z','#699b9b','none')+
        path('M164 184V78M321 185V17L466 173M164 156H54M321 153H181','none',ink,4)+
        path('M321 17l-39 6 39 5Z',orange,'none')+
        path('M331 39L451 167Q390 169 339 146Z',cream)+
        (main==='none'?'':path('M314 '+top+'Q238 '+(top+28)+' 187 149H314Z',cream)+path(main==='reef'?'M230 130H314V139H217Z':'M210 130H314V139H202Z','#fa6d3c','none'))+
        (mizzen?path('M158 88Q95 117 62 152H158Z',cream)+path('M88 131l52 1m-40-12 35 1','none','#98582d'):'')+
        path('M192 187L210 168H295L324 185Z',cream)+
        path('M37 173Q262 190 489 166L440 198H122Z',ink)+
        path('M38 173Q262 190 489 166','none','#c98e55',5)+
        path('M57 202Q113 194 182 201T319 201T456 201','none',cream,4)+
        label(162,239,mizzen?'Mesan':'Utan mesan',19)+label(302,239,{full:'Full stor',reef:'Revad stor',none:'Utan stor'}[main],19)+label(435,239,'Fock',19)+
        heel
      break
    }
    case 'cross':
      alt='Vind uppifrån. Orange båt går snett uppåt åt höger och blå båt snett uppåt åt vänster.'
      art=wind+sailingBoat(145,190,45,1)+sailingBoat(415,190,-45,-1,blue)+label(52,164,'Du')+arrow(188,147,45,105,ink,true)+arrow(372,147,-45,105,ink,true)+meet(280,55)
      break
    case 'same':
      alt='Vind uppifrån. Orange ligger i lovart och seglar snett ner åt höger, blå ligger i lä och går snett upp åt höger.'
      art=wind+sailingBoat(166,48,110,1)+sailingBoat(166,212,70,1,blue)+label(264,36,'Du')+arrow(224,69,110,150,ink,true)+arrow(224,191,70,150,ink,true)+meet(391,130)
      break
    case 'pass':
      alt='Den orange segelbåten närmar sig den blå motorbåten rakt akterifrån.'
      art=boat(134,126,90)+boat(364,126,90,blue)+arrow(202,126,90,92,ink,true)+arrow(430,126,90,56,ink,true)+label(134,202,'Du · 7 knop')+label(364,202,'4 knop')
      break
    case 'channel':
      alt='En stor båt går längs farleden. Den orange segelbåten befinner sig utanför leden och vill korsa längre fram.'
      art=rect(0,46,560,111,'#62b6bd')+path('M0 46H560M0 157H560','none',cream,3,'stroke-dasharray="12 8"')+
        path('M55 71H211Q251 72 273 102Q252 131 211 132H55Z',ink)+rect(65,76,33,51,cream)+
        [110,145,180].map(x=>rect(x,81,29,41,'#89b2bf')).join('')+
        arrow(286,102,90,155,ink,true)+boat(421,212,0,orange,.73,false)+label(311,219,'Du',20)+path('M362 211H389','none',ink,2)+label(407,31,'Trång farled',18)
      break
    case 'dock':
    case 'mooring':
      alt=kind==='dock'?'Båten med fören åt höger pressas mot bryggan av vinden.':'Fören åt höger. Spring A går bakåt från fören och B framåt från aktern.'
      art=pier+moored+[[204,91],[239,89],[307,95],[342,104]].map(([x,y])=>line('M'+(x+10)+' '+(y+12)+'v17',ink)+rect(x,y-12,20,25,cream,8)).join('')
      if(kind==='dock')art+=[124,436].map(x=>arrow(x,236,0,57)).join('')+label(280,238,'Vind mot bryggan')
      else art+=line('M191 104L55 26M383 114L510 26',ink)+line('M383 114L142 26',orange)+line('M191 104L425 26',blue)+
        [55,142,425,510].map(x=>circle(x,26,8)).join('')+
        circle(230,58,16,cream,orange)+label(230,65,'A',20,'#9b300d')+circle(337,55,16,cream,blue)+label(337,62,'B',20,ink)+label(280,235,'Fören åt höger →')
      break
    case 'cleat':
      alt='En förtöjningsknap med två horn och linan från nedre vänster.'
      art=rect(0,0,560,260,'#ebcca5')+rect(182,87,200,92,'#557384',28)+
        path('M30 230L354 169Q407 141 351 103H210Q161 120 208 162','none','#a6461f',14)+
        rect(110,113,340,36,'#14394d',18)+
        path('M207 162L355 102Q411 130 353 166','none','#ee7542',12)+rect(369,113,80,36,ink,18)+path('M353 166L210 103','none','#883916',16)+path('M353 166L210 103','none','#ee7542',12)+
        label(157,84,'Horn')+label(411,84,'Horn')
      break
    case 'anchor':
      alt='Ankarlinan från fören till botten. Räkna även höjden över vattnet.'
      art=rect(0,0,560,87,'#d5eef1')+path('M26 56H217L180 92H77Z',ink)+path('M90 55V16H156L177 55Z',cream)+
        path('M0 214Q170 222 560 210V260H0Z','#e7c696','none')+path('M215 58Q331 208 482 217','none','#a44526',5)+
        path('M450 199l32 21 9-31m-21 7 21-7 8 19')+
        path('M270 58H220M265 58V213m-7-8 7 8 7-8m-14-138 7-8 7 8','none',ink,3)+label(386,109,'Total höjd')
      break
    case 'marks':
      alt='Farledens riktning uppåt, rött till vänster och grönt till höger. Fören pekar nedåt.'
      art=arrow(75,172,0,112)+label(78,206,'Ledriktning',18)+boat(304,142,180)+
        path('M170 100H208V172H170Z','#c43730')+path('M429 92L455 172H403Z','#0a7954')+
        path('M156 173h65m170 0h77','none',cream,5)
      break
    case 'shoal':
      alt='Norr uppåt. Ett nordmärke norr om grundet. Kurvorna visar tre och sex meters djup.'
      art=arrow(55,91,0,49)+label(55,32,'N')+
        path('M-5 248Q244-141 565 202V265H-5Z','#bfeaec',blue,2)+
        path('M80 264Q270 19 502 264Z','#dff7f2',blue,2)+
        label(85,170,'6 m')+label(178,215,'3 m')+label(303,225,'2,1 m')+
        rect(269,77,22,36,ink)+rect(269,113,22,36,'#ffcb36')+
        path('M280 14L267 39H293ZM280 43L267 68H293Z',ink)+path('M255 150h50','none',ink,3)
      break
    case 'drift':
      alt='Rättvisande nord uppåt. Fören pekar norrut. Spåret över grund avviker 15 grader österut.'
      art=arrow(234,223,0,196,ink,true)+arrow(234,223,15,201,orange)+boat(234,217,0,ink,.64)+label(173,41,'000°')+label(341,41,'015°',22,'#a03512')+arrow(77,139,90,101)+label(123,121,'Drift')
      break
    case 'forecast':
      alt='Exempelprognos. Medelvind och byvind i meter per sekund ökar under dagen.'
      art=rect(0,0,560,260,'#dcefeb')+label(280,33,'Exempelprognos · m/s')+
        [[4,6],[6,10],[9,15]].map(([avg,gust],i)=>{
          const x=123+155*i
          return rect(x-38,199-avg*8,34,avg*8,blue,4)+rect(x+4,199-gust*8,34,gust*8,orange,4)+label(x-21,190-avg*8,avg)+label(x+21,190-gust*8,gust)+label(x,228,['08.00','12.00','16.00'][i],19)
        }).join('')+label(207,250,'Blå · medel',16,blue)+label(353,250,'Orange · byar',16,'#993b14')
      break
  }
  return `<svg viewBox="0 0 560 260" role="img" aria-label="${alt}" stroke-linejoin="round" stroke-linecap="round">${rect(0,0,560,260,sea)}${ripples}${art}</svg>`
}
