import { Button } from "@/components/ui/button"
import { Calculator } from "lucide-react"
import { useNavigate  } from "react-router-dom"

export function Home() {
  const navigate = useNavigate()

  return (
    <div className="my-auto flex min-w-0 flex-col gap-5">
      <h1 className="text-3xl font-bold sm:text-4xl">Tervetuloa <br></br>resursointilaskuriin</h1>
      <h1>Verkkototeutusten suunnittelijalle, käsikirjoittajalle ja toteuttajalle</h1>
      <Button className="max-w-max" onClick={() => navigate("/resursointilaskuri")}>
        Luo uusi laskelma
        <Calculator />
      </Button>
    </div>
  )
}

export default Home
