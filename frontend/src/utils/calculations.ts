import type { Calculations } from "@/context/CalculatorContext"
import { toteutusOsaAlueet } from "@/data/osaAlueetData"

// Calculates the hourly effect for a single category
// based on its evaluation value and the base hour amount
export function calculateTuntivaikutus(arvio: number, perustuntimäärä: number): number {
  switch (arvio) {
    case 1:
      return 0.7 * perustuntimäärä  // arvio:1 = 0.7
    case 2:
      return 0.85 * perustuntimäärä // arvio:2 = 0.85
    case 3:
      return perustuntimäärä        // arvio:3 = 1
    case 4:
      return 1.2 * perustuntimäärä  // arvio:4 = 1.2
    case 5:
      return 1.4 * perustuntimäärä  // arvio:5 = 1.4
    default:
      return perustuntimäärä
  }
}

// Calculates the average value of all scaling factor evaluations:
// divides the sum of all scaling factor values by the number of scaling factors
export function calculateKeskiarvo(skaalaustekijät: number[]): number {
  return (
    skaalaustekijät.reduce((sum, current) => sum + current, 0) / skaalaustekijät.length
  )
}

// Converts the average scaling factor value into a scaling coefficient
export function calculateSkaalauskerroin(keskiarvo: number): number {
  return 1 - (keskiarvo - 3) * 0.15
}

// Calculates the base effect by summing the hourly effects of all categories
export function calculatePerusvaikutus(arviot: number[], perustuntimäärä: number): number {
  let sum = 0

  for (let i = 0; i < arviot.length; i++) {
    sum += calculateTuntivaikutus(arviot[i], perustuntimäärä)
  }
  return sum
}

// Calculate estimated total hours by multiplying the base effect with the scaling coefficient
export function calculateKokonaistunnit(skaalauskerroin: number, perusvaikutus: number): number {
  return skaalauskerroin * perusvaikutus
}

// Calculates the theoretical minimum hour estimate (Assumes: the lowest scaling coefficient (0.7) and the lowest category evaluation multiplier (0.7))
export function calculateMinTunnit(osaAlueetCount: number,perustuntimäärä: number): number {
  return osaAlueetCount * perustuntimäärä * 0.7 * 0.7
}

// Calculates the theoretical maximum hour estimate (Assumes: the highest scaling coefficient (1.3) and the highest category evaluation multiplier (1.4)
export function calculateMaxTunnit(osaAlueetCount: number, perustuntimäärä: number): number {
  return osaAlueetCount * perustuntimäärä * 1.4 * 1.3
}

// Calculates how far the total hours value is between the theoretical minimum and maximum values.
// Returns a percentage between 0 and 100
export function calculateMinMaxVälillä(min: number, max: number,kokonaistunnit: number): number {
  return ((kokonaistunnit - min) / (max - min)) * 100
}

// Calculates how base effect divides into main categories
export function calculateJakautuminenPääluokkiin( arviot: Record<string, number>, perustuntimäärä: number, osaAlueet: typeof toteutusOsaAlueet) {
  let sumSisältö = 0
  let sumOlosuhteet = 0
  let sumLähtötilanne = 0

  osaAlueet.forEach((pääluokka) => {
    pääluokka.osaAlueet.forEach((osaAlue) => {
      const arvio = arviot[osaAlue.osaAlue]
      const tuntivaikutus = calculateTuntivaikutus(arvio, perustuntimäärä)

      if (pääluokka.pääluokka === "Sisältö ja vaativuus") {
        sumSisältö += tuntivaikutus
      } else if (pääluokka.pääluokka === "Toteutuksen olosuhteet") {
        sumOlosuhteet += tuntivaikutus
      } else {
        sumLähtötilanne += tuntivaikutus
      }
    })
  })

  const kokonaistuntimäärä = sumSisältö + sumOlosuhteet + sumLähtötilanne
  const percentageSisältö = (sumSisältö / kokonaistuntimäärä) * 100
  const percentageOlosuhteet = (sumOlosuhteet / kokonaistuntimäärä) * 100
  const percentageLähtötilanne = (sumLähtötilanne / kokonaistuntimäärä) * 100

  return [
    { otsikko: "Sisältö ja vaativuus", arvo: sumSisältö, osuus: percentageSisältö},
    { otsikko: "Olosuhteet", arvo: sumOlosuhteet, osuus: percentageOlosuhteet },
    { otsikko: "Lähtötilanne ja tuet", arvo: sumLähtötilanne, osuus: percentageLähtötilanne},
  ]
}

