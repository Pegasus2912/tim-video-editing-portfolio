# TB Visuals: Portfolio-Version (nur Portfolio, Kontakt über Discord)

Diese Version braucht **kein Supabase, kein Stripe, keinen Login, keinen Admin und keinen api-Ordner**. Es ist eine reine Website, die Besucher ansehen können. Kontakt läuft nur über Discord (Discord-Name: Pegasus2912).

## 1. Hochladen (ca. 5 Minuten)
1. ZIP entpacken (Rechtsklick → "Alle extrahieren", NICHT aus dem ZIP-Fenster ziehen).
2. Am einfachsten: `publish-to-github.bat` doppelklicken (Windows, braucht "Git for Windows") bzw. `bash publish-to-github.sh` (Mac/Linux). Das Skript fragt nach der Adresse deines GitHub-Repos, kopiert alles hinein und löscht alte Dateien (z. B. die alte Shop-Version), die nicht mehr gebraucht werden.
3. Ohne Skript: Im GitHub-Repo alle alten Dateien löschen und die neuen Dateien per "Add file → Upload files" hochladen. Hier gibt es keine Unterordner, du musst nur die Dateien hochladen.
4. Vercel baut automatisch neu. In Vercel: Settings → General → Framework Preset "Other", Build/Output/Install Command leer. Es werden **keine Umgebungsvariablen** gebraucht.

## 2. Prüfen
Öffne deine Seite: Hero-Animation rechts, Portfolio-Videos, Preise (Monatspakete), Kontakt (Discord). Klicke das "Discord Bot Advertisement Short": es muss abspielen.

## 3. Inhalte ändern (Datei `app.js`, ganz oben im Block "CONFIG")
* **Discord-Name:** `contact: { discord: "Pegasus2912" }`
* **Monatspakete und Preise:** `pricesShort` (Shorts) und `pricesLong` (Long-Form): `price` ist der Preis pro Monat in Euro, `items` die Liste der Leistungen, `hot: true` zeigt das "Beliebt"-Schild.
* **Videos:** Eine Zeile pro Video in `projects`, z. B. `P("Titel", "Valorant", "Short", "0:45", "YOUTUBE_ID")` (YouTube-ID = die 11 Zeichen nach `v=` oder `shorts/`). Eigene Videodatei: ins Hauptverzeichnis legen und `"/meine-datei.mp4"` sowie ein Vorschaubild `"/meine-datei-poster.jpg"` angeben.
* **About-Text / Alter / Sprachen:** in `index.html` im Bereich `id="about"`.
Nach jeder Änderung hochladen (Skript oder GitHub), Vercel aktualisiert die Seite von selbst.

## 4. Pflicht vor dem Livegang: `legal.html`
Impressum und Datenschutz sind eine Vorlage. Trage deine Anschrift ein (Stellen mit REQUIRED), prüfe die Angaben mit fachkundiger Hilfe und lösche die gelbe Hinweis-Box. Ein deutsches Impressum verlangt üblicherweise zusätzlich eine E-Mail-Adresse (steht als Info@statelight.de im Impressum, nicht als Kontaktknopf).

## 5. Später doch Shop, Login und Admin?
Die große Version (Bestellungen, Stripe, Kundenkonten, Admin-Panel) liegt weiter als separates ZIP vor (`pegasus2912-site.zip`). Beide Versionen sind unabhängig.
