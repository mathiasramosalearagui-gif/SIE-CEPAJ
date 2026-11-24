import dotenv from 'dotenv'
import express from 'express'
import cors from 'cors'
import connectDB from "./config/db.js"
import authRoutes from "./routes/authRoutes.js"
import userRoutes from "./routes/userRoutes.js"
import requestRoutes from "./routes/requestRoutes.js"
import adminRoutes from "./routes/adminRoutes.js"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
    res.json("API of SIE is enabled")
})

app.use("/auth", authRoutes)
app.use("/user", userRoutes)
app.use("/request", requestRoutes)
app.use("/admin", adminRoutes)

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log("Server running in PORT ", PORT)
        })
    } catch (error) {
        console.log("Error: ", error.message)
    }
}
startServer()