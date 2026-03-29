
import { Request, Response } from "express"

import { habilidades } from "../data/habilidades.data"
import { educacion } from "../data/educacion.data"
import { portafolio } from "../data/portafolio.data"

export const getCV = (req: Request, res: Response) => {

  const perfil = {
    nombre: "Jose Antonio Valdez",
    titulo: "Desarrollador Full Stack en formación",
    ubicacion: "Argentina"
  }

  const cv = {
    perfil,
    habilidades,
    educacion,
    portafolio
  }

  res.json(cv)
}