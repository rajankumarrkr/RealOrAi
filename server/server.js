const express = require("express");
const dotenv = require("dotenv");
dotenv.config();
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const uploadRoutes =
    require("./routes/uploadRoutes");
const detectionRoutes =
    require("./routes/detectionRoutes");

const historyRoutes =
    require("./routes/historyRoutes");

const analyticsRoutes =
    require("./routes/analyticsRoutes");

const connectDB = require("./config/db");



connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use(
    "/api/upload",
    uploadRoutes
);
app.use(
    "/api/detect",
    detectionRoutes
);

app.use(
    "/api/history",
    historyRoutes
);

app.use(
    "/api/analytics",
    analyticsRoutes
);
app.get("/", (req, res) => {

    res.json({

        success: true,
        message: "RealOrAI API Running"

    })

})




const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(`Server running on ${PORT}`);

});