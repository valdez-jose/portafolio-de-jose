
import { Router } from "express"

import { 
  obtenerMensajes, 
  enviarMensaje,
  eliminarMensaje,
  actualizarMensaje,
  obtenerUnMensaje   // ✔ CORRECTO
} from "../controllers/contacto.controller"
 
const router = Router()     

router.get("/", obtenerMensajes)
router.get("/:id", obtenerUnMensaje)
router.post("/", enviarMensaje)
router.delete("/:id", eliminarMensaje)   
router.put("/:id", actualizarMensaje)   

export default router