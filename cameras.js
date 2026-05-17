const router = require("express").Router();
const db = require("../db");

router.get("/", async (req, res) => {
    const cams = await db.query("SELECT * FROM cameras");
    res.json(cams.rows);
});

module.exports = router;