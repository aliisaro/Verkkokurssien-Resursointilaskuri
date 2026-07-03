import { useContext } from "react"
import { CalculatorContext } from "@/context/CalculatorContext"
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group"
import { MinusIcon, PlusIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

type Key = "ennen" | "aikana" | "jälkeen"

export function ChangeVaiheet() {
  const context = useContext(CalculatorContext)
  if (!context) return null

  const { vaihejako, setVaihejako } = context

  const keys: Key[] = ["ennen", "aikana", "jälkeen"]

  function updateHours(key: Key, value: number) {
    const newTotal = Object.entries(vaihejako).reduce(
      (sum, [k, v]) => sum + (k === key ? value : v),
      0
    )
    if (newTotal > 100) return
    setVaihejako({ ...vaihejako, [key]: Math.max(0, value) })
  }

  const splitTotal = vaihejako.ennen + vaihejako.aikana + vaihejako.jälkeen
  const remaining = Math.round((100 - splitTotal) * 100) / 100

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {keys.map((key) => (
          <div key={key} className="relative">
            <ButtonGroup className="w-full sm:w-auto">
              <ButtonGroupText className="min-w-12">
                <input
                  aria-label={`Muokkaa vaiheen ${key} prosenttimäärää`}
                  type="number"
                  className="w-full [appearance:textfield] text-center text-xs [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  value={vaihejako[key]}
                  onChange={(e) => updateHours(key, Number(e.target.value))}
                />
                <span className="text-muted-foreground">%</span>
              </ButtonGroupText>
              <Button
                size="icon-xs"
                variant="outline"
                aria-label={`Vähennä vaiheen ${key} prosenttimäärää`}
                onClick={() => updateHours(key, vaihejako[key] - 1)}
              >
                <MinusIcon className="size-4" />
              </Button>
              <Button
                size="icon-xs"
                variant="outline"
                aria-label={`Lisää vaiheen ${key} prosenttimäärää`}
                onClick={() => updateHours(key, vaihejako[key] + 1)}
              >
                <PlusIcon className="size-4" />
              </Button>
            </ButtonGroup>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2">
        <p className="text-xs text-muted-foreground sm:text-sm">
          Yhteensä: {splitTotal.toFixed(1)}%
        </p>
        <p className="text-xs text-muted-foreground sm:text-sm">
          Jäljellä: {remaining.toFixed(1)}%
        </p>
      </div>
    </div>
  )
}
