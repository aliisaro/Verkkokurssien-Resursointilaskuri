import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu"

import metropolia from "@/assets/metropolia.jpg"
import { ModeToggle } from "@/components/ModeToggle"
import { Link } from "react-router-dom"

export function Navbar() {
  return (
    <div className="flex flex-row items-center gap-20 mb-20">
      <div className="h-20 w-20 overflow-hidden rounded-full shadow-md">
        <img src={metropolia} alt="Metropolia logo" />
      </div>

      <NavigationMenu className="h-14 rounded-lg border border-[--border] bg-card px-2 shadow-md">
        <NavigationMenuList className="flex w-200 flex-row justify-end gap-2">
          <NavigationMenuItem asChild className="text-lg">
            <NavigationMenuLink>
              <Link to="/">Koti</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem asChild className="text-lg">
            <NavigationMenuLink>
              <Link to="/laskuri">Laskuri</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <ModeToggle />
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  )
}

export default Navbar
