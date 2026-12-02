import { query } from '../config/db.js';

// Orden por fecha de publicación; el buscador filtra por materia (sin tildes ni mayúsculas)
export const list = async (q) => (await query(`
  SELECT p.id, p.materia, p.descripcion, p.created_at,
         u.id AS tutor_id, u.nombre AS tutor, u.foto,
         COALESCE(ROUND(AVG(c.rating),1),0) AS calificacion,
         (SELECT COALESCE(json_agg(json_build_object('id',a.id,'dia',a.dia,
                 'inicio',to_char(a.hora_inicio,'HH24:MI'),'fin',to_char(a.hora_fin,'HH24:MI')) ORDER BY a.id),'[]')
            FROM availability a
           WHERE a.user_id=u.id AND NOT EXISTS (SELECT 1 FROM bookings b WHERE b.availability_id=a.id AND b.estado IN ('pendiente','aceptada'))) AS horarios
    FROM posts p
    JOIN users u ON u.id=p.tutor_id
    LEFT JOIN comments c ON c.tutor_id=u.id
   WHERE ($1::text IS NULL OR unaccent(p.materia) ILIKE unaccent('%'||$1||'%'))
   GROUP BY p.id, u.id
   ORDER BY p.created_at DESC`, [q])).rows;

export const create = async (tutorId, materia, descripcion) =>
  (await query('INSERT INTO posts(tutor_id,materia,descripcion) VALUES($1,$2,$3) RETURNING *', [tutorId, materia, descripcion])).rows[0];

export const remove = async (id, tutorId) =>
  (await query('DELETE FROM posts WHERE id=$1 AND tutor_id=$2 RETURNING id', [id, tutorId])).rows[0];
