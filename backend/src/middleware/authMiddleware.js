const jwt = require('jsonwebtoken');

exports.protect = (roles = []) => {
  return (req, res, next) => {
    let token = req.headers.authorization;
    if (token && token.startsWith('Bearer')) {
      try {
        token = token.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;

        if (roles.length && !roles.includes(req.user.role)) {
          return res.status(403).json({ error: 'Unauthorized role access' });
        }
        next();
      } catch (error) {
        return res.status(401).json({ error: 'Not authorized, token failed' });
      }
    } else {
      res.status(401).json({ error: 'Not authorized, no token' });
    }
  };
};
