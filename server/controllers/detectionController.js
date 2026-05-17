const ScanHistory = require("../models/ScanHistory");
const detectAI = require("../services/aiDetectionService");

const detectImage = async (req, res) => {
    try {
        const { imageUrl } = req.body;

        if (!imageUrl) {
            return res.status(400).json({
                success: false,
                message: "Image URL is required"
            });
        }

        const result = await detectAI(imageUrl);

        const scan = await ScanHistory.create({
            user: req.user._id,
            mediaURL: imageUrl,
            mediaType: "image",
            aiProbability: result.aiProbability,
            realProbability: result.realProbability,
            confidenceScore: result.confidenceScore,
            summary: result.summary
        });

        res.status(200).json({
            success: true,
            data: scan
        });
    } catch (error) {
        console.error("Detection Error:", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    detectImage
};