import { Card, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Modal } from "@/components/Modal"
import { Sidebar } from "@/components/Sidebar"
import { Tavoite } from "@/components/tabs/Tavoite"
import { Toteutus } from "@/components/tabs/Toteutus"
import { Skaalaus } from "@/components/tabs/Skaalaus"
import { Yhteenveto } from "@/components/tabs/Yhteenveto"
import { useRef, useState } from "react"
import { ArrowLeft, ArrowRight, Download, Save } from "lucide-react"
import { CalculatorContext } from "@/context/CalculatorContext"
import { PdfExport } from "@/components/PdfExport"
import { downloadPDF } from "@/utils/downloadPDF"
import { useParams } from "react-router-dom"
import { useCalculatorState } from "@/hooks/useCalculatorState"
import { calculateResults } from "@/utils/calculations"
import { useUnsavedChangesGuard } from "@/hooks/useUnsavedChangesGuard"
import { useCalculatorPersistence } from "@/hooks/useCalculatorPersistence"

export function Calculator() {
  const { id } = useParams()
  const [currentTab, setCurrentTab] = useState("Tavoite")
  const [showDownloadModal, setShowDownloadModal] = useState(false)
  const [showSaveModal, setShowSaveModal] = useState(false)
  const [isExportingPdf, setIsExportingPdf] = useState(false)
  const tabScrollContainerRef = useRef<HTMLDivElement>(null)

  const {
    tavoiteData,
    setTavoiteData,
    toteutusData,
    setToteutusData,
    skaalausData,
    setSkaalausData,
    vaihejako,
    setVaihejako,
  } = useCalculatorState()

  const calculationValues = calculateResults(
    tavoiteData,
    toteutusData,
    skaalausData,
    vaihejako
  )

  const { setUnsavedChanges, skipNextChange, blocker } = useUnsavedChangesGuard(
    [tavoiteData, toteutusData, skaalausData]
  )

  const { otsikko, isSaving, handleSave } = useCalculatorPersistence({
    id,
    tavoiteData,
    toteutusData,
    skaalausData,
    vaihejako,
    setTavoiteData,
    setToteutusData,
    setSkaalausData,
    setVaihejako,
    setUnsavedChanges,
    skipNextChange,
  })

  const { kokonaistuntimäärä } = calculationValues

  const navigationSteps = [
    { value: "Tavoite", label: "Tavoite", number: "1" },
    { value: "Toteutus", label: "Toteutus", number: "2" },
    { value: "Skaalaus", label: "Skaalaus", number: "3" },
    { value: "Yhteenveto", label: "Yhteenveto", number: "4" },
  ] as const

  const navigationList: string[] = navigationSteps.map((step) => step.value)

  const index = navigationList.indexOf(currentTab)

  function changeTab(value: string) {
    setCurrentTab(value)
    requestAnimationFrame(() => {
      tabScrollContainerRef.current?.scrollTo({ top: 0, behavior: "smooth" })
      window.scrollTo({ top: 0, behavior: "smooth" })
      document.documentElement.scrollTo({ top: 0, behavior: "smooth" })
      document.body.scrollTo({ top: 0, behavior: "smooth" })
    })
  }

  function nextTab() {
    if (index < navigationList.length - 1) changeTab(navigationList[index + 1])
  }

  function previousTab() {
    if (index > 0) changeTab(navigationList[index - 1])
  }

  const showSummary = currentTab !== "Tavoite" && currentTab !== "Yhteenveto"

  return (
    <CalculatorContext.Provider
      value={{
        tavoiteData,
        setTavoiteData,
        toteutusData,
        setToteutusData,
        skaalausData,
        setSkaalausData,
        vaihejako,
        setVaihejako,
        calculations: calculationValues,
      }}
    >
      <div className="mx-auto grid w-full max-w-[calc(84rem)] gap-4 xl:grid-cols-[9rem_minmax(0,1fr)_9rem] xl:items-start">
        <div className="hidden xl:block" />

        <Card className="flex h-[calc(100vh-10rem)] w-full max-w-4xl flex-col gap-4 overflow-hidden p-0 sm:h-auto sm:gap-6 xl:max-w-none">
          <CardHeader className="m-2 mb-0 flex justify-between gap-2 rounded-md bg-muted-foreground p-2">
            <CardTitle className="text-xl text-white sm:text-3xl">{currentTab} </CardTitle>

            {/*On mobile show total hours in the header */}
            {showSummary && (
              <Badge variant="orange" className="my-auto xl:hidden">Tuntiarvio {kokonaistuntimäärä.toFixed(2)}h</Badge>
            )}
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
              <TabsContent value="Tavoite"><Tavoite /></TabsContent>
              <TabsContent value="Toteutus"><Toteutus /></TabsContent>
              <TabsContent value="Skaalaus"><Skaalaus /></TabsContent>
              <TabsContent value="Yhteenveto"><Yhteenveto /></TabsContent>
            </div>

            <CardFooter className="my-6 grid shrink-0 grid-cols-[1fr_auto_1fr] items-center sm:mx-4 sm:my-10">
              {index != 0 ? (
                <Button
                  onClick={() => previousTab()}
                  variant="ghost"
                  aria-label="Siirry edelliseen osioon"
                  className="mr-auto bg-accent sm:bg-transparent"
                >
                  <ArrowLeft />
                  <span className="hidden sm:block">Palaa edelliseen osioon</span>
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
                      <span className="text-[10px] font-medium text-muted-foreground">{step.number}</span>
                      <span className="hidden text-xs lg:block">{step.label}</span>
                    </div>
                  </TabsTrigger>
                ))}
              </TabsList>

              {index != 3 ? (
                <Button
                  onClick={() => nextTab()}
                  variant="ghost"
                  aria-label="Siirry seuraavaan osioon"
                  className="ml-auto bg-accent sm:bg-transparent"
                >
                  <span className="hidden sm:block">Siirry seuraavaan osioon</span>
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

        <Sidebar showSidebar={showSummary} calculations={calculationValues} />
      </div>

      {isExportingPdf && <PdfExport />}

      {showDownloadModal && (
        <Modal
          open={showDownloadModal}
          alertTitle="Lataa tiedosto"
          isOpen={(open) => setShowDownloadModal(open)}
          description="Varmista, että kaikki tiedot ovat oikein ennen lataamista."
          confirmText="Lataa PDF"
          buttonIcon={<Download />}
          initialValue={otsikko}
          placeholder="Kirjoita tiedoston nimi..."
          onConfirm={(fileName) => {
            downloadPDF(setIsExportingPdf, fileName).then(() =>
              setShowDownloadModal(false)
            )
          }}
          loading={isExportingPdf}
          loadingText="PDF-tiedostoa luodaan..."
          showInput={true}
        />
      )}

      {showSaveModal && (
        <Modal
          open={showSaveModal}
          isOpen={(open) => setShowSaveModal(open)}
          alertTitle="Tallenna laskelma"
          description="Varmista, että kaikki tiedot ovat oikein ennen tallentamista."
          confirmText="Tallenna"
          buttonIcon={<Save />}
          initialValue={otsikko}
          placeholder="Kirjoita laskelman otsikko..."
          onConfirm={async (calculationTitle) => {
            const success = await handleSave(calculationTitle)
            if (success) setShowSaveModal(false)
          }}
          loading={isSaving}
          loadingText="Laskentaa tallennetaan..."
          showInput={true}
        />
      )}

      {blocker.state === "blocked" && (
        <Modal
          open={true}
          isOpen={() => blocker.reset?.()}
          alertTitle="Tallentamattomia muutoksia"
          description="Sinulla on tallentamattomia muutoksia. Haluatko poistua silti?"
          confirmText="Poistu tallentamatta"
          onConfirm={() => blocker.proceed?.()}
        />
      )}
    </CalculatorContext.Provider>
  )
}

export default Calculator
