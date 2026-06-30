# Bann-Katalog

Statische Webseite zum Anzeigen gesperrter Spieler auf deinem GTA RP Server – nur fürs Team einsehbar (Passwortschutz). Läuft komplett ohne Backend über **GitHub Pages**.

## Dateien

- `index.html` – Seitenstruktur
- `style.css` – Design
- `script.js` – Suche, Filter, Rendering
- `lock.js` – Passwortschutz
- `bans.json` – **Hier trägst du die Bans ein** (kein Programmieren nötig)

## Team-Passwort ändern

Öffne `lock.js` und ändere diese Zeile:

```js
const TEAM_PASSWORT = "andereswort";
```

⚠️ **Wichtig:** Das ist nur ein Sichtschutz, keine echte Sicherheit. Der Code liegt öffentlich auf GitHub einsehbar — wer im Quellcode nachschaut, findet das Passwort. Für ein internes Team-Tool reicht das meist aus, um zufällige Besucher fernzuhalten. Für echten Datenschutz bräuchtet ihr ein privates Repo + GitHub Pro/Team-Plan (privates Pages-Hosting) oder ein echtes Login mit Server-Backend.

## Neuen Bann eintragen

Öffne `bans.json` und füge im Array `eintraege` einen neuen Block hinzu:

```json
{
  "aktenzeichen": "BK-0147",
  "name": "Spielername",
  "id": "STEAM_0:1:111111",
  "grund": "Grund des Banns",
  "kategorie": "Cheating",
  "dauer": "Permanent",
  "datum": "2026-06-30",
  "admin": "DeinAdminname"
}
```

- `dauer`: entweder `"Permanent"` oder z. B. `"7 Tage"`, `"14 Tage"` — die Seite markiert befristete Bans automatisch als „Abgelaufen“, sobald die Zeit vorbei ist.
- `kategorie`: frei wählbar — wird automatisch als Filter-Button oben angezeigt.

## Auf GitHub Pages veröffentlichen

1. Neues Repository auf GitHub erstellen (z. B. `bann-katalog`).
2. Alle vier Dateien in das Repository hochladen (per Drag & Drop im Browser oder `git push`).
3. Im Repo zu **Settings → Pages** gehen.
4. Unter „Branch" `main` und Ordner `/ (root)` auswählen, speichern.
5. Nach ca. 1 Minute ist die Seite unter `https://DEINNAME.github.io/bann-katalog/` erreichbar.

## Lokal testen

Da die Seite per `fetch()` die `bans.json` lädt, musst du sie über einen lokalen Server öffnen (nicht einfach die Datei doppelklicken), sonst blockt der Browser das Nachladen:

```bash
# im Projektordner
python3 -m http.server 8000
# dann im Browser: http://localhost:8000
```
