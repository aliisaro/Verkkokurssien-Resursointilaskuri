import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Bar, BarChart, CartesianGrid, YAxis, XAxis, LabelList, Cell } from "recharts"
import { ChartContainer, type ChartConfig } from "@/components/ui/chart"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { InfoIcon } from "lucide-react"

interface SijoittuminenChartProps {
  barChartData: { otsikko: string; prosentit: number; }[]
  chartConfig: ChartConfig
}

export function SijoittuminenChart({ barChartData, chartConfig }: SijoittuminenChartProps) {
  return (
    <Card className="shadow-md sm:mx-4">
      <CardHeader>
        <div className="flex items-center gap-2">
          <CardTitle className="text-md sm:text-lg">Sijoittuminen vaihteluvälillä</CardTitle>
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
            <TooltipContent className="flex flex-col gap-1">0 = minimi, 100 = maksimi</TooltipContent>
          </Tooltip>
        </div>
        <CardDescription className="text-xs sm:text-sm">Nykyinen arvio prosentteina ja kuinka paljon on jäljellä maksimituntiarvioon.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={chartConfig}
          aria-label="Pylväskaavio sijoittumisesta minimi- ja maksimituntiarvion välillä"
          className="chart-mobile-labels"
        >
          <BarChart accessibilityLayer data={barChartData} layout="vertical" margin={{ top: 5, right: 40, bottom: 20, left: 0 }}>
            <CartesianGrid vertical={true} />

            <YAxis
              dataKey="otsikko"
              type="category"
              tickLine={false}
              tickMargin={6}
              axisLine={false}
              width="auto"
            />
            <XAxis
              type="number"
              domain={[0, 100]}
              ticks={[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]}
              tickLine={false}
              axisLine={false}
              tickMargin={2}
            />

            <Bar dataKey="prosentit" radius={4}>
              <Cell fill="var(--chart-2)" />
              <Cell fill="var(--chart-1)" />
              <LabelList
                dataKey="prosentit"
                position="right"
                formatter={(value) => `${Number(value).toFixed(2)}`}
                fontSize={14}
                fill="var(--foreground)"
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
