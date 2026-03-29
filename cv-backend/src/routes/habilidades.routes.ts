
import { Router } from "express"
import { getHabilidades } from "../controllers/habilidades.controller"

const router = Router()

router.get("/", getHabilidades)

export default router