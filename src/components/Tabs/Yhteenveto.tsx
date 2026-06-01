import { Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card"
import { Bar, BarChart, CartesianGrid, YAxis, XAxis, LabelList, Cell } from "recharts"
import { ChartContainer, type ChartConfig } from "@/components/ui/chart"
import { Separator } from "@/components/ui/separator"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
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
    {otsikko: "Kokonaistuntimäärä (h)", lasku: kokonaistuntimäärä, kaava: "Perusvaikutus * skaalauskerroin"},
    {otsikko: "Perusvaikutus (h)", lasku: perusvaikutus, kaava: "Summa kaikista arvioitavista osa-alueista."},
    {otsikko: "Skaalauskerroin", lasku: skaalauskerroin, kaava: "1 - ((KESKIARVO - 3) × 0.15)."},
    {otsikko: "Teoreettinen minimi (h)", lasku: minimi, kaava: "Kaikki arviot 1 ja skaalauskeskiarvo 5 → kerroin 0.7."},
    {otsikko: "Teoreettinen maksimi (h)", lasku: maksimi, kaava: "Kaikki arviot 5 ja skaalauskeskiarvo 1 → kerroin 1.3."},
    {otsikko: "Sijoittuminen min-max välillä", lasku: sijoittuminenMinMaxVälillä, kaava: "0 = minimi, 1 = maksimi"},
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
            <Tooltip>
              <TooltipTrigger>
                <div 
                  key={item.otsikko} 
                  className={`flex flex-row justify-between shadow-sm border rounded-xl p-2 sm:p-4 ${item.otsikko === "Kokonaistuntimäärä (h)" ? "bg-chart-3 text-white hover:bg-chart-4" : "hover:bg-muted"}`}
                >
                  <h1 className="text-xs sm:text-sm">{item.otsikko}</h1>
                  <h1 className="text-xs sm:text-sm">{item.lasku.toFixed(2)}</h1>
                  <TooltipContent>{item.kaava}</TooltipContent>
                </div>
              </TooltipTrigger>
            </Tooltip>
          ))}
        </div>

        {/*Bar chart */}
        <Card className="max-w-3xl w-full h-full m-auto shadow-sm">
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

        <div className="grid sm:grid-cols-3 sm:gap-2 sm:mx-4">
          {jakautuminenPääluokkiin.map((pääluokka) => (
            <div key={pääluokka.otsikko} className="flex flex-row justify-between shadow-sm border rounded-xl p-2 sm:p-4">
              <h1 className="text-xs sm:text-sm">{pääluokka.otsikko}</h1>
              <h1 className="text-xs sm:text-sm">{pääluokka.arvo.toFixed(2)}</h1>
            </div>
          ))}

          {jakautuminenVaiheisiin.map((vaihe) => (
            <Tooltip>
              <TooltipTrigger>
              <div key={vaihe.otsikko} className="flex flex-row justify-between shadow-sm border rounded-xl p-2 hover:bg-muted sm:p-4">
                <h1 className="text-xs sm:text-sm">{vaihe.otsikko}</h1>
                <h1 className="text-xs sm:text-sm">{vaihe.arvo.toFixed(2)}</h1>
                <TooltipContent>{vaihe.kuvaus}</TooltipContent>
              </div>
              </TooltipTrigger>
            </Tooltip>
          ))}
        </div>
      </div>
    </CardContent>
  )
}

export default Yhteenveto