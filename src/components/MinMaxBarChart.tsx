import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Bar, BarChart, CartesianGrid, YAxis, XAxis, LabelList, Cell,} from "recharts"
import { ChartContainer, type ChartConfig } from "@/components/ui/chart"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { InfoIcon } from "lucide-react"

interface MinMaxBarChartProps {
  barChartData: { otsikko: string; tuntimäärä: number; kuvaus: string }[]
  chartConfig: ChartConfig
}

export function MinMaxBarChart({ barChartData, chartConfig}: MinMaxBarChartProps) {
  return (
    <Card className="shadow-lg sm:mx-4">
      <CardHeader>
        <div className="flex items-center gap-2">
          <CardTitle>Kokonaistunnit: min-nykyinen-max</CardTitle>
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                className="inline-flex items-center text-muted-foreground hover:text-foreground"
              >
                <InfoIcon size={18} className="shrink-0" />
              </button>
            </TooltipTrigger>
            <TooltipContent className="flex flex-col gap-1">
              <p>
                <span className="font-medium">
                  Minimi: <br></br>
                </span>{" "}
                {barChartData[0].kuvaus}
              </p>
              <p>
                <span className="font-medium">
                  Maksimi: <br></br>
                </span>{" "}
                {barChartData[2].kuvaus}
              </p>
            </TooltipContent>
          </Tooltip>
        </div>
        <CardDescription className="text-xs sm:text-sm">
          Mihin nykyinen arvio sijoittuu teoreettisen minimin ja maksimin
          välillä
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart accessibilityLayer data={barChartData}>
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
            <Bar dataKey="tuntimäärä" fill="var(--color-tunnit)" radius={4}>
              <Cell fill="var(--chart-1)" />
              <Cell fill="var(--chart-2)" />
              <Cell fill="var(--chart-3)" />
              <LabelList dataKey="tuntimäärä" position="top" />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
