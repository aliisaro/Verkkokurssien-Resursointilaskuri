import { expect, type APIRequestContext } from '@playwright/test'
import { toteutusOsaAlueet } from '../../src/data/osaAlueetData'
import { skaalaustekijät } from '../../src/data/skaalausTekijätData'

export async function createTestLaskelmat(request: APIRequestContext, count: number) {
  const toteutusArviot = Object.fromEntries(
    toteutusOsaAlueet.flatMap((group) => group.osaAlueet.map((item) => [item.osaAlue, 3]))
  )
  const skaalausArviot = Object.fromEntries(
    skaalaustekijät.map((item) => [item.skaalaustekijä, 3])
  )

  for (let i = 0; i < count; i++) {
    const filename = `test-laskelma-${Date.now()}-${i}`
    const response = await request.post('http://localhost:3001/api/laskelma', {
      data: {
        otsikko: filename,
        luoja: 'example@email.com',
        tavoite: {
          laatutavoite: 3,
          perustelut: '',
          osallistujat: [],
        },
        toteutus: {
          perustuntimäärä: 9,
          arviot: toteutusArviot,
        },
        skaalaus: {
          arviot: skaalausArviot,
        },
        vaihejako: {
          ennen: 40,
          aikana: 50,
          jälkeen: 10,
        },
      },
    })

    expect(response.ok()).toBeTruthy()
  }
}
