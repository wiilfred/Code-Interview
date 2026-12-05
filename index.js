import express from "express";
import cors from "cors"
import employeeRoutes from "./routes/employees.js"

const app = express();

app.use(cors());

app.use(express.json())

app.use("/employee", employeeRoutes)

    app.listen(5000, () => console.log("Server is listening on port 5000"));
