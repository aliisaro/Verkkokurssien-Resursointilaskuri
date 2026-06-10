import { CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group"
import { MinusIcon, PlusIcon } from "lucide-react"
import { Slider } from "@/components/ui/slider"
import { useContext } from "react"
import { CalculatorContext } from "@/contexts/CalculatorContext"
import { toteutusOsaAlueet } from "@/data/osaAlueetData"
import { calculateTuntivaikutus } from "@/utils/calculations"

export function Toteutus() {
  const { toteutusData, setToteutusData, tavoiteData } =
    useContext(CalculatorContext)!

  return (
    <CardContent>
      <div className="flex flex-col gap-8">
        <div className="grid rounded-xl border bg-card p-3 shadow-xs sm:w-[65%] sm:grid-cols-2 sm:p-4">
          <div className="mb-2 space-y-1">
            <h1 className="text-base font-semibold sm:text-xl">
              Perustuntimäärä
            </h1>
            <p className="text-xs text-muted-foreground sm:text-sm">
              Voit muuttaa tätä arvoa tarpeen mukaan.
            </p>
          </div>

          <ButtonGroup className="my-auto w-full justify-end">
            <ButtonGroupText className="w-full justify-center bg-card sm:w-30">{`${toteutusData.perustuntimäärä} h`}</ButtonGroupText>
            <Button
              variant="outline"
              aria-label="Vähennä perustuntimäärää"
              onClick={() => {
                setToteutusData({
                  ...toteutusData,
                  perustuntimäärä: toteutusData.perustuntimäärä - 1,
                })
              }}
            >
              <MinusIcon className="size-4" />
            </Button>
            <Button
              variant="outline"
              aria-label="Lisää perustuntimäärää"
              onClick={() => {
                setToteutusData({
                  ...toteutusData,
                  perustuntimäärä: toteutusData.perustuntimäärä + 1,
                })
              }}
            >
              <PlusIcon className="size-4" />
            </Button>
          </ButtonGroup>
        </div>

        <div className="flex flex-col gap-6 sm:gap-10">
          {/*Go through a list of categories, give each category a title*/}
          {toteutusOsaAlueet.map((item) => (
            <div key={item.pääluokka}>
              <h1 className="border-b pb-2 text-base font-semibold sm:text-xl">
                {item.pääluokka}
              </h1>

              {/*Go through a list of subcategories inside main categories, 
              give each subcategory a title, descrpition and slider for rating */}
              {item.osaAlueet.map((osaAlue) => (
                <div
                  key={osaAlue.osaAlue}
                  className="border-b px-2 pt-4 pb-8 last:border-b-0 sm:px-4 sm:pt-6"
                >
                  <div className="mb-6 grid gap-2">
                    <h1 className="sm:text-base">{osaAlue.osaAlue}</h1>
                    <p className="text-xs text-muted-foreground sm:max-w-[50%] sm:text-sm">
                      {osaAlue.kuvaus}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 text-center sm:gap-4">
                    <div className="relative mb-1 flex items-center justify-center">
                      <span className="text-sm">
                        {osaAlue.osaAlue ===
                        "Tavoiteltu oppimiskokemus / laatutaso"
                          ? tavoiteData.laatutavoite
                          : toteutusData.arviot[osaAlue.osaAlue]}
                      </span>
                      <p className="absolute right-0 text-xs text-muted-foreground">
                        Vaikutus:{" "}
                        {calculateTuntivaikutus(
                          osaAlue.osaAlue ===
                            "Tavoiteltu oppimiskokemus / laatutaso"
                            ? tavoiteData.laatutavoite
                            : toteutusData.arviot[osaAlue.osaAlue],
                          toteutusData.perustuntimäärä
                        ).toFixed(1)}
                        h
                      </p>
                    </div>

                    {/* Display slider for  for 'Tavoiteltu oppimiskokemus / laatutaso' (inherited from previous tab) */}
                    <Slider
                      aria-label={osaAlue.osaAlue}
                      defaultValue={[3]}
                      min={1}
                      max={5}
                      step={1}
                      value={
                        osaAlue.osaAlue ===
                        "Tavoiteltu oppimiskokemus / laatutaso"
                          ? [tavoiteData.laatutavoite]
                          : [toteutusData.arviot[osaAlue.osaAlue]]
                      }
                      disabled={
                        osaAlue.osaAlue ===
                        "Tavoiteltu oppimiskokemus / laatutaso"
                      }
                      onValueChange={
                        osaAlue.osaAlue ===
                        "Tavoiteltu oppimiskokemus / laatutaso"
                          ? undefined
                          : (value) =>
                              setToteutusData({
                                ...toteutusData,
                                arviot: {
                                  ...toteutusData.arviot,
                                  [osaAlue.osaAlue]: value[0],
                                },
                              })
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </CardContent>
  )
}

export default Toteutus
