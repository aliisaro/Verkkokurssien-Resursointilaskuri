import type { TavoiteData, ToteutusData, SkaalausData, VaiheSplit } from "../context/CalculatorContext"

export interface LaskelmaPayload {
  tavoite: TavoiteData
  toteutus: ToteutusData
  skaalaus: SkaalausData
  vaiheSplit: VaiheSplit
}

const BASE_URL = "http://localhost:3001/api/laskelma"

export async function getCalculations() {
  const res = await fetch(BASE_URL)

  if (!res.ok) {
    const { error } = await res.json()
    throw new Error(error ?? "Laskelmien hakeminen epäonnistui.")
  }

  return res.json()
}

export async function getCalculation(id: string) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "GET",
  })

  if (!res.ok) {
    const { error } = await res.json()
    throw new Error(error ?? "Lataaminen epäonnistui.")
  }

  return res.json()
}

export async function saveCalculation(data: LaskelmaPayload) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify(data),
  })

  if (!res.ok) {
    const { error } = await res.json()
    throw new Error(error ?? "Tallentaminen epäonnistui.")
  }

  return res.json()
}

export async function deleteCalculation(id: string) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  })

  if (!res.ok) {
    const { error } = await res.json()
    throw new Error(error ?? "Poistaminen epäonnistui.")
  }

  return res.json()
}

export async function updateCalculation(id: string, data: LaskelmaPayload) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!res.ok) {
    const { error } = await res.json()
    throw new Error(error ?? "Päivittäminen epäonnistui.")
  }

  return res.json()
}
