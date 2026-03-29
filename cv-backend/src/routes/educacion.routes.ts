
import { Router } from "express"
import { getEducacion } from "../controllers/educacion.controller"

const router = Router()

router.get("/", getEducacion)

export default router