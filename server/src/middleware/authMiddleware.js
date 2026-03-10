const jwt = require('jsonwebtoken');
const User = require('../models/User');
const mongoose = require('mongoose');

const JWT_SECRET = process.env.JWT_SECRET;

async function requireAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      const err = new Error('Authorization token missing');
      err.status = 401;
      throw err;
    }
    const token = authHeader.split(' ')[1];
    const payload = jwt.verify(token, JWT_SECRET);

    // DEBUG: log payload to help trace 'User not found' issues
    console.log('Auth token payload:', JSON.stringify(payload));

    // Try both 'id' and 'sub' as possible JWT field names
    const userId = payload.id || payload.sub;
    if (!userId) {
      const err = new Error('Invalid token: no user ID found');
      err.status = 401;
      throw err;
    }
    
    // Ensure it's a valid MongoDB ObjectId
    let objectId;
    try {
      objectId = new mongoose.Types.ObjectId(userId);
      console.log('Resolved userId -> ObjectId:', objectId.toString());
    } catch (e) {
      const err = new Error('Invalid user ID format');
      err.status = 401;
      throw err;
    }
    
    // attach user data to req.user (id + role)
    const user = await User.findById(objectId).select('-passwordHash');
    if (!user) {
      console.error('Auth: User not found for id=', objectId.toString());
      const err = new Error('User not found');
      err.status = 401;
      throw err;
    }
    req.user = user;
    next();
  } catch (err) {
    if (err.name === 'JsonWebTokenError') {
      err.status = 401;
      err.message = 'Invalid token';
    }
    err.status = err.status || 401;
    next(err);
  }
}

module.exports = requireAuth;
