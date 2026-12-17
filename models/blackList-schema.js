const mongoose = require("mongoose");

/**
 * Token Blacklist Schema
 * Description: Stores revoked JWTs and automatically removes expired records after 3 days using MongoDB TTL.
 */
const tokenBlacklistSchema = new mongoose.Schema({
    token: {
        type: String,
        required: true,
        unique: true
    },
}, {
    timestamps: true
});

tokenBlacklistSchema.index(
    { createdAt: 1 },
    { expireAfterSeconds: 60 * 60 * 24 * 3 }
);

module.exports = mongoose.model(
    "TokenBlacklist",
    tokenBlacklistSchema
);
