# TRS Logistics — website

Statische website voor trs-logistics.eu. Geen build-stap: wat in deze map staat, is de site.

## Pagina's

| Bestand | Inhoud |
|---|---|
| index.html | Home: banner, tellers, diensten, werkwijze, vacature, korte FAQ |
| diensten.html | Overzicht van alle diensten |
| nationaal-transport.html, internationaal-transport.html, nachtdistributie.html, pallet-stukgoed.html | Eigen pagina per dienst |
| over-ons.html | Verhaal, tellers, waarden, vergunningen, foto's |
| vacatures.html | Arbeidsvoorwaarden, vacatures, sollicitatieformulier |
| faq.html | Alle veelgestelde vragen per categorie |
| offerte.html / contact.html | Offerteformulier en contactgegevens |

Alle links zijn relatief, dus je kunt `index.html` ook gewoon lokaal openen door erop te dubbelklikken.

## Deployen via GitHub → Netlify

1. Maak op GitHub een nieuwe repository, bijvoorbeeld `trs-website` (privé mag).
2. Upload de inhoud van deze map (niet de map zelf) naar de repo: op github.com → *Add file → Upload files* → alles erin slepen → *Commit changes*.
3. Ga in Netlify naar de **bestaande** site van trs-logistics.eu (zodat domein en HTTPS blijven werken):
   *Site configuration → Build & deploy → Continuous deployment → Link repository* → kies GitHub → kies `trs-website`.
   - Branch: `main`
   - Build command: leeg laten
   - Publish directory: `.`
4. Klaar. Elke wijziging die je naar GitHub pusht, staat binnen een minuut live.

## Formulieren (Netlify Forms)

Offerte- en sollicitatieformulieren worden nu door Netlify opgevangen in plaats van het mailprogramma van de bezoeker te openen.

1. Netlify → *Forms* → **Enable form detection** aanzetten, daarna één keer opnieuw deployen.
2. *Forms → Form notifications → Add notification → Email notification* → stuur `offerte` en `sollicitatie` naar het juiste adres.

Inzendingen zijn ook altijd terug te zien onder *Forms* in Netlify. Spam wordt tegengehouden met een honeypot-veld.

## Lokaal bekijken

```
npx serve .
```
en open http://localhost:3000 (nette URL's zoals `/diensten` werken dan ook).

## Tellers aanpassen

De cijfers in de tellers (bijv. 14 trucks, 4 landen) staan in de HTML als `data-count="14"`. Pas het getal aan in `index.html` en `over-ons.html`.

## Foto's

Staan in `assets/img/` als `.webp`. Nieuwe foto vervangen? Zelfde bestandsnaam gebruiken, dan hoeft er niets anders te veranderen.
