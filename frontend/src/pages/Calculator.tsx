import { Card, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"
import { Tavoite } from "@/components/tabs/Tavoite"
import { Toteutus } from "@/components/tabs/Toteutus"
import { Skaalaus } from "@/components/tabs/Skaalaus"
import { Yhteenveto } from "@/components/tabs/Yhteenveto"
import { useRef, useState } from "react"
import { ArrowLeft, ArrowRight, Download, Save } from "lucide-react"
import { skaalaustekijät } from "@/data/skaalausTekijätData"
import { toteutusOsaAlueet } from "@/data/osaAlueetData"
import * as calculations from "@/utils/calculations"
import { CalculatorContext, type TavoiteData, type ToteutusData, type SkaalausData} from "@/contexts/CalculatorContext"
import { PdfExport } from "@/components/PdfExport"
import { Separator } from "@/components/ui/separator"
import { downloadPDF } from "@/utils/downloadPDF"
import { saveCalculation } from "@/api/calculationsApi"
import { DialogModal } from "@/components/DialogModal"

export function Calculator() {
  const [currentTab, setCurrentTab] = useState("Tavoite")
  const [isExportingPdf, setIsExportingPdf] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [showDownloadModal, setShowDownloadModal] = useState(false)
  const [showSaveModal, setShowSaveModal] = useState(false)
  const tabScrollContainerRef = useRef<HTMLDivElement>(null)

  // Show summary sidebar on desktop when not on first or last tab
  const showSummarySidebar =
    currentTab !== "Tavoite" && currentTab !== "Yhteenveto"

  const navigationSteps = [
    { value: "Tavoite", label: "Tavoite", number: "1" },
    { value: "Toteutus", label: "Toteutus", number: "2" },
    { value: "Skaalaus", label: "Skaalaus", number: "3" },
    { value: "Yhteenveto", label: "Yhteenveto", number: "4" },
  ] as const

  const navigationList: string[] = navigationSteps.map((step) => step.value)

  let index = navigationList.indexOf(currentTab)

  function changeTab(value: string) {
    setCurrentTab(value)

    // Scroll both the local tab container and the page to the top.
    requestAnimationFrame(() => {
      tabScrollContainerRef.current?.scrollTo({ top: 0, behavior: "smooth" })
      window.scrollTo({ top: 0, behavior: "smooth" })
      document.documentElement.scrollTo({ top: 0, behavior: "smooth" })
      document.body.scrollTo({ top: 0, behavior: "smooth" })
    })
  }

  function nextTab() {
    if (index < navigationList.length - 1) {
      changeTab(navigationList[index + 1])
    }
  }

  function previousTab() {
    if (index > 0) {
      changeTab(navigationList[index - 1])
    }
  }

  // Initial state for tavoite tab
  const [tavoiteData, setTavoiteData] = useState<TavoiteData>({
    laatutavoite: 3,
    perustelut: "",
    päivämäärä: undefined,
    osallistujat: [],
  })

  // Initial state for toteutus tab data (set every estimate to inital value 3)
  const [toteutusData, setToteutusData] = useState<ToteutusData>({
    perustuntimäärä: 9,
    arviot: Object.fromEntries(
      toteutusOsaAlueet.flatMap((group) =>
        group.osaAlueet.map((item) => [item.osaAlue, 3])
      )
    ),
  })

  // Initial state for toteutus tab data (set every estimate to inital value 3)
  const [skaalausData, setSkaalausData] = useState<SkaalausData>({
    arviot: Object.fromEntries(
      skaalaustekijät.map((item) => [item.skaalaustekijä, 3])
    ),
  })

  // Calculations
  const arviotWithLaatutavoite = {...toteutusData.arviot, "Tavoiteltu oppimiskokemus / laatutaso": tavoiteData.laatutavoite}
  const perusvaikutus = calculations.calculatePerusvaikutus(Object.values(arviotWithLaatutavoite), toteutusData.perustuntimäärä)
  const keskiarvo = calculations.calculateKeskiarvo(Object.values(skaalausData.arviot))
  const skaalauskerroin = calculations.calculateSkaalauskerroin(keskiarvo)
  const kokonaistuntimäärä = calculations.calculateKokonaistunnit(skaalauskerroin, perusvaikutus)
  const minimi = calculations.calculateMinTunnit(Object.keys(toteutusData.arviot).length, toteutusData.perustuntimäärä)
  const maksimi = calculations.calculateMaxTunnit(Object.keys(toteutusData.arviot).length, toteutusData.perustuntimäärä)
  const sijoittuminenMinMaxVälillä = calculations.calculateMinMaxVälillä(minimi, maksimi, kokonaistuntimäärä)
  const jakautuminenPääluokkiin = calculations.calculateJakautuminenPääluokkiin(arviotWithLaatutavoite, toteutusData.perustuntimäärä, toteutusOsaAlueet)
  const jakautuminenVaiheisiin = calculations.calculateJakautuminenVaiheisiin(kokonaistuntimäärä)

  // Bundle all calculation values to a single object
  const calculationValues = {
    perusvaikutus,
    keskiarvo,
    skaalauskerroin,
    kokonaistuntimäärä,
    minimi,
    maksimi,
    sijoittuminenMinMaxVälillä,
    jakautuminenPääluokkiin,
    jakautuminenVaiheisiin,
  }

  async function handleSave(fileName?: string) {
    try {
      setIsSaving(true)

      const payload = {
        otsikko: fileName || "Laskenta",
        luoja: "aliisa.rokala@protonmail.com",
        osallistujat: tavoiteData.osallistujat,
        perustelut: tavoiteData.perustelut,
        paivays: tavoiteData.päivämäärä,
        arviot: {
          toteutus: toteutusData.arviot,
          skaalaus: skaalausData.arviot,
        },
        lasku: calculationValues,
      }

      await saveCalculation(payload)

      setShowSaveModal(false)
      toast.success("Laskenta tallennettu!", { position: "top-center" })
    } catch (err) {
      console.error(err)
      toast.error("Laskennan tallentaminen epäonnistui.", { position: "top-center" })
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <CalculatorContext.Provider
      value={{
        tavoiteData,
        setTavoiteData,
        toteutusData,
        setToteutusData,
        skaalausData,
        setSkaalausData,
        calculations: calculationValues,
      }}
    >
      <div className="mx-auto grid w-full max-w-[calc(84rem)] gap-4 xl:grid-cols-[9rem_minmax(0,1fr)_9rem] xl:items-start">
        <div className="hidden xl:block" />

        <Card className="flex h-[calc(100vh-10rem)] w-full max-w-4xl flex-col gap-4 overflow-hidden p-0 sm:h-auto sm:gap-6 xl:max-w-none">
          <CardHeader className="m-2 mb-0 shrink-0 rounded-md bg-muted-foreground p-2">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="text-xl text-white sm:text-3xl">
                {currentTab}
              </CardTitle>
              {/* Show current total hours if not on first or last tab */}
              {showSummarySidebar && (
                <div className="flex items-center rounded-full bg-white/12 px-3 py-1 text-xs font-medium text-white xl:hidden">
                  Tuntiarvio {kokonaistuntimäärä.toFixed(2)}h
                </div>
              )}
            </div>
          </CardHeader>

          <Tabs
            defaultValue="Tavoite"
            value={currentTab}
            onValueChange={changeTab}
            className="flex min-h-0 flex-1 flex-col"
          >
            <div
              ref={tabScrollContainerRef}
              className="min-h-0 flex-1 overflow-y-auto"
            >
              {/*Imported tab components */}
              <TabsContent value="Tavoite">
                <Tavoite />
              </TabsContent>
              <TabsContent value="Toteutus">
                <Toteutus />
              </TabsContent>
              <TabsContent value="Skaalaus">
                <Skaalaus />
              </TabsContent>
              <TabsContent value="Yhteenveto">
                <Yhteenveto />
              </TabsContent>
            </div>

            <CardFooter className="my-6 grid shrink-0 grid-cols-[1fr_auto_1fr] items-center sm:mx-4 sm:my-10">
              {/*Show previous button if not on first tab */}
              {index != 0 ? (
                <Button
                  onClick={() => previousTab()}
                  variant="ghost"
                  aria-label="Siirry edelliseen osioon"
                  className="mr-auto bg-accent sm:bg-transparent"
                >
                  <ArrowLeft />
                  <span className="hidden sm:block">
                    Palaa edelliseen osioon
                  </span>
                </Button>
              ) : (
                <div></div>
              )}

              <TabsList className="h-auto gap-1 bg-accent p-1">
                {navigationSteps.map((step) => (
                  <TabsTrigger
                    key={step.value}
                    className="min-w-6 px-2 py-2 md:px-3 lg:min-w-20 data-active:bg-card"
                    value={step.value}
                    aria-label={`Siirry osioon ${step.label}`}
                  >
                    <div className="flex flex-col items-center gap-0.5 leading-none">
                      <span className="text-[10px] font-medium text-muted-foreground">
                        {step.number}
                      </span>
                      <span className="hidden text-xs lg:block">
                        {step.label}
                      </span>
                    </div>
                  </TabsTrigger>
                ))}
              </TabsList>

              {/*Show next button if not on last tab, otherwise show download PDF button */}
              {index != 3 ? (
                <Button
                  onClick={() => nextTab()}
                  variant="ghost"
                  aria-label="Siirry seuraavaan osioon"
                  className="ml-auto bg-accent sm:bg-transparent"
                >
                  <span className="hidden sm:block">
                    Siirry seuraavaan osioon
                  </span>
                  <ArrowRight />
                </Button>
              ) : (
                <div className="flex justify-end gap-1 sm:gap-2">
                  <Button
                    onClick={() => setShowDownloadModal(true)}
                    aria-label="Lataa PDF-tiedosto laskennasta"
                  >
                    <span className="hidden sm:block">Lataa PDF</span>
                    <Download />
                  </Button>
                  <Button
                    onClick={() => setShowSaveModal(true)}
                    aria-label="Tallenna laskenta"
                  >
                    <span className="hidden sm:block">Tallenna</span>
                    <Save />
                  </Button>
                </div>
              )}
            </CardFooter>
          </Tabs>
        </Card>

        {/* On desktop show sticky summary sidebar for hour estimate */}
        <div className="sticky top-4 hidden w-48 self-start xl:block">
          {showSummarySidebar && (
            <Card className="gap-3 p-3 text-center">
              <p className="text-sm font-medium">Tuntiarvio</p>
              <p className="text-2xl font-semibold">
                {kokonaistuntimäärä.toFixed(2)}h
              </p>

              <div className="flex flex-col items-center gap-1">
                <p className="text-xs text-muted-foreground">
                  {maksimi.toFixed(1)}h
                </p>

                <div className="relative flex h-28 w-4 items-center justify-center">
                  <Progress
                    value={sijoittuminenMinMaxVälillä}
                    className="absolute h-2 w-28 -rotate-90 fill-chart-3"
                  />
                </div>

                <p className="text-xs text-muted-foreground">
                  {minimi.toFixed(1)}h
                </p>
              </div>

              <Separator />

              <div className="space-y-2 p-2">
                <p className="text-left text-xs font-medium uppercase">
                  Laskennan arvot
                </p>

                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-medium text-foreground">
                    Perusvaikutus
                  </p>
                  <Badge variant="orange" className="shrink-0">
                    {perusvaikutus.toFixed(1)} h
                  </Badge>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-medium text-foreground">
                    Skaalauskerroin
                  </p>
                  <Badge variant="orange" className="shrink-0">
                    {skaalauskerroin.toFixed(2)}
                  </Badge>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>

      {/* Set is exporting PDF state when PDF export is in progress & render PdfExport component*/}
      {isExportingPdf && <PdfExport />}

      {/* Show download modal when showDownloadModal state is true */}
      {showDownloadModal && (
        <DialogModal
          open={showDownloadModal}
          isOpen={(open) => setShowDownloadModal(open)}
          description="Varmista, että kaikki tiedot ovat oikein ennen lataamista."
          confirmText="Lataa PDF"
          buttonIcon={<Download />}
          defaultTitle="Laskenta"
          onConfirm={(fileName) => {
            downloadPDF(setIsExportingPdf, fileName).then(() => {
              setShowDownloadModal(false)
            })
          }}
          loading={isExportingPdf}
          loadingText="PDF-tiedostoa luodaan..."
        />
      )}

      {/* Show save modal when showSaveModal state is true */}
      {showSaveModal && (
        <DialogModal
          open={showSaveModal}
          isOpen={(open) => setShowSaveModal(open)}
          description="Varmista, että kaikki tiedot ovat oikein ennen tallentamista."
          confirmText="Tallenna"
          buttonIcon={<Save />}
          defaultTitle="Laskenta"
          onConfirm={(fileName) => handleSave(fileName)}
          loading={isSaving}
          loadingText="Laskentaa tallennetaan..."
        />
      )}
    </CalculatorContext.Provider>
  )
}

export default Calculator
