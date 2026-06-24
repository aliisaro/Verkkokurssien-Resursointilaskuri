import { Card, CardContent } from "@/components/ui/card"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { InfoIcon } from "lucide-react"
import { CalculatorContext } from "@/context/CalculatorContext"
import { useContext } from "react"
import { MinMaxBarChart } from "@/components/charts/MinMaxBarChart"
import { SijoittuminenChart } from "@/components/charts/SijoittuminenChart"
import { PääluokatPieChart } from "@/components/charts/PääluokatPieChart"
import { VaiheetPieChart } from "@/components/charts/VaiheetPieChart"
import { type ChartConfig } from "@/components/ui/chart"

export function Yhteenveto() {
  const { calculations } = useContext(CalculatorContext)!

  const calculationsArray = [
    {
      otsikko: "Kokonaistuntimäärä arvio",
      lasku: `${calculations.kokonaistuntimäärä.toFixed(2)}`,
      kaava: "Perusvaikutus * skaalauskerroin",
    },
    {
      otsikko: "Perusvaikutus",
      lasku: `${calculations.perusvaikutus.toFixed(2)} h`,
      kaava: "Summa kaikista arvioitavista osa-alueista.",
    },
    {
      otsikko: "Skaalauskerroin",
      lasku: calculations.skaalauskerroin.toFixed(2),
      kaava: "1 - ((KESKIARVO - 3) × 0.15).",
    },
  ]

  const barChartDataMinMax = [
    { otsikko: "Minimi", tuntimäärä: calculations.minimi },
    { otsikko: "Nykyinen", tuntimäärä: calculations.kokonaistuntimäärä },
    { otsikko: "Maksimi", tuntimäärä: calculations.maksimi },
  ]

  const barChartDataSijoittuminen = [
    {
      otsikko: "Nykyinen (%)",
      prosentit: calculations.sijoittuminenMinMaxVälillä,
    },
    {
      otsikko: "Jäljellä (%)",
      prosentit: 100 - calculations.sijoittuminenMinMaxVälillä,
    },
  ]

  const pääluokatChartData = calculations.jakautuminenPääluokkiin.map(
    (item, index) => ({
      otsikko: item.otsikko,
      arvo: item.arvo,
      osuus: item.osuus,
      fill: `var(--chart-${index + 1})`,
    })
  )

  const vaiheetChartData = calculations.jakautuminenVaiheisiin.map(
    (item, index) => ({
      otsikko: item.otsikko,
      arvo: item.arvo,
      osuus: item.osuus,
      fill: `var(--chart-${index + 1})`,
    })
  )

  const chartConfig = {} satisfies ChartConfig

  const pääluokatChartConfig = {
    ...chartConfig,
    ...Object.fromEntries(
      pääluokatChartData.map((item) => [item.otsikko, { label: item.otsikko }])
    ),
  } satisfies ChartConfig

  const vaiheetChartConfig = {
    ...chartConfig,
    ...Object.fromEntries(
      vaiheetChartData.map((item) => [item.otsikko, { label: item.otsikko }])
    ),
  } satisfies ChartConfig

  return (
    <CardContent>
      <div className="mt-2 flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-3 sm:mx-4 sm:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          {/* Show kokonaistuntimäärä with bigger text and green background */}
          <div className="rounded-xl bg-linear-to-r from-chart-2 to-[#4e8a85] p-4 text-white shadow-md">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h1 className="text-sm font-semibold sm:text-base">
                  {calculationsArray[0].otsikko}
                </h1>
                <p className="mt-1 text-2xl font-semibold sm:text-3xl">
                  {calculationsArray[0].lasku} h
                </p>
              </div>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    className="inline-flex items-center text-white/80 hover:text-white"
                    aria-label="Näytä kokonaistuntimäärän kaava"
                  >
                    <InfoIcon size={18} className="shrink-0" />
                  </button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{calculationsArray[0].kaava}</p>
                </TooltipContent>
              </Tooltip>
            </div>
          </div>

          {/* Show base effect & scaling factor on top of each other next to total hours */}
          <div className="flex flex-col gap-2">
            {calculationsArray.slice(1, 3).map((item) => (
              <Card
                key={item.otsikko}
                className="flex flex-1 flex-row items-end justify-between p-4 shadow-md"
              >
                <h1 className="text-sm font-semibold sm:text-base">
                  {item.otsikko}
                </h1>

                <div className="flex flex-row items-center gap-2">
                  <h1 className="text-sm font-medium sm:text-base">
                    {item.lasku}
                  </h1>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        type="button"
                        className="inline-flex items-center text-muted-foreground hover:text-foreground"
                        aria-label="Kuvaus/kaava"
                      >
                        <InfoIcon size={18} className="shrink-0" />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{item.kaava}</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/*Bar charts */}
        <MinMaxBarChart
          barChartData={barChartDataMinMax}
          chartConfig={chartConfig}
        />
        <SijoittuminenChart
          barChartData={barChartDataSijoittuminen}
          chartConfig={chartConfig}
        />

        {/*Pie charts */}
        <div className="mb-2 grid items-start gap-4 sm:mx-4 sm:grid-cols-2">
          <PääluokatPieChart
            pieChartData={pääluokatChartData}
            chartConfig={pääluokatChartConfig}
          />
          <VaiheetPieChart
            pieChartData={vaiheetChartData}
            chartConfig={vaiheetChartConfig}
          />
        </div>
      </div>
    </CardContent>
  )
}

export default Yhteenveto
