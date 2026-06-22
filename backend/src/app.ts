import express from "express";
import cors from "cors";
import calculationRoutes from "./routes/calculationRoutes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/laskelma", calculationRoutes);

export default app;