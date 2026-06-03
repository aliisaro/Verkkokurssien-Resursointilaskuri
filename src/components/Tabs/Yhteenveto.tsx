import { CardContent } from  "@/components/ui/card"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { InfoIcon } from "lucide-react"
import { CalculatorContext } from "@/contexts/CalculatorContext"
import * as calculations from "@/utils/calculations"
import { useContext } from "react"
import { toteutusOsaAlueet } from "@/data/osaAlueetData"
import { MinMaxBarChart } from "@/components/MinMaxBarChart"
import { PääluokatPieChart } from "@/components/PääluokatPieChart"
import { VaiheetPieChart } from "@/components/VaiheetPieChart"
import { type ChartConfig } from "@/components/ui/chart"

export function Yhteenveto() {
  const { toteutusData, skaalausData } = useContext(CalculatorContext)!

  const perusvaikutus = calculations.calculatePerusvaikutus(Object.values(toteutusData.arviot), toteutusData.perustuntimäärä)
  const keskiarvo = calculations.calculateKeskiarvo(Object.values(skaalausData.arviot))
  const skaalauskerroin = calculations.calculateSkaalauskerroin(keskiarvo)
  const kokonaistuntimäärä = calculations.calculateKokonaistunnit(skaalauskerroin, perusvaikutus)
  const minimi = calculations.calculateMinTunnit(Object.keys(toteutusData.arviot).length, toteutusData.perustuntimäärä)
  const maksimi = calculations.calculateMaxTunnit(Object.keys(toteutusData.arviot).length, toteutusData.perustuntimäärä)

  const jakautuminenPääluokkiin = calculations.calculateJakautuminenPääluokkiin(toteutusData.arviot, toteutusData.perustuntimäärä, toteutusOsaAlueet)
  const jakautuminenVaiheisiin = calculations.calculateJakautuminenVaiheisiin(kokonaistuntimäärä)

  const calculationsArray = [
    {otsikko: "Kokonaistuntimäärä", lasku: `${kokonaistuntimäärä.toFixed(2)} h`, kaava: "Perusvaikutus * skaalauskerroin"},
    {otsikko: "Perusvaikutus", lasku: `${perusvaikutus.toFixed(2)} h`, kaava: "Summa kaikista arvioitavista osa-alueista."},
    {otsikko: "Skaalauskerroin", lasku: skaalauskerroin.toFixed(2), kaava: "1 - ((KESKIARVO - 3) × 0.15)."},
  ]

  const barChartData = [
    { otsikko: "Minimi", tuntimäärä: minimi, kuvaus: "Kaikki arviot 1 ja skaalauskeskiarvo 5 → kerroin 0.7." },
    { otsikko: "Nykyinen", tuntimäärä: kokonaistuntimäärä, kuvaus: "Nykyinen arvio" },
    { otsikko: "Maksimi", tuntimäärä: maksimi, kuvaus: "Kaikki arviot 5 ja skaalauskeskiarvo 1 → kerroin 1.3." },
  ]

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

  const chartConfig = {
    tunnit: {
      label: "Tunnit",
      color: "#2563eb",
    },
  } satisfies ChartConfig

  return (
    <CardContent>
      <div className="flex flex-col gap-4">

      <div className="grid grid-cols-2 gap-2 sm:mx-4">
        {/* Kokonaistuntimäärä large left */}
        <div className="flex flex-col justify-between bg-linear-to-r from-chart-2 to-chart-3 text-white rounded-md p-4">
          <h1 className="text-sm sm:text-base">{calculationsArray[0].otsikko}</h1>
          <div className="flex flex-row gap-2 items-center">
            <h1 className="text-2xl sm:text-3xl font-medium">{calculationsArray[0].lasku}</h1>
            <Tooltip>
              <TooltipTrigger asChild>
                <button type="button" className="inline-flex items-center text-white hover:text-gray-200" aria-label="Kuvaus/kaava">
                  <InfoIcon size={20} className="shrink-0" />
                </button>
              </TooltipTrigger>
              <TooltipContent><p>{calculationsArray[0].kaava}</p></TooltipContent>
            </Tooltip>
          </div>
        </div>

        {/* Perusvaikutus and Skaalauskerroin stacked right */}
        <div className="flex flex-col gap-2">
          {calculationsArray.slice(1, 3).map((item) => (
            <div key={item.otsikko} className="flex flex-row justify-between bg-accent rounded-md p-2 flex-1">
              <h1 className="text-xs sm:text-sm">{item.otsikko}</h1>
              <div className="flex flex-row gap-2 items-center">
                <h1 className="text-xs sm:text-sm">{item.lasku}</h1>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button type="button" className="inline-flex items-center text-muted-foreground hover:text-foreground" aria-label="Kuvaus/kaava">
                      <InfoIcon size={18} className="shrink-0" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent><p>{item.kaava}</p></TooltipContent>
                </Tooltip>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/*Bar chart */}
      <MinMaxBarChart barChartData={barChartData} chartConfig={chartConfig} />

      {/*Pie charts */}
      <div className="grid gap-4 sm:grid-cols-2 sm:mx-4">
        <PääluokatPieChart pieChartData={pääluokatChartData} chartConfig={chartConfig} />
        <VaiheetPieChart pieChartData={vaiheetChartData} chartConfig={chartConfig} />
      </div>
    </div>
    </CardContent>
  )
}

export default Yhteenveto