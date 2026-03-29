
## mi-cv-api

API REST desarrollada con 

**Express + TypeScript + PostgreSQL** 
para gestionar datos de un currículum (CV).

## Tecnologías

- Node.js
- Express
- TypeScript
- PostgreSQL
- Postman (para pruebas)

---

##  Estructura del proyecto
#  mi-cv-api

API REST desarrollada con 

**Express + TypeScript + PostgreSQL** 
para gestionar datos de un currículum (CV).

---

## Tecnologías

- Node.js
- Express
- TypeScript
- PostgreSQL
- Postman (para pruebas)


##  Estructura del proyecto

src/
│
├── controllers/
├── routes/
├── models/
├── db.ts
├── app.ts
└── server.ts

---

## Funcionalidades

### Contacto (CRUD completo)

| Método | Endpoint | Descripción |
|--------|--------|------------|
| GET | /contacto | Obtener todos los mensajes |
| GET | /contacto/:id | Obtener un mensaje por ID |
| POST | /contacto | Crear nuevo mensaje |
| PUT | /contacto/:id | Actualizar mensaje |
| DELETE | /contacto/:id | Eliminar mensaje |


## Ejemplo de POST

{
  "nombre": "Jose",
  "email": "jose@gmail.com",
  "mensaje": "Hola, esto es una prueba"
}

