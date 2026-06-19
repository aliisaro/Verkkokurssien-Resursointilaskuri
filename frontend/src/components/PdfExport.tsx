import { Toteutus } from "@/components/tabs/Toteutus"
import { Tavoite } from "@/components/tabs/Tavoite"
import { Skaalaus } from "@/components/tabs/Skaalaus"
import { Yhteenveto } from "@/components/tabs/Yhteenveto"
import { toteutusOsaAlueet } from "@/data/osaAlueetData"

export function PdfExport() {
  return (
    <div
      id="pdf-content"
      aria-hidden="true"
      style={{
        position: "absolute",
        left: "-10000px",
        top: 0,
        width: "794px",
        background: "white",
      }}
    >
      <div className="pdf-page">
        <h1 className="pdf-page-title">1. Tavoite</h1>
        <Tavoite />
      </div>

      {toteutusOsaAlueet.map((category, index) => (
        <div className="pdf-page" key={category.pääluokka} data-toteutus-page={index}>
          <h1 className="pdf-page-title">2. Toteutus</h1>
          <Toteutus />
        </div>
      ))}

      <div className="pdf-page">
        <h1 className="pdf-page-title">3. Skaalaus</h1>
        <Skaalaus />
      </div>
      <div className="pdf-page">
        <h1 className="pdf-page-title">4. Yhteenveto</h1>
        <Yhteenveto />
      </div>
    </div>
  )
}