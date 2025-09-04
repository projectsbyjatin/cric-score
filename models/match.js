const mongoose = require("mongoose");

const matchSchema = new mongoose.Schema({
    teamA: String,
    teamB: String,
    teamAScore: {
        runs: Number,
        wickets: Number,
        balls: Number
    },
    teamBScore: {
        runs: Number,
        wickets: Number,
        balls: Number
    },
    result: String,
    createdAt: { type: Date, default: Date.now, }
});

module.exports = mongoose.model("Match", matchSchema);