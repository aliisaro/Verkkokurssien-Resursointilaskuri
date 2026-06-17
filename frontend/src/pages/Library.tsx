import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious, } from "@/components/ui/pagination"
import { InputGroup, InputGroupInput, InputGroupAddon} from "@/components/ui/input-group"
import { Button } from "@/components/ui/button"
import { Filter, Search } from "lucide-react"
import { useEffect, useState } from "react"
import { ChevronUpIcon, ChevronDownIcon } from "lucide-react"

export function Library() {
  const [laskelmat, setLaskelmat] = useState([])
  const [page, setPage] = useState(1)
  const pageSize = 5
  const totalPages = Math.ceil(laskelmat.length / pageSize)
  const paginated = laskelmat.slice((page - 1) * pageSize, page * pageSize)

  function getPageNumbers() {
    const pages = []
    const start = Math.max(1, page - 1)
    const end = Math.min(totalPages, start + 2)

    for (let i = start; i <= end; i++) {
      pages.push(i)
    }
    return pages
  }

  useEffect(() => {
    fetch("http://localhost:3001/api/laskenta")
      .then((res) => res.json())
      .then(setLaskelmat)
  }, [])

  return (
    <Card className="w-full max-w-5xl pt-8 px-10">
      <CardHeader className="flex p-0">
        <CardTitle className="w-full text-2xl">Selaa laskelmia</CardTitle>
        <InputGroup>
          <InputGroupInput placeholder="Kirjoita laskelman otsikko..."></InputGroupInput>
          <InputGroupAddon align="inline-end">
            <Search />
          </InputGroupAddon>
        </InputGroup>
        <Button>
          <Filter />
        </Button>
      </CardHeader>

      <CardContent className="border rounded-md flex-1 p-0">
        <Table>
          <TableHeader className="bg-muted/50 w-full">
            <TableRow>
              <TableHead>Otsikko</TableHead>
              <TableHead>Luojan sähköposti</TableHead>
              <TableHead>Luotu</TableHead>
              <TableHead className="text-right">Tuntimääräarvio</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginated.map((l: any) => (
              <TableRow key={l.id}>
                <TableCell className="font-medium">{l.otsikko}</TableCell>
                <TableCell>{l.luoja}</TableCell>
                <TableCell>
                  {l.luotu
                    ? new Date(l.luotu).toLocaleDateString("fi-FI")
                    : "-"}
                </TableCell>
                <TableCell className="text-right">
                  {l.lasku.kokonaistuntimäärä} h
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>

      <CardFooter className="mt-auto grid grid-cols-[1fr_auto_1fr] items-center">
        <p className='text-muted-foreground flex-1 text-sm whitespace-nowrap'>
          Sivu {page} / {" "}{totalPages}
        </p>
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                text="Edellinen"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              />
            </PaginationItem>
            {getPageNumbers().map((p) => (
              <PaginationItem key={p}>
                <PaginationLink
                  isActive={page === p}
                  onClick={() => setPage(p)}
                >
                  {p}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext
                text="Seuraava"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </CardFooter>
    </Card>
  )
}

export default Library
