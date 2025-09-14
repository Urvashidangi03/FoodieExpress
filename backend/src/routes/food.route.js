const express = require('express');
const foodController = require('../controller/food.controller');
const authMiddleware = require('../middleware/auth.middleware');
const router = express.Router();
const multer = require('multer');


const upload = multer({
    storage: multer.memoryStorage()
})

/* POST food */
router.post('/',
    authMiddleware.authFoodPartnerMiddleware,
    upload.single("video"),
    foodController.createFood)

/* GET food  protected*/
router.get('/',
    authMiddleware.authUserMiddleware,
    foodController.getAllFoodItems)
  
router.post('/Like',
    authMiddleware.authUserMiddleware,
    foodController.likeFood
)

router.post('/save',
    authMiddleware.authUserMiddleware,
    foodController.saveFood
)
module.exports = router;