
import { Router } from "express"
import { getPortafolio } from "../controllers/portafolio.controller"

const router = Router()

router.get("/", getPortafolio)

export default router