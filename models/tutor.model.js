import { query } from '../config/db.js';

export async function profile(id) {
  const u = (await query(`
    SELECT u.id,u.matricula,u.nombre,u.foto,u.celular,u.es_tutor, COALESCE(ROUND(AVG(c.rating),1),0) AS calificacion
      FROM users u LEFT JOIN comments c ON c.tutor_id=u.id WHERE u.id=$1 GROUP BY u.id`, [id])).rows[0];
  u.materias = (await query('SELECT materia FROM tutor_subjects WHERE user_id=$1 ORDER BY id', [id])).rows.map((r) => r.materia);
  u.horarios = (await query(`SELECT id,dia,to_char(hora_inicio,'HH24:MI') AS inicio,to_char(hora_fin,'HH24:MI') AS fin
                               FROM availability WHERE user_id=$1 ORDER BY id`, [id])).rows;
  return u;
}

export async function setSubjects(id, list) {
  await query('DELETE FROM tutor_subjects WHERE user_id=$1', [id]);
  await query('INSERT INTO tutor_subjects(user_id,materia) SELECT $1, unnest($2::text[])',
    [id, list.map((s) => s.trim()).filter(Boolean)]);
}

// No borra horarios que tengan una reserva activa (pendiente o aceptada)
export async function setAvailability(uid, list) {
  const keep = list.filter((h) => h.id).map((h) => h.id);
  await query(`DELETE FROM availability a WHERE a.user_id=$1 AND NOT (a.id = ANY($2::int[]))
               AND NOT EXISTS (SELECT 1 FROM bookings b WHERE b.availability_id=a.id AND b.estado IN ('pendiente','aceptada'))`, [uid, keep]);
  for (const h of list) {
    if (h.id) await query('UPDATE availability SET dia=$3,hora_inicio=$4,hora_fin=$5 WHERE id=$1 AND user_id=$2', [h.id, uid, h.dia, h.inicio, h.fin]);
    else await query('INSERT INTO availability(user_id,dia,hora_inicio,hora_fin) VALUES($1,$2,$3,$4)', [uid, h.dia, h.inicio, h.fin]);
  }
}

// Agenda del tutor: solo citas pendientes/aceptadas (las realizadas o rechazadas desaparecen)
export const agenda = async (id) => ({
  citas: (await query(`
    SELECT b.id,b.estado,b.dia,to_char(b.hora_inicio,'HH24:MI') AS inicio,to_char(b.hora_fin,'HH24:MI') AS fin,u.nombre AS estudiante
      FROM bookings b JOIN users u ON u.id=b.student_id
     WHERE b.tutor_id=$1 AND b.estado IN ('pendiente','aceptada') ORDER BY b.created_at`, [id])).rows,
  comentarios: (await query(`
    SELECT c.id,c.rating,c.texto,c.created_at,u.nombre AS estudiante
      FROM comments c JOIN users u ON u.id=c.student_id WHERE c.tutor_id=$1 ORDER BY c.created_at DESC`, [id])).rows,
});
