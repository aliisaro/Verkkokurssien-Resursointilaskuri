import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Pie, PieChart, LabelList } from "recharts"
import { ChartContainer, ChartLegend, ChartLegendContent, type ChartConfig } from "@/components/ui/chart"

interface pieChartProps {
  pieChartData: { otsikko: string; arvo: number; osuus: number }[]
  chartConfig: ChartConfig
}

export function PääluokatPieChart({pieChartData, chartConfig}: pieChartProps) {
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
          className="mx-auto h-60 w-full sm:h-80"
        >
          <PieChart>
            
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
                fontSize={13}
                fill="white"
              />
            </Pie>
            <ChartLegend
              content={<ChartLegendContent nameKey="otsikko" />}
              className="-translate-y-2 flex-wrap gap-2 *:basis-1/4 *:justify-center"
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}