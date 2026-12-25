# Sannas Seglarskola – implementationsplan

## Genomförandestatus på codex/ketch-kurs

- Leverans 1 är integrerad lokalt från efe7ba0. Simulatorn ligger efter kunskapstestet. Rundvandringen har fri repetition.
- Leverans 2 har stabila situations-id:n, import av äldre framsteg, fortsatt läsning, ordlänkar och kopplingar mellan kapitel. Trimval bevaras per situation i den öppna sidan. Knopstegen har egna adresser som kan öppnas igen.
- Leverans 3 har en första redaktionell genomgång av alla 21 situationer, inklusive källhänvisningar och bildgranskning. Se GRANSKNING.md för avgränsningar och återstående praktiska kontroller.
- Leverans 4 har tre återställbara simulatorexempel med jämförelser, ämnessammanfattning och riktade repetitionslänkar efter felaktiga svar. Svaren finns kvar i samma öppna sida tills eleven börjar om eller laddar om.

Kör `node kurs-test.cjs` med playwright-core och Edge installerade. Testet använder en isolerad webbläsarsession. Ange COURSE_URL om testet ska köras mot en lokal webbserver.

## Beslut och utgångsläge före integration

Utgå från **origin/main vid efe7ba0**. Den lokala grenen står på 1798245, fyra commits efter. Lokala ändringar i index.html, style.css och tour.js samt den ospårade simulator.js behöver föras över selektivt. Inventeringen bygger på kodgranskning. Testpunkterna nedan avser den kommande gemensamma versionen.

**Mål** – En nybörjare ska kunna följa en förklaring, ändra en sak i taget och själv beskriva vad som händer på en långkölad ketch. Eleven väljer ordning och tempo. Repetition ger förklaringar utan poäng eller tävlingsmoment. Simulatorn ligger sist som frivillig fördjupning efter självkontrollen.

## Vad vi har och vad som återstår

| Finns redan | Återstående arbete |
| --- | --- |
| Kursöversikt, kapitel via webbadresser och fyra grundlektioner | Behåll strukturen. Gör det lättare att gå från en förklaring till en övning och tillbaka. |
| Fyra båtvyer med långköl, rigg och lattor | För över den lokala repetitionen och behåll GitHub-versionens bilder och markörer. |
| Stegvis kryssövning och fem knopar inklusive pålstek | Länka från rätt lektion och hamnsituation. Granska illustrationerna före utökning. |
| Fem fördjupningar med 21 situationer, återkoppling och sparade framsteg | Säkerställ stabil lagring och granska varje situation. Använd befintligt trimförsök. |
| Sökbar ordlista och 19 testfrågor, varav fem kommer från fördjupningarna | Koppla svar och termer till rätt kursmoment. Visa vad eleven kan repetera. |
| Lokal simulator för verklig och skenbar vind | Integrera i kapitelvisningen och kontrollera att den använder den nya ketchens geometri. |

## Leverans 1 – En gemensam version

**Prioritet 1.** Genomför innan nya kursmoment läggs till.

1. Säkra den lokala ändringen inklusive simulator.js. Kontrollera senaste origin/main och skapa en separat arbetsgren från den. Dokumentera befintliga direktlänkar och provkör kursen före integration.
2. Anpassa GitHub-versionens tour.js till fri repetition. Dölj namnlistan på begäran och låt varje tryck visa namn och funktion. Behåll val av försegel, mesan och vy. Ta bort slumpuppdrag och poäng i båtrundvandringen.
3. Lägg till #simulator i index.html och anslut sidan till showChapter i app.js. Låt kunskapstestet ligga kvar efter sista fördjupningen. Ge simulatorn en egen ingång längst ned i översikten och från testresultatet. Det ska gå att öppna den utan att först göra testet.
4. Kontrollera att simulator.js hittar rätt skrov, master och segel även när lektionspanelen är dold. Använd namngivna SVG-grupper i stället för att förlita sig på elementens ordningsföljd. Begränsa nya stilar till simulatorn och repetitionen.
5. Behåll CNAME, skargard.svg, bilder.js och fordjupning.js. Uppdatera versionsparametrar för ändrade resurser så att webbläsaren hämtar rätt filer.

**Godkänt när** alla befintliga kapitel, fem knopar och 21 situationer kan nås. Repetition fungerar i samtliga fyra vyer. Testet går att nå från sista fördjupningen. Simulatorn fungerar vid direktstart, omladdning och bakåtnavigering.

## Leverans 2 – Hitta tillbaka och förstå sambanden

**Prioritet 2.** Bevara adresserna innan innehåll flyttas.

- [ ] Ge fördjupningsfallen stabila id:n. I dag bygger caseKey på modul och listposition. Mappa befintliga värden i seglarskola.övningar till rätt fall innan någon lista ändras. Behåll stödet för grundkursens segla. Testa två omladdningar och avstängd lagring.
- [ ] Låt ”Fortsätt” leda till senast påbörjade moment när grundkursen är klar. Erbjud en tydlig väg till kursöversikten även när allt är genomgånget.
- [ ] Bygg först en komplett lektionskedja. Gå från babord och styrbord i båtbilden till lä och lovart, följ ett slag i kryssövningen och återvänd till samma bild. Beskriv vad som ändrades och vad som låg kvar.
- [ ] Länka därefter segeltrim till ”Mesan och balans”, däcksvyn till ”Förtampar och spring” och ”Ögla och knap” till befintliga #knopar/palstek.
- [ ] Låt eleven öppna ett begrepp direkt i ordlistan och stänga den utan att förlora steg, reglage eller tangentbordsfokus.

