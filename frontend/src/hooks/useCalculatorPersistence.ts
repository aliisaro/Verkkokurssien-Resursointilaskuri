// hooks/useCalculatorPersistence.ts
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { toast } from "sonner"
import * as api from "@/api/calculationsApi"
import type { TavoiteData, ToteutusData, SkaalausData, Vaihejako } from "@/context/CalculatorContext"

interface persistenceParams {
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
  skipNextChange: () => void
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
}: persistenceParams) {
  const navigate = useNavigate()
  const [otsikko, setOtsikko] = useState("")
  const [isSaving, setIsSaving] = useState(false)

  // Save calculation -if the calculation is new, replace theparams with the calculation id
  async function handleSave(calculationTitle?: string) {
    try {
      setIsSaving(true)
      setUnsavedChanges(false)
      const payload = {
        otsikko: calculationTitle,
        luoja: "example@email.com",
        tavoite: tavoiteData,
        toteutus: toteutusData,
        skaalaus: skaalausData,
        vaihejako: vaihejako,
      }

      if (id) {
        await api.updateCalculation(id, payload)
        toast.success("Muutokset tallennettu!", { position: "top-center" })
      } else {
        const created = await api.saveCalculation(payload)
        navigate(`/resursointilaskuri/${created.id}`, { replace: true })
        toast.success("Laskelma tallennettu!", { position: "top-center" })
      }
      setOtsikko(otsikko)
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
    async function loadCalculation() {
      try {
        const data = await api.getCalculation(id!)
        skipNextChange()
        setOtsikko(data.otsikko)
        setTavoiteData({
          laatutavoite: data.tavoite.laatutavoite,
          perustelut: data.tavoite.perustelut,
          toteutusPvm: data.tavoite.toteutusPvm ? new Date(data.tavoite.toteutusPvm) : undefined,
          osallistujat: data.tavoite.osallistujat,
        })
        setToteutusData({
          perustuntimäärä: data.toteutus.perustuntimäärä,
          arviot: data.toteutus.arviot,
        })
        setSkaalausData({ arviot: data.skaalaus.arviot })
        setVaihejako({
          ennen: data.vaihejako.ennen,
          aikana: data.vaihejako.aikana,
          jälkeen: data.vaihejako.jälkeen,
        })
      } catch (err) {
        console.error(err)
      }
    }
    loadCalculation()
  }, [id])

  return { otsikko, setOtsikko, isSaving, handleSave }
}
