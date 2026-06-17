-- CreateTable
CREATE TABLE "Laskenta" (
    "id" TEXT NOT NULL,
    "otsikko" TEXT NOT NULL,
    "luoja" TEXT NOT NULL,
    "osallistujat" JSONB NOT NULL,
    "perustelut" TEXT NOT NULL,
    "paivays" TIMESTAMP(3),
    "arviot" JSONB NOT NULL,
    "lasku" JSONB NOT NULL,
    "luotu" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "paivitetty" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Laskenta_pkey" PRIMARY KEY ("id")
);
