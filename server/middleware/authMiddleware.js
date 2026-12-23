const jwt = require('jsonwebtoken');
const { User } = require('../models');

const getTokenFromHeader = (req) => {
  const authHeader = req.headers.authorization || '';
  if (authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  return null;
};

/**
 * Protect middleware: requires a valid Bearer JWT and attaches req.user.
 */
const protect = async (req, res, next) => {
  try {
    const token = getTokenFromHeader(req);
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized. Please sign in to continue.',
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Account associated with this token no longer exists.',
      });
    }

    req.user = user;
    return next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message:
        error.name === 'TokenExpiredError'
          ? 'Your session has expired. Please sign in again.'
          : 'Invalid authentication token.',
    });
  }
};

/**
 * Optional auth middleware: attaches req.user when a valid Bearer token is provided,
 * otherwise proceeds anonymously without failing.
 */
const optionalAuth = async (req, res, next) => {
  try {
    const token = getTokenFromHeader(req);
    if (!token) return next();

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password');
    if (user) {
      req.user = user;
    }
  } catch {
    // Silently ignore invalid/expired optional tokens on public submission routes
  }
  return next();
};

/**
 * Admin guard: must run after `protect`.
 */
const adminOnly = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Forbidden. Administrator privileges required.',
    });
  }
  return next();
};

module.exports = { protect, optionalAuth, adminOnly };
