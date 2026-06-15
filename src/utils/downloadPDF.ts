import html2PDF from "jspdf-html2canvas"

export async function downloadPDF(setIsExportingPdf: (value: boolean) => void): Promise<void> {
  setIsExportingPdf(true)

    try {
      // Wait for export DOM and charts to mount before capturing.
      await new Promise((resolve) => requestAnimationFrame(resolve))

      const pages = Array.from(
        document.querySelectorAll<HTMLElement>("#pdf-content .pdf-page, #pdf-content .pdf-page")
      )

      if (!pages.length) {
        return
      }

      await document.fonts?.ready

      await html2PDF(pages, {
        output: "resursointilaskuri.pdf",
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