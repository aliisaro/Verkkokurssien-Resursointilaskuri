import { CardContent } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Calendar as CalendarIcon, MailIcon, Plus, Minus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Badge } from "@/components/ui/badge"
import { fi } from "date-fns/locale"
import { toast } from "sonner"
import { useState } from "react"

// Helper function to show the correct text for each number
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

export function Tavoite() {
  const [tavoite, setTavoite] = useState([3])
  const [date, setDate] = useState<Date | undefined>(undefined)
  const [email, setEmail] = useState("")
  const [osallistujat, setOsallistujat] = useState<string[]>([])
  const { number, label } = getSliderValue(tavoite[0])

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
      <div className="flex flex-col gap-10">
        {/*Section 1: Laatutavoite */}
        <div className="flex flex-col gap-4">
          <h1 className="text-xl font-semibold sm:text-2xl">Laatutavoite</h1>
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
        </div>

        {/*Section 2: Perustelut */}
        <div className="flex flex-col gap-4">
          <h1 className="text-xl font-semibold sm:text-2xl">Perustelut</h1>
          <Textarea
            className="h-50 text-sm"
            placeholder="Miksi taso valittiin (pedagokiset/strategiset syyt)."
          ></Textarea>
        </div>

        {/*Section 3: Osallistujat */}
        <div className="flex flex-col gap-4">
          <h1 className="text-xl font-semibold sm:text-2xl">Osallistujat</h1>

          <div className="flex flex-col gap-4 sm:flex-row">
            {/*Date input*/}
            <div className="flex flex-col gap-2">
              <Label>Päivämäärä</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    data-empty={!date}
                    className="w-auto justify-between text-left font-normal data-[empty=true]:text-muted-foreground"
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

            {/*Email input + button*/}
            <div className="flex flex-1 flex-col gap-2">
              <Label>Sähköposti</Label>
              <InputGroup>
                <InputGroupInput
                  className="w-auto text-sm"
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
              className="sm mt-auto ml-auto"
              onClick={() => addOsallistuja(email)}
            >
              Lisää osallistuja
              <Plus />
            </Button>
          </div>

          {/*List of participants*/}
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
      </div>
    </CardContent>
  )
}

export default Tavoite
