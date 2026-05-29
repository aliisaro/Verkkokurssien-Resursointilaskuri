import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle} from "@/components/ui/card"
import { Bar, BarChart, CartesianGrid, YAxis, XAxis, LabelList, Cell } from "recharts"
import { ChartContainer, type ChartConfig } from "@/components/ui/chart"
import { Separator } from "@/components/ui/separator"
import { TooltipProvider, Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { InfoIcon } from "lucide-react"
import { CalculatorContext } from "@/contexts/CalculatorContext"
import * as calculations from "@/utils/calculations"
import { useContext } from "react"
import { toteutusOsaAlueet } from "@/data/osaAlueetData"

export function Yhteenveto() {
  const { toteutusData, skaalausData } = useContext(CalculatorContext)!

  const perusvaikutus = calculations.calculatePerusvaikutus(Object.values(toteutusData.arviot), toteutusData.perustuntimäärä)
  const keskiarvo = calculations.calculateKeskiarvo(Object.values(skaalausData.arviot))
  const skaalauskerroin = calculations.calculateSkaalauskerroin(keskiarvo)
  const kokonaistuntimäärä = calculations.calculateKokonaistunnit(skaalauskerroin, perusvaikutus)
  const minimi = calculations.calculateMinTunnit(perusvaikutus)
  const maksimi = calculations.calculateMaxTunnit(perusvaikutus)
  const sijoittuminenMinMaxVälillä = calculations.calculateMinMaxVälillä(minimi, maksimi, kokonaistuntimäärä)

  const jakautuminenPääluokkiin = calculations.calculateJakautuminenPääluokkiin(toteutusData.arviot, toteutusData.perustuntimäärä, toteutusOsaAlueet)
  const jakautuminenVaiheisiin = calculations.calculateJakautuminenVaiheisiin(kokonaistuntimäärä)

  const calculationsArray = [
    {otsikko: "Kokonaistuntimäärä (h)", lasku: kokonaistuntimäärä, kaava: "Perusvaikutus * skaalauskerroin"},
    {otsikko: "Teoreettinen minimi (h)", lasku: minimi, kaava: "Kaikki arviot 1 ja skaalauskeskiarvo 5 → kerroin 0.7."},
    {otsikko: "Perusvaikutus (h)", lasku: perusvaikutus, kaava: "Summa kaikista arvioitavista osa-alueista."},
    {otsikko: "Teoreettinen maksimi (h)", lasku: maksimi, kaava: "Kaikki arviot 5 ja skaalauskeskiarvo 1 → kerroin 1.3."},
    {otsikko: "Skaalauskerroin", lasku: skaalauskerroin, kaava: "1 - ((KESKIARVO - 3) × 0.15)."},
    {otsikko: "Sijoittuminen min-max välillä", lasku: sijoittuminenMinMaxVälillä, kaava: "0 = minimi, 1 = maksimi"},
  ]

  const chartData = [
    { tuntimäärä: "Minimi", tunnit: minimi },
    { tuntimäärä: "Nykyinen", tunnit: kokonaistuntimäärä },
    { tuntimäärä: "Maksimi", tunnit: maksimi },
  ]

  const chartConfig = {
    tunnit: {
      label: "Tunnit",
      color: "#2563eb",
    },
  } satisfies ChartConfig

  return (
    <CardContent>
      <div className="flex flex-col gap-4 sm:gap-8">
        <div>
          <h1 className="font-semibold mb-2 text-xl sm:mb-4 sm:text-2xl">Tulokset</h1>
          <Separator/>
        </div>

        <div className="grid gap-2 sm:grid-cols-2 sm:mx-4">
          {/*Go through the array of calculations and give each calculation a title + tooltip, highlight kokonaistuntimäärä*/}
          {calculationsArray.map((item) => (
          <div 
            key={item.otsikko} 
            className={`flex flex-row justify-between border rounded-xl p-2 sm:p-4 ${item.otsikko === "Kokonaistuntimäärä (h)" ? "bg-chart-3 text-white" : ""}`}
          >
            <h1 className="text-xs sm:text-base">{item.otsikko}:</h1>
            <h1 className="text-xs sm:text-base">
              {item.lasku.toFixed(2)}{" "}
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger><InfoIcon size="15" /></TooltipTrigger>
                  <TooltipContent>{item.kaava}</TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </h1>
          </div>
          ))}
        </div>

        {/*Bar chart */}
        <Card className="max-w-xl w-full max-h-100 h-full m-auto">
          <CardHeader>
            <CardTitle>Kokonaistunnit: min-nykyinen-max</CardTitle>
            <CardDescription className="text-xs sm:text-sm">Mihin nykyinen arvio sijoittuu teoreettisen minimin ja maksimin välillä</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig}>
              <BarChart accessibilityLayer data={chartData}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="tuntimäärä"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                />
                <YAxis 
                  tickLine={false} 
                  axisLine={false}
                  domain={[0, 200]}
                  ticks={[0, 20, 40, 60, 80, 100, 120, 140, 160, 180, 200]}
                  label={{ value: "Tunnit (h)", angle: -90, position: "insideLeft" }}
                />
                <Bar dataKey="tunnit" fill="var(--color-tunnit)" radius={4}>
                  <Cell fill="var(--chart-1)" />
                  <Cell fill="var(--chart-2)" />
                  <Cell fill="var(--chart-3)" />
                  <LabelList dataKey="tunnit" position="top" />
                </Bar>
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <div>
          <h1 className="mb-2 text-xl font-semibold sm:mb-4 sm:text-2xl">Jakautuminen</h1>
          <Separator/>
        </div>

        <div className="grid sm:grid-cols-2 sm:gap-2 sm:mx-4">
          <div >
            {jakautuminenPääluokkiin.map((pääluokka) => (
              <div key={pääluokka.otsikko} className="flex flex-row justify-between border rounded-xl mb-2 p-2 sm:p-4">
                <h1 className="text-xs sm:text-base">{pääluokka.otsikko}:</h1>
                <h1 className="text-xs sm:text-base">{pääluokka.arvo}h</h1>
              </div>
            ))}
          </div>

          <div>
            {jakautuminenVaiheisiin.map((vaihe) => (
              <div key={vaihe.otsikko} className="flex flex-row justify-between border rounded-xl mb-2 p-2 sm:p-4">
                <h1 className="text-xs sm:text-base">{vaihe.otsikko}:</h1>
                <h1 className="text-xs sm:text-base">{vaihe.arvo}h</h1>
              </div>
            ))}
          </div>
        </div>
      </div>
    </CardContent>
  )
}

export default Yhteenveto