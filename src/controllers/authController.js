const User = require('../models/User');
const { createToken } = require('../utils/token');

async function register(req, res) {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: '姓名與 Email 為必填欄位。' });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({ message: '此 Email 已註冊，請直接登入。' });
    }

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
    });

    return res.status(201).json({
      message: '註冊成功，請登入以開始遊戲。',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error('註冊失敗:', error);
    return res.status(500).json({ message: '伺服器錯誤，請稍後再試。' });
  }
}

async function login(req, res) {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: 'Email 為必填欄位。' });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      return res.status(401).json({ message: '找不到此 Email，請先註冊。' });
    }

    const token = createToken(user);

    return res.status(200).json({
      message: '登入成功。',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error('登入失敗:', error);
    return res.status(500).json({ message: '伺服器錯誤，請稍後再試。' });
  }
}

module.exports = {
  register,
  login,
};

