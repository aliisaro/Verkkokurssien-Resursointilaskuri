import { CardContent } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { Badge } from "@/components/ui/badge"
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
      <div className="flex flex-col gap-8 sm:gap-10">
        <div className="grid gap-2 sm:grid-cols-2">
          <h1 className="text-sm bg-accent rounded-md  p-3 sm:text-base">Keskiarvo{" "}<Badge variant="green">{keskiarvo.toFixed(1)}</Badge></h1>
          <h1 className="text-sm bg-accent rounded-md  p-3 sm:text-base inline-flex items-center gap-1 justify-between">
            <span>Skaalauskerroin <Badge variant="green">{skaalauskerroin.toFixed(2)}</Badge></span>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  className="inline-flex items-center text-muted-foreground hover:text-foreground"
                  aria-label="Kaava"
                >
                  <InfoIcon size={18} className="shrink-0" />
                </button>
              </TooltipTrigger>
              <TooltipContent><p>Laskukaava: 1 - ((keskiarvo - 3) * 0.15)</p></TooltipContent>
            </Tooltip>
          </h1>
        </div>

        <div className="flex flex-col">
          <h1 className="p-2 bg-accent text-base rounded-md font-semibold sm:text-xl">Tehokkuustekijät</h1>
          
          {/*Go through a list and give each item a slider for rating */}
          {skaalaustekijät.map((item) => (
            <div key={item.skaalaustekijä} className="border-b last:border-b-0 pt-4 px-2 pb-8 sm:pt-6 sm:px-4">
              <div className="grid gap-2 mb-4">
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