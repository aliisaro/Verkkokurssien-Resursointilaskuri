# Verkkokurssien resursointilaskuri
Prototyyppisovellus opinnäytetyötä varten.

## Tech stack
### Frontend
- React
- TypeScript
- Vite
- shadcn/ui

### Backend
- Node.js
- Express
- Prisma
- PostgreSQL

---

## Asennus

### Vaatimukset
- Node.js (v18 tai uudempi)
- PostgreSQL (v14 tai uudempi)

### 1. Kloonaa repositorio
```bash
git clone [<repositorio-url>](https://github.com/aliisaro/Resursointilaskuri)
cd resursointilaskuri
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```

### 3. Backend
```bash
cd backend
npm install
```

Luo `.env`-tiedosto `backend/`-kansioon:
```env
DATABASE_URL="postgresql://käyttäjä:salasana@localhost:5432/tietokannan_nimi"
```

Alusta tietokanta:
```bash
npx prisma db push
npx prisma generate
```

Käynnistä backend:
```bash
npm run dev
```

---

## Tietokantarakenne

```prisma
model Laskelma {
  id         String   @id @default(uuid())
  otsikko    String
  luoja      String
  tavoite    Json
  toteutus   Json
  skaalaus   Json
  luotu      DateTime @default(now())
  paivitetty DateTime @updatedAt
}
```

---

## Käynnistys

Sovellus vaatii sekä frontendin että backendin käynnistyksen erikseen.

| Palvelu   | Komento          | Osoite                  |
|-----------|------------------|-------------------------|
| Frontend  | `npm run dev`    | http://localhost:5173   |
| Backend   | `npm run dev`    | http://localhost:3001   |
