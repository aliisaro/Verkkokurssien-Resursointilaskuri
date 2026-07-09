import html2PDF from "jspdf-html2canvas"
import { toast } from "sonner"

export async function downloadPDF(setIsExportingPdf: (value: boolean) => void, fileName?: string): Promise<boolean> {
  setIsExportingPdf(true)

    try {
      // Wait for export DOM and charts to mount before capturing.
      await new Promise((resolve) => requestAnimationFrame(resolve))

      const pages = Array.from(
        document.querySelectorAll<HTMLElement>("#pdf-content .pdf-page, #pdf-sisalto .pdf-page")
      )

      await document.fonts?.ready

      await html2PDF(pages, {
        output: (fileName),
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
      return true
    } catch (err) {
      console.error(err)
      toast.error("PDF-vienti epäonnistui.", { position: "top-center" })
      return false
    } finally {
      setIsExportingPdf(false)
    }
}