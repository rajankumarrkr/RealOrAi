const axios = require("axios");

const detectVideo =
    async (videoUrl) => {

        try {

            const response =
                await axios.post(

                    "YOUR_HIVE_VIDEO_ENDPOINT",

                    {
                        url: videoUrl
                    },

                    {
                        headers: {

                            Authorization:
                                `Bearer ${process.env.AI_API_KEY}`

                        }

                    }

                );

            const result =
                response.data;

            return {

                aiProbability:
                    result.ai_probability || 0,

                realProbability:
                    result.real_probability || 0,

                confidenceScore:
                    result.confidence || 0,

                summary:
                    result.summary ||
                    "Video analyzed"

            }

        } catch (error) {

            throw new Error(
                "Video detection failed"
            );

        }

    }

module.exports =
    detectVideo;