const router = require("express").Router();
const db = require("../db");

router.post("/sale", async (req, res) => {
    const { product_id, quantity } = req.body;

    const product = await db.query(
        "SELECT sell_price FROM products WHERE id=$1",
        [product_id]
    );

    const price = product.rows[0].sell_price;
    const total = price * quantity;

    await db.query(
        "INSERT INTO sales(product_id,quantity,total) VALUES($1,$2,$3)",
        [product_id, quantity, total]
    );

    await db.query(
        "UPDATE products SET stock=stock-$1 WHERE id=$2",
        [quantity, product_id]
    );

    res.json({ total });
});

module.exports = router;