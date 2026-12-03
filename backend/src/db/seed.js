// Carga la lista de estudiantes (simula el padrón de la universidad) y algunas publicaciones de prueba.
// Uso: npm run seed   (se puede repetir sin duplicar usuarios)
import bcrypt from 'bcryptjs';
import { pool, query } from '../config/db.js';

const PASSWORD = 'bss12345'; // contraseña de todos los usuarios de prueba

const estudiantes = [
  ['2021001', 'Ana Rojas Mamani'],
  ['2021002', 'Carlos Quispe Condori'],
  ['2021003', 'María Fernández Cruz'],
  ['2021004', 'Luis Mendoza Flores'],
  ['2021005', 'Valeria Choque Alanoca'],
  ['2021006', 'Diego Vargas Pérez'],
];

// matrícula del tutor -> publicaciones y horarios de ejemplo
const demo = {
  '2021001': {
    posts: [['Cálculo 1', 'Límites, derivadas y aplicaciones. Explico con ejercicios resueltos.'], ['Cálculo 2', 'Integrales y series, desde cero hasta preparación de parcial.']],
    horarios: [['Lunes', '15:00', '16:30'], ['Miércoles', '10:00', '11:30']],
  },
  '2021002': {
    posts: [['Física 1', 'Cinemática, dinámica y energía. Resolución de problemas paso a paso.']],
    horarios: [['Martes', '14:00', '15:30'], ['Jueves', '16:00', '17:30']],
  },
  '2021003': {
    posts: [['Programación en Java', 'POO, estructuras de datos y apoyo con proyectos de la materia.']],
    horarios: [['Viernes', '09:00', '10:30']],
  },
};

const hash = await bcrypt.hash(PASSWORD, 10);
for (const [matricula, nombre] of estudiantes) {
  await query(`INSERT INTO users(matricula,nombre,password_hash) VALUES($1,$2,$3)
               ON CONFLICT (matricula) DO UPDATE SET nombre=EXCLUDED.nombre, password_hash=EXCLUDED.password_hash`, [matricula, nombre, hash]);
}

const celulares = { '2021001': '70000001', '2021002': '70000002', '2021003': '70000003' };
for (const [m, c] of Object.entries(celulares)) await query('UPDATE users SET celular=$2 WHERE matricula=$1', [m, c]);

const { rows } = await query('SELECT count(*)::int AS n FROM posts');
if (rows[0].n === 0) {
  for (const [matricula, d] of Object.entries(demo)) {
    const id = (await query('SELECT id FROM users WHERE matricula=$1', [matricula])).rows[0].id;
    for (const [materia, desc] of d.posts) await query('INSERT INTO posts(tutor_id,materia,descripcion) VALUES($1,$2,$3)', [id, materia, desc]);
    for (const [dia, ini, fin] of d.horarios) await query('INSERT INTO availability(user_id,dia,hora_inicio,hora_fin) VALUES($1,$2,$3,$4)', [id, dia, ini, fin]);
    await query('INSERT INTO tutor_subjects(user_id,materia) SELECT $1, materia FROM posts WHERE tutor_id=$1', [id]);
  }
}
console.log(`Listo: ${estudiantes.length} estudiantes. Contraseña de todos: ${PASSWORD}`);
await pool.end();
