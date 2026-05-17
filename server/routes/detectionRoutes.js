const express = require("express");

const protect =
    require("../middleware/authMiddleware");

const {
    detectImage
} =
    require("../controllers/detectionController");

const router =
    express.Router();

router.post(
    "/image",
    protect,
    detectImage
);

module.exports = router;