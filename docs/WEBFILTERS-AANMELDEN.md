# De site aanmelden bij alle webfilters

Zorginstellingen, ziekenhuizen, gemeenten en grote bedrijven sturen hun
internet door een webfilter. Die laat een site pas door als hij in een
toegestane categorie staat. KomBij hoort overal in de categorie **gezondheid
en zorg** te staan. Dit bestand zegt waar dat moet, wat er ingevuld wordt en
in welke volgorde. Onderaan staat een prompt waarmee Claude in Chrome het
invullen doet.

## Wanneer

**Pas als de nieuwe site live staat op https://kombijmaasbommel.nl.** De
diensten bekijken de site zelf voordat ze een categorie toekennen. Een site
die nog niet bereikbaar is, of een pagina "binnenkort online", wordt
afgewezen of als "onvoldoende inhoud" ingedeeld.

Doe het daarna opnieuw na een verhuizing naar andere hosting of een nieuw
domein.

## Wat er overal ingevuld wordt

| Veld | Invullen |
|---|---|
| Website | `kombijmaasbommel.nl` (bij een tweede regel ook `www.kombijmaasbommel.nl`) |
| Gewenste categorie | De zorgcategorie van die dienst (zie de tabel hieronder). Is er een tweede keus, dan *Health and Medicine* of *Health & Wellness*. Nooit iets met *Religion*: het gebouw is een oude kerk, maar KomBij is een zorglocatie. |
| Toelichting (Engels) | KomBij Maasbommel is a small-scale care provider in Maasbommel, the Netherlands, offering assisted living, respite care and day care for elderly people with care needs, in a former church building. Hospitals, care organisations and municipalities need to be able to reach this website. Please categorise it as Health / Healthcare. |
| E-mail voor de uitslag | Het adres van CREAjt waarop de bevestigingen binnenkomen |
| Naam | CREAjt, namens KomBij Maasbommel |

## De diensten

De volgorde begint bij de grootste leveranciers van firewalls en webfilters. "Account nodig" betekent dat er eerst ingelogd moet worden.

| # | Dienst | Zit onder meer in | Opzoeken en aanvragen | Zorgcategorie | Account nodig |
|---|---|---|---|---|---|
| 1 | Fortinet FortiGuard | FortiGate-firewalls | https://www.fortiguard.com/webfilter, na het opzoeken "Request a review" | Health and Wellness | Nee |
| 2 | Palo Alto Networks | Palo Alto-firewalls en Prisma Access | https://urlfiltering.paloaltonetworks.com ("Test A Site"), dan "Request Change" | Health and Medicine | Nee |
| 3 | Zscaler | Zscaler Internet Access | https://sitereview.zscaler.com, dan "Request Review" | Health | Nee |
| 4 | Cisco Talos | Cisco Umbrella, Meraki, Cisco-firewalls | https://talosintelligence.com/reputation_center, dan Support, "Web Categorization Request" | Health and Medicine | Ja, een gratis Cisco-account |
| 5 | Check Point | Check Point-firewalls | https://urlcat.checkpoint.com | Health | Nee |
| 6 | Broadcom (Symantec, Blue Coat) | Symantec Web Security | https://sitereview.symantec.com | Health | Nee |
| 7 | Forcepoint | Forcepoint, ook WatchGuard WebBlocker | https://csi.forcepoint.com | Health | Mogelijk |
| 8 | Trellix en Skyhigh (voorheen McAfee) | Trellix, Skyhigh Web Gateway | https://trustedsource.org | Health | Nee, voor één site |
| 9 | Sophos | Sophos-firewalls en Sophos Central | https://support.sophos.com, "Submit a Sample", soort "Web Address (URL)" | Health and Medicine | Nee |
| 10 | OpenText BrightCloud (Webroot) | Onder meer Citrix, F5, Aruba en diverse routers | https://brightcloud.com/tools/change-request.php | Health and Medicine | Nee |
| 11 | Cloudflare | Cloudflare Gateway, 1.1.1.1 for Families | https://radar.cloudflare.com/domains/feedback/kombijmaasbommel.nl | Health | Nee |
| 12 | WatchGuard | WatchGuard-firewalls | Gebruikt Forcepoint (nummer 7). Alleen bij een blokkade extra via het WatchGuard Security Portal. | Health and Medicine | Ja |
| 13 | Netskope | Netskope-gateways | https://www.netskope.com/url-lookup | Health | Mogelijk |
| 14 | Trend Micro | Trend Micro Apex One, Worry-Free, InterScan | https://global.sitesafety.trendmicro.com, na "Check Now" de knop "Reclassify Request". Bevestigen via een link in de mail. | Health | Nee |
| 15 | SonicWall | SonicWall-firewalls (CFS) | https://cfssupport.sonicwall.com/Support/web/eng/newui/ratingReview.jsp. Heeft een hCaptcha. | Health | Nee |

Daarnaast, alleen controleren (er hoeft niets aangevraagd te worden als het goed staat):

