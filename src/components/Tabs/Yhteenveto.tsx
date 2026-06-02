import { Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card"
import { Bar, BarChart, CartesianGrid, YAxis, XAxis, LabelList, Cell } from "recharts"
import { Pie, PieChart } from "recharts"
import { ChartContainer, type ChartConfig } from "@/components/ui/chart"
import { Separator } from "@/components/ui/separator"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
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
  const minimi = calculations.calculateMinTunnit(Object.keys(toteutusData.arviot).length, toteutusData.perustuntimäärä)
  const maksimi = calculations.calculateMaxTunnit(Object.keys(toteutusData.arviot).length, toteutusData.perustuntimäärä)
  const sijoittuminenMinMaxVälillä = calculations.calculateMinMaxVälillä(minimi, maksimi, kokonaistuntimäärä)

  const jakautuminenPääluokkiin = calculations.calculateJakautuminenPääluokkiin(toteutusData.arviot, toteutusData.perustuntimäärä, toteutusOsaAlueet)
  const jakautuminenVaiheisiin = calculations.calculateJakautuminenVaiheisiin(kokonaistuntimäärä)

  const calculationsArray = [
    {otsikko: "Kokonaistuntimäärä", lasku: `${kokonaistuntimäärä.toFixed(2)} h`, kaava: "Perusvaikutus * skaalauskerroin"},
    {otsikko: "Perusvaikutus", lasku: `${perusvaikutus.toFixed(2)} h`, kaava: "Summa kaikista arvioitavista osa-alueista."},
    {otsikko: "Skaalauskerroin", lasku: skaalauskerroin.toFixed(2), kaava: "1 - ((KESKIARVO - 3) × 0.15)."},
    {otsikko: "Teoreettinen minimi", lasku: `${minimi.toFixed(2)} h`, kaava: "Kaikki arviot 1 ja skaalauskeskiarvo 5 → kerroin 0.7."},
    {otsikko: "Teoreettinen maksimi", lasku: `${maksimi.toFixed(2)} h`, kaava: "Kaikki arviot 5 ja skaalauskeskiarvo 1 → kerroin 1.3."},
    {otsikko: "Min-max sijoitus", lasku: `${sijoittuminenMinMaxVälillä.toFixed(2)}`, kaava: "0 = minimi, 1 = maksimi"},
  ]

  const chartData = [
    { tuntimäärä: "Minimi", tunnit: minimi.toFixed(2) },
    { tuntimäärä: "Nykyinen", tunnit: kokonaistuntimäärä.toFixed(2) },
    { tuntimäärä: "Maksimi", tunnit: maksimi.toFixed(2) },
  ]

  const chartConfig = {
    tunnit: {
      label: "Tunnit",
      color: "#2563eb",
    },
  } satisfies ChartConfig

  const pääluokatChartData = jakautuminenPääluokkiin.map((item, index) => ({
    name: item.otsikko,
    value: item.arvo,
    label: `${item.otsikko} (${item.arvo.toFixed(0)}h)`,
    fill: `var(--chart-${index + 1})`
  }))

  const vaiheetChartData = jakautuminenVaiheisiin.map((item, index) => ({
    name: item.otsikko,
    value: item.arvo,
    label: `${item.otsikko} (${item.arvo.toFixed(0)}h)`,
    fill: `var(--chart-${index + 1})`
  }))

  return (
    <CardContent>
      <div className="flex flex-col gap-4 sm:gap-8">
        <div>
          <h1 className="font-semibold mb-2 text-xl sm:mb-4 sm:text-2xl">Tulokset</h1>
          <Separator/>
        </div>

        <div className="grid gap-2 sm:grid-cols-3 sm:mx-4">
          {/*Go through the array of calculations and give each calculation a title & tooltip, highlight kokonaistuntimäärä*/}
          {calculationsArray.map((item) => (
            <div 
              key={item.otsikko} 
              className={`flex flex-row justify-between bg-accent rounded-xl p-2 
              ${item.otsikko === "Kokonaistuntimäärä" ? "bg-linear-to-r from-chart-2 to-chart-3 text-white" : "hover:bg-muted"}`}
            >
              <h1 className="text-xs sm:text-sm">{item.otsikko}</h1>
              <div className="flex flex-row gap-2">
                <h1 className="text-xs sm:text-sm">{item.lasku}</h1>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      className={`inline-flex items-center ${item.otsikko === "Kokonaistuntimäärä" ? "text-white hover:text-gray-200" : "text-muted-foreground hover:text-foreground"}`}
                      aria-label="Kuvaus/kaava"
                    >
                      <InfoIcon size={18} className="shrink-0" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent><p>{item.kaava}</p></TooltipContent>
                </Tooltip>
              </div>
            </div>
          ))}
        </div>

        {/*Bar chart */}
        <Card className="shadow-lg sm:mx-4">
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

        {/*Pie charts */}
        <div className="grid gap-4 sm:grid-cols-2 sm:mx-4">
          <Card className="flex flex-col shadow-lg">
            <CardHeader className="items-center">
              <CardTitle>Osa-alueet</CardTitle>
              <CardDescription>Miten tunnit jakautuvat toteutuksen osa-alueisiin.</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <ChartContainer
                config={chartConfig}
                className="mx-auto h-60 sm:h-80 w-full"
              >
                <PieChart>
                  <Pie 
                    data={pääluokatChartData} 
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius="100%"
                  >
                  <LabelList 
                    dataKey="label"
                    position="inside" 
                    fontSize={12}
                    fill="white"
                  />
                  </Pie>
                </PieChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card className="flex flex-col shadow-lg">
            <CardHeader className="items-center pb-0">
              <CardTitle>Vaiheet</CardTitle>
              <CardDescription>Miten tunnit jakautuvat toteutuksen vaiheisiin.</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 pb-0">
              <ChartContainer
                config={chartConfig}
                className="mx-auto h-60 sm:h-80 w-full"
              >
                <PieChart>
                  <Pie 
                    data={vaiheetChartData} 
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius="100%"
                  >
                  <LabelList 
                    dataKey="label" 
                    position="inside" 
                    fontSize={12}
                    fill="white"
                  />
                  </Pie>
                </PieChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </CardContent>
  )
}

export default Yhteenveto