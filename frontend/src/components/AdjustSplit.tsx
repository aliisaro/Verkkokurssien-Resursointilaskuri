import { useContext } from "react"
import { CalculatorContext } from "@/contexts/CalculatorContext"
import { Input } from "@/components/ui/input"

type Key = "ennen" | "aikana" | "jälkeen"

export function AdjustSplit() {
  const context = useContext(CalculatorContext)
  if (!context) return null

  const { vaiheSplit, setVaiheSplit } = context

  const keys: Key[] = ["ennen", "aikana", "jälkeen"]

  function updateHours(key: Key, value: number) {
    setVaiheSplit({
      ...vaiheSplit,
      [key]: Math.max(0, value),
    })
  }

  const splitTotal = vaiheSplit.ennen + vaiheSplit.aikana + vaiheSplit.jälkeen
  const remaining = Math.round((100 - splitTotal) * 100) / 100

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-3">
        {keys.map((key) => (
          <div key={key} className="relative">
            <Input
              type="number"
              step={0.5}
              value={vaiheSplit[key]}
              onChange={(e) => updateHours(key, Number(e.target.value))}
              className="pr-7"
            />
            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">%</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2">
        <p className="text-xs text-muted-foreground sm:text-sm">Yhteensä: {splitTotal.toFixed(1)}%</p>
        <p className="text-xs text-muted-foreground sm:text-sm">Jäljellä: {remaining.toFixed(1)}%</p>
      </div>
    </div>
  )
}
