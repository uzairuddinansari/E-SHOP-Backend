
const cookieOptions = require("../utils/cookieOptions");
const BlackListToken = require("../models/blackList-schema");

const logoutAdmin = async (req, res) => {
    const AdminToken = req.cookies.Admin;

    try {
        if (AdminToken) {
            await BlackListToken.create({
                token: AdminToken
            });
        }

        res.clearCookie("Admin", cookieOptions);

        return res.status(200).json({
            message: "Logout Successfully"
        });

    } catch (error) {
        console.log(error.message);

        return res.status(500).json({
            message: "Logout failed"
        });
    }
};

module.exports = logoutAdmin;
