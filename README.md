# Sortier-Spiel PWA 1.3

Installierbare Web-App, live GitHub Pages.

## Dateien
- index.html – Spiel (Version 1.3, Schwierigkeit ab Level 13 geglättet, Welten Strand/Winter/Nacht)
- manifest.webmanifest – Name, Icons, standalone
- sw.js – Service Worker, Offline-Cache, Version sortier-spiel-v1.2.4
- icons/ – 192 und 512, maskable und any

## Hosting (kostenlos, noch nicht hochgeladen)
GitHub Pages wie Blattoo/Yalla Deutsch: Ordnerinhalt in ein Repo
(z. B. sortier-spiel) auf Branch main, Pages aktivieren.
HTTPS ist Pflicht für Installation und Service Worker.
Danach auf dem Handy Link öffnen, Install-Hinweis antippen.

## Update-Regel
Bei neuer Spiel-Version in sw.js die CACHE-Version erhöhen,
sonst bekommen installierte Geräte die alte Version aus dem Cache.

## Regeln
Kein Konto, keine Werbung, kein Tracking, keine Daten.
Spielstand nur lokal im Browser (sortier-sammlung-v1).
