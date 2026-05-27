import { CardContent } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {InputGroup, InputGroupAddon, InputGroupInput} from "@/components/ui/input-group"
import { Calendar as CalendarIcon, MailIcon, Plus, Minus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger,} from "@/components/ui/popover"
import { Badge } from "@/components/ui/badge"
import { fi } from "date-fns/locale"
import { toast } from "sonner"
import { useState, useContext } from "react"
import { CalculatorContext } from "@/contexts/CalculatorContext"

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
  const { tavoiteData, setTavoiteData } = useContext(CalculatorContext)!

  const { number, label } = getSliderValue(tavoiteData.laatutavoite)
  const [email, setEmail] = useState("")

  const addOsallistuja = (email: string) => {
    if (email === "") {
      toast.error("Syötä kelvollinen sähköposti.", {
        position: "bottom-center",
      })
    } else {
      setTavoiteData({...tavoiteData, osallistujat: [...tavoiteData.osallistujat, email]})
      setEmail("")
    }
  }

  const removeOsallistuja = (id: string) => {
    setTavoiteData({
      ...tavoiteData,
      osallistujat: tavoiteData.osallistujat.filter((item) => item !== id),
    })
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
            value={[tavoiteData.laatutavoite]}
            onValueChange={(value) => setTavoiteData({ ...tavoiteData, laatutavoite: value[0] })}
          />
          <span className="text-center text-sm">{label}</span>
        </div>

        {/*Section 2: Perustelut */}
        <div className="flex flex-col gap-4">
          <h1 className="text-xl font-semibold sm:text-2xl">Perustelut</h1>
          <Textarea
            className="h-50 text-sm"
            placeholder="Miksi taso valittiin (pedagokiset/strategiset syyt)."
            value={[tavoiteData.perustelut]}
            onChange={(e) => setTavoiteData({ ...tavoiteData, perustelut: e.target.value })}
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
                    data-empty={!tavoiteData.päivämäärä}
                    className="w-auto justify-between text-left font-normal data-[empty=true]:text-muted-foreground"
                  >
                    {tavoiteData.päivämäärä
                      ? tavoiteData.päivämäärä.toLocaleDateString("fi-FI")
                      : "Valitse päivämäärä"}
                    <CalendarIcon />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={tavoiteData.päivämäärä}
                    onSelect={(date) => setTavoiteData({ ...tavoiteData, päivämäärä: date })}
                    defaultMonth={tavoiteData.päivämäärä}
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
          <div className="flex h-50 flex-col rounded-lg border p-2">
            <ul>
              {tavoiteData.osallistujat.map((osallistuja) => (
                <Badge
                  key={osallistuja}
                  variant="secondary"
                  onClick={() => removeOsallistuja(osallistuja)}
                  className="mr-2 cursor-pointer"
                >
                  {osallistuja}
                  <Minus />
                </Badge>
              ))}
            </ul>

            <span className="mt-auto ml-auto text-muted-foreground">
              Osallistujamäärä: {tavoiteData.osallistujat.length}
            </span>
          </div>
        </div>
      </div>
    </CardContent>
  )
}

export default Tavoite