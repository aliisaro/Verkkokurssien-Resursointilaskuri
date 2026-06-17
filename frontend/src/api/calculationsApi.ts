const BASE_URL = "http://localhost:3001/api/laskenta"

export async function getCalculations() {
  const res = await fetch(BASE_URL)
  return res.json()
}

export async function saveCalculation(data: any) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!res.ok) {
    throw new Error("Tallennus epäonnistui.")
  }

  return res.json()
}
