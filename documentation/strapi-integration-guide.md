# Strapi v5 Integration Guide

Vollständige Dokumentation der Strapi-Integration für den React-Onepager mit allen Problemen, Lösungen und Best Practices.

## Überblick

Dieses Projekt verwendet:
- **Frontend**: React + Vite (Port 5173/5174)
- **Backend**: Strapi v5.40.0 (Port 1337)
- **Datenbank**: SQLite (lokal)
- **Content Types**: Homepage (singleType), About Card (collectionType)

---

## Installation & Setup

### 1. Strapi Initialisierung

```bash
cd cms
npm install @strapi/strapi@latest @strapi/plugin-users-permissions@latest better-sqlite3@latest esbuild
```

**Wichtig**: `esbuild` muss explizit installiert werden, sonst gibt es beim Start Fehler.

### 2. Verzeichnisstruktur

```
cms/
├── config/
│   ├── server.js
│   ├── database.js
│   ├── middlewares.js
│   ├── admin.js
│   └── api.js
├── src/
│   └── api/
│       ├── homepage/
│       │   ├── content-types/homepage/schema.json
│       │   ├── controllers/homepage.js
│       │   ├── routes/homepage.js
│       │   └── services/homepage.js
│       └── about-card/
│           ├── content-types/about-card/schema.json
│           ├── controllers/about-card.js
│           ├── routes/about-card.js
│           └── services/about-card.js
├── public/
│   └── uploads/
├── database/
└── package.json
```

---

## Kritische Probleme und Lösungen

### Problem 1: Strapi v5 API-Struktur

**Fehler**: Frontend bekommt `null` Daten, obwohl API antwortet.

**Ursache**: Strapi v5 hat die API-Antwortstruktur geändert:
- ❌ Strapi v4: `json.data.attributes`
- ✅ Strapi v5: `json.data` (kein `.attributes` mehr!)

**Lösung** im Frontend (`src/api/strapi.js`):

```javascript
// FALSCH (Strapi v4)
const json = await res.json()
return mapHomepage(strapiBaseUrl, json?.data?.attributes)

// RICHTIG (Strapi v5)
const json = await res.json()
return mapHomepage(strapiBaseUrl, json?.data)
```

**Media-URLs**:

```javascript
// FALSCH (Strapi v4)
function buildMediaUrl(strapiBaseUrl, media) {
  const url = media?.data?.attributes?.url
  if (!url) return null
  return `${strapiBaseUrl}${url}`
}

// RICHTIG (Strapi v5)
function buildMediaUrl(strapiBaseUrl, media) {
  const url = media?.url  // Direkt im Objekt, kein .data.attributes
  if (!url) return null
  return `${strapiBaseUrl}${url}`
}
```

---

### Problem 2: SingleType Routen

**Fehler**: 404 bei `/api/homepage`

**Ursache**: Bei singleTypes muss die Route `find` heißen, nicht `findOne`.

**Lösung** (`cms/src/api/homepage/routes/homepage.js`):

```javascript
module.exports = createCoreRouter('api::homepage.homepage', {
  only: ['find'],  // NICHT 'findOne'!
  config: {
    find: {      // NICHT 'findOne'!
      auth: false,
      policies: [],
      middlewares: [],
    },
  },
});
```

---

### Problem 3: CORS-Konfiguration

**Fehler**: `Origin http://localhost:5174 is not allowed`

**Ursache**: Vite verwendet manchmal verschiedene Ports (5173, 5174, etc.).

**Lösung** (`cms/config/middlewares.js`):

```javascript
{
  name: 'strapi::cors',
  config: {
    origin: [
      'http://localhost:5173',
      'http://127.0.0.1:5173',
      'http://localhost:5174',  // Mehrere Ports erlauben!
      'http://127.0.0.1:5174'
    ],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'],
    headers: ['Content-Type', 'Authorization', 'Origin', 'Accept'],
    keepHeaderOnError: true,
  },
}
```

---

### Problem 4: Database Client Name

**Fehler**: `Unknown dialect better-sqlite3`

**Ursache**: Strapi v5 erkennt nur `'sqlite'` als Client-Namen.

