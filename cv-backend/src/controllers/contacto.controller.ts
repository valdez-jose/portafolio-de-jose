
import { Request, Response } from "express" 
import { pool } from "../db"

/*Obtener mensaje */
export const obtenerMensajes = async (req: Request, res: Response) => {
  try {
    const resultado = await pool.query("SELECT * FROM contacto")
    res.json(resultado.rows)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: "Error al obtener mensajes" })
  }
}

    /*Obtener un mensajes */
export const obtenerUnMensaje = async (req: Request, res: Response) => {
  try {
    const { id } = req.params

    const resultado = await pool.query(
      "SELECT * FROM contacto WHERE id = $1",
      [id]
    )

    if (resultado.rowCount === 0) {
      return res.status(404).json({ error: "Mensaje no encontrado" })
    }

    res.json(resultado.rows[0])
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: "Error al obtener mensaje" })
  }
}


      /* Enviar mensaje */

export const enviarMensaje = async (req: Request, res: Response) => {
  try {
    const { nombre, email, mensaje } = req.body

    await pool.query(
      "INSERT INTO contacto (nombre, email, mensaje) VALUES ($1, $2, $3)",
      [nombre, email, mensaje]
    )

    res.json({
      mensaje: "Mensaje guardado en la base de datos"
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: "Error al guardar mensaje" })
  }
}
    /* Actualizar mensaje */
  
export const actualizarMensaje = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const { nombre, email, mensaje } = req.body

    await pool.query(
      "UPDATE contacto SET nombre = $1, email = $2, mensaje = $3 WHERE id = $4",
      [nombre, email, mensaje, id]
    )

    res.json({ mensaje: "Mensaje actualizado correctamente" })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: "Error al actualizar mensaje" })
  }
}

    /* Eliminar mensaje */

    export const eliminarMensaje = async (req: Request, res: Response) => {
  try {
    const { id } = req.params

    await pool.query(
      "DELETE FROM contacto WHERE id = $1",
      [id]
    )

    res.json({ mensaje: "Mensaje eliminado correctamente" })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: "Error al eliminar mensaje" })
  }
}
