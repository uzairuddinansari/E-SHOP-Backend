const express = require("express")
const router = express.Router()
const anyAuth = require("../middleware/anyAuth")
const jwtCheck = require("../middleware/jwtCheck")
const reviewAuth = require("../middleware/OrderedCustomer")
const product = require("../models/product-schema")
const Order = require("../models/order-schema")
const mongoose = require("mongoose")
const { shop ,cart , deleteCard,addCard ,checkout, order} = require("../controllers/AllIndex")

router.get("/",(req,res)=>{
    res.send("Hello world")
})

router.get("/shop", anyAuth, shop);

router.get("/cart", jwtCheck, cart);

router.delete("/cart/:id", jwtCheck, deleteCard);

router.get("/add/products/:id", jwtCheck, addCard);

// Checkout route: cart verify karke frontend ko /checkout par redirect target bhejta hai
router.get("/checkout", jwtCheck, checkout);

router.post("/order", jwtCheck, order);

router.get("/article/:id",anyAuth, async (req, res) => {
    const { id } = req.params;
    try{
    const article = await product.findById(id);

    if (!article) {
        return res.status(404).json({ message: "Article not found" });
    }

    if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: "Invalid product ID" });
   }

    res.status(200).json(article);

    }catch(err){
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});

router.get("/review", async (req, res) => {
    try {
        const { token } = req.query;

        if (!token) {
            return res.status(401).json({
                message: "Invalid review access"
            });
        }

        const order = await Order.findOne({
            reviewToken: token
        });

        if (!order) {
            return res.status(401).json({
                message: "Invalid review access"
            });
        }

        return res.status(200).json({
            message: "Review access granted",
            orderId: order._id
        });

    } catch (err) {
        console.log(err.message);
        return res.status(500).json({
            message: "Failed to verify review access"
        });
    }
});

module.exports = router;