**Lösung** (`cms/config/database.js`):

```javascript
module.exports = ({ env }) => ({
  connection: {
    client: 'sqlite',  // NICHT 'better-sqlite3'!
    connection: {
      filename: path.join(__dirname, '..', env('DATABASE_FILENAME', 'database/data.db')),
    },
    useNullAsDefault: true,
  },
});
```

---

### Problem 5: About Cards nicht in Homepage-Response

**Problem**: Homepage-Daten werden geladen, aber `aboutCards` ist leer/null.

**Ursache**: Bei separaten Content Types müssen Relationen manuell geladen werden.

**Beste Lösung**: Custom Controller mit automatischem Zusammenführen:

**`cms/src/api/homepage/controllers/homepage.js`**:

```javascript
const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::homepage.homepage', ({ strapi }) => ({
  async find(ctx) {
    // Get homepage data
    const result = await super.find(ctx);

    // Handle case when homepage doesn't exist yet
    if (!result || !result.data) {
      return { data: null, meta: {} };
    }

    const { data, meta } = result;

    // Fetch all about-cards
    const aboutCards = await strapi.entityService.findMany('api::about-card.about-card', {
      fields: ['title', 'text'],
      sort: { id: 'asc' },
    });

    // Add aboutCards to the homepage data
    if (data) {
      data.aboutCards = aboutCards || [];
    }

    return { data, meta };
  }
}));
```

**Wichtig**:
- Null-Check für `result` und `result.data`
- Ohne diesen Check crasht Strapi wenn Homepage noch leer ist!

---

### Problem 6: Components vs. Collections

**Vermeiden**: Bidirektionale Relationen zwischen singleType und collectionType.

**Probleme mit Components**:
- ❌ Component-Namen müssen exakt matchen (z.B. `homepage.about-card` vs. `aboutCard`)
- ❌ Verzeichnisname-Konventionen sind fehleranfällig
- ❌ `mappedBy` funktioniert nicht sauber bei singleTypes

**Empfohlene Lösung**:
- Separate collectionTypes (z.B. `about-card`)
- Custom Controller für Zusammenführung (siehe Problem 5)

---

### Problem 7: Missing Uploads Directory

**Fehler**: `The upload folder doesn't exist or is not accessible`

**Lösung**:

```bash
mkdir -p cms/public/uploads
touch cms/public/uploads/.gitkeep
```

**Wichtig**: Directory muss existieren bevor Strapi startet!

---

## Content Type Schemas

### Homepage (SingleType)

**`cms/src/api/homepage/content-types/homepage/schema.json`**:

```json
{
  "kind": "singleType",
  "collectionName": "homepages",
  "info": {
    "singularName": "homepage",
    "pluralName": "homepages",
    "displayName": "Homepage"
  },
  "options": {
    "draftAndPublish": false
  },
  "attributes": {
    "heroBadgeText": { "type": "string" },
    "heroTitle": { "type": "string" },
    "heroSubtitle": { "type": "text" },
    "heroCtaPrimaryText": { "type": "string" },
    "heroCtaSecondaryText": { "type": "string" },
    "heroImage": {
      "type": "media",
      "multiple": false,
      "allowedTypes": ["images"]
    },
    "testimonialQuote": { "type": "text" },
    "testimonialAuthor": { "type": "string" },
    "contactTitle": { "type": "string" },
    "contactDescription": { "type": "text" },
    "contactPlaceholderName": { "type": "string" },
    "contactPlaceholderEmail": { "type": "string" },
    "contactPlaceholderMessage": { "type": "string" },
    "contactButtonText": { "type": "string" },
    "footerCopyrightText": { "type": "string" }
  }
}
```

### About Card (CollectionType)

**`cms/src/api/about-card/content-types/about-card/schema.json`**:

```json
{
  "kind": "collectionType",
  "collectionName": "about_cards",
  "info": {
    "singularName": "about-card",
    "pluralName": "about-cards",
    "displayName": "About Card"
  },
  "options": {
    "draftAndPublish": false
  },
  "attributes": {
    "title": {
      "type": "string",
      "required": true
    },
    "text": {
      "type": "text",
      "required": true
    }
  }
}
```

