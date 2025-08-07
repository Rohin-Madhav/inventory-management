const router = require('express').Router()
const {getItems,addItem} = require("../controllers/inventoryController")

router.get("/",getItems)
router.post("/",addItem)

module.exports = router