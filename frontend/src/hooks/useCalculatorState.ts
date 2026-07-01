import { useState } from "react"
import { toteutusOsaAlueet } from "@/data/osaAlueetData"
import { skaalaustekijät } from "@/data/skaalaustekijätData"
import type { TavoiteData, ToteutusData, SkaalausData, Vaihejako } from "@/context/CalculatorContext"
import { calculateResults } from "@/utils/calculations"

// Give the calculator inital values
export function useCalculatorState() {
  const [tavoiteData, setTavoiteData] = useState<TavoiteData>({
    laatutavoite: 3,
    perustelut: "",
    toteutusPvm: undefined,
    osallistujat: [],
  })

  const [toteutusData, setToteutusData] = useState<ToteutusData>({
    perustuntimäärä: 9,
    arviot: Object.fromEntries(
      toteutusOsaAlueet.flatMap((group) =>
        group.osaAlueet.map((item) => [item.osaAlue, 3])
      )
    ),
  })

  const [skaalausData, setSkaalausData] = useState<SkaalausData>({
    arviot: Object.fromEntries(
      skaalaustekijät.map((item) => [item.skaalaustekijä, 3])
    ),
  })

  const [vaihejako, setVaihejako] = useState<Vaihejako>({
    ennen: 40,
    aikana: 50,
    jälkeen: 10,
  })

  const calculationValues = calculateResults(
    tavoiteData,
    toteutusData,
    skaalausData,
    vaihejako
  )

  return {
    tavoiteData,
    setTavoiteData,
    toteutusData,
    setToteutusData,
    skaalausData,
    setSkaalausData,
    vaihejako,
    setVaihejako,
    calculationValues,
  }
}