**Wichtig**: Keine Relation zurück zur Homepage! Das vermeidet Probleme.

---

## Frontend Integration

### API Client (`src/api/strapi.js`)

Wichtige Punkte:

1. **Strapi v5 Kompatibilität**: Keine `.attributes` verwenden
2. **Flexible Daten-Mapping**: `getMaybeAttributesValue()` für Abwärtskompatibilität
3. **Fallback-Handling**: Frontend zeigt Default-Daten wenn API leer ist

```javascript
export function mapHomepage(strapiBaseUrl, data) {
  if (!data) return null

  return {
    heroBadgeText: data.heroBadgeText,
    heroTitle: data.heroTitle,
    // ... andere Felder

    aboutCards: (() => {
      const raw = data.aboutCards
      const items = raw?.data || raw  // Flexibel für v4/v5
      if (!Array.isArray(items)) return []

      return items.map((card) => ({
        title: getMaybeAttributesValue(card, 'title'),
        text: getMaybeAttributesValue(card, 'text'),
      }))
    })(),
  }
}
```

---

## Entwicklungs-Workflow

### Strapi starten (lokal)

```bash
cd cms
npm run develop
```

Strapi läuft auf: http://localhost:1337
Admin Panel: http://localhost:1337/admin

### API testen

```bash
# Homepage abrufen
curl 'http://localhost:1337/api/homepage?populate=*'

# About Cards abrufen
curl 'http://localhost:1337/api/about-cards'
```

### Frontend starten

```bash
npm run dev
```

---

## Troubleshooting

### Frontend zeigt Fallback-Daten

**Prüfen**:
1. Ist Strapi gestartet? → `http://localhost:1337/admin`
2. Existiert Homepage-Content? → Content Manager → Homepage
3. API-Response prüfen: `curl 'http://localhost:1337/api/homepage?populate=*'`
4. Browser DevTools → Network Tab → Request zu `/api/homepage` prüfen
5. CORS-Fehler? → `middlewares.js` prüfen

### 500 Error beim API-Aufruf

**Häufigste Ursache**: Controller crasht wegen null-Daten.

**Lösung**: Null-Checks im Controller (siehe Problem 5)

### Strapi startet nicht

**Checks**:
1. `node_modules` vollständig? → `npm install`
2. `esbuild` installiert? → `npm install esbuild`
3. `public/uploads` existiert? → `mkdir -p public/uploads`
4. Database-Client korrekt? → `client: 'sqlite'` nicht `'better-sqlite3'`

---

## Best Practices

### 1. Content Type Design

- ✅ SingleType für Seiten-Content (Homepage, About Page, etc.)
- ✅ CollectionType für wiederverwendbare Items (Cards, Posts, etc.)
- ✅ Custom Controller für Zusammenführung
- ❌ KEINE bidirektionalen Relationen bei singleTypes
- ❌ KEINE Components wenn Collections + Controller einfacher sind

### 2. API-Integration

- ✅ Null-Checks überall
- ✅ Fallback-Daten im Frontend
- ✅ Flexible Daten-Mapper (v4/v5 kompatibel)
- ✅ CORS für alle möglichen Ports

### 3. Entwicklung

- ✅ API mit `curl` testen vor Frontend-Debugging
- ✅ Browser DevTools Network Tab nutzen
- ✅ Strapi-Logs beobachten bei Fehlern
- ✅ Nach Schema-Änderungen Strapi neu starten

---

## Docker Deployment (NICHT EMPFOHLEN)

### Problem 8: Components Directory Konflikt

**Fehler beim Docker Build**:
```
Error: Error on attribute aboutCards in model homepage(api::homepage.homepage):
Metadata for "homepage.about-card" not found
```

**Ursache**:
- Das `cms/src/components` Verzeichnis wurde während der Entwicklung erstellt/gelöscht
- Docker kopiert ALLE Dateien (auch alte/gelöschte Components)
- Strapi versucht nicht-existierende Components zu laden
- Der Component-Name-Matching ist sehr fehleranfällig (`aboutCard` vs `about-card`)

