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
      <div className="flex flex-col gap-6 sm:gap-10">

        {/* Buttons to adjust the base hours */}
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-0">
          <div>
            <h1 className="font-semibold sm:text-xl text-lg ">Perustuntimäärä</h1>
            <p className="text-muted-foreground text-xs sm:text-sm ">
              Voit muuttaa tätä arvoa tarpeen mukaan.
            </p>
          </div>

          <ButtonGroup className="mt-auto w-full">
            <Button
              variant="outline"
              onClick={() => {setToteutusData({...toteutusData, perustuntimäärä: toteutusData.perustuntimäärä - 1})}}
            >
              <MinusIcon className="size-4" />
            </Button>

            <ButtonGroupText className="justify-center bg-card w-full sm:w-20 ">{`${toteutusData.perustuntimäärä}h`}</ButtonGroupText>

            <Button
              variant="outline"
              onClick={() => {setToteutusData({...toteutusData, perustuntimäärä: toteutusData.perustuntimäärä + 1})}}
            >
              <PlusIcon className="size-4" />
            </Button>
          </ButtonGroup>
        </div>

        {/*Go through a list of categories and their subcategories, give each subcategory a slider for rating */}
        <div className="flex flex-col gap-6 sm:gap-10">
          {toteutusOsaAlueet.map((item) => (
            <div key={item.pääluokka}>
              <h1 className="font-semibold text-xl mb-2 sm:text-2xl sm:mb-4">
                {item.pääluokka}
              </h1>

              <Separator />

              {item.osaAlueet.map((osaAlue) => (
                <div
                  key={osaAlue.osaAlue}
                  className="flex-col sm:mx-4 mt-4 mb-10 gap-10"
                >
                  <div className="grid gap-2 mb-2 sm:grid-cols-2 sm:gap-0 sm:mb-6">
                    <h2 className="sm:text-lg">{osaAlue.osaAlue}</h2>
                    <p className="text-muted-foreground text-xs sm:text-sm ">{osaAlue.kuvaus}</p>
                  </div>

                  <div className="flex flex-col text-center gap-2 sm:gap-4">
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