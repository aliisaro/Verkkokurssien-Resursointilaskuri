import * as React from "react"

// Data collected in the Tavoite tab
export interface TavoiteData {
  laatutavoite: number
  perustelut: string
  päivämäärä: Date | undefined
  osallistujat: string[]
}

// All data and update functions available through the context
export type CalculatorContextType = {
  tavoiteData: TavoiteData
  setTavoiteData: (data: TavoiteData) => void
}

// Shared context for the calculator
export const CalculatorContext = React.createContext<CalculatorContextType | null>(null)