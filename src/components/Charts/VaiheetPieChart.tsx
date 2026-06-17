import { Card, CardContent, CardDescription, CardHeader, CardTitle,} from "@/components/ui/card"
import { Pie, PieChart, LabelList } from "recharts"
import { ChartContainer, ChartLegend, ChartLegendContent, type ChartConfig } from "@/components/ui/chart"
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { InfoIcon } from "lucide-react";

interface pieChartProps {
  pieChartData: { otsikko: string; arvo: number; osuus: number }[]
  chartConfig: ChartConfig
}

export function VaiheetPieChart({ pieChartData, chartConfig }: pieChartProps) {
  return (
    <Card className="flex flex-col shadow-md">
      <CardHeader className="items-center">
        <div className="flex items-center gap-2">
        <CardTitle>Vaiheet</CardTitle>
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                className="inline-flex items-center text-muted-foreground hover:text-foreground"
                aria-label="Näytä min-max sijoittumisen kuvaus"
              >
                <InfoIcon size={18} className="shrink-0" />
              </button>
            </TooltipTrigger>
            <TooltipContent className="flex flex-col gap-2 items-start">
              <p>Ennen: Suunnittelu ja valmistelu ennen toteutusta. <br></br></p>
              <p>Aikana: Opetus, ohjaus ja hallinnointi.<br></br></p>
              <p>Jälkeen: Arviointi, palaute ja viimeistely.<br></br></p>
            </TooltipContent>
          </Tooltip>
          </div>
        <CardDescription className="text-xs sm:text-sm">Miten tunnit jakautuvat toteutuksen vaiheisiin.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <ChartContainer
          config={chartConfig}
          aria-label="Piirakkakaavio tuntien jakautumisesta vaiheisiin"
          className="chart-mobile-labels mx-auto h-60 w-full sm:h-80"
        >
          <PieChart margin={{ top: 8, right: 8, bottom: 24, left: 8 }}>
            <Pie
              data={pieChartData}
              dataKey="arvo"
              nameKey="otsikko"
              cx="50%"
              cy="50%"
              outerRadius="100%"
            >
              <LabelList
                dataKey={(entry: { arvo: string; osuus: number }) =>
                  `${Math.round(Number(entry.arvo))} h (${Math.round(entry.osuus)}%)`
                }
                position="inside"
                fontSize={14}
                fill="white"
              />
            </Pie>
            <ChartLegend
              itemSorter={null}
              content={<ChartLegendContent nameKey="otsikko" />}
              className="-translate-y-2 flex-wrap gap-2 mt-2 *:flex-1 *:basis-auto *:justify-center"
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
