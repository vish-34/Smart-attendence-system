const express = require("express");
const { registerUser, loginUser, verifyToken } = require("../controllers/authControllers.js");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

// Backend route, just send data to frontend
router.get("/profile", verifyToken, (req, res) => {
    res.json({ message: "profile data", user: req.user });
});

module.exports = router;
