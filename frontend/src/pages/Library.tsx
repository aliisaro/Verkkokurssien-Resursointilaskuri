import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious, } from "@/components/ui/pagination"
import { InputGroup, InputGroupInput, InputGroupAddon} from "@/components/ui/input-group"
import { Search } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { ChevronUpIcon, ChevronDownIcon, EllipsisIcon, Trash} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger} from "@/components/ui/dropdown-menu"
import { Modal } from "@/components/Modal"
import * as api from "@/api/calculationsApi"
import { calculateKokonaistuntimäärä } from "@/utils/calculations"
import { toast } from "sonner"
import { useNavigate  } from "react-router-dom"

type Laskelma = {
  id: string
  otsikko: string
  luoja: string
  luotu: string
  tavoite: any
  toteutus: any
  skaalaus: any
}

export function Library() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [sorting, setSorting ] = useState("newest")
  const [search, setSearch] = useState("")
  const [laskelmat, setLaskelmat] = useState<Laskelma[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(1)
  const containerRef = useRef<HTMLDivElement>(null)

  // Filter calculations by title (for the search bar)
  const filteredLaskelmat = laskelmat.filter((l) =>
    l.otsikko.toLowerCase().includes(search.toLowerCase())
  )

  // Sort filtered calculations by creation date
  const sortedLaskelmat =  [...filteredLaskelmat].sort((a: any, b: any) => {
    if (sorting === "newest") {
      return new Date(b.luotu).getTime() - new Date(a.luotu).getTime()
    }
    return new Date(a.luotu).getTime() - new Date(b.luotu).getTime()
  })

  // Pagination data
  const totalPages = Math.max(1, Math.ceil(sortedLaskelmat.length / rowsPerPage))
  const paginated = sortedLaskelmat.slice((page - 1) * rowsPerPage, page * rowsPerPage)

  // Pagination helper
  function getPageNumbers() {
    const pages = []
    const start = Math.max(1, page - 1)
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
      setLaskelmat((prev: any[]) => prev.filter((l) => l.id !== selectedId))
      setShowDeleteModal(false)
      setSelectedId(null)
      toast.success("Laskelma poistettu!", { position: "top-center" })
    } catch (err) {
      console.error(err)
      toast.error(err instanceof Error ? err.message : "Laskelman poistaminen epäonnistui.", { position: "top-center" })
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

  // Keep the current page valid after filtering or deletion changes the page count
  useEffect(() => {
    setPage((p) => Math.min(p, totalPages))
  }, [totalPages])

  return (
    <Card className="h-auto w-full max-w-5xl p-6 sm:pt-8 sm:px-10">
      <CardHeader className="flex flex-col p-0 gap-4 sm:flex-row">
        <CardTitle className="w-full text-xl sm:text-2xl">Selaa laskelmia</CardTitle>
        <InputGroup>
          <InputGroupInput 
            className="text-xs sm:text-sm" 
            placeholder="Kirjoita laskelman otsikko..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          >
          </InputGroupInput>
          <InputGroupAddon align="inline-end"><Search/></InputGroupAddon>
        </InputGroup>
      </CardHeader>

      <CardContent className="flex-1 min-h-0 p-0" ref={containerRef}>
        <Table className="table-fixed">
          <TableHeader className="bg-muted/50 w-full">
            <TableRow className="text-xs sm:text-sm">
              <TableHead>Otsikko</TableHead>
              <TableHead className="hidden sm:table-cell">Luojan sähköposti</TableHead>
              <TableHead
                onClick={() => setSorting((prev) => (prev === "newest" ? "oldest" : "newest"))}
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
              <TableHead>Tuntiarvio</TableHead>
            </TableRow>
          </TableHeader>

          {/* Display loading state or the current page of calculations */}
          <TableBody>
           {loading ? (
            <TableRow>
              <TableCell colSpan={4} className="h-32 text-center text-muted-foreground">
                Ladataan...
              </TableCell>
            </TableRow>
            ) : (
            paginated.map((l) => (
              <TableRow key={l.id} className="text-xs sm:text-sm">
                <TableCell className="truncate overflow-hidden whitespace-nowrap">{l.otsikko}</TableCell>
                <TableCell className="truncate overflow-hidden whitespace-nowrap hidden sm:block">{l.luoja}</TableCell>
                <TableCell>{new Date(l.luotu).toLocaleDateString("fi-FI")}</TableCell>
                <TableCell className=" flex gap-2 justify-between">{calculateKokonaistuntimäärä(l.tavoite, l.toteutus, l.skaalaus).toFixed(2)}
                  <DropdownMenu>
                    <DropdownMenuTrigger className="cursor-pointer" asChild><EllipsisIcon size="18" className='opacity-50'/></DropdownMenuTrigger>
                    <DropdownMenuContent align='end'>
                      <DropdownMenuItem
                        onClick={() => {
                          setSelectedId(l.id)
                          setShowDeleteModal(true)
                        }}
                      >
                        Poista
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleOpen(l.id)}>Avaa laskelma</DropdownMenuItem>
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
        <p className='text-muted-foreground flex-1 whitespace-nowrap text-xs sm:text-sm'>Sivu {page} / {" "}{totalPages}</p>
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious text="Edellinen" className={page === 1 ? "pointer-events-none opacity-50" : ""} onClick={() => setPage((p) => Math.max(1, p - 1))}/>
            </PaginationItem>
            {getPageNumbers().map((p) => (
              <PaginationItem key={p}>
                <PaginationLink isActive={page === p} onClick={() => setPage(p)}>{p}</PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext text="Seuraava" className={page === totalPages ? "pointer-events-none opacity-50" : ""} onClick={() => setPage((p) => Math.min(totalPages, p + 1))}/>
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </CardFooter>

      <Modal
        open={showDeleteModal}
        isOpen={setShowDeleteModal}
        alertTitle="Haluatko varmasti poistaa laskelman?"
        description="Toimintoa ei voi peruuttaa."
        confirmText="Poista"
        buttonIcon={<Trash/>}
        onConfirm={handleDelete}
        showInput={false}
      />
    </Card>
  )
}

export default Library