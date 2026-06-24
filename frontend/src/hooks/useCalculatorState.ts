import { useState } from "react"
import { toteutusOsaAlueet } from "@/data/osaAlueetData"
import { skaalaustekijät } from "@/data/skaalausTekijätData"
import type {
  TavoiteData,
  ToteutusData,
  SkaalausData,
  VaiheSplit,
} from "@/context/CalculatorContext"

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

  const [vaiheSplit, setVaiheSplit] = useState<VaiheSplit>({
    ennen: 40,
    aikana: 50,
    jälkeen: 10,
  })

  return {
    tavoiteData,
    setTavoiteData,
    toteutusData,
    setToteutusData,
    skaalausData,
    setSkaalausData,
    vaiheSplit,
    setVaiheSplit,
  }
}
