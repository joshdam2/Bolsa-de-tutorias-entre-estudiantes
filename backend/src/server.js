import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';
import postsRoutes from './routes/posts.routes.js';
import tutorRoutes from './routes/tutor.routes.js';
import bookingRoutes from './routes/booking.routes.js';

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/posts', postsRoutes);
app.use('/api/tutors', tutorRoutes);
app.use('/api/bookings', bookingRoutes);
app.use((err, req, res, next) => { console.error(err); res.status(500).json({ error: 'Error del servidor' }); });
app.listen(process.env.PORT || 4000, () => console.log('API BSS lista'));
