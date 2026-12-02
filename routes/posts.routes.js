import { Router } from 'express';
import wrap from '../middleware/wrap.js';
import { auth } from '../middleware/auth.js';
import * as c from '../controllers/posts.controller.js';
const r = Router();
r.get('/', wrap(c.list));                 // ?q=calculo
r.post('/', auth, wrap(c.create));
r.delete('/:id', auth, wrap(c.remove));
export default r;
