import { Button } from "@/components/ui/button"
import { useTheme } from "@/components/theme-provider"
import { Moon, Sun } from "lucide-react"

export function ModeToggle() {
  const { setTheme, theme } = useTheme()
  return (
    <Button
      aria-label="Vaihda teema"
      onClick={() =>
        setTheme(theme === "light" ? "dark" : "light")
      }
    >
      {useTheme().theme === "dark" ? (
        <Sun className="h-4 w-4" />
      ) : (
        <Moon className="h-4 w-4" />
      )}
    </Button>
  )
}
