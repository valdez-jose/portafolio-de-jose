
import { Request, Response } from "express"
import { habilidades } from "../data/habilidades.data"

export const getHabilidades = (req: Request, res: Response) => {
  res.json(habilidades)
}