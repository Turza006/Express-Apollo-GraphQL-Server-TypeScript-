export const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  try {
    // Verify token logic here
    req.user = { id: '1', name: 'Authenticated User' };
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};