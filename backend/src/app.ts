import express from "express";
import cors from "cors";
import calculationRoutes from "./routes/calculations";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/laskenta", calculationRoutes);

export default app;