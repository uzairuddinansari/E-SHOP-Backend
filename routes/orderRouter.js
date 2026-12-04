const express = require("express")
const router = express.Router()
const jwtCheck = require("../middleware/jwtCheck")
const AdminCheck = require("../middleware/AdminCheck")
const {order ,getOrders,updateOrderStatus} = require("../controllers/AllIndex")

router.post("/create", jwtCheck, order);

// 2. Saare Order mangwana - Admin Panel ke liye
router.get("/get/order", AdminCheck, getOrders);

// 3. Ek Order ka Status badalna
router.put("/update/order/:id", AdminCheck, updateOrderStatus);

module.exports = router