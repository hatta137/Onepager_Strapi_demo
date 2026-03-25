# Strapi AI Agent Setup Playbook (Template)

Dieses Dokument ist eine Vorlage fuer einen KI-Agenten, um in neuen Projekten schnell und reproduzierbar ein Strapi v5 Setup aufzubauen und die Frontend-Integration stabil zu halten.

## Zielbild

- Strapi v5 laeuft sauber (API + Admin).
- Frontend bekommt erwartete Daten (insb. `homepage` und `aboutCards`).
- Media-URLs und CORS funktionieren.
- Optional: Strapi laeuft via Docker; der OnePager bleibt lokal (kein Docker fuer das Frontend).

## Annahmen

- Projekt nutzt React + Vite fuer das Frontend.
- Strapi Version: 5.x (aktuell im Template: 5.40.0).
- Content-Modelle orientieren sich an:
  - `homepage` (singleType)
  - `about-card` (collectionType)

## Agent-Arbeitsablauf (immer in dieser Reihenfolge)

1. Projekt-Initialisierung und Randbedingungen pruefen
2. Strapi Content Types und Schemas anlegen
3. Strapi Konfiguration anpassen (CORS, DB Client, Server)
4. Custom Controller fuer Homepage-Zusammenfuehrung implementieren
5. Frontend API Client und Mapping anpassen (Strapi v5 Antwortstruktur)
6. Smoke-Tests mit `curl` ausfuehren
7. Optional: Docker nur fuer Strapi konfigurieren und deployen
8. Logging/Fehlersuche als letzte Stufe

## 1) Projekt-Initialisierung und Randbedingungen pruefen

Der Agent soll vor Änderungen sicherstellen:

- `cms/package.json` beinhaltet `@strapi/strapi` v5 und `esbuild` (wichtig: `esbuild` explizit vorhanden).
- SQLite-Setup ist konsistent (entweder SQLite lokal oder via Docker).
- `uploads`-Ordner existiert.

Konkrete Checks (Beispiele):

- Existiert `cms/public/uploads/.gitkeep` (oder ein anderer Marker), damit der Ordner beim Build/Start existiert?
- Exisitiert ein DB File-Pfad in `DATABASE_FILENAME` (im Template: `database/data.db`).

## 2) Content Types anlegen

### Homepage (singleType)

- Schema-Goal:
  - Felder wie `heroBadgeText`, `heroTitle`, `heroSubtitle`, etc.
  - `heroImage` als `media` (multiple: false, allowedTypes: ["images"])
  - `aboutCards` wird nicht als Relation modelliert, sondern spaeter ueber einen Controller zusammengefuehrt.

### About Card (collectionType)

- Schema-Goal:
  - Attribute: `title` (string), `text` (text)
- WICHTIG:
  - Keine Rueckrelation zur Homepage modellieren (reduziert Strapi v5 Relationen-/Component-Probleme).

## 3) Strapi Konfiguration anpassen

### 3.1 CORS

- Der Agent soll sicherstellen, dass `cms/config/middlewares.js` die Vite-Ports abdeckt.
- Im Template sind zusaetzliche Ports erlaubt (z.B. 5173 und 5174), damit Cross-Origin Fehler bei unterschiedlicher Vite-Konfiguration vermieden werden.

### 3.2 Server

- `cms/config/server.js` muss `host` korrekt setzen (Template: `HOST` default `0.0.0.0`) und den Port ueber `PORT`/Env steuern.

### 3.3 Datenbank Client Name

- Der Agent soll sicherstellen, dass in `cms/config/database.js` als `client` wirklich `sqlite` verwendet wird.
- Nicht `better-sqlite3` als Client-Namen verwenden.

## 4) Custom Controller fuer Homepage-Zusammenfuehrung

Der Agent soll einen Custom Controller implementieren, der:

- `find` fuer die Homepage aus `singleType` holt (wichtig: `find`, nicht `findOne`).
- Falls die Homepage noch leer/undefiniert ist:
  - Null-Checks ausfuehren
  - kontrolliert `{ data: null, meta: {} }` zurueckgeben (sonst crasht Strapi)
- Danach `about-card` Eintraege laden und an `data.aboutCards` uebersetzen/anhaengen.

Zusatz: Nur Collections verwenden (keine Components) fuer `about-card`-Items, um Docker- und Naming-Probleme zu vermeiden.

## 5) Frontend API Client und Mapping anpassen (Strapi v5)

Der Agent soll sicherstellen, dass das Frontend die Strapi v5 Antwortstruktur richtig verarbeitet:

- Strapi v5: `json.data` (kein `json.data.attributes` mehr).
- Media-URLs: `media.url` direkt (nicht `media.data.attributes.url`).

Konkrete Mapping-Regeln:

