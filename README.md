# Verkkokurssien resursointilaskuri
Prototyyppisovellus opinnäytetyötä varten.

## Tausta
Prototyyppi-sovellus on luotu resursointilaskuri Excel-tiedoston pohjalta ([docs/Resursointilaskuri.xlsx](https://github.com/aliisaro/Verkkokurssien-Resursointilaskuri/tree/b15830fe2322fc9e9ce53766d9d280d23399200b/docs)).

## Teknologiat

### Frontend
- React + React Router
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui

### Backend
- Node.js
- Express
- TypeScript
- Prisma
- PostgreSQL

### Testaus
- Playwright

## Kuvakaappaukset

<table>
  <tr>
    <td><img src="docs/screenshots/etusivu.png" alt="Etusivu" width="380"></td>
    <td><img src="docs/screenshots/laskuri-tavoite1.png" alt="Tavoite" width="380"></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/laskuri-toteutus1.png" alt="Toteutus" width="380"></td>
    <td><img src="docs/screenshots/laskuri-skaalaus.png" alt="Skaalaus" width="380"></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/laskuri-yhteenveto1.png" alt="Yhteenveto" width="380"></td>
    <td><img src="docs/screenshots/tallentaminen.png" alt="Tallentaminen" width="380"></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/arkisto.png" alt="Arkisto" width="380"></td>
    <td><img src="docs/screenshots/mobiilinäkymät.png" alt="Mobiilinäkymät" width="380"></td>
  </tr>
</table>

### Sovelluksen arkkitehtuuri
![Sovelluksen arkkitehtuurikaavio](docs/sovellusarkkitehtuuri.png)
---

## Asennus

### Vaatimukset
- Node.js (v24 tai uudempi, kehitetty v24.14.0:lla)
- PostgreSQL (v18 tai uudempi, kehitetty ja testattu v18:lla)

### 1. Kloonaa repositorio
```bash
git clone https://github.com/aliisaro/Resursointilaskuri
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

## Kansiorakenne

```
backend/
├── prisma/           # Tietokantayhteys ja taulun malli
├── src/
│   ├── routes/       # REST API-reitit
│   ├── middleware/   # Väliohjelmat
│   ├── app.ts        # Express-sovelluksen konfiguraatio
│   └── server.ts     # Palvelimen käynnistys

frontend/
├── src/
│   ├── api/          # Funktiot API-kutsuihin backendille
│   ├── components/   # Käyttöliittymän komponentit
│   ├── context/      # React Context käyttöliittymän tilanhallintaan
│   ├── data/         # Staattinen data (osa-alueet ja skaalaustekijät)
│   ├── hooks/        # Custom React hookit
│   ├── lib/          # Kirjastojen apufunktiot (shadcn/ui)
│   ├── pages/        # Sovelluksen sivut
│   ├── router/       # Sivujen reitit
│   ├── utils/        # Laskufunktiot ja PDF-vienti
│   └── main.tsx      # React-sovelluksen käynnistyspiste
└── tests/            # Playwright-testit
```

## Tietokantarakenne

```prisma
model Laskelma {
  id         String   @id @default(uuid())
  otsikko    String
  luoja      String
  tavoite    Json
  toteutus   Json
  skaalaus   Json
  vaihejako  Json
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
