const Order = require("../models/order-schema");

module.exports = async (req, res, next) => {
    try {
        const { token } = req.body;

        const order = await Order.findOne({
            reviewToken: token
        });

        if (!order) {
            return res.status(401).json({
                message: "Invalid review token"
            });
        }

        req.order = order;
        next();

    } catch (err) {
        res.status(500).json({
            message: "Authentication failed"
        });
    }
};