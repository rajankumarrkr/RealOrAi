const ScanHistory =
    require("../models/ScanHistory");

const getHistory =
    async (req, res) => {

        try {

            const history =

                await ScanHistory
                    .find({

                        user: req.user._id

                    })
                    .sort({
                        createdAt: -1
                    });

            res.json({

                success: true,
                history

            });

        } catch (error) {

            res.status(500).json({

                success: false,
                message: error.message

            });

        }

    };

module.exports = {
    getHistory
};