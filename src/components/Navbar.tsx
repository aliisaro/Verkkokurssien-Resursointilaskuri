import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink, NavigationMenuTrigger, NavigationMenuContent } from "@/components/ui/navigation-menu"
import metropolia from "@/assets/metropolia.jpg"
import { ModeToggle } from "@/components/ModeToggle"
import { Link } from "react-router-dom"

export function Navbar() {
  const navItems: { title: string; link: string }[] = [
    {
      title: "Koti",
      link: "/",
    },
    {
      title: "Laskuri",
      link: "/laskuri",
    },
  ]

  return (
    <div className="sm:mb-20 mb-10 flex w-full max-w-4xl flex-row items-center gap-20">
      <div className="h-20 w-20 overflow-hidden rounded-full shadow-md">
        <img src={metropolia} alt="Metropolia logo" />
      </div>

      <NavigationMenu className="h-14 max-w-full sm:justify-end justify-between rounded-lg border border-[--border] bg-card px-2 shadow-md">
        <NavigationMenuList className="gap-2 mr-2">
          {/*Hidden menu*/}
          <NavigationMenuItem className="block sm:hidden">
            <NavigationMenuTrigger className="m-0">Menu</NavigationMenuTrigger>

            <NavigationMenuContent>
              {navItems.map((item) => (
                <NavigationMenuLink ><Link to={item.link}>{item.title}</Link></NavigationMenuLink>
              ))}
            </NavigationMenuContent>
          </NavigationMenuItem>

          {/*Desktop menu*/}
          {navItems.map((item) => (
            <NavigationMenuItem asChild className="hidden text-lg sm:block">
              <NavigationMenuLink><Link to={item.link}>{item.title}</Link></NavigationMenuLink>
            </NavigationMenuItem>
          ))}

        </NavigationMenuList>

        <ModeToggle />

      </NavigationMenu>
    </div>
  )
}

export default Navbar