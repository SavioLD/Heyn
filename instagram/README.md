# Instagram · PMH Heyn

Alles hier wird aus **einer** Quelle gerendert:

```
node instagram/build.mjs
```

Gleiches CI wie Karriereseite und Meta-Creatives, gleiches Bildmaterial
aus `bilder/` – kein Stock, keine Fremdbilder.

## Dateien

| Datei | Größe | Wohin |
|---|---|---|
| `profilbild.png` | 1080 × 1080 | Profil bearbeiten → Profilbild |
| `highlight-stellen.png` | 1080 × 1920 | Highlight „Stellen" |
| `highlight-werkstatt.png` | 1080 × 1920 | Highlight „Werkstatt" |
| `highlight-team.png` | 1080 × 1920 | Highlight „Team" |
| `highlight-bewerben.png` | 1080 × 1920 | Highlight „Bewerben" |
| `post-1-vorstellung.png` … `post-6-benefits.png` | 1080 × 1350 | Feed |

Beim Profilbild steht bewusst **nur die Bildmarke**, nicht die ganze
Wortmarke: Instagram beschneidet rund und zeigt das Bild im Feed mit rund
40 px – die Unterzeile wäre dort nicht lesbar. Dasselbe gilt für die
Highlight-Cover, deshalb sitzt dort alles weit innen im mittigen Kreis.

## Profilangaben

**Name** (30 Zeichen, hier 27):

```
PMH Präzisionsmechanik Heyn
```

**Steckbrief / Bio** (150 Zeichen, hier 138):

```
Spann- und Schleiftechnik aus Pforzheim · seit 1970 · ISO 9001
⚙️ Wir stellen ein: Schleifer & Montage
🚉 Keine Schicht, S-Bahn vor der Tür
```

**Link:** die Karriereseite. Mit Stellen-Parameter landet der Lead direkt
in der richtigen Lead-Table-Kachel:

```
https://saviold.github.io/Heyn/
```

**Kategorie:** Maschinenbauunternehmen (Alternative: Fertigungsbetrieb)

**Kontaktoptionen** (Profil bearbeiten → Kontaktoptionen):

```
Telefon:  +49 7231 28135-0
Adresse:  Fritz-Ungerer-Str. 5, 75179 Pforzheim
```

Zum Konto: auf ein **Unternehmensprofil** umstellen, sonst fehlen
Kontakt-Buttons und Statistiken. Danach im Meta Business Suite mit der
Facebook-Seite verknüpfen – erst dann lassen sich dieselben Creatives
für Instagram-Anzeigen ausspielen.

## Reihenfolge

Instagram zeigt den neuesten Beitrag oben links. Soll das Raster von oben
links nach unten rechts der Nummerierung folgen, in **umgekehrter**
Reihenfolge posten: erst `post-6`, zuletzt `post-1`.

Die Posts stehen bewusst für sich, es ist kein zusammenhängendes Raster –
die Reihenfolge ist also kein Muss.

## Zuschnitt in der Profilübersicht

Die Posts sind 4:5 (1080 × 1350). Instagram zeigt sie in der Übersicht
inzwischen ebenfalls 4:5, ältere Ansichten und manche Drittanbieter-Apps
schneiden aber mittig auf 1:1 zu. Die Kernaussage jedes Posts liegt
deshalb in der mittigen Quadratzone. Im 1:1-Zuschnitt wird bei den
Fotoposts das Logo oben angeschnitten – in der Vollansicht nicht.

## Bildzuordnung

Für die Montage wurde kein eigenes Motiv geliefert. `post-5` benutzt
deshalb einen engen Ausschnitt der Werkstattaufnahme, der Funkenflug
bleibt der Schleiferei vorbehalten.
