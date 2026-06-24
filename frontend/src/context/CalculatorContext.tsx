import * as React from "react"

// Data collected from the Tavoite tab
export interface TavoiteData {
  laatutavoite: number
  perustelut: string
  toteutusPvm: Date | undefined
  osallistujat: string[]
}

// Data collected from the Toteutus tab
export interface ToteutusData {
  perustuntimäärä: number
  arviot: Record<string, number>
}

// Data collected from the Skaalaus tab
export interface SkaalausData {
  arviot: Record<string, number>
}

// One row in a calculation distribution list
export interface JakaumaRivi {
  otsikko: string
  arvo: number
  osuus: number
}

export interface VaiheSplit {
  ennen: number
  aikana: number
  jälkeen: number
}

// Shared calculated values
export interface Calculations {
  perusvaikutus: number
  keskiarvo: number
  skaalauskerroin: number
  kokonaistuntimäärä: number
  minimi: number
  maksimi: number
  sijoittuminenMinMaxVälillä: number
  jakautuminenPääluokkiin: JakaumaRivi[]
  jakautuminenVaiheisiin: JakaumaRivi[]
}

// All data and update functions available through the context
export type CalculatorContextType = {
  tavoiteData: TavoiteData
  setTavoiteData: (data: TavoiteData) => void
  toteutusData: ToteutusData
  setToteutusData: (data: ToteutusData) => void
  skaalausData: SkaalausData
  setSkaalausData: (data: SkaalausData) => void
  calculations: Calculations
  vaiheSplit: VaiheSplit
  setVaiheSplit: (data: VaiheSplit) => void
}

// Shared context for the calculator
export const CalculatorContext = React.createContext<CalculatorContextType | null>(null)