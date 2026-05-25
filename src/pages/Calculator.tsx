import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tavoite } from "@/components/Tabs/Tavoite"
import { Toteutus } from "@/components/Tabs/Toteutus"
import { Skaalaus } from "@/components/Tabs/Skaalaus"
import { Yhteenveto } from "@/components/Tabs/Yhteenveto"
import { useState } from "react"

export function Calculator() {
  const [currentTab, setCurrentTab] = useState("Tavoite")

  return (
    <Card className="h-auto w-full max-w-4xl p-0">
      <CardHeader className="m-2 rounded-md bg-muted-foreground">
        <CardTitle className="p-2 text-3xl text-white">{currentTab}</CardTitle>
      </CardHeader>

      <Tabs
        defaultValue="Tavoite"
        className="w-full "
        value={currentTab}
        onValueChange={(value) => {
          setCurrentTab(value)
        }}
      >
        <TabsContent value="Tavoite">
          <Tavoite />
        </TabsContent>
        <TabsContent value="Toteutus">
          <Toteutus />
        </TabsContent>
        <TabsContent value="Skaalaus">
          <Skaalaus />
        </TabsContent>
        <TabsContent value="Yhteenveto">
          <Yhteenveto />
        </TabsContent>

        <TabsList className="m-auto my-4">
          <TabsTrigger value="Tavoite">1</TabsTrigger>
          <TabsTrigger value="Toteutus">2</TabsTrigger>
          <TabsTrigger value="Skaalaus">3</TabsTrigger>
          <TabsTrigger value="Yhteenveto">4</TabsTrigger>
        </TabsList>
      </Tabs>
    </Card>
  )
}

export default Calculator
