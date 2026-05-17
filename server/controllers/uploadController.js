const cloudinary =
    require("../config/cloudinary");

const uploadImage =
    async (req, res) => {

        try {
            if (!req.file) {
                return res.status(400).json({
                    success: false,
                    message: "No file provided"
                });
            }

            const result =
                await cloudinary.uploader.upload(
                    req.file.path
                );

            res.json({

                success: true,
                imageUrl: result.secure_url

            });

        } catch (error) {
            console.error("FULL ERROR:", error);
            res.status(500).json({
                success: false,
                message: error.message
            });
        }

    };

module.exports = {
    uploadImage
};