- `fetchHomepage()` ruft `/api/homepage?populate=*` auf und uebergibt `json?.data` an `mapHomepage(...)`.
- `mapHomepage(...)` mappt Felder direkt aus dem `attributes`-Objekt der `singleType`-Response (im Template heisst der Parameter `attributes`, intern ist es aber `json.data`).
- `aboutCards`:
  - Agent soll `aboutCards` aus `data.aboutCards` lesen.
  - Ruecksicht auf moegliche v4/v5 Formen nehmen:
    - `raw?.data` oder `raw`
  - Dann zu `{ title, text }` matchen, ohne harte Annahmen ueber `attributes`.

## 6) Smoke-Tests mit curl ausfuehren

Der Agent soll die API direkt testen, bevor er UI/Frontend debuggt.

Beispiele:

- Homepage:
  - `curl 'http://localhost:1337/api/homepage?populate=*'`
- About Cards:
  - `curl 'http://localhost:1337/api/about-cards'`

Erwartetes Ergebnis:

- `homepage` Response enthaelt `data` (und `aboutCards` ist nicht immer leer, wenn mindestens ein `about-card` Eintrag existiert).
- Keine 404/500 Fehler aufgrund von Controller/Route Problemen.

## 7) Optional: Docker nur fuer Strapi konfigurieren

## Wichtig: OnePager NICHT via Docker

- Der Agent soll Docker nur fuer `cms/` (Strapi) nutzen.
- Frontend laeuft lokal (z.B. via `npm run dev`), weil Strapi Hot-Reload in Docker zwar moeglich ist, aber im Template ausdrücklich als weniger empfohlen gilt.

### 7.1 Docker Build Ziel

Im Template wird ein Produktions-Image gebaut:

- Alpine Basisimage
- Native Build-Tools installiert (`python3`, `make`, `g++`)
- `npm ci` im `cms/` Ordner

Der Agent soll sicherstellen, dass die Docker-Umgebung native Module wie `better-sqlite3` bauen kann.

### 7.2 Volumes richtig mounten

Der Agent soll im Docker-Compose (oder Kubernetes) NICHT mounten:

- `cms/src`
- `cms/config`

Im Template wird nur gemountet:

- `./cms/database` nach `/opt/app/database`
- `./cms/public/uploads` nach `/opt/app/public/uploads`

Grund (aus den Erfahrungen):

- Mounts von `cms/src` fuehren oft zu "veralteten" oder falschen Component-/Model-Namings und Docker Cache Out-of-Sync Problemen.

### 7.3 Docker-Compose Minimal-Profil

- Dienstname: `strapi`
- Port Mapping: `1337:1337`
- Env:
  - `DATABASE_FILENAME=database/data.db`
  - Secrets: `APP_KEYS`, `JWT_SECRET`, etc. (ueber `.env`)
- `restart: unless-stopped`

## 8) Fehlersuche (Agent muss das als Entscheidungsbaum nutzen)

### Symptom: Frontend zeigt Fallbacks trotz erfolgreichem API Call

- Pruefe, ob das Frontend `json.data.attributes` statt `json.data` erwartet.
- Pruefe, ob `media.url` statt `media.data.attributes.url` benutzt wird.

### Symptom: `404 /api/homepage`

- Pruefe Strapi singleType Route:
  - Muss `find` heissen (nicht `findOne`).

### Symptom: `500` in Strapi Controller

- Pruefe Null-Checks:
  - Homepage kann am Anfang fehlen (singleType noch nicht erstellt).
- Stelle sicher, dass der Controller `{ data: null, meta: {} }` zurueckgeben kann.

### Symptom: `Unknown dialect better-sqlite3`

- Pruefe `cms/config/database.js`:
  - `client` muss `sqlite` sein.

### Symptom: Docker Build/Start fehlschlaegt bei SQLite

- Pruefe Dockerfile:
  - Native Build-Tools installiert?
- Pruefe Docker Image:
  - `node:...-alpine` benoetigt das Toolchain-Paket fuer `better-sqlite3`.

## Vorlage fuer neue Projekte (Parameter)

Der Agent soll fuer neue Projekte nur die folgenden Parameter anpassen:

- Content Type Namen und Schema-Felder:
  - `homepage` (singleType) Attribute
  - `about-card` (collectionType) Attribute
- Controller-Join Logik:
  - Welche Collection wird in die Homepage gepackt?
  - Welche Felder werden gemappt?
- Frontend Mapping:
  - welche Keys vom Homepage-Objekt erwartet werden

## Output-Konvention des Agenten

Nach jeder erfolgreichen Ausfuehrung soll der Agent folgende Artefakte als Ergebnis zurueckgeben:

- Welche Dateien wurden angepasst/erstellt (Liste).
- Welche `curl` Requests wurden erfolgreich ausgefuehrt (mit Endpunkten).
- Eine kurze Zusammenfassung der erwarteten Response-Struktur (`json.data` und `aboutCards`).

