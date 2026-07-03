import { useEffect, useMemo, useState } from "react"
import { toast } from "sonner"
import * as api from "@/api/calculationsApi"
import type { TavoiteData, ToteutusData, SkaalausData } from "@/context/CalculatorContext"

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

type SortOrder = "newest" | "oldest"

export function useLibraryData(rowsPerPage: number) {
  const [loading, setLoading] = useState(true)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [sorting, setSorting] = useState<SortOrder>("newest")
  const [search, setSearch] = useState("")
  const [laskelmat, setLaskelmat] = useState<Laskelma[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [page, setPage] = useState(1)

  useEffect(() => {
    async function loadCalculations() {
      try {
        const data = await api.getCalculations()
        setLaskelmat(data)
      } catch (err) {
        console.error(err)
        toast.error(
          err instanceof Error ? err.message : "Laskelmien hakeminen epäonnistui.",
          { position: "top-center" }
        )
      } finally {
        setLoading(false)
      }
    }

    loadCalculations()
  }, [])

  // Reset the page number to 1 whenever the search term  changes
  useEffect(() => {
    setPage(1)
  }, [search])

  // Filter laskelmat based on the search term
  const filteredLaskelmat = useMemo(
    () => laskelmat.filter((l) => l.otsikko.toLowerCase().includes(search.toLowerCase())),
    [laskelmat, search]
  )

  // Sort the filtered laskelmat based on the selected sorting order (newest or oldest)
  const sortedLaskelmat = useMemo(() => {
    return [...filteredLaskelmat].sort((a: Laskelma, b: Laskelma) => {
      if (sorting === "newest") {
        return new Date(b.luotu).getTime() - new Date(a.luotu).getTime()
      }
      return new Date(a.luotu).getTime() - new Date(b.luotu).getTime()
    })
  }, [filteredLaskelmat, sorting])

  // Calculate the total number of pages based on the number of rows per page
  const totalPages = Math.max(1, Math.ceil(sortedLaskelmat.length / rowsPerPage))
  const currentPage = Math.min(page, totalPages)

  // Get the paginated laskelmat for the current page
  const paginated = useMemo(
    () => sortedLaskelmat.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage),
    [sortedLaskelmat, currentPage, rowsPerPage]
  )

  function openDeleteModal(id: string) {
    setSelectedId(id)
    setShowDeleteModal(true)
  }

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
      toast.error(
        err instanceof Error ? err.message : "Laskelman poistaminen epäonnistui.",
        { position: "top-center" }
      )
    }
  }

  return {
    loading,
    showDeleteModal,
    setShowDeleteModal,
    sorting,
    setSorting,
    search,
    setSearch,
    page,
    setPage,
    totalPages,
    paginated,
    openDeleteModal,
    handleDelete,
  }
}
