
const mongoose = require("mongoose");

/**
 * Owner (Admin) Schema
 * Description: Defines the single Admin account model with database-level singleton enforcement.
 */
const ownerSchema = mongoose.Schema({
    fullName: {
        type: String,
        required: true,
        minLength: 3,
        trim: true,
    },
    email: String,
    password: String,
    products: {
        type: [mongoose.Schema.Types.ObjectId],
        ref: "product",
        default: []
    },
    gstin: Number,
    picture: String,
    singletonKey: {
        type: String,
        default: "SINGLE_ADMIN",
        unique: true,
        immutable: true
    }
});

module.exports = mongoose.model("owner", ownerSchema);
