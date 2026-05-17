const axios = require("axios");

const detectAI = async (imageUrl) => {

    try {

        const response =
            await axios.post(

                process.env.HIVE_API_URL,

                {
                    url: imageUrl
                },

                {
                    headers: {

                        Authorization:
                            `Bearer ${process.env.AI_API_KEY}`,

                        "Content-Type":
                            "application/json"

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
                "Detection completed"

        }

    } catch (error) {

        console.log(
            error.response?.data ||
            error.message
        );

        throw new Error(
            "AI Detection Failed"
        );

    }

};

module.exports =
    detectAI;