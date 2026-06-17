import { Button } from "@/components/ui/button"
import { LogIn } from "lucide-react"

export function Home() {
  return (
    <div className="my-auto flex min-w-0 flex-col gap-5">
      <h1 className="text-4xl font-bold">
        Tervetuloa <br></br>resursointilaskuriin
      </h1>
      <h2>
        Verkkototeutusten suunnittelijalle, käsikirjoittajalle ja toteuttajalle
      </h2>
      <Button className="max-w-max">
        Kirjaudu sisään
        <LogIn className="h-4 w-4" />
      </Button>
    </div>
  )
}

export default Home
