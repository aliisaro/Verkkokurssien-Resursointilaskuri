import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Pie, PieChart, LabelList } from "recharts"
import { ChartContainer, ChartLegend, ChartLegendContent, type ChartConfig} from "@/components/ui/chart"
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip"
import { InfoIcon } from "lucide-react"
import { ChangeVaiheet } from "../changeVaiheet"
import { useState } from "react"
import { ChevronUpIcon, ChevronDownIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PieChartProps {
  pieChartData: { otsikko: string; arvo: number; osuus: number }[]
}

export function VaiheetPieChart({ pieChartData }: PieChartProps) {
  const [showEditSplit, setShowEditSplit] = useState(false)
  
  const chartConfig = Object.fromEntries(
    pieChartData.map((item) => [item.otsikko, { label: item.otsikko }])
  ) satisfies ChartConfig

  return (
    <Card className="flex flex-col shadow-md">
      <CardHeader>
        <div className="flex gap-2">
          <CardTitle className="text-md sm:text-lg">Jakautuminen vaiheisiin</CardTitle>
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                className="inline-flex items-center text-muted-foreground hover:text-foreground"
                aria-label="Näytä vaiheiden kuvaukset"
              >
                <InfoIcon size={18} className="shrink-0" />
              </button>
            </TooltipTrigger>
            <TooltipContent className="flex flex-col items-start gap-2">
              <p>Ennen: Suunnittelu ja valmistelu ennen toteutusta.</p>
              <p>Aikana: Opetus, ohjaus ja hallinnointi.</p>
              <p>Jälkeen: Arviointi, palaute ja viimeistely.</p>
            </TooltipContent>
          </Tooltip>

          <Button
            variant="ghost"
            size="xs"
            onClick={() => setShowEditSplit((prev) => !prev)}
            aria-expanded={showEditSplit}
            className="ml-auto"
          >
            Muokkaa
            {showEditSplit ? (
              <>
                <ChevronUpIcon size="6" />
              </>
            ) : (
              <>
                <ChevronDownIcon size="6" />
              </>
            )}
          </Button>
        </div>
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
              isAnimationActive={false}
            >
              <LabelList
                dataKey={(entry: { arvo: number; osuus: number }) =>
                  `${entry.arvo.toFixed(1)} h  (${Math.round(entry.osuus)}%)`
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

        {showEditSplit && <ChangeVaiheet />}
      </CardContent>
    </Card>
  )
}
