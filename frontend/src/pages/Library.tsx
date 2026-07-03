import { Card, CardHeader, CardTitle, CardContent, CardFooter} from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from "@/components/ui/table"
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"
import { InputGroup, InputGroupInput, InputGroupAddon} from "@/components/ui/input-group"
import { ChevronUpIcon, ChevronDownIcon, EllipsisIcon, Trash} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,} from "@/components/ui/dropdown-menu"
import { Modal } from "@/components/Modal"
import { Search } from "lucide-react"
import { toast } from "sonner"
import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import * as api from "@/api/calculationsApi"
import { calculateKokonaistuntimäärä } from "@/utils/calculations"
import type { TavoiteData, ToteutusData, SkaalausData} from "@/context/CalculatorContext"

type Laskelma = {
  id: string
  otsikko: string
  luoja: string
  luotu: string
  paivitetty: string
  tavoite: TavoiteData
  toteutus: ToteutusData
  skaalaus: SkaalausData
}

export function Library() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [sorting, setSorting] = useState("newest")
  const [search, setSearch] = useState("")
  const [laskelmat, setLaskelmat] = useState<Laskelma[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(1)
  const containerRef = useRef<HTMLDivElement>(null)

  // Filter calculations by title (for the search bar)
  const filteredLaskelmat = laskelmat.filter((l) => l.otsikko.toLowerCase().includes(search.toLowerCase()))

  // Sort filtered calculations by creation date
  const sortedLaskelmat = [...filteredLaskelmat].sort((a: Laskelma, b: Laskelma) => {
    if (sorting === "newest") {
      return new Date(b.luotu).getTime() - new Date(a.luotu).getTime()
    }
    return new Date(a.luotu).getTime() - new Date(b.luotu).getTime()
  })

  // Pagination data
  const totalPages = Math.max(1,Math.ceil(sortedLaskelmat.length / rowsPerPage))
  
  const currentPage = Math.min(page, totalPages)

  const paginated = sortedLaskelmat.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage)

  // Pagination helper
  function getPageNumbers() {
    const pages = []
    const start = Math.max(1, currentPage - 1)
    const end = Math.min(totalPages, start + 2)

    for (let i = start; i <= end; i++) {
      pages.push(i)
    }
    return pages
  }

  // Delete selected calculation
  async function handleDelete() {
    if (!selectedId) return

    try {
      await api.deleteCalculation(selectedId)
      setLaskelmat((prev: Laskelma[]) => prev.filter((l) => l.id !== selectedId))
      setShowDeleteModal(false)
      setSelectedId(null)
      toast.success("Laskelma poistettu!", { position: "top-center" })
    } catch (err) {
      console.error(err)
      toast.error(err instanceof Error? err.message: "Laskelman poistaminen epäonnistui.", { position: "top-center" })
    }
  }

  // Navigate to the selected calculation
  function handleOpen(id: string) {
    navigate(`/resursointilaskuri/${id}`)
  }

  // Load calculations when the component mounts
  useEffect(() => {
    api.getCalculations().then((data) => {
      setLaskelmat(data)
      setLoading(false)
    })
  }, [])

  // Calculate page size based on the available space and update it on window resize
  useEffect(() => {
    function updatePageSize() {
      if (!containerRef.current) return

      const height = containerRef.current.clientHeight
      const newPageSize = Math.max(1, Math.floor(height / 40))

      setRowsPerPage(newPageSize)
    }

    updatePageSize()
    window.addEventListener("resize", updatePageSize)

    return () => window.removeEventListener("resize", updatePageSize)
  }, [])

  return (
    <Card className="h-auto w-full max-w-5xl p-6 sm:px-10 sm:pt-8">
      <CardHeader className="flex flex-col gap-4 p-0 sm:flex-row">
        <CardTitle className="w-full text-xl sm:text-2xl">Selaa laskelmia</CardTitle>
        <InputGroup>
          <InputGroupInput
            className="text-xs sm:text-sm"
            aria-label="Hae laskelmia otsikon perusteella"
            placeholder="Kirjoita laskelman otsikko..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          ></InputGroupInput>
          <InputGroupAddon align="inline-end"><Search /></InputGroupAddon>
        </InputGroup>
      </CardHeader>

      <CardContent className="min-h-0 flex-1 p-0" ref={containerRef}>
        <Table className="table-fixed">
          <TableHeader className="w-full bg-muted/50">
            <TableRow className="text-xs sm:text-sm">
              <TableHead>Otsikko</TableHead>
              <TableHead className="hidden sm:table-cell">Luojan sähköposti</TableHead>
              <TableHead
                onClick={() =>
                  setSorting((prev) =>
                    prev === "newest" ? "oldest" : "newest"
                  )
                }
                className="cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  {sorting === "newest" ? (
                    <ChevronUpIcon size={18} />
                  ) : (
                    <ChevronDownIcon size={18} />
                  )}
                  Luotu
                </div>
              </TableHead>
              <TableHead className="hidden sm:table-cell">Päivitetty</TableHead>
              <TableHead>Tuntiarvio</TableHead>
            </TableRow>
          </TableHeader>

          {/* Display loading state or the current page of calculations */}
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="text-left text-muted-foreground"
                >
                  Ladataan...
                </TableCell>
              </TableRow>
            ) : (
              paginated.map((l) => (
                <TableRow key={l.id} className="text-xs sm:text-sm">
                  <TableCell className="truncate overflow-hidden whitespace-nowrap">{l.otsikko}</TableCell>
                  <TableCell className="hidden truncate overflow-hidden whitespace-nowrap sm:block">{l.luoja}</TableCell>
                  <TableCell>{new Date(l.luotu).toLocaleDateString("fi-FI")}</TableCell>
                  <TableCell className="hidden sm:table-cell">{new Date(l.paivitetty).toLocaleDateString("fi-FI")}</TableCell>
                  <TableCell className="flex justify-between gap-2">{calculateKokonaistuntimäärä(l.tavoite,l.toteutus,l.skaalaus).toFixed(2)}
                    <DropdownMenu>
                      <DropdownMenuTrigger className="cursor-pointer" asChild>
                        <button type="button" aria-label="Avaa pudotusvalikko" className="cursor-pointer">
                          <EllipsisIcon size={18} className="opacity-50" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => {
                            setSelectedId(l.id)
                            setShowDeleteModal(true)
                          }}
                        >
                          Poista
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleOpen(l.id)}>Avaa</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>

      <CardFooter className="mt-auto grid grid-cols-[1fr_auto_1fr] items-center p-0">
        <p className="flex-1 text-xs whitespace-nowrap text-muted-foreground sm:text-sm">
          Sivu {page} / {totalPages}
        </p>
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                text="Edellinen"
                className={page === 1 ? "pointer-events-none opacity-50" : ""}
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
                className={
                  page === totalPages ? "pointer-events-none opacity-50" : ""
                }
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </CardFooter>

      {showDeleteModal && (
        <Modal
          open={showDeleteModal}
          isOpen={setShowDeleteModal}
          alertTitle="Haluatko varmasti poistaa laskelman?"
          description="Toimintoa ei voi peruuttaa."
          confirmText="Poista"
          buttonIcon={<Trash />}
          buttonVariant="destructive"
          onConfirm={handleDelete}
          showInput={false}
        />
      )}
    </Card>
  )
}

export default Library
