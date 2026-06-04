import { CardContent } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { CalculatorContext } from "@/contexts/CalculatorContext"
import { skaalaustekijät } from "@/data/skaalausTekijätData"
import { useContext } from "react"

export function Skaalaus() {
  const { skaalausData, setSkaalausData, calculations } = useContext(CalculatorContext)!

  return (
    <CardContent>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col">
          <div className="grid gap-3 rounded-xl border bg-card p-3 shadow-xs sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:items-center sm:p-4">
            <div className="space-y-1">
              <h1 className="text-base font-semibold sm:text-xl">Skaalaustekijät</h1>
              <p className="text-xs text-muted-foreground sm:text-sm">Arvioi tekijöitä, jotka vaikuttavat työn tehokkuuteen.</p>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:col-start-2 sm:col-end-4 sm:row-start-1">
              <div className="rounded-lg bg-accent px-3 py-2 text-center w-full sm:w-25">
                <div className="flex items-center justify-between sm:flex-col sm:gap-2">
                  <p className="text-sm font-semibold">Keskiarvo</p>
                  <Badge variant="green">{calculations.keskiarvo.toFixed(1)}</Badge>
                </div>
              </div>

              <div className="rounded-lg bg-accent px-3 py-2 text-center w-full sm:w-25">
                <div className="flex items-center justify-between sm:flex-col sm:gap-2">
                  <p className="text-sm font-semibold">Kerroin</p>
                  <Badge variant="green">{calculations.skaalauskerroin.toFixed(2)}</Badge>
                </div>
              </div>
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