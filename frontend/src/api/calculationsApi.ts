const BASE_URL = "http://localhost:3001/api/laskenta"

export async function getCalculations() {
  const res = await fetch(BASE_URL)
  return res.json()
}

export async function getCalculation(id: string) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "GET",
  })

  if (!res.ok) {
    throw new Error("Avaaminen epäonnistui.")
  }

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

export async function deleteCalculation(id: string) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  })

  if (!res.ok) {
    throw new Error("Poistaminen epäonnistui.")
  }

  return res.json()
}

export async function updateCalculation(id: string, data: any) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!res.ok) {
    throw new Error("Muutosten tallentaminen epäonnistui.")
  }

  return res.json()
}