**Was passiert**:
1. Initial wurde versucht, Components statt Collections zu verwenden
2. Components wurden in `cms/src/components/homepage/aboutCard/` erstellt
3. Schema referenzierte verschiedene Namen: `homepage.about-card`, `content.about-card`, etc.
4. Umbenennung von `aboutCard` → `about-card` funktionierte lokal, aber nicht in Docker
5. Alte Component-Definitionen blieben im Cache/Verzeichnissen

**Warum Docker das Problem verschlimmert**:
- Docker cached Layers aggressiv
- Gelöschte Dateien im lokalen FS existieren noch im Docker Image
- Volume Mounts können out-of-sync sein
- Build-Context enthält .git, node_modules, etc. wenn .dockerignore fehlt

**Lösung (wenn Docker unbedingt nötig)**:

1. **Components komplett entfernen**:
```bash
rm -rf cms/src/components
```

2. **Saubere .dockerignore**:
```
node_modules
.cache
.strapi
dist
build
.env
.git
.gitignore
.tmp
database/*.db*
.strapi-updater.json
```

3. **Docker Cache leeren**:
```bash
docker-compose down -v
docker system prune -a
```

4. **Neu bauen**:
```bash
docker-compose build --no-cache strapi
docker-compose up strapi
```

**Empfehlung**:
❌ **Docker NICHT verwenden für Strapi Development**

Gründe:
- Strapi Hot-Reload funktioniert schlecht in Docker
- Build-Zeit sehr lang (5+ Minuten)
- Component-Probleme sind schwerer zu debuggen
- Volume-Mounts können Permissions-Probleme haben
- SQLite-DB Zugriff über Volumes ist langsam

✅ **Stattdessen: Lokal entwickeln**
```bash
cd cms
npm run develop
```

**Production Docker** (wenn unbedingt nötig):
- Nur für Production-Builds verwenden
- Vorher lokal testen
- Multi-Stage Builds für kleinere Images
- PostgreSQL statt SQLite in Production

### Docker-Compose (falls verwendet)

Minimales Setup (funktioniert, aber nicht empfohlen):

```yaml
services:
  strapi:
    build:
      context: ./cms
      dockerfile: Dockerfile
    container_name: onepager_strapi
    restart: unless-stopped
    ports:
      - "1337:1337"
    volumes:
      - ./cms/database:/opt/app/database
      - ./cms/public/uploads:/opt/app/public/uploads
      # NICHT src/ mounten - führt zu Component-Problemen!
    environment:
      NODE_ENV: production
      HOST: 0.0.0.0
      PORT: 1337
      DATABASE_FILENAME: database/data.db
```

**Wichtig**:
- ❌ NICHT `./cms/src` als Volume mounten
- ❌ NICHT `./cms/config` als Volume mounten
- ✅ NUR `database` und `uploads` mounten

---

## Zusammenfassung der Hauptprobleme

1. **Strapi v5 API-Struktur**: Kein `.attributes` mehr → Direct access auf `data`
2. **SingleType Routen**: `find` statt `findOne`
3. **CORS**: Multiple Ports erlauben (5173, 5174)
4. **Database Client**: `'sqlite'` statt `'better-sqlite3'`
5. **About Cards Integration**: Custom Controller für Zusammenführung
6. **Null-Handling**: Controller muss leere Homepage behandeln
7. **Media URLs**: Direkter Zugriff auf `media.url`
8. **Docker Components**: Components-Verzeichnis führt zu Build-Fehlern → Lokal entwickeln!

---

## Erfolgreiches Setup

Nach korrekter Konfiguration:

✅ API Response: `http://localhost:1337/api/homepage?populate=*`
```json
{
  "data": {
    "id": 1,
    "heroBadgeText": "...",
    "aboutCards": [
      {"id": 1, "title": "Card 1", "text": "..."},
      {"id": 2, "title": "Card 2", "text": "..."}
    ]
  }
}
```

✅ Frontend zeigt Strapi-Daten statt Fallbacks
✅ Keine CORS-Fehler
✅ About Cards werden korrekt geladen

---

**Version**: Strapi v5.40.0, React 18, Vite 6
**Datum**: März 2026
**Status**: Production Ready ✅
