const mongoose = require("mongoose");

const scanSchema =
    new mongoose.Schema({

        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        },

        mediaURL: String,

        mediaType: String,

        aiProbability: Number,

        realProbability: Number,

        confidenceScore: Number,

        summary: String

    }, {
        timestamps: true
    });

module.exports =
    mongoose.model(
        "ScanHistory",
        scanSchema
    );