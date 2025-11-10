const mongoose = require('mongoose');

const gameResultSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    score: {
      type: Number,
      required: true,
      min: 0,
    },
    gameDay: {
      type: String,
      required: true,
      index: true,
    },
    playedAt: {
      type: Date,
      required: true,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

gameResultSchema.index({ user: 1, gameDay: 1 }, { unique: true });

const GameResult = mongoose.model('GameResult', gameResultSchema);

module.exports = GameResult;

