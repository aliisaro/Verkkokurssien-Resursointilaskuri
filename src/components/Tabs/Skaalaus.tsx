import { CardContent } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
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
      <div className="flex flex-col gap-4">
        <div className="flex flex-col">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 border-b pb-2">
            <h1 className="text-base font-semibold sm:text-xl">Tehokkuustekijät</h1>
            <div className="flex items-center gap-3">
              <span className="text-xs sm:text-sm text-muted-foreground">Keskiarvo <Badge variant="green">{keskiarvo.toFixed(1)}</Badge></span>
              <span className="text-xs sm:text-sm text-muted-foreground">Skaalauskerroin <Badge variant="green">{skaalauskerroin.toFixed(2)}</Badge></span>
            </div>
          </div>
          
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