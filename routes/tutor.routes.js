import { Router } from 'express';
import wrap from '../middleware/wrap.js';
import { auth } from '../middleware/auth.js';
import * as c from '../controllers/tutor.controller.js';
const r = Router();
r.get('/me/profile', auth, wrap(c.getProfile));
r.put('/me/profile', auth, wrap(c.saveProfile));
r.get('/me/agenda', auth, wrap(c.getAgenda));
export default r;
