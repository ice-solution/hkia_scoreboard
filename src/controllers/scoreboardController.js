const GameResult = require('../models/GameResult');

async function getScoreboard(req, res) {
  try {
    const aggregates = await GameResult.aggregate([
      {
        $group: {
          _id: '$user',
          bestScore: { $max: '$score' },
          lastPlayed: { $max: '$playedAt' },
          gamesPlayed: { $sum: 1 },
        },
      },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'user',
        },
      },
      { $unwind: '$user' },
      {
        $project: {
          _id: 0,
          userId: '$user._id',
          name: '$user.name',
          email: '$user.email',
          bestScore: 1,
          lastPlayed: 1,
          gamesPlayed: 1,
        },
      },
      {
        $sort: {
          bestScore: -1,
          lastPlayed: 1,
        },
      },
    ]);

    const data = aggregates.map((item, index) => ({
      rank: index + 1,
      ...item,
    }));

    return res.status(200).json({ data });
  } catch (error) {
    console.error('取得排行榜失敗:', error);
    return res.status(500).json({ message: '伺服器錯誤，無法取得排行榜。' });
  }
}

module.exports = {
  getScoreboard,
};

