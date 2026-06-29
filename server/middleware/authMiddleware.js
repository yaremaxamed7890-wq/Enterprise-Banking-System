/**
 * Authentication and RBAC validation middleware
 */
const { verifyToken } = require('../utils/jwt');
const db = require('../config/database');

async function protect(req, res, next) {
  let token;
  
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  } else if (req.session && req.session.token) {
    token = req.session.token;
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Authentication required. Sign in first.' });
  }

  const decoded = verifyToken(token);
  if (!decoded) {
    return res.status(401).json({ success: false, message: 'Invalid or expired authorization token.' });
  }

  // Bind session context in Oracle for the current request context connection pool
  try {
    const ip = req.ip || req.connection.remoteAddress || '127.0.0.1';
    await db.setSessionContext(decoded.userId, ip);
  } catch (err) {
    console.error('Failed to set Oracle Session context:', err.message);
  }

  req.user = decoded;
  next();
}

/**
 * Limit access to users holding specific granular permission
 * @param {string} permission Granular permission name required
 */
function restrictTo(permission) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Unauthorized. Sign in first.' });
    }

    // ADMINISTRATOR role bypasses all permissions
    if (req.user.roleName === 'ADMINISTRATOR') {
      return next();
    }

    if (!req.user.permissions || !req.user.permissions.includes(permission)) {
      return res.status(403).json({ 
        success: false, 
        message: `Forbidden: You do not have the required permission (${permission})` 
      });
    }

    next();
  };
}

module.exports = {
  protect,
  restrictTo
};
