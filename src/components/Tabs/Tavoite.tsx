import { CardContent } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { InputGroup, InputGroupAddon, InputGroupInput} from "@/components/ui/input-group"
import { Calendar as CalendarIcon, MailIcon, Plus, Minus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Badge } from "@/components/ui/badge"
import { fi } from "date-fns/locale"
import { toast } from "sonner"
import { useState } from "react"

export function Tavoite() {
  const [tavoite, setTavoite] = useState([3])

  const getSliderValue = (tavoite: number) => {
    if (tavoite === 1)
      return { number: "1", label: "Luentopainotteinen, vähän ohjausta." }
    if (tavoite === 2)
      return { number: "3", label: "Vuorovaikutteinen, harjotteita." }
    if (tavoite === 3)
      return {
        number: "5",
        label: "Projekti- ja työelämäpohjainen, intensiivinen ohjaus.",
      }

    return { number: "1", label: "Luentopainotteinen, vähän ohjausta." }
  }

  const { number, label } = getSliderValue(tavoite[0])

  const [date, setDate] = useState<Date | undefined>(undefined)
  const [email, setEmail] = useState("")
  const [osallistujat, setOsallistujat] = useState<string[]>([])

  const addOsallistuja = (email: string) => {
    if (email === "") {
      toast.error("Syötä kelvollinen sähköposti.", {
        position: "bottom-center",
      })
    } else {
      setOsallistujat([...osallistujat, email])
      setEmail("")
    }
  }

  const removeOsallistuja = (id: string) => {
    setOsallistujat(osallistujat.filter((item) => item !== id))
  }

  return (
    <CardContent>
      <div className="flex flex-col gap-4">
        <h1 className="text-2xl font-semibold">Laatutavoite</h1>

        <span className="text-center text-sm">{number}</span>

        <Slider
          defaultValue={[3]}
          min={1}
          max={3}
          step={1}
          value={tavoite}
          onValueChange={setTavoite}
        />

        <span className="text-center text-sm">{label}</span>

        <h1 className="text-2xl font-semibold">Perustelut</h1>

        <Textarea
          className="h-50"
          placeholder="Miksi taso valittiin (pedagokiset/strategiset syyt)."
        ></Textarea>

        <h1 className="text-2xl font-semibold">Osallistujat</h1>

        <div className="flex flex-row gap-4">
          <div className="flex flex-col gap-2">
            <Label>Päivämäärä</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  data-empty={!date}
                  className="w-[200px] justify-between text-left font-normal data-[empty=true]:text-muted-foreground"
                >
                  {date
                    ? date.toLocaleDateString("fi-FI")
                    : "Valitse päivämäärä"}
                  <CalendarIcon />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  defaultMonth={date}
                  locale={fi}
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="flex flex-1 flex-col gap-2">
            <Label>Sähköposti</Label>
            <InputGroup>
              <InputGroupInput
                className="w-auto"
                placeholder="Kirjoita osallistujan sähköposti"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <InputGroupAddon align="inline-end">
                <MailIcon className="size-4" />
              </InputGroupAddon>
            </InputGroup>
          </div>

          <Button
            className="mt-auto ml-auto"
            onClick={() => addOsallistuja(email)}
          >
            Lisää osallistuja
            <Plus />
          </Button>
        </div>

        <div className="flex h-50 flex-col rounded-lg border-1 p-2">
          <ul>
            {osallistujat.map((item) => (
              <Badge
                key={item}
                variant="secondary"
                onClick={() => removeOsallistuja(item)}
                className="mr-2 cursor-pointer"
              >
                {item}
                <Minus />
              </Badge>
            ))}
          </ul>

          <span className="mt-auto ml-auto text-muted-foreground">
            Osallistujamäärä: {osallistujat.length}
          </span>
        </div>
      </div>
    </CardContent>
  )
}

export default Tavoite
