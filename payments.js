const router = require("express").Router();

router.post("/pay", async (req, res) => {
    // Example placeholder payment endpoint
    const { amount } = req.body;
    res.json({ status: "Payment processed", amount });
});

module.exports = router;