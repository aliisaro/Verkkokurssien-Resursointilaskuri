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
import { CalculatorContext, type TavoiteData, type ToteutusData, type SkaalausData} from "@/contexts/CalculatorContext"

export function Calculator() {
  const [currentTab, setCurrentTab] = useState("Tavoite")

  const navigationList: string[] = [
    "Tavoite",
    "Toteutus",
    "Skaalaus",
    "Yhteenveto",
  ]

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

  // Initial state for toteutus tab data
  const [toteutusData, setToteutusData] = useState<ToteutusData>({
    perustuntimäärä: 9,
    arviot: Object.fromEntries(
      toteutusOsaAlueet.flatMap((group) =>
        group.osaAlueet.map((item) => [item.osaAlue, 3])
      )
    ),
  })

  // Initial state for toteutus tab data
  const [skaalausData, setSkaalausData] = useState<SkaalausData>({
    arviot: Object.fromEntries(
      skaalaustekijät.map((item) => [item.skaalaustekijä, 3])
    ),
  })

  // Calculations for progress bar
  const perusvaikutus = calculations.calculatePerusvaikutus(Object.values(toteutusData.arviot), toteutusData.perustuntimäärä)
  const keskiarvo = calculations.calculateKeskiarvo(Object.values(skaalausData.arviot))
  const skaalauskerroin = calculations.calculateSkaalauskerroin(keskiarvo)
  const kokonaistuntimäärä = calculations.calculateKokonaistunnit(skaalauskerroin,perusvaikutus)
  const minimi = calculations.calculateMinTunnit(Object.keys(toteutusData.arviot).length,toteutusData.perustuntimäärä)
  const maksimi = calculations.calculateMaxTunnit(Object.keys(toteutusData.arviot).length,toteutusData.perustuntimäärä)
  const sijoittuminenMinMaxVälillä = calculations.calculateMinMaxVälillä(minimi,maksimi,kokonaistuntimäärä)

  return (
    <CalculatorContext.Provider value={{tavoiteData, setTavoiteData, toteutusData, setToteutusData, skaalausData, setSkaalausData}}>
      <Card className="h-auto w-full max-w-4xl p-0">
        <CardHeader className="m-2 mb-0 rounded-md bg-muted-foreground p-2">
          <CardTitle className="text-2xl sm:text-3xl text-white">{currentTab}</CardTitle>
        </CardHeader>

        <Tabs
          defaultValue="Tavoite"
          value={currentTab}
          onValueChange={changeTab}
        >

          {/*Imported tab components */}
          <TabsContent value="Tavoite"><Tavoite /></TabsContent>
          <TabsContent value="Toteutus"><Toteutus /></TabsContent>
          <TabsContent value="Skaalaus"><Skaalaus /></TabsContent>
          <TabsContent value="Yhteenveto"><Yhteenveto /></TabsContent>

          <CardFooter className="my-8 mx-4 grid grid-cols-[1fr_auto_1fr] items-center sm:my-10">
            {/*Show previous button if not on first tab */}
            {index != 0 ? (
              <Button onClick={() => previousTab()} variant="ghost" className="mr-auto">
                <ArrowLeft /><span className="hidden sm:block">Palaa edelliseen osioon</span>
              </Button>
            ) : (
              <div></div>
            )}

            <TabsList className="bg-accent">
              <TabsTrigger className="data-active:bg-card" value="Tavoite">1</TabsTrigger>
              <TabsTrigger className="data-active:bg-card" value="Toteutus">2</TabsTrigger>
              <TabsTrigger className="data-active:bg-card" value="Skaalaus">3</TabsTrigger>
              <TabsTrigger className="data-active:bg-card" value="Yhteenveto">4</TabsTrigger>
            </TabsList>

            {/*Show next button if not on last tab */}
            {index != 3 ? (
              <Button onClick={() => nextTab()} variant="ghost" className="ml-auto">
                <span className="hidden sm:block">Siirry seuraavaan osioon</span><ArrowRight/>
              </Button>
            ) : (
              <div></div>
            )}
          </CardFooter>
        </Tabs>
      </Card>

      {/*If not on the tavoite tab, show the current estimated hours between theoretical minimum and maximum hours*/}
      {currentTab !== "Tavoite" && (
        <Card className="fixed right-4 bottom-4 sm:flex w-32 flex-col items-center gap-2 p-3 text-center hidden">
          <span className="text-base font-medium text-muted-foreground">Arvio</span>
          <span className="text-sm text-muted-foreground">{maksimi.toFixed(0)}h</span>

          <div className="relative flex h-40 w-4 items-center justify-center">
            <Progress value={sijoittuminenMinMaxVälillä} className="absolute h-2 w-40 -rotate-90 fill-chart-3"/>
          </div>

          <span className="text-sm text-muted-foreground">{minimi.toFixed(0)}h</span>
          <span className="text-lg font-bold">{kokonaistuntimäärä.toFixed(0)}h</span>
        </Card>
      )}
    </CalculatorContext.Provider>
  )
}

export default Calculator