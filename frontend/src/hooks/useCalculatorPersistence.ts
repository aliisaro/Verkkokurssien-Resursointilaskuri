// hooks/useCalculatorPersistence.ts
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { toast } from "sonner"
import * as api from "@/api/calculationsApi"
import type { TavoiteData, ToteutusData, SkaalausData, Vaihejako } from "@/context/CalculatorContext"

interface PersistenceParams {
  id?: string
  tavoiteData: TavoiteData
  toteutusData: ToteutusData
  skaalausData: SkaalausData
  vaihejako: Vaihejako
  setTavoiteData: (d: TavoiteData) => void
  setToteutusData: (d: ToteutusData) => void
  setSkaalausData: (d: SkaalausData) => void
  setVaihejako: (d: Vaihejako) => void
  setUnsavedChanges: (v: boolean) => void
  skipNextChange: (data?: unknown[]) => void
}

export function useCalculatorPersistence({
  id,
  tavoiteData,
  toteutusData,
  skaalausData,
  vaihejako,
  setTavoiteData,
  setToteutusData,
  setSkaalausData,
  setUnsavedChanges,
  skipNextChange,
  setVaihejako,
}: PersistenceParams) {
  const navigate = useNavigate()
  const [otsikko, setOtsikko] = useState("")
  const [isSaving, setIsSaving] = useState(false)

  // Save calculation -if the calculation is new, replace the params with the calculation id
  async function handleSave(calculationTitle?: string) {
    try {
      setIsSaving(true)
      const nextTitle = calculationTitle ?? otsikko

      function markSaved() {
        skipNextChange([tavoiteData, toteutusData, skaalausData, vaihejako])
        setUnsavedChanges(false)
      }

      const payload = {
        otsikko: calculationTitle,
        luoja: "example@email.com",
        tavoite: tavoiteData,
        toteutus: toteutusData,
        skaalaus: skaalausData,
        vaihejako,
      }

      if (id) {
        await api.updateCalculation(id, payload)
        setOtsikko(nextTitle)
        markSaved()
        toast.success("Muutokset tallennettu!", { position: "top-center" })
      } else {
        const created = await api.saveCalculation(payload)
        setOtsikko(nextTitle)
        markSaved()
        navigate(`/resursointilaskuri/${created.id}`, { replace: true })
        toast.success("Laskelma tallennettu!", { position: "top-center" })
      }

      return true
    } catch (err) {
      console.error(err)
      toast.error(
        err instanceof Error ? err.message : "Tallentaminen epäonnistui.",
        { position: "top-center" }
      )
      return false
    } finally {
      setIsSaving(false)
    }
  }

  // If id exists in the params, load the existing calculation values
  useEffect(() => {
    if (!id) return
    const calculationId = id

    async function loadCalculation() {
      try {
        const data = await api.getCalculation(calculationId)

        const newTavoite = {
          laatutavoite: data.tavoite.laatutavoite,
          perustelut: data.tavoite.perustelut,
          toteutusPvm: data.tavoite.toteutusPvm ? new Date(data.tavoite.toteutusPvm) : undefined,
          osallistujat: data.tavoite.osallistujat,
        }
        const newToteutus = {
          perustuntimäärä: data.toteutus.perustuntimäärä,
          arviot: data.toteutus.arviot,
        }
        const newSkaalaus = { arviot: data.skaalaus.arviot }
        const newVaihejako = {
          ennen: data.vaihejako.ennen,
          aikana: data.vaihejako.aikana,
          jälkeen: data.vaihejako.jälkeen,
        }

        setOtsikko(data.otsikko)
        setTavoiteData(newTavoite)
        setToteutusData(newToteutus)
        setSkaalausData(newSkaalaus)
        setVaihejako(newVaihejako)

        skipNextChange([newTavoite, newToteutus, newSkaalaus, newVaihejako])
      } catch (err) {
        console.error(err)
      }
    }
    loadCalculation()
  }, [id, setTavoiteData, setToteutusData, setSkaalausData, setVaihejako, skipNextChange])

  return { otsikko: id ? otsikko : "", isSaving, handleSave }
}
