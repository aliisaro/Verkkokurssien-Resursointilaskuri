import { CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { TooltipProvider, Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { InfoIcon } from "lucide-react"
import { CalculatorContext } from "@/contexts/CalculatorContext"
import { calculateSkaalauskerroin, calculateKeskiarvo } from "@/utils/calculations"
import { skaalaustekijät } from "@/data/skaalausTekijätData"
import { useContext } from "react"

export function Skaalaus() {
  const { skaalausData, setSkaalausData } = useContext(CalculatorContext)!

  const keskiarvo = calculateKeskiarvo(Object.values(skaalausData.arviot))

  return (
    <CardContent>
      <div className="flex flex-col gap-6 sm:gap-10">

        <div className="grid sm:grid-cols-2">
          <h1 className="text-lg font-semibold sm:text-xl">Keskiarvo:{" "}{keskiarvo}</h1>

          <h1 className="text-lg font-semibold sm:text-xl">
            Skaalauskerroin: {calculateSkaalauskerroin(keskiarvo)}{" "}
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild><Button className="rounded-full"><InfoIcon /></Button></TooltipTrigger>
                <TooltipContent side='bottom'><p>Laskukaava: 1 - ((keskiarvo - 3) * 0.15)</p></TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </h1>
        </div>

        <div className="flex flex-col">
          <h1 className="mb-2 text-xl font-semibold sm:mb-4 sm:text-2xl">Skaalaustekijät</h1>

          <Separator />

          {/*Go through a list and give each item a slider for rating */}
          {skaalaustekijät.map((item) => (
            <div key={item.skaalaustekijä} className="mt-4 mb-10 flex-col gap-10 sm:mx-4">
              <div className="mb-2 grid gap-2 sm:mb-6 sm:grid-cols-2 sm:gap-0">
                <h2 className="sm:text-lg">{item.skaalaustekijä}</h2>
                <p className="text-xs text-muted-foreground sm:text-sm">{item.kuvaus}</p>
              </div>

              <div className="flex flex-col gap-2 text-center sm:gap-4">
                <span className="text-center text-sm">{skaalausData.arviot[item.skaalaustekijä]}</span>

                <Slider
                  defaultValue={[3]}
                  min={1}
                  max={5}
                  step={1}
                  value={[skaalausData.arviot[item.skaalaustekijä]]}
                  onValueChange={(value) => setSkaalausData({...skaalausData, arviot: {...skaalausData.arviot,[item.skaalaustekijä]: value[0]},})}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </CardContent>
  )
}

export default Skaalaus