**Godkänt när** eleven kan gå från lektion till övning, läsa ett ord och återvända till samma läge. Ett tidigare avklarat fall förblir rätt markerat efter ändrad ordning.

## Leverans 3 – Kvalitetssäkra befintligt material

**Prioritet 3.** Granska en modul i taget i fordjupning.js och bilder.js. Börja med säkerhet och sjövägsregler. Vänta med nya situationer tills befintliga exempel håller ihop.

| Modul | Antal | Kontroll och konkret förbättring |
| --- | ---: | --- |
| Säkerhet ombord | 5 | Kontrollera moment om person överbord, larm och återtagning mot aktuella svenska källor. Visa var utrustningen sitter på exempelbåten. |
| Sjövägsregler | 4 | Kontrollera förutsättningar och regelhänvisning för varje möte. Visa tydligt vind, halsar och eventuell upphinnandesituation. |
| Segla en ketch | 4 | Testa alla 12 kombinationer av tre storsegelval, två mesanlägen och två vindlägen. Säkerställ att bild, förklaring och fråga beskriver samma situation när reglagen ändras. |
| I hamn | 4 | Följ varje lina från beslag till brygga. Jämför illustrationerna med däcksvyn. Visa skillnaden mellan en fast ögla och att belägga på en knap. |
| Navigation och väder | 4 | Kontrollera farledsriktning, djupkurvor och avdrift. Markera övningsbilder tydligt och skilj mellan kurs och faktisk rörelse över grund. |

För varje fall dokumenteras lärandemål, källa, relevant regel eller avsnitt, granskningsdatum och resultat. Varje felaktigt alternativ ska ge en begriplig ledtråd. Kontrollera varje knop mot en tillförlitlig instruktion och provknyt med fysisk lina före publicering.

**Godkänt när** alla 21 fall har granskats och avvikelser mellan bild, fråga, ledtråd och förklaring har rättats. Säkerhetskritiska uppgifter ska vara verifierade före publicering.

## Leverans 4 – Självkontroll och frivillig fördjupning

- [ ] Koppla de 19 frågorna till lärandemål och relevanta kapitel. Visa motiveringen efter svaret och en sammanfattning per område. Låt eleven repetera och sedan återvända till testet med svaren kvar.
- [ ] Lägg till tre återställbara exempel i befintliga simulator.js. Börja stillaliggande, öka sedan farten på halvvind och avsluta med rak medvind. Låt eleven förutsäga förändringen innan reglaget flyttas.
- [ ] Förklara att fart är ett inmatat värde och att segelställningen är schematisk. Behåll vindberäkningen separat från ketchens trimförsök.

| Kontroll av simulatorn | Förväntat resultat |
| --- | --- |
| Båtfart 0 kn | Verklig och skenbar vind sammanfaller. |
| 10 kn tvärvind och 5 kn båtfart | Cirka 11,2 kn skenbar vind, 63,4° från fören. Kontrollera både babord och styrbord. |
| 5 kn rak medvind och 5 kn båtfart | Ingen skenbar vind. Riktningspilen döljs. |
| 5 kn rak medvind och 6 kn båtfart | 1 kn skenbar vind rakt förifrån. |

**Godkänt när** självkontrollen leder till rätt repetitionsavsnitt och simulatorn fungerar utan krav på testresultat eller genomförda lektioner.

## Kontroll vid varje leverans

- Kör via lokal fil och lokal webbserver. Kontrollera både ny och tidigare cachad version.
- Testa mobil, surfplatta och dator samt tangentbord, synligt fokus och 200 procents zoom.
- Kontrollera direktlänkar, bakåtknapp, omladdning, sparade framsteg och återställning.
- Automatisera klickflöden och beräkningsfall. Granska vindpilar, segel, linor och knopkorsningar visuellt.
- Dokumentera vad som är provat och vad som återstår före publicering.

## Genomförda utökningar

Knopskolan har nu sex knopar och ett separat moment om att belägga på en knap. Direktlänkarna är #knopar/egen-part och #knopar/knap. Fyra nya situationer har tillkommit efter den ursprungliga inventeringen. Fockens vindtrådar finns på #ketch/vindtradar och restidsövningen på #navigation/restid. Lanternornas sektorer jämförs på #sjovagsregler/lanternor. På #navigation/moln jämför eleven tre molnbilder. Det ger totalt 25 situationer i fem moduler och 20 frågor i självkontrollen. De ursprungliga 21 situationernas sparade id:n gäller fortfarande.

Fysisk provknytning och verifiering av utrustningen ombord återstår. Beräknad båtfart och krängning får vänta tills det finns en validerad modell för båten.
