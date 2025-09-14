const express = require('express');
const foodPartnerController = require('../controller/foodpartner.controller');
const authUserMiddleware = require('../middleware/auth.middleware');

const router = express.Router();

/* api/food/foodpartner/:id */
router.get("/:id",
    authUserMiddleware.authUserMiddleware,
    foodPartnerController.getFoodPartnerById
)

module.exports = router;