import { CardContent } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { CalculatorContext } from "@/context/CalculatorContext"
import { skaalaustekijät } from "@/data/skaalausTekijätData"
import { useContext } from "react"

export function Skaalaus() {
  const { skaalausData, setSkaalausData, calculations } =
    useContext(CalculatorContext)!

  return (
    <CardContent>
      <div className="mt-2 flex flex-col gap-4">
        <div className="flex flex-col">
          <div className="flex items-center justify-between gap-2 border-b pb-2">
            <h1 className="text-base font-semibold sm:text-xl">
              Skaalaustekijät
            </h1>
            <div className="flex items-center gap-2">
              <p className="text-sm font-semibold">Keskiarvo</p>
              <Badge variant="orange">
                {calculations.keskiarvo.toFixed(1)}
              </Badge>
            </div>
          </div>

          {/*Go through a list and give each item a slider for rating */}
          {skaalaustekijät.map((item) => (
            <div
              key={item.skaalaustekijä}
              className="border-b px-2 pt-4 pb-8 last:border-b-0 sm:px-4 sm:pt-6"
            >
              <div className="mb-4 grid gap-2">
                <h1 className="sm:text-base">{item.skaalaustekijä}</h1>
                <p className="text-xs text-muted-foreground sm:text-sm">
                  {item.kuvaus}
                </p>
              </div>

              <div className="flex flex-col gap-2 text-center sm:gap-4">
                <span className="text-center text-sm">
                  {skaalausData.arviot[item.skaalaustekijä]}
                </span>

                <Slider
                  aria-label={item.skaalaustekijä}
                  defaultValue={[3]}
                  min={1}
                  max={5}
                  step={1}
                  value={[skaalausData.arviot[item.skaalaustekijä]]}
                  onValueChange={(value) =>
                    setSkaalausData({
                      ...skaalausData,
                      arviot: {
                        ...skaalausData.arviot,
                        [item.skaalaustekijä]: value[0],
                      },
                    })
                  }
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
