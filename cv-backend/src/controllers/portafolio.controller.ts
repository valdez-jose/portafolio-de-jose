
import { Request, Response } from "express"
import { portafolio } from "../data/portafolio.data"

export const getPortafolio = (req: Request, res: Response) => {
  res.json(portafolio)
}

