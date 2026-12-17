const Order = require("../models/order-schema");

/**
 * Review Token Authentication Middleware
 * Description: Validates the order review token from the request body and attaches the matching order to req.order.
 */
module.exports = async (req, res, next) => {
    try {
        const { token } = req.body || {};

        if (!token || typeof token !== "string") {
            return res.status(401).json({
                message: "Invalid review token"
            });
        }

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