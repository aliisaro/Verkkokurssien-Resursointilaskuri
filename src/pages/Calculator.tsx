import { Card, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Tavoite } from "@/components/Tabs/Tavoite"
import { Toteutus } from "@/components/Tabs/Toteutus"
import { Skaalaus } from "@/components/Tabs/Skaalaus"
import { Yhteenveto } from "@/components/Tabs/Yhteenveto"
import { useState } from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { skaalaustekijät } from "@/data/skaalausTekijätData"
import { toteutusOsaAlueet } from "@/data/osaAlueetData"
import * as calculations from "@/utils/calculations"
import {
  CalculatorContext,
  type TavoiteData,
  type ToteutusData,
  type SkaalausData,
} from "@/contexts/CalculatorContext"

export function Calculator() {
  const [currentTab, setCurrentTab] = useState("Tavoite")
  const showSummarySidebar =
    currentTab !== "Tavoite" && currentTab !== "Yhteenveto"

  const navigationSteps = [
    { value: "Tavoite", label: "Tavoite", number: "1" },
    { value: "Toteutus", label: "Toteutus", number: "2" },
    { value: "Skaalaus", label: "Skaalaus", number: "3" },
    { value: "Yhteenveto", label: "Yhteenveto", number: "4" },
  ] as const

  const navigationList: string[] = navigationSteps.map((step) => step.value)

  let index = navigationList.indexOf(currentTab)

  // Scroll to top when changing tab
  function changeTab(value: string) {
    setCurrentTab(value)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  function nextTab() {
    if (index < navigationList.length - 1) {
      changeTab(navigationList[index + 1])
    }
  }

  function previousTab() {
    if (index > 0) {
      changeTab(navigationList[index - 1])
    }
  }

  // Initial state for tavoite tab
  const [tavoiteData, setTavoiteData] = useState<TavoiteData>({
    laatutavoite: 3,
    perustelut: "",
    päivämäärä: undefined,
    osallistujat: [],
  })

  // Initial state for toteutus tab data (set every estimate to inital value 3)
  const [toteutusData, setToteutusData] = useState<ToteutusData>({
    perustuntimäärä: 9,
    arviot: Object.fromEntries(
      toteutusOsaAlueet.flatMap((group) =>
        group.osaAlueet.map((item) => [item.osaAlue, 3])
      )
    ),
  })

  // Initial state for toteutus tab data (set every estimate to inital value 3)
  const [skaalausData, setSkaalausData] = useState<SkaalausData>({
    arviot: Object.fromEntries(
      skaalaustekijät.map((item) => [item.skaalaustekijä, 3])
    ),
  })

  // Calculations
  const arviotWithLaatutavoite = {
    ...toteutusData.arviot,
    "Tavoiteltu oppimiskokemus / laatutaso": tavoiteData.laatutavoite,
  }
  const perusvaikutus = calculations.calculatePerusvaikutus(Object.values(arviotWithLaatutavoite),toteutusData.perustuntimäärä)
  const keskiarvo = calculations.calculateKeskiarvo(Object.values(skaalausData.arviot))
  const skaalauskerroin = calculations.calculateSkaalauskerroin(keskiarvo)
  const kokonaistuntimäärä = calculations.calculateKokonaistunnit(skaalauskerroin,perusvaikutus)
  const minimi = calculations.calculateMinTunnit(Object.keys(toteutusData.arviot).length,toteutusData.perustuntimäärä)
  const maksimi = calculations.calculateMaxTunnit(Object.keys(toteutusData.arviot).length,toteutusData.perustuntimäärä)
  const sijoittuminenMinMaxVälillä = calculations.calculateMinMaxVälillä(minimi,maksimi,kokonaistuntimäärä)
  const jakautuminenPääluokkiin = calculations.calculateJakautuminenPääluokkiin(arviotWithLaatutavoite,toteutusData.perustuntimäärä,toteutusOsaAlueet)
  const jakautuminenVaiheisiin = calculations.calculateJakautuminenVaiheisiin(kokonaistuntimäärä)

  const calculationValues = {
    perusvaikutus,
    keskiarvo,
    skaalauskerroin,
    kokonaistuntimäärä,
    minimi,
    maksimi,
    sijoittuminenMinMaxVälillä,
    jakautuminenPääluokkiin,
    jakautuminenVaiheisiin,
  }

  return (
    <CalculatorContext.Provider
      value={{
        tavoiteData,
        setTavoiteData,
        toteutusData,
        setToteutusData,
        skaalausData,
        setSkaalausData,
        calculations: calculationValues,
      }}
    >
      <div className="mx-auto grid w-full max-w-[calc(80rem)] gap-4 xl:grid-cols-[9rem_minmax(0,1fr)_9rem] xl:items-start">
        <div className="hidden xl:block" />

        <Card className="flex h-[calc(100vh-10rem)] w-full max-w-4xl flex-col gap-4 overflow-hidden p-0 sm:h-auto sm:gap-6 xl:max-w-none">
          <CardHeader className="m-2 mb-0 shrink-0 rounded-md bg-muted-foreground p-2">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="text-xl text-white sm:text-3xl">{currentTab}</CardTitle>
              {/* Show current total hours if not on first or last tab */}
              {showSummarySidebar && (
                <div className="flex items-center rounded-full bg-white/12 px-3 py-1 text-xs font-medium text-white xl:hidden">
                  Tuntiarvio {kokonaistuntimäärä.toFixed(2)}h
                </div>
              )}
            </div>
          </CardHeader>

          <Tabs
            defaultValue="Tavoite"
            value={currentTab}
            onValueChange={changeTab}
            className="flex min-h-0 flex-1 flex-col"
          >
            <div className="min-h-0 flex-1 overflow-y-auto">
              {/*Imported tab components */}
              <TabsContent value="Tavoite"><Tavoite /></TabsContent>
              <TabsContent value="Toteutus"><Toteutus /></TabsContent>
              <TabsContent value="Skaalaus"><Skaalaus /></TabsContent>
              <TabsContent value="Yhteenveto"><Yhteenveto /></TabsContent>
            </div>

            <CardFooter className="mx-4 my-6 grid shrink-0 grid-cols-[1fr_auto_1fr] items-center sm:my-10">
              {/*Show previous button if not on first tab */}
              {index != 0 ? (
                <Button
                  onClick={() => previousTab()}
                  variant="ghost"
                  className="mr-auto bg-accent lg:bg-transparent"
                >
                  <ArrowLeft />
                  <span className="hidden lg:block">Palaa edelliseen osioon</span>
                </Button>
              ) : (
                <div></div>
              )}

              <TabsList className="h-auto gap-1 bg-accent p-1">
                {navigationSteps.map((step) => (
                  <TabsTrigger
                    key={step.value}
                    className="min-w-8 px-2 data-active:bg-card md:min-w-20 md:px-3"
                    value={step.value}
                  >
                    <span className="flex flex-col items-center gap-0.5 leading-none">
                      <span className="text-[10px] font-medium text-muted-foreground">
                        {step.number}
                      </span>
                      <span className="hidden text-xs lg:block">{step.label}</span>
                    </span>
                  </TabsTrigger>
                ))}
              </TabsList>

              {/*Show next button if not on last tab */}
              {index != 3 ? (
                <Button
                  onClick={() => nextTab()}
                  variant="ghost"
                  className="ml-auto bg-accent lg:bg-transparent"
                >
                  <span className="hidden lg:block">Siirry seuraavaan osioon</span>
                  <ArrowRight />
                </Button>
              ) : (
                <div></div>
              )}
            </CardFooter>
          </Tabs>
        </Card>

        <div className="sticky top-4 hidden w-36 self-start xl:block">
          {/* Desktop sticky summary sidebar for hour estimate */}
          {showSummarySidebar && (
            <Card className="items-center gap-2 p-3 text-center">
              <div className="text-sm font-medium text-foreground">Tuntiarvio</div>
              <div className="text-2xl font-semibold text-foreground">{kokonaistuntimäärä.toFixed(2)}h</div>

              <span className="text-xs text-muted-foreground">{maksimi.toFixed(1)}h</span>

              <div className="relative flex h-28 w-4 items-center justify-center">
                <Progress
                  value={sijoittuminenMinMaxVälillä}
                  className="absolute h-2 w-28 -rotate-90 fill-chart-3"
                />
              </div>

              <span className="text-xs text-muted-foreground">{minimi.toFixed(1)}h</span>
            </Card>
          )}
        </div>
      </div>
    </CalculatorContext.Provider>
  )
}

export default Calculator
