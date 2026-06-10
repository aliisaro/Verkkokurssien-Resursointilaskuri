import { Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card"
import { Pie, PieChart, LabelList } from "recharts"
import { ChartContainer, type ChartConfig } from "@/components/ui/chart"

interface pieChartProps {
  pieChartData: { title: string; value: number; label: string }[]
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
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius="100%"
            >
              <LabelList
                dataKey="label"
                position="inside"
                fontSize={13}
                fill="white"
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}