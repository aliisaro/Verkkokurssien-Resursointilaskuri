import { Router } from "express";
import { prisma } from "../../prisma/prisma";

const router = Router();

// Get all calculations
router.get("/", async (req, res) => {
  const calculations = await prisma.laskenta.findMany()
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
  const { otsikko, luoja, tavoite, toteutus, skaalaus } = req.body;

  const newLaskenta = await prisma.laskenta.create({
    data: {
      otsikko,
      luoja,
      tavoite,
      toteutus,
      skaalaus,
    },
  });

  res.json(newLaskenta);
});

//Update calculation
router.put("/:id", async (req, res) => {
  const { id } = req.params;

  const { otsikko, luoja, tavoite, toteutus, skaalaus } = req.body;

  const updatedLaskenta = await prisma.laskenta.update({
    where: { id },
    data: {
      otsikko,
      luoja,
      tavoite,
      toteutus,
      skaalaus,
    },
  });

  res.json(updatedLaskenta);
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
