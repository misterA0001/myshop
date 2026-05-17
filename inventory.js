const router = require("express").Router();
const db = require("../db");

router.get("/products", async (req, res) => {
    const products = await db.query("SELECT * FROM products");
    res.json(products.rows);
});

router.get("/barcode/:code", async (req, res) => {
    const product = await db.query(
        "SELECT * FROM products WHERE barcode=$1",
        [req.params.code]
    );
    res.json(product.rows[0]);
});

module.exports = router;