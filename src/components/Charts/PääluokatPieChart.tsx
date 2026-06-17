import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Pie, PieChart, LabelList } from "recharts"
import { ChartContainer, ChartLegend, ChartLegendContent, type ChartConfig } from "@/components/ui/chart"

interface PieChartProps {
  pieChartData: { otsikko: string; arvo: number; osuus: number }[]
  chartConfig: ChartConfig
}

export function PääluokatPieChart({ pieChartData, chartConfig }: PieChartProps) {
  return (
    <Card className="flex flex-col shadow-md">
      <CardHeader className="items-center">
        <CardTitle>Pääluokat</CardTitle>
        <CardDescription className="text-xs sm:text-sm">Miten tunnit jakautuvat toteutuksen pääluokkiin.</CardDescription>
      </CardHeader>
      
      <CardContent className="flex-1">
        <ChartContainer
          config={chartConfig}
          aria-label="Piirakkakaavio tuntien jakautumisesta pääluokkiin"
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
                dataKey={(entry: { arvo: number; osuus: number }) =>
                  `${Math.round(entry.arvo)} h (${Math.round(entry.osuus)}%)`
                }
                position="inside"
                fontSize={14}
                fill="white"
              />
            </Pie>
            <ChartLegend
              itemSorter={null}
              content={<ChartLegendContent nameKey="otsikko" />}
              className="mt-2 flex-wrap gap-2 *:flex-1 *:basis-auto *:justify-center"
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
