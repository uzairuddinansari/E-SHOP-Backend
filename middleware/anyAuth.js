
const jwt = require("jsonwebtoken");
const userModel = require("../models/user-model");
const OwnersSchema = require("../models/owner-schema");
const blackListToken = require("../models/blackList-schema");

/**
 * Combined Admin/User Authentication Middleware
 * Description: Authenticates either an Admin or a User via their respective JWT cookies and checks the MongoDB token blacklist.
 */
module.exports = async (req, res, next) => {
    try {
        if (req.cookies.Admin) {
            const token = req.cookies.Admin;
            let decoded = null;

            try {
                decoded = jwt.verify(token, process.env.ADMIN_SEC_KEY);
            } catch (err) {
                if (!req.cookies.token) {
                    return res.status(401).json({
                        message: "Unauthorized"
                    });
                }
            }

            if (decoded) {
                const BlackListVerify = await blackListToken.findOne({
                    token
                });

                if (BlackListVerify) {
                    return res.status(401).json({
                        message: "Session expired. Please login again."
                    });
                }

                const admin = await OwnersSchema.findById(decoded.id).select("-password");

                if (admin) {
                    req.admin = admin;
                    req.role = "admin";
                    return next();
                }
            }
        }

        if (req.cookies.token) {
            const token = req.cookies.token;

            const decoded = jwt.verify(token, process.env.USER_SEC_KEY);

            const BlackListVerifyuser = await blackListToken.findOne({
                token
            });

            if (BlackListVerifyuser) {
                return res.status(401).json({
                    message: "Session expired. Please login again."
                });
            }

            const user = await (decoded.id
                ? userModel.findById(decoded.id)
                : userModel.findOne({ email: decoded.email })
            ).select("-password");

            if (user) {
                req.user = user;
                req.role = "user";
                return next();
            }
        }

        return res.status(401).json({
            message: "Login required"
        });

    } catch (err) {
        console.log(err.message);

        return res.status(401).json({
            message: "Unauthorized"
        });
    }
};
