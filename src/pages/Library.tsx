import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { InputGroup, InputGroupInput } from "@/components/ui/input-group"
import { Button } from "@/components/ui/button"
import { Filter, Search } from "lucide-react"

export function Library() {
    return (
        <Card className="grid h-auto w-full max-w-4xl">
            <CardHeader className="flex">
                <CardTitle className="text-2xl w-full">Selaa laskelmia</CardTitle>
                <InputGroup>
                <InputGroupInput placeholder="Kirjoita laskelman otsikko..."></InputGroupInput>
                </InputGroup>
                 <Button>Hae<Search/></Button>
                 <Button><Filter/></Button>
            </CardHeader>

            <CardContent>

            </CardContent>

            <CardFooter>

            </CardFooter>
        </Card>
    )
}

export default Library;