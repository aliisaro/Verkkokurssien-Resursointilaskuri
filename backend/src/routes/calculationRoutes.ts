import { Router } from "express";
import { prisma } from "../../prisma/prisma";

const router = Router();

// Get all calculations
router.get("/", async (req, res) => {
  try {
    const laskelmat = await prisma.laskelma.findMany();
    res.json(laskelmat);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Tietokantavirhe" });
  }
});

// Get a single calculation by id
router.get("/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const laskelma = await prisma.laskelma.findUnique({
      where: { id },
    });

    res.json(laskelma);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Tietokantavirhe" });
  }
});

// Create calculation
router.post("/", async (req, res) => {
  const { otsikko, luoja, tavoite, toteutus, skaalaus, vaihejako } = req.body

  try {
    const newLaskelma = await prisma.laskelma.create({
      data: {
        otsikko,
        luoja,
        tavoite,
        toteutus,
        skaalaus,
        vaihejako,
      },
    });

    res.json(newLaskelma);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Tietokantavirhe" });
  }
});

//Update calculation
router.put("/:id", async (req, res) => {
  const { id } = req.params;

  const { otsikko, luoja, tavoite, toteutus, skaalaus, vaihejako } = req.body;

  try {
    const updatedLaskelma = await prisma.laskelma.update({
      where: { id },
      data: {
        otsikko,
        luoja,
        tavoite,
        toteutus,
        skaalaus,
        vaihejako
      },
    });

    res.json(updatedLaskelma);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Tietokantavirhe" });
  }
});

// Delete calculation
router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.laskelma.delete({
      where: { id },
    });

    res.json({ message: "Poistettu" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Tietokantavirhe" });
  }
});

export default router;