| Dienst | Waar | Wat |
|---|---|---|
| Google Safe Browsing | https://transparencyreport.google.com/safe-browsing/search?url=kombijmaasbommel.nl | Moet zeggen dat er geen onveilige inhoud is gevonden |
| Microsoft Defender SmartScreen | Alleen als iemand in Edge een rode waarschuwing ziet: op die waarschuwingspagina "Meld dat deze site geen bedreigingen bevat" | Geen actie zolang er geen melding is |

Een beoordeling duurt meestal een tot een paar werkdagen. De bevestigingen
komen per e-mail. Na een goedkeuring kan een instelling de oude indeling nog
even onthouden; hun ICT-afdeling kan de cache van het filter legen.

## Ook voor de zoutkamer

Hebben zorginstellingen ook de zoutkamer nodig, doe dan dezelfde stappen voor
`zoutkamermaasbommel.nl`, met als categorie *Health and Wellness* en als
toelichting: *Salt therapy room in Maasbommel, the Netherlands, used by a care
provider and by the public.*

## Bijhouden

Noteer per dienst de datum, de categorie die er stond, wat er is aangevraagd
en de uitslag. Kijk na twee weken of alles is goedgekeurd. Afgewezen? Doe de
aanvraag dan nog één keer, met een schermafbeelding van de site erbij als dat
kan.

---

## Prompt voor Claude in Chrome

Plak dit in Claude in Chrome, nadat de site live staat. Vul eerst het
e-mailadres in op de plek van `[E-MAILADRES]`.

```text
Je meldt de website kombijmaasbommel.nl aan bij de webfilters van beveiligingsbedrijven, zodat zorginstellingen, ziekenhuizen en gemeenten de site niet meer blokkeren. KomBij Maasbommel is een kleinschalige zorglocatie (wonen, logeren en dagbesteding met zorg voor ouderen) in een voormalige kerk in Maasbommel.

Gegevens voor elk formulier:
- Website: kombijmaasbommel.nl (als er een tweede veld is: www.kombijmaasbommel.nl)
- Gewenste categorie: de categorie voor gezondheid en zorg van die dienst (Health, Health and Medicine, Health and Wellness of Healthcare; kies de meest specifieke voor zorg). Kies nooit een categorie over religie.
- Toelichting (in het Engels): "KomBij Maasbommel is a small-scale care provider in Maasbommel, the Netherlands, offering assisted living, respite care and day care for elderly people with care needs, in a former church building. Hospitals, care organisations and municipalities need to be able to reach this website. Please categorise it as Health / Healthcare."
- E-mail: [E-MAILADRES]
- Naam: CREAjt, namens KomBij Maasbommel

Werk deze lijst op volgorde af (14 aanvragen en 1 controle). Open voor elke dienst een nieuw tabblad:
1. Fortinet: https://www.fortiguard.com/webfilter — zoek de site op, klik "Request a review" als de categorie geen zorgcategorie is.
2. Palo Alto Networks: https://urlfiltering.paloaltonetworks.com — "Test A Site", dan "Request Change".
3. Zscaler: https://sitereview.zscaler.com — zoek op, dan "Request Review".
4. Cisco Talos: https://talosintelligence.com/reputation_center — zoek op; voor een aanvraag is een Cisco-account nodig. Log niet zelf in en maak geen account aan: stop hier, vraag mij in te loggen en ga daarna verder met "Web Categorization Request".
5. Check Point: https://urlcat.checkpoint.com
6. Broadcom (Symantec): https://sitereview.symantec.com
7. Forcepoint: https://csi.forcepoint.com
8. Trellix en Skyhigh: https://trustedsource.org
9. Sophos: https://support.sophos.com — zoek "Submit a Sample", kies "Web Address (URL)". Weet je niet welk product: kies Sophos Firewall.
10. OpenText BrightCloud: https://brightcloud.com/tools/change-request.php — zet het vinkje voor e-mailbevestiging aan.
11. Cloudflare: https://radar.cloudflare.com/domains/feedback/kombijmaasbommel.nl
12. Netskope: https://www.netskope.com/url-lookup
13. Trend Micro: https://global.sitesafety.trendmicro.com — "Check Now", dan "Reclassify Request". Kies als beoordeling "Safe". Na het verzenden komt er een bevestigingslink in de mail: zeg mij dat ik die moet aanklikken.
14. SonicWall: https://cfssupport.sonicwall.com/Support/web/eng/newui/ratingReview.jsp — er staat een hCaptcha; lukt die niet, vraag mij hem op te lossen.
15. Alleen controleren: https://transparencyreport.google.com/safe-browsing/search?url=kombijmaasbommel.nl

Regels:
- Staat de site al in een zorgcategorie, vraag dan niets aan en noteer "al goed".
- Vraagt een site om in te loggen, een account te maken, een betaling, of staat er een CAPTCHA die je niet kunt oplossen: stop bij die dienst, vertel mij wat er nodig is, en ga verder met de volgende.
- Vul nergens een wachtwoord in en accepteer geen voorwaarden voor een betaald product.
- Verzend elk formulier pas als alle velden kloppen, en maak na het verzenden een notitie van de bevestiging.

Geef aan het eind één tabel met per dienst: de categorie die er stond, wat je hebt aangevraagd, of het verzonden is, en wat ik nog zelf moet doen.
```
