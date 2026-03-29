
import { Request, Response } from "express"
import { educacion } from "../data/educacion.data"

export const getEducacion = (req: Request, res: Response) => {
  res.json(educacion)
}