// Calculate how total hours are divided into stages of the teaching stages based on the percentage distribution of the stages
export function calculateJakautuminenVaiheisiin(kokonaistunnit: number, jako: { ennen: number; aikana: number; jälkeen: number }) {
  const toHours = (v: number) => (v / 100) * kokonaistunnit

  return [
    { otsikko: "Ennen", arvo: toHours(jako.ennen), osuus: jako.ennen },
    { otsikko: "Aikana", arvo: toHours(jako.aikana), osuus: jako.aikana },
    { otsikko: "Jälkeen", arvo: toHours(jako.jälkeen), osuus: jako.jälkeen },
  ]
}

// Calculates all derived calculator metrics from tavoite, toteutus, skaalaus, and vaihejako data.
// Returns an object containing all the calculated values.
export function calculateResults(
  tavoiteData: { laatutavoite: number },
  toteutusData: { perustuntimäärä: number; arviot: Record<string, number> },
  skaalausData: { arviot: Record<string, number> },
  jako: { ennen: number; aikana: number; jälkeen: number }
): Calculations {
  const arviotWithLaatutavoite = { ...toteutusData.arviot, "Laatutavoite": tavoiteData.laatutavoite}
  const perusvaikutus = calculatePerusvaikutus(Object.values(arviotWithLaatutavoite), toteutusData.perustuntimäärä)
  const keskiarvo = calculateKeskiarvo(Object.values(skaalausData.arviot))
  const skaalauskerroin = calculateSkaalauskerroin(keskiarvo)
  const kokonaistuntimäärä = calculateKokonaistunnit(skaalauskerroin, perusvaikutus)
  const minimi = calculateMinTunnit( Object.keys(toteutusData.arviot).length, toteutusData.perustuntimäärä)
  const maksimi = calculateMaxTunnit(Object.keys(toteutusData.arviot).length, toteutusData.perustuntimäärä)
  const sijoittuminenMinMaxVälillä = calculateMinMaxVälillä( minimi, maksimi, kokonaistuntimäärä )
  const jakautuminenPääluokkiin = calculateJakautuminenPääluokkiin(arviotWithLaatutavoite, toteutusData.perustuntimäärä, toteutusOsaAlueet)
  const jakautuminenVaiheisiin = calculateJakautuminenVaiheisiin(kokonaistuntimäärä, jako)

  return {
    perusvaikutus,
    keskiarvo,
    skaalauskerroin,
    kokonaistuntimäärä,
    minimi,
    maksimi,
    sijoittuminenMinMaxVälillä,
    jakautuminenPääluokkiin,
    jakautuminenVaiheisiin,
  }
}

// Calculates the total hours based on data from the three sections of the calculator: tavoite, toteutus, and skaalaus
// used in the Library page to display the total hours for each saved calculation
export function calculateKokonaistunnitFromData(tavoite: { laatutavoite: number }, toteutus: { perustuntimäärä: number; arviot: Record<string, number> }, skaalaus: { arviot: Record<string, number> }): number {
  const arviotWithLaatutavoite = {...toteutus.arviot, "Laatutavoite": tavoite.laatutavoite}
  const perusvaikutus = calculatePerusvaikutus(Object.values(arviotWithLaatutavoite), toteutus.perustuntimäärä)
  const keskiarvo = calculateKeskiarvo(Object.values(skaalaus.arviot))
  const skaalauskerroin = calculateSkaalauskerroin(keskiarvo)

  return calculateKokonaistunnit(skaalauskerroin, perusvaikutus)
}