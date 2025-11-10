const GameResult = require('../models/GameResult');
const { getCurrentGameWindow } = require('../utils/gameWindow');

async function gameStart(req, res) {
  try {
    const { label } = getCurrentGameWindow();
    const existingResult = await GameResult.findOne({
      user: req.user._id,
      gameDay: label,
    });

    if (existingResult) {
      return res.status(200).json({
        playable: false,
        message: '今天已完成了遊戲，請明天再來。',
      });
    }

    return res.status(200).json({
      playable: true,
      message: '可以開始遊戲，祝你玩得愉快！',
    });
  } catch (error) {
    console.error('遊戲開始檢查失敗:', error);
    return res.status(500).json({ message: '伺服器錯誤，請稍後再試。' });
  }
}

async function gameEnd(req, res) {
  try {
    const { score } = req.body;

    if (score === undefined || score === null) {
      return res.status(400).json({ message: '請提供分數。' });
    }

    const numericScore = Number(score);

    if (!Number.isFinite(numericScore) || numericScore < 0) {
      return res.status(400).json({ message: '分數必須為不小於 0 的數字。' });
    }

    const { label } = getCurrentGameWindow();
    const now = new Date();

    let result = await GameResult.findOne({
      user: req.user._id,
      gameDay: label,
    });

    const isUpdate = Boolean(result);

    if (isUpdate) {
      result.score = numericScore;
      result.playedAt = now;
      await result.save();
    } else {
      result = await GameResult.create({
        user: req.user._id,
        score: numericScore,
        gameDay: label,
        playedAt: now,
      });
    }

    return res.status(200).json({
      message: isUpdate ? '今日成績已更新。' : '今日成績已紀錄。',
      result: {
        id: result._id,
        score: result.score,
        gameDay: result.gameDay,
        playedAt: result.playedAt,
      },
    });
  } catch (error) {
    console.error('遊戲成績紀錄失敗:', error);
    if (error.code === 11000) {
      return res.status(409).json({
        message: '今日成績已存在，若需更新請再試一次。',
      });
    }
    return res.status(500).json({ message: '伺服器錯誤，請稍後再試。' });
  }
}

module.exports = {
  gameStart,
  gameEnd,
};

