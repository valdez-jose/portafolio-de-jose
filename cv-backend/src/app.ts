
import express from "express"
import cors from "cors"
import habilidadesRoutes from "./routes/habilidades.routes"
import educacionRoutes from "./routes/educacion.routes"
import cvRoutes from "./routes/cv.routes"
import portafolioRoutes from "./routes/portafolio.routes"
import contactoRoutes from "./routes/contacto.routes"

const app = express()

app.use(cors())
app.use(express.json())

app.use("/educacion", educacionRoutes)
app.use("/habilidades", habilidadesRoutes)
app.use("/cv", cvRoutes)
app.use("/portafolio", portafolioRoutes)
app.use("/contacto", contactoRoutes)

export default app

