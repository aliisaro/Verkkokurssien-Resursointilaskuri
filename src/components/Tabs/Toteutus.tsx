import { CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group"
import { Badge } from "@/components/ui/badge"
import { MinusIcon, PlusIcon } from "lucide-react"
import { Slider } from "@/components/ui/slider"
import { Separator } from "@/components/ui/separator"
import { useContext } from "react"
import { CalculatorContext } from "@/contexts/CalculatorContext"
import { calculateTuntivaikutus, calculatePerusvaikutus} from "@/utils/calculations"
import { toteutusOsaAlueet } from "@/data/osaAlueetData"

export function Toteutus() {
  const { toteutusData, setToteutusData, tavoiteData } = useContext(CalculatorContext)!

  const arviotWithLaatutavoite = {...toteutusData.arviot, "Tavoiteltu oppimiskokemus / laatutaso": tavoiteData.laatutavoite,}
  const perusvaikutus = calculatePerusvaikutus(Object.values(arviotWithLaatutavoite),toteutusData.perustuntimäärä)

  return (
    <CardContent>
      <div className="flex flex-col gap-10">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-accent p-2 sm:p-4">
            <h1 className="text-sm font-semibold sm:text-base">Perustuntimäärä</h1>
            <p className="text-xs text-muted-foreground sm:text-sm">Voit muuttaa tätä arvoa tarpeen mukaan.</p>

            {/* Buttons to adjust the base hours */}
            <ButtonGroup className="mt-4 w-full">
              <ButtonGroupText className="w-full justify-center bg-card">{`${toteutusData.perustuntimäärä} h`}</ButtonGroupText>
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

          <div className="rounded-xl bg-accent p-2 sm:p-4">
            <h1 className="text-sm font-semibold sm:text-base">Perusvaikutus</h1>
            <p className="text-xs text-muted-foreground sm:text-sm">Summa kaikista arvioitavista osa-alueista.</p>
            <Badge variant="green" className="mt-2 sm:mt-4">{perusvaikutus.toFixed(1)} h</Badge>
          </div>
        </div>

        {/*Go through a list of categories and their subcategories, give each subcategory a slider for rating */}
        <div className="flex flex-col gap-6 sm:gap-10">
          {toteutusOsaAlueet.map((item) => (
            <div key={item.pääluokka}>
              <h1 className="mb-2 text-xl font-semibold sm:mb-4 sm:text-2xl">
                {item.pääluokka}
              </h1>

              <Separator />

              {item.osaAlueet.map((osaAlue) => (
                <div key={osaAlue.osaAlue} className="mt-4 mb-10 flex-col gap-10 sm:mx-4">
                  <div className="mb-2 grid gap-2 sm:mb-6 sm:grid-cols-2 sm:gap-0">
                    <h1 className="sm:text-base">{osaAlue.osaAlue}</h1>
                    <p className="text-xs text-muted-foreground sm:text-sm">
                      {osaAlue.kuvaus}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 text-center sm:gap-4">
                    <span className="text-center text-sm">
                      {toteutusData.arviot[osaAlue.osaAlue]}
                    </span>

                    {/* Display slider for rating - disabled for 'Tavoiteltu oppimiskokemus / laatutaso' (inherited from previous tab) */}
                    <Slider
                      defaultValue={[3]}
                      min={1}
                      max={5}
                      step={1}
                      value={
                        osaAlue.osaAlue === "Tavoiteltu oppimiskokemus / laatutaso"
                        ? [tavoiteData.laatutavoite]
                        : [toteutusData.arviot[osaAlue.osaAlue]]
                      }
                      disabled={ osaAlue.osaAlue === "Tavoiteltu oppimiskokemus / laatutaso"} 
                      onValueChange={
                        osaAlue.osaAlue === "Tavoiteltu oppimiskokemus / laatutaso"
                        ? undefined
                        : (value) => setToteutusData({...toteutusData, arviot: {...toteutusData.arviot, [osaAlue.osaAlue]: value[0]}})
                      }
                    />

                    {/* For 'laatutavoite' subcategory, use the value from 'laatutavoite' to calculate hourly effect. */}
                    <span className="text-center text-sm">
                      <Badge variant="secondary">
                        Vaikutus:{" "}
                        {calculateTuntivaikutus(
                          osaAlue.osaAlue === "Tavoiteltu oppimiskokemus / laatutaso"
                          ? tavoiteData.laatutavoite
                          : toteutusData.arviot[osaAlue.osaAlue], toteutusData.perustuntimäärä).toFixed(1)}h
                      </Badge>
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