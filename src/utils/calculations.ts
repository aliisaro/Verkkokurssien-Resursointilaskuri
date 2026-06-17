import { toteutusOsaAlueet } from "@/data/osaAlueetData"

// Calculates the hourly effect for a single category
// based on its evaluation value and the base hour amount
export function calculateTuntivaikutus(arvio: number, perustuntimäärä: number): number {
  switch (arvio) {
    case 1:
      return Math.round(0.7 * perustuntimäärä * 10) / 10  // arvio:1 = 0.7
    case 2:
      return Math.round(0.85 * perustuntimäärä * 10) / 10 // arvio:2 = 0.85
    case 3:
      return Math.round(perustuntimäärä * 10) / 10        // arvio:3 = 1
    case 4:
      return Math.round(1.2 * perustuntimäärä * 10) / 10  // arvio:4 = 1.2
    case 5:
      return Math.round(1.4 * perustuntimäärä * 10) / 10  // arvio:5 = 1.4
    default:
      return perustuntimäärä
  }
}

// Calculates the average value of all scaling factor evaluations
export function calculateKeskiarvo(skaalaustekijät: number[]): number {
  return (
    Math.round((skaalaustekijät.reduce((sum, current) => sum + current, 0) / skaalaustekijät.length) * 10) / 10
  )
}

// Converts the average scaling factor value into a scaling coefficient
export function calculateSkaalauskerroin(keskiarvo: number): number {
  return 1 - (keskiarvo - 3) * 0.15
}

// Calculates the total base effect by summing all the category hourly effects
export function calculatePerusvaikutus(arviot: number[], perustuntimäärä: number): number {
  let sum = 0

  for (let i = 0; i < arviot.length; i++) {
    sum += calculateTuntivaikutus(arviot[i], perustuntimäärä)
  }

  return sum
}

// Calculate estimated total hours by multiplying the total base effect with the scaling coefficient
export function calculateKokonaistunnit(skaalauskerroin: number, perusvaikutus: number): number {
  return skaalauskerroin * perusvaikutus
}

// Calculates the theoretical minimum hour estimate
// Assumes:
// - the lowest scaling coefficient (0.7)
// - the lowest category evaluation multiplier (0.7)
export function calculateMinTunnit(osaAlueetCount: number, perustuntimäärä: number): number {
  return osaAlueetCount * perustuntimäärä * 0.7 * 0.7
}

// Calculates the theoretical maximum hour estimate
// Assumes:
// - the highest scaling coefficient (1.3)
// - the highest category evaluation multiplier (1.4)
export function calculateMaxTunnit(osaAlueetCount: number, perustuntimäärä: number): number {
  return osaAlueetCount * perustuntimäärä * 1.4 * 1.3
}

// Calculates how far the total hours value is between the theoretical minimum and maximum values.
// Returns a percentage between 0 and 100
export function calculateMinMaxVälillä(min: number, max: number, kokonaistunnit: number): number {
  return ((kokonaistunnit - min) / (max - min)) * 100
}

// Calculate how base effect divides into main categories
export function calculateJakautuminenPääluokkiin(arviot: Record<string, number>, perustuntimäärä: number, osaAlueet: typeof toteutusOsaAlueet) {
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

  let pääluokat = [
    {otsikko: "Sisältö ja vaativuus", arvo: sumSisältö, osuus: percentageSisältö},
    {otsikko: "Olosuhteet", arvo: sumOlosuhteet, osuus: percentageOlosuhteet},
    {otsikko: "Lähtötilanne ja tuet", arvo: sumLähtötilanne, osuus: percentageLähtötilanne}
  ]
  return pääluokat
}

// Calculate how total hours are divided into stages of the teaching period
export function calculateJakautuminenVaiheisiin(kokonaistunnit: number) {
  let ennen = 0.4 * kokonaistunnit   // 40%
  let aikana = 0.5 * kokonaistunnit  // 50%
  let jälkeen = 0.1 * kokonaistunnit // 10%

  let vaiheet = [
    {otsikko: "Ennen", arvo: ennen, osuus: 40},
    {otsikko: "Aikana", arvo: aikana, osuus: 50}, 
    {otsikko: "Jälkeen", arvo: jälkeen, osuus: 10}
  ]

  return vaiheet
}