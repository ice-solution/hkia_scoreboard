const jwt = require('jsonwebtoken');
const User = require('../models/User');

async function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: '未授權，請提供 Bearer Token。' });
  }

  const token = authHeader.replace('Bearer ', '').trim();

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId);

    if (!user) {
      return res.status(401).json({ message: '使用者不存在或已被移除。' });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error('Token 驗證失敗:', error.message);
    return res.status(401).json({ message: 'Token 無效或已過期。' });
  }
}

module.exports = authMiddleware;

