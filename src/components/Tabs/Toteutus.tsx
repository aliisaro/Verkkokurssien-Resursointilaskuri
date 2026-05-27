import { CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group"
import { MinusIcon, PlusIcon } from "lucide-react"
import { Slider } from "@/components/ui/slider"
import { Separator } from "@/components/ui/separator"
import { useContext } from "react"
import { CalculatorContext } from "@/contexts/CalculatorContext"
import { calculateTuntivaikutus } from "@/utils/calculations"
import { toteutusOsaAlueet } from "@/data/osaAlueetData"

export function Toteutus() {
  const { toteutusData, setToteutusData } = useContext(CalculatorContext)!
  const { tavoiteData } = useContext(CalculatorContext)!

  return (
    <CardContent>
      <div className="flex flex-col gap-10">

        {/* Buttons to adjust the base hours */}
        <div className="grid grid-cols-2">
          <div>
            <h1 className="text-xl font-semibold">Perustuntimäärä</h1>
            <p className="text-muted-foreground">
              Voit muuttaa tätä arvoa tarpeen mukaan.
            </p>
          </div>

          <ButtonGroup className="mt-auto">
            <Button
              variant="outline"
              onClick={() => {setToteutusData({...toteutusData, perustuntimäärä: toteutusData.perustuntimäärä - 1})}}
            >
              <MinusIcon className="size-4" />
            </Button>

            <ButtonGroupText className="min-w-20 justify-center bg-card">{`${toteutusData.perustuntimäärä}h`}</ButtonGroupText>

            <Button
              variant="outline"
              onClick={() => {setToteutusData({...toteutusData, perustuntimäärä: toteutusData.perustuntimäärä + 1})}}
            >
              <PlusIcon className="size-4" />
            </Button>
          </ButtonGroup>
        </div>

        {/*Go through a list of categories and their subcategories, give each subcategory a slider for rating */}
        <div className="flex flex-col gap-10">
          {toteutusOsaAlueet.map((item) => (
            <div key={item.pääluokka}>
              <h1 className="mb-4 text-xl font-semibold sm:text-2xl">
                {item.pääluokka}
              </h1>

              <Separator />

              {item.osaAlueet.map((osaAlue) => (
                <div
                  key={osaAlue.osaAlue}
                  className="mx-4 mt-4 mb-10 flex flex-col gap-6"
                >
                  <div className="grid grid-cols-2 justify-between">
                    <h2 className="text-lg">{osaAlue.osaAlue}</h2>

                    <p className="text-muted-foreground">{osaAlue.kuvaus}</p>
                  </div>

                  <div className="flex flex-col gap-4 text-center">
                    <span className="text-center text-sm">
                      {toteutusData.arviot[osaAlue.osaAlue] ?? 3}
                    </span>

                    {/* If this is the 'laatutavoite' subcategory, show a disabled slider with the value from the previous tab */}
                    {osaAlue.osaAlue === "Tavoiteltu oppimiskokemus / laatutaso" ? 
                      <Slider
                        defaultValue={[3]}
                        min={1}
                        max={5}
                        step={1}
                        value={[tavoiteData.laatutavoite]}
                        disabled
                      />
                      :
                      <Slider
                        defaultValue={[3]}
                        min={1}
                        max={5}
                        step={1}
                        value={[toteutusData.arviot[osaAlue.osaAlue] ?? 3]}
                        onValueChange={(value) => setToteutusData({...toteutusData, arviot: {...toteutusData.arviot,[osaAlue.osaAlue]: value[0]}})}
                      />
                    }

                    <span className="text-center text-sm">
                      Tuntivaikutus:{" "}{calculateTuntivaikutus(toteutusData.arviot[osaAlue.osaAlue] ?? 3,toteutusData.perustuntimäärä)}
                    </span>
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