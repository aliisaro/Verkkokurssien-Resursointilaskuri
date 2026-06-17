import { Router } from "express";
import { prisma } from "../../prisma/prisma";

const router = Router();

// Get all calculations
router.get("/", async (req, res) => {
  const laskennat = await prisma.laskenta.findMany({
    orderBy: { luotu: "desc" },
  });

  res.json(laskennat);
});

// Get a single calculation by id
router.get("/:id", async (req, res) => {
  const { id } = req.params;

  const laskenta = await prisma.laskenta.findUnique({
    where: { id },
  });

  if (!laskenta) {
    return res.status(404).json({ error: "Ei löydy" });
  }

  res.json(laskenta);
});

// Create calculation
router.post("/", async (req, res) => {
  const { otsikko, luoja, osallistujat, perustelut, paivays, arviot, lasku } =
    req.body;

  const uusi = await prisma.laskenta.create({
    data: {
      otsikko,
      luoja,
      osallistujat,
      perustelut,
      paivays,
      arviot,
      lasku,
    },
  });

  res.json(uusi);
});

//Update calculation
router.put("/:id", async (req, res) => {
  const { id } = req.params;

  const paivitetty = await prisma.laskenta.update({
    where: { id },
    data: req.body,
  });

  res.json(paivitetty);
});

// Delete calculation
router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  await prisma.laskenta.delete({
    where: { id },
  });

  res.json({ message: "Poistettu" });
});

export default router;