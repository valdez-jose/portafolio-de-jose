
import { Pool } from "pg";

export const pool = new Pool({
  user:"postgres",
  host:"localhost",
  database:"mi_vc",
  password:"123456",
  port:5432
});
