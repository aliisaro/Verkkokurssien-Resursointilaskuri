import { CardContent } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Calendar as CalendarIcon, MailIcon, Plus, Minus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Badge } from "@/components/ui/badge"
import { fi } from "date-fns/locale"

import { useState, useContext } from "react"
import { CalculatorContext } from "@/context/CalculatorContext"

// Helper function to show the correct text for each number
const getSliderLabel = (tavoite: number) => {
  if (tavoite <= 2) return "Luentopainotteinen, vähän ohjausta."
  if (tavoite <= 4) return "Vuorovaikutteinen, harjotteita."
  return "Projekti- ja työelämäpohjainen, intensiivinen ohjaus."
}

export function Tavoite() {
  const { tavoiteData, setTavoiteData } = useContext(CalculatorContext)!

  const [email, setEmail] = useState("")

  const trimmedEmail = email.trim()
  const emailRegex: RegExp = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
  const isEmailInvalid =
    trimmedEmail.length > 0 && !emailRegex.test(trimmedEmail)

  const addOsallistuja = () => {
    // Email is optional. Only validate when user has entered something.
    if (!trimmedEmail || isEmailInvalid) {
      return
    }
    setTavoiteData({
      ...tavoiteData,
      osallistujat: [...tavoiteData.osallistujat, trimmedEmail],
    })
    setEmail("")
  }

  const removeOsallistuja = (id: string) => {
    setTavoiteData({
      ...tavoiteData,
      osallistujat: tavoiteData.osallistujat.filter((item) => item !== id),
    })
  }

  return (
    <CardContent>
      <div className="mt-2 flex flex-col gap-8">
        {/*Section 1: Laatutavoite */}
        <h1 className="border-b pb-2 text-base font-semibold sm:text-xl">
          Laatutavoite
        </h1>

        <div className="flex flex-col gap-4 sm:mx-4">
          <span className="text-center text-sm">
            {tavoiteData.laatutavoite}
          </span>

          <Slider
            aria-label="Laatutavoite"
            defaultValue={[3]}
            min={1}
            max={5}
            step={1}
            value={[tavoiteData.laatutavoite]}
            onValueChange={(value) =>
              setTavoiteData({ ...tavoiteData, laatutavoite: value[0] })
            }
          />

          <span className="text-center text-xs sm:text-sm">
            {getSliderLabel(tavoiteData.laatutavoite)}
          </span>
        </div>

        {/*Section 2: Perustelut */}
        <div className="flex flex-col gap-4">
          <h1 className="border-b pb-2 text-base font-semibold sm:text-xl">
            Perustelut
          </h1>
          <div className="sm:mx-4">
            {/* For PDF export preview */}
            <p className="pdf-export-only hidden text-sm whitespace-pre-wrap">
              {tavoiteData.perustelut || "-"}
            </p>

            <Textarea
              aria-label="Perustelut laatutavoitteelle"
              className="h-50 text-xs sm:text-sm"
              placeholder="Miksi taso valittiin (pedagokiset/strategiset syyt)."
              value={[tavoiteData.perustelut]}
              onChange={(e) =>
                setTavoiteData({ ...tavoiteData, perustelut: e.target.value })
              }
            ></Textarea>
          </div>
        </div>

        {/*Section 3: Osallistujat */}
        <div className="flex flex-col gap-4">
          <h1 className="border-b pb-2 text-base font-semibold sm:text-xl">
            Arvioinnin osallistujat
          </h1>

          <div className="flex flex-col gap-4 sm:mx-4 sm:flex-row">
            {/*Date input with calendar popover*/}
            <div className="pdf-date-layout flex flex-col gap-2">
              <Label>Toteutuspäivämäärä</Label>

              {/* For PDF export preview */}
              <div className="pdf-export-only hidden text-sm">
                {tavoiteData.toteutusPvm
                  ? tavoiteData.toteutusPvm.toLocaleDateString("fi-FI")
                  : "(ei asetettu)"}
              </div>

              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    aria-label="Aseta suunniteltu toteutuspäivämäärä"
                    variant="outline"
                    data-empty={!tavoiteData.toteutusPvm}
                    className="w-full justify-between bg-card text-xs font-normal data-[empty=true]:text-muted-foreground sm:w-45 sm:text-sm"
                  >
                    {tavoiteData.toteutusPvm
                      ? tavoiteData.toteutusPvm.toLocaleDateString("fi-FI")
                      : "Valitse päivämäärä"}
                    <CalendarIcon />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={tavoiteData.toteutusPvm}
                    onSelect={(date) =>
                      setTavoiteData({ ...tavoiteData, toteutusPvm: date })
                    }
                    defaultMonth={tavoiteData.toteutusPvm}
                    locale={fi}
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/*Email input + add button*/}
            <div className="flex flex-1 flex-col gap-2" data-pdf-hide>
              <Label>Sähköposti</Label>
              <InputGroup>
                <InputGroupInput
                  type="email"
                  aria-invalid={isEmailInvalid}
                  className="w-auto text-xs sm:text-sm"
                  placeholder="Kirjoita osallistujan sähköposti"
                  aria-label="Kirjoita osallistujan sähköposti"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <InputGroupAddon align="inline-end">
                  <MailIcon size="4" />
                </InputGroupAddon>
              </InputGroup>
            </div>

            <Button
              data-pdf-hide
              className="mt-auto ml-auto w-full text-xs sm:w-auto sm:text-sm"
              onClick={addOsallistuja}
            >
              <Plus />
              Lisää osallistuja
            </Button>
          </div>

          {/* Map each participant to a removable badge */}
          <div className="mb-2 flex h-auto min-h-20 flex-col rounded-md border p-2 shadow-xs sm:mx-4 sm:min-h-50">
            <div>
              {tavoiteData.osallistujat.map((osallistuja) => (
                <Badge
                  key={osallistuja}
                  variant="orange"
                  aria-label={`Poista osallistuja ${osallistuja}`}
                  onClick={() => removeOsallistuja(osallistuja)}
                  className="mr-2 mb-2 cursor-pointer"
                >
                  {osallistuja}
                  <Minus data-pdf-hide />
                </Badge>
              ))}
            </div>

            <p className="mt-auto ml-auto text-xs text-muted-foreground sm:text-sm">
              Osallistujamäärä: {tavoiteData.osallistujat.length}
            </p>
          </div>
        </div>
      </div>
    </CardContent>
  )
}

export default Tavoite
