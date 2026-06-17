import html2PDF from "jspdf-html2canvas"

function normalizePdfFileName(fileName?: string): string {
  const trimmed = fileName?.trim()

  if (!trimmed) {
    return "Laskenta"
  }

  return trimmed.toLowerCase().endsWith(".pdf") ? trimmed : `${trimmed}.pdf`
}

export async function downloadPDF(setIsExportingPdf: (value: boolean) => void, fileName?: string): Promise<void> {
  setIsExportingPdf(true)

    try {
      // Wait for export DOM and charts to mount before capturing.
      await new Promise((resolve) => requestAnimationFrame(resolve))

      const pages = Array.from(
        document.querySelectorAll<HTMLElement>("#pdf-content .pdf-page, #pdf-sisalto .pdf-page")
      )

      if (!pages.length) {
        return
      }

      await document.fonts?.ready

      await html2PDF(pages, {
        output: normalizePdfFileName(fileName),
        jsPDF: {
          format: "a4",
          unit: "pt",
        },
        html2canvas: {
          scale: 2,
          useCORS: true,
          scrollX: 0,
          scrollY: 0,
          backgroundColor: "#ffffff",
        },
        margin: {
          top: 24,
          right: 24,
          bottom: 24,
          left: 24,
        },
      })
    } finally {
      setIsExportingPdf(false)
    }
}