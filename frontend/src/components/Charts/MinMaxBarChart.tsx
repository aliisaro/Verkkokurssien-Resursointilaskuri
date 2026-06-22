import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Bar, BarChart, CartesianGrid, YAxis, XAxis, LabelList, Cell } from "recharts"
import { ChartContainer, type ChartConfig } from "@/components/ui/chart"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { InfoIcon } from "lucide-react"

interface MinMaxBarChartProps {
  barChartData: { otsikko: string; tuntimäärä: number;}[]
  chartConfig: ChartConfig
}

export function MinMaxBarChart({ barChartData, chartConfig }: MinMaxBarChartProps) {
  return (
    <Card className="shadow-md sm:mx-4">
      <CardHeader>
        <div className="flex items-center gap-2">
          <CardTitle className="text-md sm:text-lg">Minimi-nykyinen-maksimi</CardTitle>
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                className="inline-flex items-center text-muted-foreground hover:text-foreground"
                aria-label="Näytä minimi- ja maksimituntien kuvaus"
              >
                <InfoIcon size={18} className="shrink-0" />
              </button>
            </TooltipTrigger>
            <TooltipContent className="flex flex-col gap-1">
                <p>Minimi: Kaikki arviot 1 ja skaalauskeskiarvo 5 → skaalauskerroin 0.7.</p>
                <p>Maksimi: Kaikki arviot 5 ja skaalauskeskiarvo 1 → skaalauskerroin 1.3.</p>
            </TooltipContent>
          </Tooltip>
        </div>
        <CardDescription className="text-xs sm:text-sm">Nykyinen arvio teoreettisen minimi- ja maksimituntiarvion välillä.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={chartConfig}
          aria-label="Pylväskaavio minimi-, nykyinen- ja maksimituntiarviosta"
          className="chart-mobile-labels"
        >
          <BarChart accessibilityLayer data={barChartData} margin={{ top: 24, right: 8, bottom: 8, left: 0 }}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="otsikko"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              domain={[0, 200]}
              ticks={[0, 20, 40, 60, 80, 100, 120, 140, 160, 180, 200]}
              label={{
                value: "Tunnit (h)",
                angle: -90,
                position: "insideLeft",
              }}
            />
            <Bar dataKey="tuntimäärä" radius={4}>
              <Cell fill="var(--chart-1)" />
              <Cell fill="var(--chart-2)" />
              <Cell fill="var(--chart-3)" />
              <LabelList
                dataKey="tuntimäärä"
                position="top"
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
