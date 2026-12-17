/**
 * User-Only Authorization Middleware
 * Description: Restricts route access strictly to authenticated users with the "user" role.
 */
const userOnly = (req, res, next) => {
    if (req.role !== "user") {
        return res.status(403).json({
            message: "Access denied"
        });
    }

    next();
};

module.exports = userOnly;