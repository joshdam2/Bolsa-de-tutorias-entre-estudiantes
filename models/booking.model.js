import { query } from '../config/db.js';

// Reserva un horario. El índice único parcial impide dos reservas activas en el mismo horario.
export const create = async (studentId, availabilityId) =>
  (await query(`INSERT INTO bookings(tutor_id,student_id,availability_id,dia,hora_inicio,hora_fin)
                SELECT a.user_id,$1,a.id,a.dia,a.hora_inicio,a.hora_fin FROM availability a
                 WHERE a.id=$2 AND a.user_id<>$1
                ON CONFLICT (availability_id) WHERE estado IN ('pendiente','aceptada') DO NOTHING
                RETURNING *`, [studentId, availabilityId])).rows[0];

// Estados permitidos: pendiente -> aceptada | rechazada ; aceptada -> realizada | rechazada
const DESDE = { aceptada: ['pendiente'], rechazada: ['pendiente', 'aceptada'], realizada: ['aceptada'] };
export const setEstado = async (id, tutorId, estado) =>
  (await query('UPDATE bookings SET estado=$3 WHERE id=$1 AND tutor_id=$2 AND estado = ANY($4::text[]) RETURNING *',
    [id, tutorId, estado, DESDE[estado]])).rows[0];

// Reservas del estudiante; el celular del tutor solo se muestra cuando la cita fue aceptada
export const mine = async (studentId) => (await query(`
  SELECT b.id,b.estado,b.dia,to_char(b.hora_inicio,'HH24:MI') AS inicio,to_char(b.hora_fin,'HH24:MI') AS fin,
         u.nombre AS tutor, CASE WHEN b.estado IN ('aceptada','realizada') THEN u.celular END AS celular,
         EXISTS(SELECT 1 FROM comments c WHERE c.booking_id=b.id) AS calificada
    FROM bookings b JOIN users u ON u.id=b.tutor_id
   WHERE b.student_id=$1 ORDER BY b.created_at DESC`, [studentId])).rows;

// Una sola calificación por cita, solo si ya fue marcada como realizada
export const rate = async (bookingId, studentId, rating, texto) =>
  (await query(`INSERT INTO comments(tutor_id,student_id,booking_id,rating,texto)
                SELECT b.tutor_id,b.student_id,b.id,$3,$4 FROM bookings b
                 WHERE b.id=$1 AND b.student_id=$2 AND b.estado='realizada'
                ON CONFLICT (booking_id) DO NOTHING RETURNING *`, [bookingId, studentId, rating, texto])).rows[0];
