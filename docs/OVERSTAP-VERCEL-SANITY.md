# Overstap naar Vercel en Sanity

De site gaat van WordPress naar een eigen site op **Vercel** (de hosting) met
**Sanity** als beheeromgeving (waar de eigenaren alles aanpassen). Het
ontwerp blijft precies zoals het nu is: dezelfde opmaak, foto's, animaties,
het menu, de veegrijen en de schermvullende hero.

## Wat de eigenaren in Sanity zelf kunnen

Alles staat in gewone velden met een korte uitleg erbij, en met een
voorbeeld ernaast dat live meekijkt.

| Onderdeel | Wat ze aanpassen |
|---|---|
| Gegevens | Naam, telefoon, e-mail, adres, openingstijden, sociale media. Komt vanzelf op elke pagina, in de footer en in de gegevens voor Google. |
| Pagina's | Per pagina de kop, de intro, de foto en elk blok eronder: tekst, foto's, lijstjes, vragen. Blokken verplaatsen, weghalen of toevoegen uit de vaste set blokken van het ontwerp. |
| Prijzen en feiten | De kerngetallen bovenaan (zoals "Vanaf € 985"), de tarieven van de zoutkamer, de logeerregels. |
| Vacatures | Nieuwe vacature in een paar velden: functie, plaats, uren, diensten, salaris, wat je gaat doen. De labels, de teller "Vacatures (4)" in de footer en de gegevens voor Google Jobs gaan vanzelf. Een sluitdatum zet hem vanzelf offline. |
| Melding rechtsonder | Aan of uit, tekst, knop en wanneer hij verschijnt. |
| Open/gesloten-bordje | De tijden van de dagbesteding en de feestdagen. |
| Vragen | De veelgestelde vragen per pagina. |
| Foto's | Uploaden en het belangrijkste punt aanwijzen, zodat de foto op elk scherm goed wordt bijgesneden. |

Wat **niet** kan: het ontwerp zelf kapotmaken. Kleuren, lettertypes en de
opbouw van een blok liggen vast.

## Hoe het gebouwd wordt

- **Next.js** op Vercel. Elke pagina is vooraf klaar en wordt opnieuw gemaakt
  zodra er in Sanity iets wordt gepubliceerd. Daardoor laadt de site direct
  en is een wijziging binnen een minuut online.
- **De opmaak 1-op-1 overgenomen** uit het huidige thema, zodat er geen
  verschil is.
- **Foto's via Sanity**: automatisch in het juiste formaat per scherm, als
  webp of avif. Dat is nog sneller dan nu.
- **Geen cookies, geen externe scripts.** Lettertype en alles wat de site
  nodig heeft komt van de eigen site. Dat houdt hem snel en goed bereikbaar
  voor zorginstellingen.

## Wat er gekoppeld wordt

| Koppeling | Waarvoor | Kosten |
|---|---|---|
| Vercel | Hosting, HTTPS, snelheid | Pro-abonnement nodig voor een zakelijke site (zie Vercel) |
| Sanity | Beheeromgeving, foto's | Gratis plan is ruim genoeg voor deze site |
| Resend | Het contactformulier mailt naar info@, met een kopie voor de afzender | Gratis tot 3.000 mails per maand |
| Vercel Web Analytics | Bezoekersaantallen zonder cookies | Bij Vercel Pro inbegrepen |
| Google Search Console | Vindbaarheid volgen, sitemap aanmelden | Gratis |
| Google Bedrijfsprofiel | Adres, tijden en foto's in Google Maps gelijk aan de site | Gratis |

Wat vanzelf blijft werken zoals nu: de sitemap, de gegevens voor Google
(bedrijf, vragen, vacatures, broodkruimels), de llms.txt voor
AI-zoekmachines, de beveiligingsheaders en het doorsturen van de oude
adressen.

## De verhuizing, stap voor stap

1. Bouwen en vullen: de nieuwe site met alle huidige inhoud, op een
   testadres van Vercel. De eigenaren krijgen toegang tot Sanity en kijken
   alles na.
2. Alle oude adressen (ook die van de oude WordPress-site) doorsturen naar de
   nieuwe pagina's, zodat links uit Google en van verwijzers blijven werken.
3. Bij de huidige hosting alleen de **websiterecords** in de DNS omzetten
   naar Vercel. **De e-mail (MX-records) blijft precies zoals hij is**, zodat
   info@ en werkenbij@ blijven werken. Vooraf maken we een kopie van alle
   DNS-records.
4. HTTPS controleren op www en zonder www, en de tests van internet.nl en SSL
   Labs doen.
5. Pas dan de site aanmelden bij de webfilters ([WEBFILTERS-AANMELDEN.md](WEBFILTERS-AANMELDEN.md))
   en de sitemap bij Google Search Console.
6. De WordPress-site twee weken bewaren als terugvaloptie, daarna opzeggen.

## Wat er nodig is om te beginnen

- Een Vercel-account of -team waarin de site komt
- Een Sanity-account (of toestemming om er een aan te maken onder CREAjt)
- De e-mailadressen van de eigenaren die in Sanity moeten kunnen
- De inlog van de hosting, voor de DNS bij de verhuizing (is er)
- Toestemming om bij Resend het domein te verifiëren voor het
  contactformulier (dat vraagt twee extra DNS-records, naast de mail)
