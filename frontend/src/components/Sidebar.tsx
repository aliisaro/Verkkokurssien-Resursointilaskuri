import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import type { Calculations } from "@/context/CalculatorContext"

interface SidebarProps {
  showSidebar: boolean
  calculations: Calculations
}

export function Sidebar({ showSidebar, calculations }: SidebarProps) {
  if (!showSidebar) return null

  const { kokonaistuntimäärä, maksimi, minimi, sijoittuminenMinMaxVälillä, perusvaikutus, skaalauskerroin } = calculations

  return (
    <aside aria-label="Tuntiarvion sivupalkki" className="sticky top-4 hidden w-48 self-start xl:block">
      <Card className="gap-3 p-3 text-center">
        <p className="text-sm font-medium">Tuntiarvio</p>
        <p className="text-2xl font-semibold">{kokonaistuntimäärä.toFixed(2)} h</p>

        <div className="flex flex-col items-center gap-1">
          <p className="text-xs text-muted-foreground">{maksimi.toFixed(1)} h</p>
          <div className="relative flex h-28 w-4 items-center justify-center">
            <Progress value={sijoittuminenMinMaxVälillä} className="absolute h-2 w-28 -rotate-90 fill-chart-3" />
          </div>
          <p className="text-xs text-muted-foreground">{minimi.toFixed(1)} h</p>
        </div>

        <Separator />

        <div className="space-y-2 p-2">
          <p className="text-left text-xs font-medium">LASKENNAN ARVOT</p>
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-foreground">Perusvaikutus</p>
            <Badge variant="orange" className="shrink-0">{perusvaikutus.toFixed(1)} h</Badge>
          </div>
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-foreground">Skaalauskerroin</p>
            <Badge variant="orange" className="shrink-0">{skaalauskerroin.toFixed(2)}</Badge>
          </div>
        </div>
      </Card>
    </aside>
  )
}