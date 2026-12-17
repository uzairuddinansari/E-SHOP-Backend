const jwt = require("jsonwebtoken");
const OwnersSchema = require("../models/owner-schema");
const blackListToken = require("../models/blackList-schema");

/**
 * Admin Authentication Middleware
 * Description: Verifies the Admin JWT from cookies, checks the MongoDB token blacklist, and attaches the admin to req.admin.
 */
const adminCheck = async (req, res, next) => {
    try {
        const token = req.cookies.Admin;

        if (!token) {
            return res.status(401).json({ message: "Admin login required" });
        }

        const decoded = jwt.verify(token, process.env.ADMIN_SEC_KEY);

        const BlackListVerify = await blackListToken.findOne({
            token: token
        });

        if (BlackListVerify) {
            return res.status(401).json({
                message: "Session expired. Please login again."
            });
        }

        const admin = await OwnersSchema.findById(decoded.id).select("-password");

        if (!admin) {
            return res.status(403).json({ message: "Admin not found" });
        }

        req.admin = admin;
        req.role = "admin";
        next();

    } catch (error) {
        console.log(error.message);
        return res.status(401).json({ message: "Unauthorized" });
    }
};

module.exports = adminCheck;