import { Card, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Tavoite } from "@/components/Tabs/Tavoite"
import { Toteutus } from "@/components/Tabs/Toteutus"
import { Skaalaus } from "@/components/Tabs/Skaalaus"
import { Yhteenveto } from "@/components/Tabs/Yhteenveto"
import { useState } from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { skaalaustekijät } from "@/data/skaalausTekijätData"
import { toteutusOsaAlueet } from "@/data/osaAlueetData"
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

  function nextTab() {
    setCurrentTab(navigationList[index + 1])
  }

  function previousTab() {
    setCurrentTab(navigationList[index - 1])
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
    arviot: Object.fromEntries(toteutusOsaAlueet.flatMap(group => group.osaAlueet.map(item => [item.osaAlue, 3])))
  })

  // Initial state for toteutus tab data
  const [skaalausData, setSkaalausData] = useState<SkaalausData>({
    arviot: Object.fromEntries(skaalaustekijät.map(item => [item.skaalaustekijä, 3]))
  })

  return (
    <CalculatorContext.Provider value={{ tavoiteData, setTavoiteData, toteutusData, setToteutusData, skaalausData, setSkaalausData }}>
      <Card className="h-auto w-full max-w-4xl p-0">
        <CardHeader className="m-2 rounded-md bg-muted-foreground">
          <CardTitle className="p-2 text-3xl text-white">
            {currentTab}
          </CardTitle>
        </CardHeader>

        <Tabs
          defaultValue="Tavoite"
          value={currentTab}
          onValueChange={(value) => {
            setCurrentTab(value)
          }}
        >
          <TabsContent value="Tavoite"><Tavoite /></TabsContent>
          <TabsContent value="Toteutus"><Toteutus /></TabsContent>
          <TabsContent value="Skaalaus"><Skaalaus /></TabsContent>
          <TabsContent value="Yhteenveto"><Yhteenveto /></TabsContent>

          <CardFooter className="grid grid-cols-[1fr_auto_1fr] items-center my-6">
            {/*Show previous button if not on first tab */}
            {index != 0 ? (
              <Button onClick={() => previousTab()} variant="ghost" className="mr-auto ">
                <ArrowLeft />
                <span className="hidden sm:block">Palaa edelliseen osioon</span>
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
                <span className="hidden sm:block">Siirry seuraavaan osioon</span>
                <ArrowRight />
              </Button>
            ) : (
              <div></div>
            )}
          </CardFooter>
        </Tabs>
      </Card>
    </CalculatorContext.Provider>
  )
}

export default Calculator