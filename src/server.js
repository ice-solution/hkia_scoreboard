require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/database');

const authRoutes = require('./routes/authRoutes');
const gameRoutes = require('./routes/gameRoutes');
const scoreboardRoutes = require('./routes/scoreboardRoutes');
const pagesRoutes = require('./routes/pagesRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/public', express.static(path.join(__dirname, 'public')));

app.use('/api', authRoutes);
app.use('/api', gameRoutes);
app.use('/api', scoreboardRoutes);
app.use('/', pagesRoutes);

app.get('/', (_req, res) => {
  res.redirect('/scoreboard');
});

app.use((_req, res) => {
  res.status(404).json({ message: '找不到資源。' });
});

const PORT = process.env.PORT || 3000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 伺服器已啟動，埠號 ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('伺服器啟動失敗:', error);
    process.exit(1);
  });

module.exports = app;

