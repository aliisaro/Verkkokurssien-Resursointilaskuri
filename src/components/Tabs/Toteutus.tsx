import { CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group"
import { MinusIcon, PlusIcon } from "lucide-react"
import { Slider } from "@/components/ui/slider"
import { Separator } from "@/components/ui/separator"
import { useContext } from "react"
import { CalculatorContext } from "@/contexts/CalculatorContext"
import { calculateTuntivaikutus, calculatePerusvaikutus } from "@/utils/calculations"
import { toteutusOsaAlueet } from "@/data/osaAlueetData"

export function Toteutus() {
  const { toteutusData, setToteutusData, tavoiteData } = useContext(CalculatorContext)!

  const arviotWithLaatutavoite = {...toteutusData.arviot, "Tavoiteltu oppimiskokemus / laatutaso": tavoiteData.laatutavoite}
  const perusvaikutus = calculatePerusvaikutus(Object.values(arviotWithLaatutavoite), toteutusData.perustuntimäärä)

  return (
    <CardContent>
      <div className="flex flex-col gap-10">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="shadow-sm border rounded-xl p-2 sm:p-4">
            <h1 className="font-semibold text-sm sm:text-base">Perustuntimäärä</h1>
            <p className="text-muted-foreground text-xs sm:text-sm">Voit muuttaa tätä arvoa tarpeen mukaan.</p>
            
            {/* Buttons to adjust the base hours */}
            <ButtonGroup className="mt-4 w-full">
              <ButtonGroupText className="justify-center bg-card w-full">{`${toteutusData.perustuntimäärä}h`}</ButtonGroupText>
              <Button
                variant="outline"
                onClick={() => {setToteutusData({...toteutusData, perustuntimäärä: toteutusData.perustuntimäärä - 1})}}
              >
                <MinusIcon className="size-4" />
              </Button>
              <Button
                variant="outline"
                onClick={() => {setToteutusData({...toteutusData, perustuntimäärä: toteutusData.perustuntimäärä + 1})}}
              >
                <PlusIcon className="size-4" />
              </Button>
            </ButtonGroup>
          </div>
          
          <div className="shadow-sm border rounded-xl p-2 sm:p-4">
            <h1 className="font-semibold text-sm sm:text-base">Perusvaikutus: {perusvaikutus.toFixed(1)}h</h1>
            <p className="text-muted-foreground text-xs sm:text-sm ">Summa kaikista arvioitavista osa-alueista.</p>
          </div>
        </div>

        {/*Go through a list of categories and their subcategories, give each subcategory a slider for rating */}
        <div className="flex flex-col gap-6 sm:gap-10">
          {toteutusOsaAlueet.map((item) => (
            <div key={item.pääluokka}>
              <h1 className="font-semibold text-xl mb-2 sm:text-2xl sm:mb-4">{item.pääluokka}</h1>

              <Separator />

              {item.osaAlueet.map((osaAlue) => (
                <div key={osaAlue.osaAlue} className="flex-col sm:mx-4 mt-4 mb-10 gap-10">
                  <div className="grid gap-2 mb-2 sm:grid-cols-2 sm:gap-0 sm:mb-6">
                    <h1 className="sm:text-base">{osaAlue.osaAlue}</h1>
                    <p className="text-muted-foreground text-xs sm:text-sm ">{osaAlue.kuvaus}</p>
                  </div>

                  <div className="flex flex-col text-center gap-2 sm:gap-4">
                    <span className="text-center text-sm">{toteutusData.arviot[osaAlue.osaAlue]}</span>

                    {/* If this is the 'laatutavoite' subcategory, show a disabled slider with the value from the previous tab */}
                    <Slider
                      defaultValue={[3]}
                      min={1}
                      max={5}
                      step={1}
                      value={osaAlue.osaAlue === "Tavoiteltu oppimiskokemus / laatutaso" ? [tavoiteData.laatutavoite] : [toteutusData.arviot[osaAlue.osaAlue]]}
                      disabled={osaAlue.osaAlue === "Tavoiteltu oppimiskokemus / laatutaso"}
                      onValueChange={osaAlue.osaAlue === "Tavoiteltu oppimiskokemus / laatutaso" ? undefined : (value) => setToteutusData({...toteutusData, arviot: {...toteutusData.arviot,[osaAlue.osaAlue]: value[0]}})}
                    />

                    {/* For 'laatutavoite' subcategory, use the value from 'laatutavoite' to calculate hourly effect. */}
                    <span className="text-center text-sm">
                      Tuntivaikutus:{" "}{calculateTuntivaikutus(osaAlue.osaAlue === "Tavoiteltu oppimiskokemus / laatutaso" ? tavoiteData.laatutavoite : toteutusData.arviot[osaAlue.osaAlue], toteutusData.perustuntimäärä).toFixed(1)}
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