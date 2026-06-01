import { CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Slider } from "@/components/ui/slider"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { InfoIcon } from "lucide-react"
import { CalculatorContext } from "@/contexts/CalculatorContext"
import { calculateSkaalauskerroin, calculateKeskiarvo } from "@/utils/calculations"
import { skaalaustekijät } from "@/data/skaalausTekijätData"
import { useContext } from "react"

export function Skaalaus() {
  const { skaalausData, setSkaalausData } = useContext(CalculatorContext)!

  const keskiarvo = calculateKeskiarvo(Object.values(skaalausData.arviot))
  const skaalauskerroin = calculateSkaalauskerroin(keskiarvo)

  return (
    <CardContent>
      <div className="flex flex-col gap-6 sm:gap-10">
        <div className="grid gap-2 sm:grid-cols-2">
          <h1 className="text-sm shadow-sm border rounded-xl p-2 sm:text-base sm:p-4">Keskiarvo:{" "}{keskiarvo.toFixed(1)}</h1>
          <h1 className="text-sm shadow-sm border rounded-xl p-2 sm:text-base sm:p-4 inline-flex items-center gap-1">
            <span>Skaalauskerroin: {skaalauskerroin.toFixed(2)}</span>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  className="inline-flex items-center text-muted-foreground hover:text-foreground"
                  aria-label="Näytä skaalauskertoimen laskukaava"
                >
                  <InfoIcon size={15} className="shrink-0" />
                </button>
              </TooltipTrigger>
              <TooltipContent><p>Laskukaava: 1 - ((keskiarvo - 3) * 0.15)</p></TooltipContent>
            </Tooltip>
          </h1>
        </div>

        <div className="flex flex-col">
          <h1 className="mb-2 text-xl font-semibold sm:mb-4 sm:text-2xl">Tehokkuustekijät</h1>
          <Separator />
          
          {/*Go through a list and give each item a slider for rating */}
          {skaalaustekijät.map((item) => (
            <div key={item.skaalaustekijä} className="mt-4 mb-10 flex-col gap-10 sm:mx-4">
              <div className="mb-2 grid gap-2 sm:mb-6 sm:grid-cols-2 sm:gap-0">
                <h1 className="sm:text-base">{item.skaalaustekijä}</h1>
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
                  onValueChange={(value) => setSkaalausData({...skaalausData, arviot: {...skaalausData.arviot,[item.skaalaustekijä]: value[0]}})}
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