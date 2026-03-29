
# Clonar repositorio
git clone <tu-repo>
cd mi-cv-api
# 2️⃣ Instalar dependencias
2️⃣ Instalar dependencias

## 3️⃣ Configurar base de datos
export const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "mi_vc",
  password: "123456",
  port: 5432
})

# Clonar repositorio
git clone <tu-repo>
cd mi-cv-api
# 2️⃣ Instalar dependencias
2️⃣ Instalar dependencias

## 3️⃣ Configurar base de datos
export const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "mi_vc",
  password: "123456",
  port: 5432
})

##4️⃣ Crear tabla en PostgreSQL
CREATE TABLE contacto (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(100),
  email VARCHAR(100),
  mensaje TEXT,
  fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
## Ejecutar servidor
npm run dev
