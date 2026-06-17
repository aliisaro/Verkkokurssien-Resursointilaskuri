import metropolia from "@/assets/metropolia.jpg"
import { ModeToggle } from "@/components/ModeToggle"
import { Link, useLocation } from "react-router-dom"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem,DropdownMenuTrigger} from "@/components/ui/dropdown-menu"
import { Menu } from "lucide-react"

export function Navbar() {
  const location = useLocation()

  const navItems = [
    { title: "Etusivu", link: "/" },
    { title: "Resursointilaskuri", link: "/resursointilaskuri" },
    { title: "Laskelmat", link: "/laskelmat" },
  ]

  return (
    <div className="mb-6 flex w-full max-w-5xl items-center gap-20 sm:mb-15">
      <div className="h-20 w-20 overflow-hidden rounded-full shadow-sm">
        <img src={metropolia} alt="Metropolia logo" />
      </div>

      <Card className="flex flex-1 items-end justify-between px-3 py-2">
        <nav className="hidden items-center gap-2 sm:flex">
          {navItems.map((item) => {
            const active = location.pathname === item.link

            return (
              <Link
                key={item.link}
                to={item.link}
                className={
                  active
                    ? "rounded-md bg-muted px-3 py-1"
                    : "rounded-md px-3 py-1 hover:bg-muted/50"
                }
              >
                {item.title}
              </Link>
            )
          })}

          <ModeToggle />
        </nav>

        {/* MOBILE DROPDOWN */}
        <div className="sm:hidden flex gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-35">
              {navItems.map((item) => (
                <DropdownMenuItem key={item.link} asChild>
                  <Link to={item.link} className={item.link}>
                    {item.title}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <ModeToggle />
        </div>
      </Card>
    </div>
  )
}

export default Navbar