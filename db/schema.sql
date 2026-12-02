-- psql -U postgres -d bss -f src/db/schema.sql
CREATE EXTENSION IF NOT EXISTS unaccent;

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  matricula TEXT UNIQUE NOT NULL,
  nombre TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  foto TEXT,
  celular TEXT,
  es_tutor BOOLEAN NOT NULL DEFAULT FALSE,   -- estado: estudiante / tutor
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS tutor_subjects (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  materia TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS availability (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  dia TEXT NOT NULL,
  hora_inicio TIME NOT NULL,
  hora_fin TIME NOT NULL
);
CREATE TABLE IF NOT EXISTS posts (
  id SERIAL PRIMARY KEY,
  tutor_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  materia TEXT NOT NULL,
  descripcion TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS bookings (
  id SERIAL PRIMARY KEY,
  tutor_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  student_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  availability_id INT REFERENCES availability(id) ON DELETE SET NULL,
  dia TEXT NOT NULL,
  hora_inicio TIME NOT NULL,
  hora_fin TIME NOT NULL,
  estado TEXT NOT NULL DEFAULT 'pendiente' CHECK (estado IN ('pendiente','aceptada','rechazada','realizada')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
-- Un horario solo puede tener UNA reserva activa (pendiente o aceptada)
CREATE UNIQUE INDEX IF NOT EXISTS uq_booking_activa ON bookings(availability_id) WHERE estado IN ('pendiente','aceptada');
CREATE TABLE IF NOT EXISTS comments (
  id SERIAL PRIMARY KEY,
  tutor_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  student_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  booking_id INT UNIQUE REFERENCES bookings(id) ON DELETE SET NULL,  -- una calificación por cita
  rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  texto TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_posts_created ON posts(created_at DESC);
