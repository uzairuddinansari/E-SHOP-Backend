const jwt = require("jsonwebtoken");

/**
 * Generate User JWT
 * Description: Generates a signed JWT with a 1-day expiration for an authenticated user.
 */
module.exports.generateToken = (user) => {
    return jwt.sign(
        { email: user.email, id: user._id },
        process.env.USER_SEC_KEY,
        { expiresIn: "1d" }
    );
};

/**
 * Generate Admin JWT
 * Description: Generates a signed JWT with a 2-day expiration for an authenticated admin.
 */
module.exports.AdminToken = (admin) => {
    return jwt.sign(
        { id: admin._id },
        process.env.ADMIN_SEC_KEY,
        { expiresIn: "2d" }
    );
};