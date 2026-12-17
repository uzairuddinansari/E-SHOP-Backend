
const jwt = require("jsonwebtoken");
const userModel = require("../models/user-model");
const blackListToken = require("../models/blackList-schema");

/**
 * User Authentication Middleware
 * Description: Verifies the User JWT from cookies, checks the MongoDB token blacklist, and attaches the user to req.user.
 */
module.exports = async (req, res, next) => {
    if (!req.cookies.token) {
        req.flash("error", "You need login First");
        return res.status(401).json({
            message: req.flash("error")
        });
    }

    try {
        const token = req.cookies.token;

        const verifyToken = jwt.verify(
            token,
            process.env.USER_SEC_KEY
        );

        const BlackListVerify = await blackListToken.findOne({
            token
        });

        if (BlackListVerify) {
            return res.status(401).json({
                message: "Session expired. Please login again."
            });
        }

        const user = await (verifyToken.id
            ? userModel.findById(verifyToken.id)
            : userModel.findOne({ email: verifyToken.email })
        ).select("-password");

        if (!user) {
            req.flash("error", "User Not Found");
            return res.status(401).json({
                message: req.flash("error")
            });
        }

        req.user = user;
        req.role = "user";
        return next();

    } catch (err) {
        console.log(err.message);
        return res.status(401).json({
            message: "Authentication failed"
        });
    }
};
