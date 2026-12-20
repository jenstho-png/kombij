# De website bereikbaar maken voor zorginstellingen

Sommige zorginstellingen, ziekenhuizen en gemeenten konden de oude website
niet openen. Dat ligt bijna nooit aan de site zelf. Zulke organisaties
sturen al het internetverkeer door een **webfilter** (een beveiligingsdienst).
Die laat alleen sites door die in een toegestane categorie staan. Een site
die nieuw is, nog geen categorie heeft of verkeerd is ingedeeld, wordt dan
geblokkeerd. Dat gebeurt vaak bij een nieuw domein of als de site verhuisd is.

Deze checklist zorgt dat dat niet meer gebeurt.

## 1. Bij de hosting (eenmalig, door de webbouwer)

- [ ] De site werkt op **https://kombijmaasbommel.nl** én **https://www.kombijmaasbommel.nl**, en één van de twee stuurt netjes door naar de andere.
- [ ] Er is een geldig SSL-certificaat met de volledige keten. Test op [SSL Labs](https://www.ssllabs.com/ssltest/): de score moet A of A+ zijn.
- [ ] TLS 1.2 en 1.3 staan aan, oudere versies staan uit.
- [ ] Test de site en de e-mail op [internet.nl](https://internet.nl), de Nederlandse standaard die veel zorginstellingen zelf ook gebruiken. Probeer overal groen te halen, vooral bij HTTPS, DNSSEC en de e-mailcontroles (SPF, DKIM en DMARC).
- [ ] Het thema stuurt de beveiligingsheaders zelf mee (zie `inc/beveiliging.php`). Controleer op [securityheaders.com](https://securityheaders.com).
- [ ] Controleer bij [Google Safe Browsing](https://transparencyreport.google.com/safe-browsing/search) dat de site als veilig bekendstaat.

Het thema laadt niets van andere servers (geen Google Fonts, geen statistieken, geen kaarten in de pagina). Daardoor kan een filter niets blokkeren wat de site nodig heeft.

## 2. De site laten indelen bij de webfilters (eenmalig, en na een verhuizing)

Zoek bij elke dienst de site op en vraag, als dat nodig is, de juiste categorie aan. Kies telkens **Health / Health and Medicine** (gezondheid en zorg). Vul bij de opmerking in:

> Kleinschalige zorglocatie in Maasbommel (wonen, logeren en dagbesteding met zorg voor ouderen). Zorginstellingen en verwijzers moeten de site kunnen bezoeken.

| Dienst | Waar | Wat te doen |
|---|---|---|
| [ ] Fortinet (FortiGuard) | [fortiguard.com/webfilter](https://www.fortiguard.com/webfilter) | Site opzoeken, dan "Request a review" |
| [ ] Palo Alto Networks | [urlfiltering.paloaltonetworks.com](https://urlfiltering.paloaltonetworks.com) | "Test A Site", dan "Request Change" |
| [ ] Zscaler | [sitereview.zscaler.com](https://sitereview.zscaler.com) | Site opzoeken, dan "Request Review" |
| [ ] Cisco (Talos en Umbrella) | [talosintelligence.com/reputation_center](https://talosintelligence.com/reputation_center) | Site opzoeken, dan via Support een "Web Categorization Request" |
| [ ] Broadcom (Symantec, Blue Coat) | [sitereview.symantec.com](https://sitereview.symantec.com) | Site opzoeken en zo nodig een andere categorie voorstellen |
| [ ] Check Point | [urlcat.checkpoint.com](https://urlcat.checkpoint.com) | Site opzoeken en een categorie voorstellen |
| [ ] Forcepoint | [csi.forcepoint.com](https://csi.forcepoint.com) | Site opzoeken en een categorie voorstellen |
| [ ] Trellix en Skyhigh (voorheen McAfee) | [trustedsource.org](https://trustedsource.org) | Site opzoeken en een categorie voorstellen |
| [ ] Sophos | [support.sophos.com](https://support.sophos.com) | "Submit a Sample", soort "Web Address (URL)" |
| [ ] OpenText BrightCloud (Webroot) | [brightcloud.com/tools/change-request.php](https://brightcloud.com/tools/change-request.php) | Wijziging aanvragen |
| [ ] Cloudflare | [radar.cloudflare.com/domains/feedback/kombijmaasbommel.nl](https://radar.cloudflare.com/domains/feedback/kombijmaasbommel.nl) | Categorie voorstellen |
| [ ] Netskope | [netskope.com/url-lookup](https://www.netskope.com/url-lookup) | Opzoeken, "Report Miscategorization" |

De volledige uitleg per dienst, wat er precies ingevuld wordt, en een prompt waarmee Claude in Chrome alles invult, staan in [WEBFILTERS-AANMELDEN.md](WEBFILTERS-AANMELDEN.md). Doe dit pas als de nieuwe site live staat.

Een beoordeling duurt meestal één tot een paar werkdagen. Bewaar de bevestigingsmails.

## 3. Als een instelling de site toch niet kan openen

Vraag de contactpersoon bij de instelling het volgende:

- [ ] Welke melding zien ze? Vraag om een schermafbeelding van de blokkadepagina; daarop staat meestal de naam van het filter (bijvoorbeeld FortiGuard of Zscaler) en de categorie.
- [ ] Vraag hun ICT-afdeling om **kombijmaasbommel.nl** en **www.kombijmaasbommel.nl** op de lijst met toegestane sites te zetten (whitelist).
- [ ] Zoek de site op bij het filter dat op de schermafbeelding staat (tabel hierboven) en vraag daar de juiste categorie aan.
- [ ] Werkt het daarna nog niet, stuur dan de schermafbeelding naar de webbouwer.

Een korte tekst die u kunt mailen:

> Beste ICT-afdeling,
>
> Onze website kombijmaasbommel.nl is vanuit uw organisatie niet bereikbaar. Wij zijn een kleinschalige zorglocatie in Maasbommel en werken samen met uw collega's. Zou u kombijmaasbommel.nl en www.kombijmaasbommel.nl willen toestaan in uw webfilter? De site is beveiligd met HTTPS en laadt geen inhoud van andere partijen.
>
> Met vriendelijke groet,
> KomBij Maasbommel

## 4. Na elke grote verandering

- [ ] Nieuw domein of verhuisd naar een andere hosting: stap 1 en 2 opnieuw doen.
- [ ] Eens per jaar de tests bij SSL Labs en internet.nl opnieuw doen.
