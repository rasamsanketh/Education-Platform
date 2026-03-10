// Role-based access control middleware
// This middleware can be used to restrict routes to specific roles

function requireRole(...roles) {
  return (req, res, next) => {
    const user = req.user;
    if (!user) {
      const err = new Error('Unauthorized');
      err.status = 401;
      return next(err);
    }

    if (!roles.includes(user.role)) {
      const err = new Error('Forbidden: Insufficient permissions');
      err.status = 403;
      return next(err);
    }

    next();
  };
}

module.exports = { requireRole };
