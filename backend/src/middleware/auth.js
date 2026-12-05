import jwt from 'jsonwebtoken';

export const sign = (u) =>
  jwt.sign(
    { id: u.id },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

export const auth = (req, res, next) => {
  const token = (req.headers.authorization || '').replace('Bearer ', '');

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'No autorizado' });
  }
};
