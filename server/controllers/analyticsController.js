const ScanHistory =
    require("../models/ScanHistory");

const getAnalytics =
    async (req, res) => {

        try {

            const scans =
                await ScanHistory.find({

                    user: req.user._id

                });

            const totalScans =
                scans.length;

            const aiCount =
                scans.filter(

                    scan => scan.aiProbability > 50

                ).length;

            const realCount =
                totalScans - aiCount;

            res.json({

                success: true,

                analytics: {

                    totalScans,
                    aiCount,
                    realCount

                }

            });

        } catch (error) {

            res.status(500).json({

                success: false,
                message: error.message

            });

        }

    };

module.exports = {
    getAnalytics
};