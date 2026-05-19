import "dotenv/config"
import express, { application } from "express"
import cors from "cors"
import paymentRoutes from "./routes/payment.routes.js"

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors({ origin: process.env.FRONTEND_URL }))
app.use(express.json())

app.use("/api/payment", paymentRoutes)

app.get("/", (req, res) => {
    res.json({ message: "TechStore API funcionando ✅" })
})

app.listen(PORT, () => {
    console.log(`Server corriendo en puerto ${PORT}`)
})