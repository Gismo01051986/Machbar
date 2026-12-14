# MACHBAR MVP 0.1

Ein kleiner, zweisprachiger (Deutsch/Englisch) PWA-Prototyp. Er läuft ohne Backend und speichert Favoriten, eigene Ideen und erledigte Aktivitäten lokal im Browser.

## Lokal starten

Am einfachsten mit Python:

```bash
cd machbar-mvp
python3 -m http.server 8000
```

Dann `http://localhost:8000` im Browser öffnen.

Alternativ in VS Code die Erweiterung **Live Server** verwenden.

## Funktionen

- Deutsch/Englisch-Umschalter
- Kategorien- und Zeitfilter
- Aktivitätskarten und Zufallsvorschlag
- Aktivität starten und als erledigt markieren
- Favoriten und eigene Ideen (localStorage)
- Teilen über Web Share API oder Zwischenablage
- PWA-Manifest und Service Worker für Installation/Offline-Grundfunktionen

## Online veröffentlichen

1. Erstelle ein GitHub-Repository und lade alle Dateien aus diesem Ordner hoch.
2. Importiere das Repository bei Vercel.
3. Wähle als Framework **Other** bzw. statische Website; kein Build-Befehl und kein Output-Verzeichnis nötig.
4. Nach dem Deployment HTTPS-Adresse öffnen.
5. Auf dem Smartphone im Browser „Zum Startbildschirm hinzufügen“ auswählen.

Du kannst den Ordner auch auf einen statischen Hosting-Anbieter hochladen.

## Hinweise zum MVP

- Es gibt noch keine Nutzerkonten oder Cloud-Synchronisierung.
- Nutzerdaten bleiben auf dem jeweiligen Gerät.
- Eigene Ideen werden nicht öffentlich geteilt oder moderiert.
- Der Teilen-Link funktioniert für die mitgelieferten Seed-Aktivitäten. Selbst erstellte Ideen sind auf anderen Geräten nicht verfügbar, weil es noch kein Backend gibt.
- Die Google-Fonts werden online geladen; ohne Internet nutzt der Browser Ersatzschriften.
- Vor einem öffentlichen Launch Datenschutz, Impressum, Nutzungsbedingungen, Barrierefreiheit und Tests ergänzen.
