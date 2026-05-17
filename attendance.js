const router = require("express").Router();
const db = require("../db");

router.post("/checkin", async (req, res) => {
    const { employee_id } = req.body;

    await db.query(
        "INSERT INTO attendance(employee_id,check_in) VALUES($1,NOW())",
        [employee_id]
    );

    res.send("Checked in");
});

router.post("/checkout", async (req, res) => {
    const { employee_id } = req.body;

    await db.query(
        `UPDATE attendance
         SET check_out=NOW()
         WHERE employee_id=$1
         AND check_out IS NULL`,
        [employee_id]
    );

    res.send("Checked out");
});

module.exports = router;